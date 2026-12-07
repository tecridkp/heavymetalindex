#!/usr/bin/env node
/**
 * tools/shrink-occurrence-tables.mjs  v2
 *
 * Shrinks heavy ingredient pages so they render under 2 MB HTML for Googlebot
 * (goal under 1 MB).  Eligible pages: ingredient_presentation: rice-shared-v1
 * and ingredients/rice (explicitly).
 *
 * Version marker: data-shrunk-occurrence="2" means all passes have been applied.
 * Pages already carrying "2" are skipped (fully idempotent).
 * Pages carrying "1" (from job-1) have rows already done; only passes (a-d) run.
 *
 * Changes applied to every eligible page:
 *   1. Remove empty "How metals reach ..." sections (placeholder sentence only).
 *   2. Replace the per-page method boilerplate paragraph with a short
 *      sentence + link to /methodology.
 *
 * Changes applied to pages with more than ROW_THRESHOLD occurrence rows
 * (skipped when data-shrunk-occurrence is already set):
 *   3. Extract <tr data-occurrence-row> to static JSON and CSV
 *      (quartz/static/data/occurrence/{slug}.rows.json and {slug}.csv).
 *   4. Add data-rows-src, data-rows-count attributes to the explorer div.
 *   5. Add a visible download link paragraph before the source-legend comment.
 *
 * New passes applied to all shrunk pages (skipped if already applied):
 *   (a) Extract <details data-baseline-fallback> blocks to
 *       {slug}.baselines.json (id -> html); update download paragraph.
 *   (b) Strip long aria-controls id lists from button.hmi-form-toggle and
 *       button[data-toggle-analyte]; replace with data-aria-controls-stripped
 *       so the JS can recompute them after rows load.
 *   (c) Extract <span class="hmi-form-dot"> from hmi-form-strip divs into
 *       the baselines sidecar; keep hmi-form-rule, hmi-form-band and ticks.
 *   (d) Add data-baselines-src attribute to explorer div.
 *
 * Rice-specific pass (ingredients/rice only):
 *   (e) Extract inline base64 chunk scripts to per-chunk JSON files
 *       ({slug}.chunk-{k}.json) and add data-src to chunk divs so the
 *       browser fetches details on demand while evidence stays inline
 *       for the postbuild rice-assets step.
 *
 * Usage:
 *   node tools/shrink-occurrence-tables.mjs            # all eligible pages
 *   node tools/shrink-occurrence-tables.mjs --dry-run  # report only, no writes
 *   node tools/shrink-occurrence-tables.mjs wiki/ingredients/mushrooms.md
 */

import fs from 'node:fs';
import path from 'node:path';
import { Buffer } from 'node:buffer';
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

export function slugFromFile(filepath) {
  return path.basename(filepath, '.md');
}

/** Extract value of a named attribute from an HTML open tag string. */
function getAttr(tag, name) {
  const m = new RegExp(`\\b${name}="([^"]*)"`, 'i').exec(tag);
  return m ? m[1] : '';
}

/** Count how many <tr data-occurrence-row ...> elements appear in content. */
export function countOccurrenceRows(content) {
  let n = 0;
  let pos = 0;
  while ((pos = content.indexOf('data-occurrence-row', pos)) >= 0) { n++; pos++; }
  return n;
}

// ─── pass 1: remove empty no-study sections ───────────────────────────────────

function removeNoStudySections(content) {
  const pattern =
    /\n+<a id="sources-and-contamination-pathways"><\/a>\n## How metals reach [^\n]+\n[\s\S]*?No study in the library compared [^\n]+ from contaminated and ordinary settings, so the routes by which metals reach it are not measured here\.\n+/g;
  return content.replace(pattern, '\n\n');
}

// ─── pass 2: replace boilerplate paragraph ────────────────────────────────────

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

// ─── pass 3: extract occurrence rows ──────────────────────────────────────────

