#!/usr/bin/env node
/**
 * tools/shrink-occurrence-tables.mjs
 *
 * Shrinks heavy ingredient pages (ingredient_presentation: rice-shared-v1) so they
 * render well under 1 MB HTML for Googlebot.
 *
 * Changes applied to every eligible page:
 *   1. Remove empty "How metals reach ..." sections (placeholder sentence only).
 *   2. Replace the per-page method boilerplate paragraph with a short
 *      sentence + link to /methodology.
 *
 * Changes applied to pages with more than ROW_THRESHOLD occurrence rows:
 *   3. Extract <tr data-occurrence-row> elements to static JSON and CSV
 *      (quartz/static/data/occurrence/{slug}.rows.json and {slug}.csv).
 *   4. Add data-rows-src, data-rows-count, data-shrunk-occurrence="1"
 *      attributes to the explorer div.
 *   5. Add a visible download link paragraph before the source-legend comment.
 *
 * Idempotent: pages already marked data-shrunk-occurrence="1" are skipped
 * for the row-extraction pass. The boilerplate and no-study passes also
 * match only the original text, so they are naturally idempotent.
 *
 * Usage:
 *   node tools/shrink-occurrence-tables.mjs            # all eligible pages
 *   node tools/shrink-occurrence-tables.mjs --dry-run  # report only, no writes
 *   node tools/shrink-occurrence-tables.mjs wiki/ingredients/mushrooms.md  # one file
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WIKI_DIR = path.resolve(__dirname, '../wiki/ingredients');
const STATIC_DIR = path.resolve(__dirname, '../quartz/static/data/occurrence');
const ROW_THRESHOLD = 150;

// Fixed prefix and suffix of the boilerplate paragraph.
const BOILERPLATE_PREFIX = '<p>Each row is one statistic a source reports for one form of ';
const BOILERPLATE_SUFFIX =
  ', group and metal; percentiles, ranges and maxima reported for the same samples' +
  ' as a mean or median are shown on that row. Different forms and preparation states' +
  ' are kept apart, and dry-weight results never share a reference with as-sold or' +
  ' fresh-weight results. Ratings place a result against an HMI reference built from' +
  ' monitoring results and ordinary-setting medians for the same form and basis.' +
  ' Same-study contrasts compare a contaminated or treated site with its control,' +
  ' targeted with random sampling, a prepared form with the unprocessed one, or one' +
  ' group of a study with the median of its other groups. Held rows failed a check' +
  ' against their own source and are shown but not compared.</p>';

const BOILERPLATE_REPLACEMENT =
  '<p>Each finding is one reported statistic.' +
  ' <a href="/methodology">How results are collected, graded, and compared.</a></p>';

// ─── helpers ──────────────────────────────────────────────────────────────────

function slugFromFile(filepath) {
  return path.basename(filepath, '.md');
}

/** Extract value of a named attribute from an HTML open tag string. */
function getAttr(tag, name) {
  const m = new RegExp(`\\b${name}="([^"]*)"`, 'i').exec(tag);
  return m ? m[1] : '';
}

/** Count how many <tr data-occurrence-row ...> elements appear in content. */
function countOccurrenceRows(content) {
  let n = 0;
  let pos = 0;
  while ((pos = content.indexOf('data-occurrence-row', pos)) >= 0) {
    n++;
    pos++;
  }
  return n;
}

/**
 * Remove empty "How metals reach ..." sections.
 *
 * These sections consist only of a heading, sub-anchors, and the placeholder
 * sentence "No study in the library compared X from contaminated and ordinary
 * settings, so the routes by which metals reach it are not measured here."
 * No real content is present, so the entire section can be dropped.
 */
function removeNoStudySections(content) {
  const pattern =
    /\n+<a id="sources-and-contamination-pathways"><\/a>\n## How metals reach [^\n]+\n[\s\S]*?No study in the library compared [^\n]+ from contaminated and ordinary settings, so the routes by which metals reach it are not measured here\.\n+/g;
  return content.replace(pattern, '\n\n');
}

/**
 * Replace the per-page method boilerplate paragraph with a short sentence +
 * link to /methodology.  Only the fixed-suffix boundary is matched so the
 * ingredient name in the prefix does not need to be known in advance.
 */
function replaceBoilerplate(content) {
  let result = content;
  let start = 0;
  while (true) {
    const p = result.indexOf(BOILERPLATE_PREFIX, start);
    if (p < 0) break;
    const s = result.indexOf(BOILERPLATE_SUFFIX, p + BOILERPLATE_PREFIX.length);
    if (s < 0) { start = p + 1; continue; }
    result = result.slice(0, p) + BOILERPLATE_REPLACEMENT + result.slice(s + BOILERPLATE_SUFFIX.length);
    start = p + BOILERPLATE_REPLACEMENT.length;
  }
  return result;
}

