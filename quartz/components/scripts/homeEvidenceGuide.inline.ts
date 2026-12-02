import { GuidePath, distanceAt, follow, point, type Cue, type Point } from "../../util/evidenceGuideMotion"

type Rect = { left: number; top: number; bottom: number; width: number; height: number }
type Stop = { p: Point; rect: Rect; kind: "rim" | "number" | "link" | "heading"; owner: HTMLElement }
type Row = { stops: Stop[]; center: number }
const xy = (p: Point) => p.x.toFixed(1) + " " + p.y.toFixed(1)

function measureRoute(home: HTMLElement, search: HTMLElement) {
  const box = home.getBoundingClientRect()
  const viewport = document.documentElement.clientHeight
  const pageTop = box.top + window.scrollY
  const rect = (el: Element): Rect => {
    const r = el.getBoundingClientRect()
    return { left: r.left - box.left, top: r.top - box.top, bottom: r.bottom - box.top, width: r.width, height: r.height }
  }
  const rail = Math.max(8, Math.min(20, box.width * .026))
  const rows: Row[] = []
  function heading(selector: string) {
    const owner = home.querySelector<HTMLElement>(selector)
    if (!owner) return
    const r = rect(owner), p = point(Math.max(rail, r.left - 13), r.top + Math.min(r.height * .5, 23))
    rows.push({ stops: [{ p, rect: r, kind: "heading", owner }], center: p.y })
  }
  function cards(selector: string) {
    let row: Row | undefined
    let previous: Rect | undefined
    for (const card of home.querySelectorAll<HTMLElement>(selector)) {
      const r = rect(card)
      const seats = Array.from(card.querySelectorAll<HTMLElement>(".hmi-guide-seat"))
      if (!seats.length) continue
      const center = seats.length > 1 ? (r.top + r.bottom) / 2 : r.top
      if (!previous || !row || r.left < previous.left + 2 || r.top >= previous.bottom - 1) {
        row = { stops: [], center }
        rows.push(row)
      }
      for (const seat of seats) {
        const s = rect(seat)
        const kind = seat.classList.contains("hmi-guide-rim") ? "rim" : seat.classList.contains("hmi-guide-number") ? "number" : "link"
        row.stops.push({ p: point(s.left + s.width / 2, s.top + s.height / 2), rect: r,
          kind, owner: kind === "link" ? seat.parentElement! : card })
      }
      previous = r
    }
  }

  cards(".hmi-v3-workflow-step")
  heading("#hmi-home-start-title")
  cards(".hmi-browse-box")
  heading("#hmi-reference-title")
  cards(".hmi-v3-registry")
  heading(".hmi-home-metals-head h2")
  heading(".hmi-v3-faq h2")
  const field = rect(search)
  const start = point(Math.min(box.width - 9, field.left + field.width + Math.min(64, box.width * .037)), field.top + field.height / 2)
  const path = new GuidePath(start)
  const cues: Cue[] = [{ scroll: 1, distance: 0 }]
  const contacts: { distance: number; owner: HTMLElement }[] = []
  const beneath = home.querySelector(".hmi-v3-coverage-summary")
  const intro = rect(home.querySelector(".hmi-v3-workflow-head")!)
  const clear = Math.max(start.y + 32, beneath ? rect(beneath).bottom + 28 : start.y + 96)
  path.through(point(start.x, clear), point(start.x - 26, clear + 30),
    point(rail, Math.max(clear + 52, intro.top - 38)), point(rail, intro.bottom + 5))
  let previous: Stop | undefined
  for (const [i, row] of rows.entries()) {
    const distances: number[] = []
    for (const [j, stop] of row.stops.entries()) {
      const { p, kind, rect: r } = stop
      const above = p.y - 23
      const gutter = Math.max(rail, r.left - 10)
      if (kind === "link") {
        // Skim the inside margin. The measurement chart and question remain clear.
        const lane = r.left + 8
        path.curve(point(path.end.x - 8, path.end.y - 12), point(lane, path.end.y - 17), point(lane, path.end.y + 14))
        path.through(point(lane, p.y - 20))
        path.curve(point(lane, p.y - 9), point(p.x - 9, p.y), p)
      } else if (j > 0 && (kind === "rim" || kind === "number") && previous?.kind === kind) {
        const dx = p.x - path.end.x
        const rise = kind === "number" ? 65 : Math.min(49, Math.max(12, Math.abs(dx) * .17))
        const shoulder = kind === "number" ? .045 : .23
        path.curve(point(path.end.x + dx * shoulder, path.end.y - rise), point(p.x - dx * shoulder, p.y - rise), p)
      } else {
        if (previous?.kind === "link") {
          const old = previous.rect, side = old.left + 8
          const bottom = kind === "heading" ? Math.max(...rows[i - 1].stops.map(s => s.rect.bottom)) : old.bottom
          const under = bottom + 22
          path.curve(point(path.end.x - 7, path.end.y - 12), point(side, path.end.y - 16), point(side, path.end.y + 12))
          path.through(point(side, under), point(kind === "heading" ? rail : gutter, under))
        } else if (previous?.kind === "rim" || previous?.kind === "number") {
          const old = previous.rect, side = Math.max(rail, old.left - 10)
          path.curve(point(path.end.x - 6, path.end.y - 14), point(side, path.end.y - 21), point(side, path.end.y + 6))
          path.through(point(side, old.bottom + 12), point(kind === "heading" ? rail : gutter, old.bottom + 12))
        } else if (previous?.kind === "heading") {
          path.through(point(rail, previous.p.y + 18))
        }
        if (kind === "heading") {
          path.through(point(rail, p.y - 18), p)
        } else {
          path.through(point(gutter, above))
          path.curve(point(gutter, above - 12), point(p.x - 7, p.y - 3), p)
        }
      }
      distances.push(path.end.distance)
      if (kind !== "heading") contacts.push({ distance: path.end.distance, owner: stop.owner })
      previous = stop
    }

    // Share the visible reading interval between cards on a row. At a mobile
    // wrap each new row gets its own interval in document order.
    const center = pageTop + row.center - viewport * .51
    const before = rows[i - 1], after = rows[i + 1]
    const space = row.stops.some(s => s.kind === "link") ? viewport * .35 : viewport * .235
    const left = before ? Math.min(space, (row.center - before.center) * .45) : space
    const right = after ? Math.min(space, (after.center - row.center) * .45) : space
    const first = distances[0], total = distances[distances.length - 1] - first
    for (const distance of distances) {
      const at = total > 0 ? center - left + (left + right) * (distance - first) / total : center
      cues.push({ scroll: Math.max(cues[cues.length - 1].scroll + 1, at), distance })
    }
  }
  return { path, cues, contacts, width: box.width, height: Math.ceil(path.end.y + 38) }
}