export function extractAndRemoveRows(content) {
  let currentAnalyte = null;
  const analyteGroups = new Map();
  const orderedAnalytes = [];
  const removals = [];

  let pos = 0;
  while (pos < content.length) {
    const ch = content[pos];
    if (ch !== '<') { pos++; continue; }

    if (content.startsWith('<tbody', pos)) {
      const tagEnd = content.indexOf('>', pos);
      if (tagEnd > 0) {
        const tag = content.slice(pos, tagEnd + 1);
        if (tag.includes('data-analyte-group=')) {
          currentAnalyte = getAttr(tag, 'data-analyte-group');
          if (!analyteGroups.has(currentAnalyte)) {
            analyteGroups.set(currentAnalyte, { analyte: currentAnalyte, forms: new Map() });
            orderedAnalytes.push(currentAnalyte);
          }
        }
      }
      pos++;
      continue;
    }

    if (content.startsWith('</tbody>', pos)) {
      currentAnalyte = null;
      pos++;
      continue;
    }

    if (content.startsWith('<tr ', pos) && currentAnalyte !== null) {
      const tagEnd = content.indexOf('>', pos);
      if (tagEnd > 0) {
        const tag = content.slice(pos, tagEnd + 1);
        if (tag.includes('data-occurrence-row')) {
          const closePos = content.indexOf('</tr>', tagEnd);
          if (closePos >= 0) {
            const rowEnd = closePos + 5;
            const rowHtml = content.slice(pos, rowEnd);
            const form = getAttr(tag, 'data-form');
            const group = analyteGroups.get(currentAnalyte);
            if (!group.forms.has(form)) group.forms.set(form, []);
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

  let modifiedContent = content;
  for (let i = removals.length - 1; i >= 0; i--) {
    const { start, end } = removals[i];
    modifiedContent = modifiedContent.slice(0, start) + modifiedContent.slice(end);
  }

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

/** Add data-rows-src and data-rows-count attributes to the explorer div. */
function addRowsSrcToExplorer(content, slug, rowCount) {
  const marker = '<div class="hmi-analyte-explorer"';
  const divStart = content.indexOf(marker);
  if (divStart < 0) return content;
  const tagEnd = content.indexOf('>', divStart);
  if (tagEnd < 0) return content;
  const insert =
    ` data-rows-src="/static/data/occurrence/${slug}.rows.json"` +
    ` data-rows-count="${rowCount}"`;
  return content.slice(0, tagEnd) + insert + content.slice(tagEnd);
}

/**
 * Add a download links paragraph before <!-- BEGIN: hmi-source-legend -->.
 * Includes rows JSON, CSV, and baselines JSON links.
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
    `<a href="/static/data/occurrence/${slug}.csv">CSV</a> \xb7 ` +
    `<a href="/static/data/occurrence/${slug}.baselines.json">Baselines JSON</a></p>`;
  return content.slice(0, idx) + links + content.slice(idx);
}

/**
 * Ensure the baselines link is in the existing download paragraph.
 * Used for v1 pages that already have the paragraph but no baselines link.
 */
function ensureBaselinesLink(content, slug) {
  const baselines_link = `<a href="/static/data/occurrence/${slug}.baselines.json">Baselines JSON</a>`;
  if (!content.includes('class="hmi-occurrence-downloads"')) return content;
  if (content.includes(baselines_link)) return content;
  const csvLinkEnd = `<a href="/static/data/occurrence/${slug}.csv">CSV</a></p>`;
  if (!content.includes(csvLinkEnd)) return content;
  return content.replace(
    csvLinkEnd,
    `<a href="/static/data/occurrence/${slug}.csv">CSV</a> \xb7 ${baselines_link}</p>`
  );
}

// ─── pass (a): extract baseline fallback details ──────────────────────────────

/**
 * Extract all <details data-baseline-fallback id="..."> blocks.
 * Returns modifiedContent with blocks removed and a Map of id -> full html.
 * The blocks are removed entirely; JS re-injects them from the sidecar.
 */
export function extractAndRemoveBaselines(content) {
  const baselines = new Map();
  const removals = [];
  let pos = 0;

  while (pos < content.length) {
    if (content[pos] !== '<') { pos++; continue; }

    // Look for <details with data-baseline-fallback
    if (!content.startsWith('<details', pos) ||
        (content[pos + 8] !== ' ' && content[pos + 8] !== '>')) {
      pos++;
      continue;
    }

    const tagEnd = content.indexOf('>', pos);
    if (tagEnd < 0) { pos++; continue; }
    const openTag = content.slice(pos, tagEnd + 1);
    if (!openTag.includes('data-baseline-fallback')) { pos++; continue; }

    const idMatch = /\bid="([^"]+)"/.exec(openTag);
    const id = idMatch ? idMatch[1] : `baseline-${removals.length}`;

    // Find the matching </details> tracking depth
    let depth = 1;
    let scanPos = tagEnd + 1;
    let found = false;
    while (scanPos < content.length && depth > 0) {
      if (content.startsWith('<details', scanPos) &&
          (content[scanPos + 8] === ' ' || content[scanPos + 8] === '>')) {
        depth++;
        scanPos += 9;
      } else if (content.startsWith('</details>', scanPos)) {
        depth--;
        if (depth === 0) {
          const end = scanPos + '</details>'.length;
          baselines.set(id, content.slice(pos, end));
          removals.push({ start: pos, end });
          pos = end;
          found = true;
          break;
        }
        scanPos += 10;
      } else {
        scanPos++;
      }
    }
    if (!found) pos++;
  }

  let modifiedContent = content;
  for (let i = removals.length - 1; i >= 0; i--) {
    const { start, end } = removals[i];
    modifiedContent = modifiedContent.slice(0, start) + modifiedContent.slice(end);
  }

  return { modifiedContent, baselines };
}

// ─── pass (b): strip aria-controls ───────────────────────────────────────────

/**
 * Strip aria-controls="..." from button.hmi-form-toggle and
 * button[data-toggle-analyte], replacing with data-aria-controls-stripped.
 * The JS restores them after rows are injected.
 */
export function stripAriaControlsFromButtons(content) {
  const removals = [];
  let pos = 0;

  while (pos < content.length) {
    if (content[pos] !== '<') { pos++; continue; }
    if (!content.startsWith('<button ', pos)) { pos++; continue; }

    // Find end of this button opening tag
    let tagEnd = pos + 1;
    while (tagEnd < content.length && content[tagEnd] !== '>') tagEnd++;
    if (tagEnd >= content.length) { pos++; continue; }

    const tag = content.slice(pos, tagEnd + 1);
    const isFormToggle = tag.includes('hmi-form-toggle');
    const isAnalyteToggle = tag.includes('data-toggle-analyte');

    if (isFormToggle || isAnalyteToggle) {
      const ariaMatch = /\s+aria-controls="[^"]*"/.exec(tag);
      if (ariaMatch) {
        const start = pos + ariaMatch.index;
        const end = start + ariaMatch[0].length;
        removals.push({ start, end });
      }
    }

    pos = tagEnd + 1;
  }

  let result = content;
  for (let i = removals.length - 1; i >= 0; i--) {
    const { start, end } = removals[i];
    result = result.slice(0, start) + ' data-aria-controls-stripped' + result.slice(end);
  }

  return result;
}

// ─── pass (c): extract dot plots ─────────────────────────────────────────────

/**
 * Extract <span class="hmi-form-dot ..."> elements from hmi-form-strip divs.
 * Keeps hmi-form-rule, hmi-form-band and hmi-form-ticks in HTML.
 * Returns modifiedContent and dots: Map<"analyte||form", dotsHtml>.
 */
export function extractAndRemoveDots(content) {
  const dots = new Map();
  const removals = [];

  let currentAnalyte = null;
  let currentForm = null;
  let pos = 0;

  while (pos < content.length) {
    const ch = content[pos];
    if (ch !== '<') { pos++; continue; }

    // <tbody data-analyte-group="...">
    if (content.startsWith('<tbody', pos)) {
      const tagEnd = content.indexOf('>', pos);
      if (tagEnd > 0) {
        const tag = content.slice(pos, tagEnd + 1);
        const m = /data-analyte-group="([^"]*)"/.exec(tag);
        if (m) currentAnalyte = m[1];
      }
      pos += 6;
      continue;
    }

    // </tbody>
    if (content.startsWith('</tbody>', pos)) {
      currentAnalyte = null;
      currentForm = null;
      pos += 8;
      continue;
    }

    // <tr class="hmi-form-group" data-form-group="..."> - track current form
    if (content.startsWith('<tr ', pos)) {
      const tagEnd = content.indexOf('>', pos);
      if (tagEnd > 0) {
        const tag = content.slice(pos, tagEnd + 1);
        if (tag.includes('hmi-form-group')) {
          const m = /data-form-group="([^"]*)"/.exec(tag);
          if (m) currentForm = m[1];
        } else if (!tag.includes('data-form-group')) {
          // A non-form-group tr row - reset current form context
          currentForm = null;
        }
      }
      pos++;
      continue;
    }

    // <span class="hmi-form-dot ..."> - dots to extract
    if (content.startsWith('<span ', pos) && currentAnalyte && currentForm) {
      const tagEnd = content.indexOf('>', pos);
      if (tagEnd > 0) {
        const openTag = content.slice(pos, tagEnd + 1);
        if (openTag.includes('hmi-form-dot')) {
          // Dot spans are always empty: <span ...></span>
          const closePos = content.indexOf('</span>', tagEnd + 1);
          if (closePos >= 0) {
            const end = closePos + '</span>'.length;
            const html = content.slice(pos, end);
            const key = `${currentAnalyte}||${currentForm}`;
            dots.set(key, (dots.get(key) || '') + html);
            removals.push({ start: pos, end });
            pos = end;
            continue;
          }
        }
      }
    }

    pos++;
  }

  let modifiedContent = content;
  for (let i = removals.length - 1; i >= 0; i--) {
    const { start, end } = removals[i];
    modifiedContent = modifiedContent.slice(0, start) + modifiedContent.slice(end);
  }

  return { modifiedContent, dots };
}

