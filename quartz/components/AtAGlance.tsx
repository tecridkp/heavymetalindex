// "At a glance": the first thing on an ingredient page. For each metal of
// concern it draws the typical measured level (median dot, middle-half bar)
// from the HMI pooled references already published in the page's occurrence
// drawer, with vertical markers for verified EU and FDA limits that apply to
// the same food and basis. Data: data/at-a-glance/ingredients.json, built by
// tools/at-a-glance/build-at-a-glance.mjs. Nothing here is computed from
// another food; pages without eligible measurements say so plainly.
import fs from "node:fs"
import path from "node:path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/atAGlance.scss"

type Stat = { text: string; lo: number; hi: number; censored?: boolean; bounded?: boolean }
type Limit = { id: string; value: number; jurisdiction: string; label?: string; page?: string | null; url?: string | null; position: string }
type Row = {
  label: string
  basis: string
  basisLabel: string
  scope: string
  unit: string
  q1: Stat
  median: Stat
  q3: Stat
  units: number
  families: number
  sources: { slug: string; title: string }[]
  limits: Limit[]
  offBasisLimits: { jurisdiction: string; label?: string; value: number }[]
}
type Analyte = { analyte: string; name: string; rows: Row[] }
type Page = { name: string; status: "chart" | "no-data"; reason?: string; verdict?: string; anyLimit?: boolean; analytes?: Analyte[] }
type Store = { pages: Record<string, Page> }

const cache: Record<string, Store> = {}
export function loadGlance(file: string): Store {
  if (!cache[file]) {
    const p = path.join(process.cwd(), "data/at-a-glance", file)
    cache[file] = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : { pages: {} }
  }
  return cache[file]
}

const fmt = (n: number) => {
  if (n >= 1000) return Math.round(n).toLocaleString("en-US")
  if (n >= 100) return String(Math.round(n))
  if (n >= 10) return String(Math.round(n * 10) / 10)
  return String(Math.round(n * 100) / 100)
}
// Censored ("≤47") and bounded ("22 to 28.5") statistics are intervals, not
// points. They are labelled and drawn as intervals so the chart never implies
// which side of a limit an unresolved median sits on.
const isInterval = (s: Stat) => Boolean(s.censored || s.bounded)
const lowOf = (s: Stat) => (s.censored ? 0 : s.lo)
const show = (s: Stat) => s.text
const showShort = (s: Stat) => s.text
const RELATION: Record<string, string> = {
  "well-below": "median below this limit",
  below: "median below this limit",
  "upper-reaches": "median below this limit; top quarter reaches it",
  "median-above": "median at or above this limit",
  "most-above": "most results at or above this limit",
}
function relationText(l: Limit, unit: string) {
  if (l.position === "undetermined") return `the available data don't establish whether the median is below ${fmt(l.value)} ${unit}`
  return RELATION[l.position] ?? ""
}
// A limit more than this many times the upper quartile would flatten the bar
// into a sliver; it is listed under the bar instead of drawn.
const OFF_SCALE = 20

function limitText(l: { jurisdiction: string; label?: string; value: number }, unit: string) {
  return `${l.jurisdiction}${l.label ? `, ${l.label}` : ""}: ${fmt(l.value)} ${unit}`
}

// Rows for one metal share one axis, so a cooked-rice bar is never drawn
// larger than an uncooked-grain bar just because its own range is smaller.
export function groupScale(rows: Row[]): number {
  const top = Math.max(...rows.map((r) => Math.max(r.q3.hi, r.median.hi)), 0.0001)
  const drawn = rows.flatMap((r) => r.limits.filter((l) => l.value <= top * OFF_SCALE).map((l) => l.value))
  return Math.max(top, ...drawn) * 1.12
}