/**
 * Extract all <tr data-occurrence-row> elements from content.
 *
 * Performs a single linear scan, tracking the current analyte from enclosing
 * <tbody data-analyte-group="..."> tags.  Returns:
 *   - modifiedContent: original content with all occurrence rows removed
 *   - groups: [ { analyte, forms: [ { form, rows_html } ] } ]
 *
 * Occurrence rows do not contain nested <tr> elements (drawer detail content
 * is externalized to separate sidecar files), so the first </tr> after the
 * opening tag is the correct closing tag.
 */
function extractAndRemoveRows(content) {
  let currentAnalyte = null;
  const analyteGroups = new Map(); // analyte → { analyte, forms: Map<form, string[]> }
  const orderedAnalytes = [];      // preserve insertion order
  const removals = [];             // { start, end } spans to delete

  let pos = 0;
  while (pos < content.length) {
    const ch = content[pos];
    if (ch !== '<') { pos++; continue; }

    // <tbody data-analyte-group="...">
    if (content.startsWith('<tbody', pos)) {
      const tagEnd = content.indexOf('>', pos);
      if (tagEnd > 0) {
        const tag = content.slice(pos, tagEnd + 1);
        if (tag.includes('data-analyte-group=')) {
          currentAnalyte = getAttr(tag, 'data-analyte-group');
          if (!analyteGroups.has(currentAnalyte)) {
            const g = { analyte: currentAnalyte, forms: new Map() };
            analyteGroups.set(currentAnalyte, g);
            orderedAnalytes.push(currentAnalyte);
          }
        }
      }
      pos++;
      continue;
    }

    // </tbody>
    if (content.startsWith('</tbody>', pos)) {
      currentAnalyte = null;
      pos++;
      continue;
    }

    // <tr ... data-occurrence-row ...>
    if (content.startsWith('<tr ', pos) && currentAnalyte !== null) {
      const tagEnd = content.indexOf('>', pos);
      if (tagEnd > 0) {
        const tag = content.slice(pos, tagEnd + 1);
        if (tag.includes('data-occurrence-row')) {
          const closeTag = '</tr>';
          const closePos = content.indexOf(closeTag, tagEnd);
          if (closePos >= 0) {
            const rowEnd = closePos + closeTag.length;
            const rowHtml = content.slice(pos, rowEnd);
            const form = getAttr(tag, 'data-form');
            const group = analyteGroups.get(currentAnalyte);
            if (!group.forms.has(form)) {
              group.forms.set(form, []);
            }
            group.forms.get(form).push(rowHtml);
            removals.push({ start: pos, end: rowEnd });
            pos = rowEnd;
            continue;
          }
        }
      }
    }

    pos++;
  }

  // Apply removals in reverse order to preserve offsets.
  let modifiedContent = content;
  for (let i = removals.length - 1; i >= 0; i--) {
    const { start, end } = removals[i];
    modifiedContent = modifiedContent.slice(0, start) + modifiedContent.slice(end);
  }

  // Serialize to plain objects.
  const groups = orderedAnalytes.map(analyte => {
    const g = analyteGroups.get(analyte);
    return {
      analyte,
      forms: Array.from(g.forms.entries()).map(([form, rows]) => ({
        form,
        rows_html: rows.join(''),
      })),
    };
  });

  return { modifiedContent, groups };
}

/** Build a CSV with one row per occurrence row listing key attributes. */
function buildCsv(groups) {
  const lines = ['analyte,form,row_id,source,level,reason_code,folded_into'];
  const rowTag = /<tr\b[^>]*data-occurrence-row[^>]*>/g;
  for (const group of groups) {
    for (const formData of group.forms) {
      let m;
      rowTag.lastIndex = 0;
      while ((m = rowTag.exec(formData.rows_html)) !== null) {
        const tag = m[0];
        const id = getAttr(tag, 'id');
        const source = getAttr(tag, 'data-source');
        const level = getAttr(tag, 'data-level');
        const reasonCode = getAttr(tag, 'data-reason-code');
        const foldedInto = getAttr(tag, 'data-folded-into');
        lines.push(
          [group.analyte, formData.form, id, source, level, reasonCode, foldedInto]
            .map(v => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v)
            .join(',')
        );
      }
    }
  }
  return lines.join('\n') + '\n';
}

/**
 * Add data-rows-src, data-rows-count and data-shrunk-occurrence="1" to the
 * opening tag of <div class="hmi-analyte-explorer">.
 */