// ─── pass (d): update explorer div attributes ─────────────────────────────────

/** Add data-baselines-src attribute to the explorer div opening tag. */
function addBaselinesSrcToExplorer(content, slug) {
  if (content.includes('data-baselines-src=')) return content;
  const marker = '<div class="hmi-analyte-explorer"';
  const divStart = content.indexOf(marker);
  if (divStart < 0) return content;
  const tagEnd = content.indexOf('>', divStart);
  if (tagEnd < 0) return content;
  const insert = ` data-baselines-src="/static/data/occurrence/${slug}.baselines.json"`;
  return content.slice(0, tagEnd) + insert + content.slice(tagEnd);
}

// ─── pass (e): rice chunk script externalization ──────────────────────────────

/**
 * For rice: extract the base64 script payload from each data-explorer-chunk div,
 * write to {slug}.chunk-{k}.json ({version:1, details:Packed}), and add
 * data-src to the chunk div so the JS can fetch details on demand.
 * Evidence children stay inline so postbuild-rice-assets.mjs can read them.
 */
export function extractAndRemoveRiceChunks(content, dryRun, slug) {
  const changes = [];
  let chunkCount = 0;
  let pos = 0;

  while (pos < content.length) {
    if (content[pos] !== '<') { pos++; continue; }
    if (!content.startsWith('<div ', pos)) { pos++; continue; }

    const tagEnd = content.indexOf('>', pos);
    if (tagEnd < 0) { pos++; continue; }
    const openTag = content.slice(pos, tagEnd + 1);

    if (!openTag.includes('data-explorer-chunk=')) { pos++; continue; }
    // Already externalized
    if (openTag.includes('data-src=')) { pos++; continue; }

    const chunkIdxMatch = /data-explorer-chunk="(\d+)"/.exec(openTag);
    if (!chunkIdxMatch) { pos++; continue; }
    const chunkIdx = parseInt(chunkIdxMatch[1]);

    const divOpenStart = pos;
    const divOpenEnd = tagEnd + 1;

    // Find the script element immediately inside this div
    let scanPos = divOpenEnd;
    // Skip any whitespace chars
    while (scanPos < content.length && content[scanPos] <= ' ') scanPos++;
    if (!content.startsWith('<script', scanPos) || scanPos > divOpenEnd + 20) {
      pos++;
      continue;
    }

    const scriptStart = scanPos;
    const scriptTagEnd = content.indexOf('>', scriptStart);
    if (scriptTagEnd < 0) { pos++; continue; }

    const scriptContentStart = scriptTagEnd + 1;
    const scriptClosePos = content.indexOf('</script>', scriptContentStart);
    if (scriptClosePos < 0) { pos++; continue; }

    const base64Content = content.slice(scriptContentStart, scriptClosePos);

    // Decode and validate the payload
    let decoded;
    try {
      decoded = JSON.parse(Buffer.from(base64Content, 'base64').toString('utf8'));
      if (!decoded || decoded.version !== 1 || !Array.isArray(decoded.parts)) {
        throw new Error('Invalid payload structure');
      }
    } catch (err) {
      console.warn(`Rice chunk ${chunkIdx}: failed to decode - ${err.message}`);
      pos++;
      continue;
    }

    if (!dryRun) {
      fs.mkdirSync(STATIC_DIR, { recursive: true });
      const chunkJson = JSON.stringify({ version: 1, details: decoded });
      fs.writeFileSync(
        path.join(STATIC_DIR, `${slug}.chunk-${chunkIdx}.json`),
        chunkJson,
        'utf8'
      );
    }

    const scriptFullEnd = scriptClosePos + '</script>'.length;

    // Replace the div opening tag to add data-src
    changes.push({
      type: 'replace',
      start: divOpenStart,
      end: divOpenEnd,
      newContent: `<div hidden data-explorer-chunk="${chunkIdx}" data-src="/static/data/occurrence/${slug}.chunk-${chunkIdx}.json">`,
    });
    // Remove the script element from inside the div
    changes.push({
      type: 'remove',
      start: scriptStart,
      end: scriptFullEnd,
    });

    chunkCount++;
    pos = scriptFullEnd;
  }

  if (changes.length === 0) return { modifiedContent: content, chunkCount: 0 };

  // Apply all changes in reverse order of position (highest first)
  const sortedChanges = [...changes].sort((a, b) => b.start - a.start);
  let result = content;
  for (const change of sortedChanges) {
    if (change.type === 'remove') {
      result = result.slice(0, change.start) + result.slice(change.end);
    } else {
      result = result.slice(0, change.start) + change.newContent + result.slice(change.end);
    }
  }

  return { modifiedContent: result, chunkCount };
}