function RowChart({ row, name, max }: { row: Row; name: string; max: number }) {
  const drawn = row.limits.filter((l) => l.value <= max)
  const off = row.limits.filter((l) => l.value > max)
  const pct = (v: number) => `${Math.max(0, Math.min(100, (v / max) * 100)).toFixed(2)}%`
  const q1 = row.q1.censored ? 0 : row.q1.lo
  const q3 = row.q3.hi
  const medInterval = isInterval(row.median)
  const median = row.median.hi
  const sorted = [...drawn].sort((a, b) => a.value - b.value)
  const placed = sorted.map((l, i) => ({ l, low: i > 0 && (l.value - sorted[i - 1].value) / max < 0.22 && i % 2 === 1 }))
  const aria =
    `${name} in ${row.label}, ${row.basisLabel}: median ${row.median.text} ${row.unit}, middle half of results ${row.q1.text} to ${row.q3.text} ${row.unit}` +
    (row.limits.length
      ? `. Limits: ${row.limits.map((l) => `${limitText(l, row.unit)} (${relationText(l, row.unit)})`).join("; ")}.`
      : ". No limit marker for this food and basis.")
  const label = row.basis === "dry" ? `${row.label} (dry weight)` : row.label
  return (
    <div class="hmi-glance-row">
      <div class="hmi-glance-row-label">
        <span class="hmi-glance-form">{label}</span>
        <span class="hmi-glance-count">
          {row.units} results · {row.families || row.sources.length} source {(row.families || row.sources.length) === 1 ? "group" : "groups"}
        </span>
      </div>
      <div class={`hmi-glance-bar${placed.some((p) => p.low) ? " has-low-labels" : ""}`} role="img" aria-label={aria}>
        <span class="hmi-glance-track" aria-hidden="true"></span>
        <span
          class="hmi-glance-iqr"
          aria-hidden="true"
          style={`left:${pct(q1)};width:calc(${pct(q3)} - ${pct(q1)})`}
        ></span>
        {medInterval ? (
          <span
            class="hmi-glance-dot-range"
            aria-hidden="true"
            style={`left:${pct(lowOf(row.median))};width:calc(${pct(median)} - ${pct(lowOf(row.median))})`}
          ></span>
        ) : (
          <span class="hmi-glance-dot" aria-hidden="true" style={`left:${pct(median)}`}></span>
        )}
        {placed.map(({ l, low }) => (
          <span class={`hmi-glance-limit${low ? " is-low" : ""}`} aria-hidden="true" style={`left:${pct(l.value)}`}>
            <span class="hmi-glance-limit-label">
              {l.jurisdiction} {fmt(l.value)}
            </span>
          </span>
        ))}
      </div>
      <div class="hmi-glance-figure">
        <span class="hmi-glance-median">
          {medInterval && "median "}
          <strong>{show(row.median)}</strong> {row.unit}
        </span>
        <span class="hmi-glance-range">
          middle half {showShort(row.q1)} to {showShort(row.q3)}
        </span>
      </div>
      {(off.length > 0 || (row.offBasisLimits.length > 0 && row.limits.length === 0)) && (
        <p class="hmi-glance-row-meta">
          {off.length > 0 && <>Limits far above this range are listed in the table, not drawn. </>}
          {row.offBasisLimits.length > 0 && row.limits.length === 0 && (
            <>Limits apply to the food as sold, so none is drawn on this {row.basisLabel} row.</>
          )}
        </p>
      )}
    </div>
  )
}

