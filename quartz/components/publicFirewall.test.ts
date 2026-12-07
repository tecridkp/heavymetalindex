// One-way editorial firewall (Karen, 7 Dec 2026): public heavymetalindex.com
// pages never link to HMTc (heavymetalcertified.com, heavymetaltested.com) or
// VLE (vle.exchange). Those links live only inside IndexPro, the signed-in app.
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..")
const FORBIDDEN = /heavymetalcertified\.com|heavymetaltested\.com|vle\.exchange/i
// Internal records kept out of the public build (see ignorePatterns in quartz.config.ts).
const INTERNAL = new Set(["briefings", "queries", "lint", "batch-reports", "private", "templates", "raw", "log.md"])

function walk(dir: string, out: string[] = []) {
  for (const name of fs.readdirSync(dir)) {
    if (dir === path.join(ROOT, "wiki") && INTERNAL.has(name)) continue
    const full = path.join(dir, name)
    const st = fs.statSync(full)
    if (st.isDirectory()) walk(full, out)
    else if (/\.(md|json|txt|html)$/.test(name)) out.push(full)
  }
  return out
}

test("shared layout components never name or link HMTc or VLE", () => {
  for (const f of ["quartz/components/NextStep.tsx", "quartz/components/nextStepLinks.ts", "quartz/components/Footer.tsx", "quartz.layout.ts"]) {
    const src = fs.readFileSync(path.join(ROOT, f), "utf8")
    // The firewall note in NextStep.tsx names the rule in words, never a domain.
    assert.doesNotMatch(src, FORBIDDEN, `${f} must not reference an HMTc or VLE domain`)
  }
})

test("the Next step block carries no TECRID, certification or VLE call to action", () => {
  const src = fs.readFileSync(path.join(ROOT, "quartz/components/NextStep.tsx"), "utf8")
  const markup = src.slice(src.indexOf("return ("))
  assert.doesNotMatch(markup, /tecrid\.com|certified lots|Open VLE|Test a lot/i)
})

test("public wiki content has no link or domain for HMTc or VLE", () => {
  const hits: string[] = []
  for (const f of walk(path.join(ROOT, "wiki"))) {
    const text = fs.readFileSync(f, "utf8")
    if (FORBIDDEN.test(text)) hits.push(path.relative(ROOT, f))
  }
  assert.deepEqual(hits, [])
})