// ─── version marker ────────────────────────────────────────────────────────────

/**
 * Set data-shrunk-occurrence="2" on the explorer div.
 * Replaces "1" if present; adds "2" if neither is present.
 */
function setV2Marker(content) {
  if (content.includes('data-shrunk-occurrence="2"')) return content;
  if (content.includes('data-shrunk-occurrence="1"')) {
    return content.replace('data-shrunk-occurrence="1"', 'data-shrunk-occurrence="2"');
  }
  // Add fresh marker to explorer div
  const marker = '<div class="hmi-analyte-explorer"';
  const divStart = content.indexOf(marker);
  if (divStart < 0) return content;
  const tagEnd = content.indexOf('>', divStart);
  if (tagEnd < 0) return content;
  return content.slice(0, tagEnd) + ' data-shrunk-occurrence="2"' + content.slice(tagEnd);
}

// ─── main per-file processing ─────────────────────────────────────────────────

export function processFile(filepath, dryRun) {
  let content = fs.readFileSync(filepath, 'utf8');
  const slug = slugFromFile(filepath);

  // Eligibility: rice-shared-v1 pages or the rice ingredient explicitly
  const eligible =
    content.includes('ingredient_presentation: rice-shared-v1') || slug === 'rice';
  if (!eligible) return { applicable: false };

  // Already fully processed (v2)
  if (content.includes('data-shrunk-occurrence="2"')) {
    return { applicable: true, slug, changed: false, skipped: true };
  }

  // v1 pages (from job 1) already have rows done; skip pass 3
  const isV1 = content.includes('data-shrunk-occurrence="1"');

  let changed = false;
  const result = {
    applicable: true,
    slug,
    changed: false,
    rowsBefore: 0,
    rowsAfter: 0,
    shrunk: false,
    baselineCount: 0,
    dotCount: 0,
    chunkCount: 0,
    skipped: false,
  };

  // Pass 1: Remove empty "No study" sections (idempotent by text match)
  const after1 = removeNoStudySections(content);
  if (after1 !== content) { content = after1; changed = true; }

  // Pass 2: Replace boilerplate paragraph (idempotent by text match)
  const after2 = replaceBoilerplate(content);
  if (after2 !== content) { content = after2; changed = true; }

  // Pass 3: Extract occurrence rows (skipped for v1 pages)
  const rowCount = countOccurrenceRows(content);
  result.rowsBefore = rowCount;

  if (!isV1 && rowCount > ROW_THRESHOLD) {
    const { modifiedContent, groups } = extractAndRemoveRows(content);
    content = modifiedContent;

    if (!dryRun) {
      fs.mkdirSync(STATIC_DIR, { recursive: true });
      fs.writeFileSync(path.join(STATIC_DIR, `${slug}.rows.json`), JSON.stringify({ version: 1, groups }), 'utf8');
      fs.writeFileSync(path.join(STATIC_DIR, `${slug}.csv`), buildCsv(groups), 'utf8');
    }

    content = addRowsSrcToExplorer(content, slug, rowCount);
    content = addDownloadLinks(content, slug);
    result.shrunk = true;
    changed = true;
  } else if (isV1) {
    // Ensure baselines link appears in the existing download paragraph
    const afterLink = ensureBaselinesLink(content, slug);
    if (afterLink !== content) { content = afterLink; changed = true; }
  }

  // Pass (a): Extract baseline fallback details blocks
  const { modifiedContent: afterBaselines, baselines } = extractAndRemoveBaselines(content);
  if (afterBaselines !== content) {
    content = afterBaselines;
    result.baselineCount = baselines.size;
    changed = true;
  }

  // Pass (c): Extract dot plots from hmi-form-strip
  const { modifiedContent: afterDots, dots } = extractAndRemoveDots(content);
  if (afterDots !== content) {
    content = afterDots;
    result.dotCount = countDots(dots);
    changed = true;
  }

  // Pass (b): Strip long aria-controls lists from toggle buttons
  const afterAria = stripAriaControlsFromButtons(content);
  if (afterAria !== content) { content = afterAria; changed = true; }

  // Write baselines sidecar if any content was extracted
  if ((baselines.size > 0 || dots.size > 0) && !dryRun) {
    fs.mkdirSync(STATIC_DIR, { recursive: true });
    const baselinesJson = JSON.stringify({
      version: 2,
      baselines: Object.fromEntries(baselines),
      dots: Object.fromEntries(dots),
    });
    fs.writeFileSync(path.join(STATIC_DIR, `${slug}.baselines.json`), baselinesJson, 'utf8');
  }

  // Pass (d): Add data-baselines-src attribute
  if (baselines.size > 0 || dots.size > 0) {
    const afterAttr = addBaselinesSrcToExplorer(content, slug);
    if (afterAttr !== content) { content = afterAttr; changed = true; }
  }

  // Pass (e): Rice chunk script externalization
  if (slug === 'rice') {
    const { modifiedContent: afterChunks, chunkCount } = extractAndRemoveRiceChunks(content, dryRun, slug);
    if (afterChunks !== content) {
      content = afterChunks;
      result.chunkCount = chunkCount;
      changed = true;
    }
  }

  // Set v2 marker (replaces v1 if present, or adds fresh)
  const afterMarker = setV2Marker(content);
  if (afterMarker !== content) { content = afterMarker; changed = true; }

  result.rowsAfter = countOccurrenceRows(content);
  result.changed = changed;

  if (changed && !dryRun) {
    fs.writeFileSync(filepath, content, 'utf8');
  }

  return result;
}

