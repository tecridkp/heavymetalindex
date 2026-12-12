#!/usr/bin/env node
// Postbuild: render the Index's own scholarly pages to clean PDFs at
// public/<type>/<slug>.pdf, in the "Content Page PDF v2" design, and let
// Head.tsx / the page chrome point at them.
//
// Which pages are eligible lives in tools/pdf/pdf-catalog.mjs (shared with
// tools/build-pdf-headers.mjs, which gives every one of these PDFs its
// descriptive download filename and cite-as header in vercel.json). The heavy
// lifting (design, fonts, parsing, XMP/PRISM metadata) lives in tools/pdf/.
// It is pure JS (react-pdf plus pdf-lib, no headless browser), so it runs on
// the deploy builder.

import { mkdirSync } from "node:fs"
import { join } from "node:path"
import { renderScholarlyPdf } from "./pdf/scholarly-pdf.mjs"
import { CONFIGS, eligiblePdfPages } from "./pdf/pdf-catalog.mjs"

async function main() {
  const counts = new Map(CONFIGS.map((c) => [c.pathSeg, { n: 0, eligible: 0 }]))
  for (const cfg of CONFIGS) mkdirSync(cfg.out, { recursive: true })
  for (const { cfg, slug, fm, body } of eligiblePdfPages()) {
    const c = counts.get(cfg.pathSeg)
    c.eligible++
    try {
      await renderScholarlyPdf({ fm, body, outPath: join(cfg.out, slug + ".pdf"), cfg: { ...cfg, slug } })
      c.n++
    } catch (err) {
      console.error("scholarly-pdf: failed on " + cfg.src + "/" + slug + ".md:", err.message)
    }
  }
  for (const [seg, c] of counts) console.log("scholarly-pdf: rendered " + c.n + "/" + c.eligible + " " + seg + " PDFs")
}

main()