function mountGuide(home: HTMLElement) {
  const search = home.querySelector<HTMLElement>(".hmi-v3-hero-search")
  if (!search || !home.querySelector(".hmi-v3-workflow-head") || !home.querySelector(".hmi-guide-seat")) return
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  svg.setAttribute("class", "hmi-evidence-guide")
  svg.setAttribute("aria-hidden", "true")
  svg.setAttribute("focusable", "false")
  svg.innerHTML = '<path class="hmi-guide-shadow"/><path class="hmi-guide-silk"/><path class="hmi-guide-tip"/><circle class="hmi-guide-nib" r="5"/>'
  home.append(svg)
  const [shadow, silk, tip] = svg.querySelectorAll("path")
  const nib = svg.querySelector("circle")!
  const mast = document.querySelector<HTMLElement>(".hmi-topnav-shell")
  const motion = matchMedia("(prefers-reduced-motion: reduce)")
  const events = new AbortController()
  let route: ReturnType<typeof measureRoute>
  let frame = 0, last = 0, position = 0, velocity = 0, direction = 1
  let dirty = true, settled = true
  let lit: HTMLElement | undefined

  function highlight(owner?: HTMLElement) {
    if (owner === lit) return
    lit?.removeAttribute("data-guide-current")
    owner?.setAttribute("data-guide-current", "")
    lit = owner
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(paint) }
  function reflow() { dirty = true; schedule() }
  function paint(now: number) {
    frame = 0
    const scroll = Math.max(0, window.scrollY)
    const reset = dirty
    if (dirty) {
      home.style.setProperty("--hmi-masthead-height", (mast?.offsetHeight ?? 0) + "px")
      route = measureRoute(home, search!)
      svg.setAttribute("viewBox", [0, 0, route.width, route.height].join(" "))
      svg.style.height = route.height + "px"
      dirty = false
    }
    const { path, cues, contacts } = route
    const target = distanceAt(cues, scroll)
    const opacity = motion.matches ? 0 : Math.min(1, Math.max(0, (scroll - 1) / 32),
      Math.max(0, 1 - (scroll - cues[cues.length - 1].scroll) / 100))
    svg.style.opacity = String(opacity)
    if (reset || !opacity) {
      position = target
      velocity = 0
      highlight()
    }
    if (!opacity) { settled = true; return }
    const dt = settled ? 1 / 60 : Math.min(.09, Math.max(0, (now - last) / 1000))
    last = now
    const prev = position
    const spring = follow(position, velocity, target, dt)
    position = spring.position
    velocity = spring.velocity
    if (Math.abs(position - target) < .12 && Math.abs(velocity) < .9) {
      position = target
      velocity = 0
    }
    if (Math.abs(velocity) > 8) direction = Math.sign(velocity)
    const p = path.at(position)
    // Taper the visible length with velocity. On reversal the trace contracts
    // as the nib slows, then grows into the new direction of travel.
    const tail = Math.min(165, Math.abs(velocity) * .13, direction > 0 ? position : path.end.distance - position)
    const start = position - direction * tail
    const steps = Math.max(1, Math.ceil(tail / 4))
    const points = Array.from({ length: steps + 1 }, (_, i) => xy(path.at(start + (position - start) * i / steps)))
    const stroke = "M" + points.join("L")
    shadow.setAttribute("d", stroke)
    silk.setAttribute("d", stroke)
    tip.setAttribute("d", "M" + points.slice(-Math.max(2, Math.ceil(steps * .31))).join("L"))
    nib.setAttribute("transform", "translate(" + xy(p) + ")")
    const crossed = contacts.filter(c => c.distance >= Math.min(position, prev) && c.distance <= Math.max(position, prev))
    const closest = contacts.find(c => Math.abs(c.distance - position) < 24)
    highlight(closest?.owner ?? (position < prev ? crossed[0] : crossed.at(-1))?.owner)
    settled = position === target && velocity === 0
    if (!settled) schedule()
  }

  home.dataset.evidenceGuide = ""
  const observer = new ResizeObserver(reflow)
  for (const el of [home, ...home.querySelectorAll(":scope > section, .hmi-v3-workflow-step, .hmi-browse-box, .hmi-v3-registry")]) observer.observe(el)
  if (mast) observer.observe(mast)
  window.addEventListener("scroll", schedule, { passive: true, signal: events.signal })
  window.addEventListener("resize", reflow, { signal: events.signal })
  window.addEventListener("pageshow", reflow, { signal: events.signal })
  motion.addEventListener("change", reflow, { signal: events.signal })
  document.fonts?.addEventListener("loadingdone", reflow, { signal: events.signal })
  paint(performance.now())
  return () => {
    events.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
    highlight()
    delete home.dataset.evidenceGuide
    home.style.removeProperty("--hmi-masthead-height")
    svg.remove()
  }
}

let guideHome: HTMLElement | null = null
let disposeGuide: (() => void) | undefined
document.addEventListener("prenav", () => {
  disposeGuide?.()
  disposeGuide = undefined
  guideHome = null
})
function syncGuide() {
  const next = document.body.querySelector<HTMLElement>(".hmi-v3-home")
  if (guideHome === next) return
  disposeGuide?.()
  guideHome = next
  disposeGuide = next ? mountGuide(next) : undefined
}
document.addEventListener("nav", syncGuide)
queueMicrotask(syncGuide)
