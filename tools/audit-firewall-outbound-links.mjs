#!/usr/bin/env node
// One-way firewall guard: Heavy Metal Index pages must never link to the
// certification, exchange or lab sites (HMTc, VLE, TECRID).
//
//   node tools/audit-firewall-outbound-links.mjs --source   (prebuild) scans wiki markdown, quartz components, quartz layout and config, and the design-sync copy
//   node tools/audit-firewall-outbound-links.mjs --public   (postbuild) scans built HTML in public/
//
// Exit 1 when any scanned file carries a link to a firewall domain. The baseline of known offenders
// (data/evidence/firewall-outbound-links.baseline.json) was drained to zero on 2026-12-15 and is closed:
// the guard also fails if that file lists any file. Nothing may be added to it to silence a finding;
// fix the link at the generator or template instead.
//
// This guard is not a read-only audit that Vercel may skip: tools/build/pipeline.mjs marks both steps
// "always", so they run on Vercel builds (prebuild --source, postbuild --public) and in CI.

import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

export const FIREWALL_HOST = /(?:^|\.)(?:heavymetalcertified\.[a-z]+|heavymetaltested\.[a-z]+|tecrid\.[a-z]+|vle\.exchange)$/i
const URL_LITERAL = /(?:https?:)?\/\/([a-z0-9][a-z0-9.-]*\.[a-z]{2,})(?=[\/?#"'\s)<>\]]|$)/gi

/** @param {string} text @returns {string[]} firewall hosts linked in text */
export function firewallHits(text) {
  const hits = new Set()
  for (const m of String(text).matchAll(URL_LITERAL)) {
    if (FIREWALL_HOST.test(m[1])) hits.add(m[1].toLowerCase())
  }
  return [...hits]
}

function walk(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name.startsWith(".git")) continue
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, exts, out)
    else if (exts.some(x => e.name.endsWith(x))) out.push(p)
  }
  return out
}

const rel = (root, p) => path.relative(root, p).split(path.sep).join("/")

export function scanSource(root) {
  const files = [
    ...walk(path.join(root, "wiki"), [".md"]),
    ...walk(path.join(root, "quartz", "components"), [".tsx", ".ts"]),
    ...walk(path.join(root, ".design-sync", "hmi-ds", "src"), [".tsx", ".ts"]),
    ...["quartz.layout.ts", "quartz.config.ts"].map(f => path.join(root, f)).filter(f => fs.existsSync(f)),
  ]
  const found = {}
  for (const f of files) {
    const hits = firewallHits(fs.readFileSync(f, "utf8"))
    if (hits.length) found[rel(root, f)] = hits
  }
  return found
}

// public/products/x.html or public/products/x/index.html -> wiki/products/x.md
export function publicToWiki(publicRel) {
  return "wiki/" + publicRel.replace(/\/index\.html$/, "").replace(/\.html$/, "") + ".md"
}

export function scanPublic(root, dir = "public") {
  const base = path.join(root, dir)
  const found = {}
  for (const f of walk(base, [".html"])) {
    const hits = firewallHits(fs.readFileSync(f, "utf8"))
    if (hits.length) found[rel(base, f)] = hits
  }
  return found
}

export function evaluate(found, baselineFiles, mapKey = k => k) {
  const allowed = new Set(baselineFiles)
  const violations = Object.entries(found).filter(([k]) => !allowed.has(mapKey(k)))
  const stale = [...allowed].filter(f => !Object.keys(found).some(k => mapKey(k) === f))
  return { violations, stale }
}

function main() {
  const root = process.cwd()
  const args = process.argv.slice(2)
  const baselinePath = path.join(root, "data", "evidence", "firewall-outbound-links.baseline.json")
  const baseline = fs.existsSync(baselinePath) ? JSON.parse(fs.readFileSync(baselinePath, "utf8")).files : []
  if (baseline.length) {
    console.error("FAIL " + baselinePath + " lists " + baseline.length + " file(s). The baseline is closed and must stay empty; remove the links instead.")
    process.exit(1)
  }
  const isPublic = args.includes("--public")
  const found = isPublic ? scanPublic(root, args.find(a => a.startsWith("--dir="))?.slice(6) || "public") : scanSource(root)
  const { violations } = evaluate(found, baseline, isPublic ? publicToWiki : k => k)
  console.log("firewall outbound links (" + (isPublic ? "built HTML" : "source") + "): " + Object.keys(found).length + " files link out, " + violations.length + " violations")
  if (violations.length) {
    for (const [f, h] of violations.slice(0, 50)) console.error("FAIL " + f + " links to " + h.join(", "))
    console.error("Heavy Metal Index must never link to HMTc, VLE or TECRID. Remove the link at the template or generator.")
    process.exit(1)
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main()
