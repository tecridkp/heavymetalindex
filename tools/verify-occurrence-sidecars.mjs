#!/usr/bin/env node
/**
 * tools/verify-occurrence-sidecars.mjs
 *
 * Verifies that every ingredient page carrying data-shrunk-occurrence="2" has
 * consistent, well-formed sidecar files in quartz/static/data/occurrence/.
 *
 * Checks performed for each shrunk page:
 *   - rows.json exists, version===1, groups array present
 *   - data-rows-count attribute matches total row count inside rows.json
 *   - baselines.json exists, version===2, baselines and dots objects present
 *   - rice: each data-explorer-chunk div with data-src has a matching chunk JSON
 *     file that is version===1 and has a details object
 *
 * Usage:
 *   node tools/verify-occurrence-sidecars.mjs            # all shrunk pages
 *   node tools/verify-occurrence-sidecars.mjs wiki/ingredients/fish.md
 *
 * Exit code 1 if any check fails.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WIKI_DIR = path.resolve(__dirname, '../wiki/ingredients');
const STATIC_DIR = path.resolve(__dirname, '../quartz/static/data/occurrence');

function getAttr(html, name) {
  const m = new RegExp(`\\b${name}="([^"]*)"`, 'i').exec(html);
  return m ? m[1] : null;
}

function countRowsInSidecar(data) {
  let total = 0;
  for (const group of data.groups) {
    for (const form of group.forms) {
      let p = 0;
      while ((p = form.rows_html.indexOf('data-occurrence-row', p)) >= 0) { total++; p++; }
    }
  }
  return total;
}

function checkFile(filepath) {
  const content = fs.readFileSync(filepath, 'utf8');
  const errors = [];
  const slug = path.basename(filepath, '.md');

  if (!content.includes('data-shrunk-occurrence="2"')) return { slug, skipped: true };

  // ── rows.json (only when data-rows-src is present) ────────────────────────
  // Pages with fewer than ROW_THRESHOLD rows get the v2 marker but no rows
  // sidecar; the absence of data-rows-src is normal for those pages.
  const rowsSrcMatch = /data-rows-src="([^"]+)"/.exec(content);
  const rowsCountMatch = /data-rows-count="([^"]+)"/.exec(content);
  const declaredCount = rowsCountMatch ? parseInt(rowsCountMatch[1]) : null;

  if (rowsSrcMatch) {
    const rowsFile = path.join(STATIC_DIR, `${slug}.rows.json`);
    if (!fs.existsSync(rowsFile)) {
      errors.push(`rows.json missing: ${rowsFile}`);
    } else {
      let rowsData;
      try { rowsData = JSON.parse(fs.readFileSync(rowsFile, 'utf8')); }
      catch (e) { errors.push(`rows.json parse error: ${e.message}`); }
      if (rowsData) {
        if (rowsData.version !== 1) errors.push(`rows.json version expected 1, got ${rowsData.version}`);
        if (!Array.isArray(rowsData.groups)) errors.push('rows.json missing groups array');
        if (rowsData.version === 1 && Array.isArray(rowsData.groups) && declaredCount !== null) {
          const actual = countRowsInSidecar(rowsData);
          if (actual !== declaredCount) {
            errors.push(`rows.json row count mismatch: data-rows-count=${declaredCount} but sidecar has ${actual}`);
          }
        }
      }
    }
  }

  // ── baselines.json (only when data-baselines-src is present) ──────────────
  // Pages with no baseline blocks or dot plots have no baselines sidecar and
  // no data-baselines-src attribute; that is normal and not an error.
  const baselinesSrcMatch = /data-baselines-src="([^"]+)"/.exec(content);
  if (baselinesSrcMatch) {
    const baselinesFile = path.join(STATIC_DIR, `${slug}.baselines.json`);
    if (!fs.existsSync(baselinesFile)) {
      errors.push(`baselines.json missing: ${baselinesFile}`);
    } else {
      let bData;
      try { bData = JSON.parse(fs.readFileSync(baselinesFile, 'utf8')); }
      catch (e) { errors.push(`baselines.json parse error: ${e.message}`); }
      if (bData) {
        if (bData.version !== 2) errors.push(`baselines.json version expected 2, got ${bData.version}`);
        if (typeof bData.baselines !== 'object' || Array.isArray(bData.baselines))
          errors.push('baselines.json missing baselines object');
        if (typeof bData.dots !== 'object' || Array.isArray(bData.dots))
          errors.push('baselines.json missing dots object');
      }
    }
  }

  // ── rice chunk JSONs ───────────────────────────────────────────────────────
  if (slug === 'rice') {
    const chunkSrcRe = /data-explorer-chunk="(\d+)"[^>]*data-src="([^"]+)"/g;
    let m;
    while ((m = chunkSrcRe.exec(content)) !== null) {
      const chunkIdx = m[1];
      const dataSrc = m[2];
      // data-src is /static/data/occurrence/rice.chunk-k.json
      const chunkFileName = path.basename(dataSrc);
      const chunkFile = path.join(STATIC_DIR, chunkFileName);
      if (!fs.existsSync(chunkFile)) {
        errors.push(`chunk JSON missing: ${chunkFile} (chunk ${chunkIdx})`);
      } else {
        let cData;
        try { cData = JSON.parse(fs.readFileSync(chunkFile, 'utf8')); }
        catch (e) { errors.push(`chunk-${chunkIdx}.json parse error: ${e.message}`); }
        if (cData) {
          if (cData.version !== 1) errors.push(`chunk-${chunkIdx}.json version expected 1, got ${cData.version}`);
          if (!cData.details) errors.push(`chunk-${chunkIdx}.json missing details object`);
        }
      }
    }
    // Verify no inline script payloads remain (they should all have been externalized)
    const inlineChunkRe = /<div[^>]+data-explorer-chunk="[^"]*"(?![^>]*data-src=)[^>]*>/g;
    while ((m = inlineChunkRe.exec(content)) !== null) {
      // Check if this div has a script child (should have been removed)
      const divStart = m.index + m[0].length;
      const afterDiv = content.slice(divStart, divStart + 200);
      if (afterDiv.includes('<script')) {
        errors.push(`chunk at offset ${m.index} still has inline script payload`);
      }
    }
  }

  return { slug, skipped: false, errors };
}

function main() {
  const args = process.argv.slice(2).filter(a => !a.startsWith('--'));
  let files;
  if (args.length > 0) {
    files = args.map(a => path.resolve(a));
  } else {
    files = fs.readdirSync(WIKI_DIR)
      .filter(f => f.endsWith('.md'))
      .map(f => path.join(WIKI_DIR, f));
  }

  let checked = 0, skipped = 0, failed = 0;
  for (const filepath of files) {
    let result;
    try {
      result = checkFile(filepath);
    } catch (err) {
      console.error(`Error reading ${filepath}: ${err.message}`);
      failed++;
      continue;
    }
    if (result.skipped) { skipped++; continue; }
    checked++;
    if (result.errors.length > 0) {
      console.error(`FAIL ${result.slug}:`);
      for (const e of result.errors) console.error(`  - ${e}`);
      failed++;
    } else {
      console.log(`OK   ${result.slug}`);
    }
  }

  console.log(`\nChecked ${checked} shrunk pages, ${skipped} skipped (not shrunk), ${failed} failed`);
  if (failed > 0) process.exitCode = 1;
}

main();