export function GlanceBlock({ page, slug, occurrenceAnchor }: { page: Page; slug: string; occurrenceAnchor?: string }) {
  const id = `hmi-glance-${slug.replace(/[^a-z0-9-]/gi, "-")}`
  if (page.status !== "chart" || !page.analytes?.length) {
    return (
      <section class="hmi-glance hmi-glance-empty" aria-labelledby={`${id}-label`} data-hmi-glance="no-data">
        <div class="hmi-glance-label" id={`${id}-label`}>
          At a glance
        </div>
        <p class="hmi-glance-verdict">Not enough measured data yet.</p>
        <p class="hmi-glance-note">
          {page.reason ?? "No food-specific occurrence references have been extracted for this page yet."} We do not
          fill this gap with values from other foods. The evidence below shows what has been reported so far.
        </p>
      </section>
    )
  }
  return (
    <section class="hmi-glance" aria-labelledby={`${id}-label`} data-hmi-glance="chart">
      <div class="hmi-glance-label" id={`${id}-label`}>
        At a glance
      </div>
      <p class="hmi-glance-verdict">{page.verdict}</p>
      <div class="hmi-glance-metals">
        {page.analytes.map((a) => (
          <div class="hmi-glance-metal">
            <p class="hmi-glance-metal-name">{a.name}</p>
            {a.rows.map((r) => (
              <RowChart row={r} name={a.name} max={groupScale(a.rows)} />
            ))}
          </div>
        ))}
      </div>
      <div class="hmi-glance-legend" aria-hidden="true">
        <span>
          <i class="hmi-glance-key-dot"></i>Median
        </span>
        <span>
          <i class="hmi-glance-key-iqr"></i>Middle half of results
        </span>
        <span>
          <i class="hmi-glance-key-limit"></i>Regulatory limit
        </span>
        {page.analytes.some((a) => a.rows.some((r) => isInterval(r.median))) && (
          <span>
            <i class="hmi-glance-key-range"></i>Median range, where results fall below detection
          </span>
        )}
      </div>
      <details class="hmi-glance-table">
        <summary>Show as a table, with sources</summary>
        <div class="hmi-glance-table-wrap">
          <table>
            <caption class="hmi-sr-only">Typical measured levels and applicable limits for {page.name}</caption>
            <thead>
              <tr>
                <th scope="col">Metal</th>
                <th scope="col">Food form and basis</th>
                <th scope="col">Lower quarter</th>
                <th scope="col">Median</th>
                <th scope="col">Upper quarter</th>
                <th scope="col">Limits</th>
                <th scope="col">Sources</th>
              </tr>
            </thead>
            <tbody>
              {page.analytes.flatMap((a) =>
                a.rows.map((r) => (
                  <tr>
                    <th scope="row">{a.name}</th>
                    <td>
                      {r.label}, {r.basisLabel} ({r.unit})
                    </td>
                    <td>{r.q1.text}</td>
                    <td>{r.median.text}</td>
                    <td>{r.q3.text}</td>
                    <td>
                      {r.limits.length
                        ? r.limits.map((l) => `${limitText(l, r.unit)} (${relationText(l, r.unit)})`).join("; ")
                        : "None drawn"}
                    </td>
                    <td>
                      {r.sources.slice(0, 4).map((s, i) => (
                        <>
                          {i > 0 && "; "}
                          <a href={`/sources/${s.slug}`} data-no-cite-meta>
                            {s.title}
                          </a>
                        </>
                      ))}
                      {r.sources.length > 4 && <> and {r.sources.length - 4} more</>}
                    </td>
                  </tr>
                )),
              )}
            </tbody>
          </table>
        </div>
      </details>
      <p class="hmi-glance-note">
        Each bar is the HMI pooled reference for that food form and basis, built only from measurements on this page.
        Results stay on their own basis: dry-weight and cooked values are never converted or compared with limits for the
        food as sold. A typical level is not a safety or compliance judgment for any single lot.{" "}
        {occurrenceAnchor && <a href={`#${occurrenceAnchor}`}>See every finding</a>}
      </p>
    </section>
  )
}

export default (() => {
  const AtAGlance: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const slug = String(fileData.slug ?? "")
    if (!slug.startsWith("ingredients/")) return null
    const fm = fileData.frontmatter as Record<string, unknown> | undefined
    if (fm?.type !== "ingredient" || fm?.redirect_target) return null
    const key = slug.slice("ingredients/".length)
    const page = loadGlance("ingredients.json").pages[key]
    if (!page) return null
    return <GlanceBlock page={page} slug={key} occurrenceAnchor={`hmi-occurrence-${key}`} />
  }
  AtAGlance.css = style
  return AtAGlance
}) satisfies QuartzComponentConstructor
