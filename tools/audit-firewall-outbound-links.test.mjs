import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import { firewallHits, evaluate, publicToWiki, scanSource } from "./audit-firewall-outbound-links.mjs"

test("flags firewall hosts, subdomains and markdown links, not HMI or look-alikes", () => {
  assert.deepEqual(firewallHits('<a href="https://heavymetalcertified.com/x">'), ["heavymetalcertified.com"])
  assert.deepEqual(firewallHits("[t](https://www.tecrid.com/a)"), ["www.tecrid.com"])
  assert.deepEqual(firewallHits('href="//vle.exchange"'), ["vle.exchange"])
  assert.deepEqual(firewallHits('<a href="https://heavymetalindex.com/errata">'), [])
  assert.deepEqual(firewallHits("see nottecrid.com.example.org"), [])
  assert.deepEqual(firewallHits("Heavy Metal Tested and Certified"), [])
})

test("only baselined files may link out", () => {
  const r = evaluate({ "wiki/products/a.md": ["x"], "wiki/new.md": ["y"] }, ["wiki/products/a.md", "wiki/gone.md"])
  assert.deepEqual(r.violations.map(v => v[0]), ["wiki/new.md"])
  assert.deepEqual(r.stale, ["wiki/gone.md"])
})

test("built page paths map to wiki sources", () => {
  assert.equal(publicToWiki("products/a.html"), "wiki/products/a.md")
  assert.equal(publicToWiki("products/a/index.html"), "wiki/products/a.md")
})

test("the baseline is closed at zero and no source file links to a firewall domain", () => {
  const baseline = JSON.parse(fs.readFileSync("data/evidence/firewall-outbound-links.baseline.json", "utf8"))
  assert.deepEqual(baseline.files, [])
  assert.deepEqual(scanSource(process.cwd()), {})
})