/** Count total dot spans across all dot map entries. */
function countDots(dots) {
  let total = 0;
  for (const html of dots.values()) {
    let p = 0;
    while ((p = html.indexOf('hmi-form-dot', p)) >= 0) { total++; p++; }
  }
  return total;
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
      if (r.skipped) continue;
      processed++;
      if (r.changed) {
        changed++;
        const parts = [];
        if (r.shrunk) parts.push(`${r.rowsBefore} rows`);
        if (r.baselineCount) parts.push(`${r.baselineCount} baselines`);
        if (r.dotCount) parts.push(`${r.dotCount} dots`);
        if (r.chunkCount) parts.push(`${r.chunkCount} chunks`);
        if (parts.length) summary.push(`  ${r.slug}: ${parts.join(', ')} externalized`);
        if (r.shrunk) shrunk++;
      }
    } catch (err) {
      console.error(`Error processing ${filepath}: ${err.stack}`);
      errors++;
    }
  }

  if (summary.length) {
    console.log('Updated pages:');
    for (const line of summary) console.log(line);
  }
  console.log(
    `\nProcessed ${processed} pages, ${changed} changed` +
    ` (${shrunk} newly externalized), ${errors} errors` +
    (dryRun ? ' [DRY RUN]' : '')
  );
  if (errors > 0) process.exitCode = 1;
}

main();