function addRowsSrcToExplorer(content, slug, rowCount) {
  const marker = '<div class="hmi-analyte-explorer"';
  const divStart = content.indexOf(marker);
  if (divStart < 0) return content;
  const tagEnd = content.indexOf('>', divStart);
  if (tagEnd < 0) return content;
  const insert =
    ` data-rows-src="/static/data/occurrence/${slug}.rows.json"` +
    ` data-rows-count="${rowCount}"` +
    ` data-shrunk-occurrence="1"`;
  return content.slice(0, tagEnd) + insert + content.slice(tagEnd);
}

/**
 * Add a download links paragraph before <!-- BEGIN: hmi-source-legend -->.
 * Skipped if the paragraph is already present (idempotency).
 */
function addDownloadLinks(content, slug) {
  if (content.includes('class="hmi-occurrence-downloads"')) return content;
  const sentinel = '\n<!-- BEGIN: hmi-source-legend -->';
  const idx = content.indexOf(sentinel);
  if (idx < 0) return content;
  const links =
    `\n<p class="hmi-occurrence-downloads">Full occurrence data: ` +
    `<a href="/static/data/occurrence/${slug}.rows.json">JSON</a> \xb7 ` +
    `<a href="/static/data/occurrence/${slug}.csv">CSV</a></p>`;
  return content.slice(0, idx) + links + content.slice(idx);
}

// ─── main per-file processing ─────────────────────────────────────────────────

/**
 * Process a single ingredient markdown file.
 * Returns an object with change flags and row count info.
 */
function processFile(filepath, dryRun) {
  let content = fs.readFileSync(filepath, 'utf8');
  const slug = slugFromFile(filepath);

  if (!content.includes('ingredient_presentation: rice-shared-v1')) {
    return { applicable: false };
  }

  let changed = false;
  const result = { applicable: true, slug, changed: false, rowsBefore: 0, rowsAfter: 0, shrunk: false };

  // 1. Remove empty "No study" sections.
  const after1 = removeNoStudySections(content);
  if (after1 !== content) { content = after1; changed = true; }

  // 2. Replace boilerplate paragraph.
  const after2 = replaceBoilerplate(content);
  if (after2 !== content) { content = after2; changed = true; }

  // 3. Row extraction for large pages (skipped if already shrunk).
  const rowCount = countOccurrenceRows(content);
  result.rowsBefore = rowCount;

  if (rowCount > ROW_THRESHOLD && !content.includes('data-shrunk-occurrence="1"')) {
    const { modifiedContent, groups } = extractAndRemoveRows(content);
    content = modifiedContent;

    if (!dryRun) {
      fs.mkdirSync(STATIC_DIR, { recursive: true });
      const rowsJson = JSON.stringify({ version: 1, groups });
      fs.writeFileSync(path.join(STATIC_DIR, `${slug}.rows.json`), rowsJson, 'utf8');
      const csv = buildCsv(groups);
      fs.writeFileSync(path.join(STATIC_DIR, `${slug}.csv`), csv, 'utf8');
    }

    content = addRowsSrcToExplorer(content, slug, rowCount);
    content = addDownloadLinks(content, slug);
    result.shrunk = true;
    changed = true;
  }

  result.rowsAfter = countOccurrenceRows(content);
  result.changed = changed;

  if (changed && !dryRun) {
    fs.writeFileSync(filepath, content, 'utf8');
  }

  return result;
}

// ─── entry point ──────────────────────────────────────────────────────────────

function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const targetArgs = args.filter(a => !a.startsWith('--'));

  let files;
  if (targetArgs.length > 0) {
    files = targetArgs.map(a => path.resolve(a));
  } else {
    files = fs.readdirSync(WIKI_DIR)
      .filter(f => f.endsWith('.md'))
      .map(f => path.join(WIKI_DIR, f));
  }

  let processed = 0, changed = 0, shrunk = 0, errors = 0;
  const summary = [];

  for (const filepath of files) {
    try {
      const r = processFile(filepath, dryRun);
      if (!r.applicable) continue;
      processed++;
      if (r.changed) changed++;
      if (r.shrunk) {
        shrunk++;
        summary.push(`  ${r.slug}: ${r.rowsBefore} rows externalized`);
      }
    } catch (err) {
      console.error(`Error processing ${filepath}: ${err.stack}`);
      errors++;
    }
  }

  if (summary.length) {
    console.log('Shrunk pages (rows externalized):');
    for (const line of summary) console.log(line);
  }
  console.log(
    `\nProcessed ${processed} pages, ${changed} changed` +
    ` (${shrunk} externalized), ${errors} errors` +
    (dryRun ? ' [DRY RUN]' : '')
  );
  if (errors > 0) process.exitCode = 1;
}

main();
