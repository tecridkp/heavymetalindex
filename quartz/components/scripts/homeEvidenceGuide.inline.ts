// The curve is measured against the actual search field, cards and headings.
// Scrolling reveals the same cubic curve that positions the marker at its tip.
type Point = { x: number; y: number }
type Leg = { from: Point; c1: Point; c2: Point; to: Point; begin: number; end: number }
type Station = { point: Point; at: number; card?: HTMLElement; paper?: boolean }

const point = (x: number, y: number): Point => ({ x, y })
const coords = (p: Point) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`
const mix = (a: Point, b: Point, t: number) => point(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)
const curve = (a: Point, b: Point, end: Point) => `C${coords(a)} ${coords(b)} ${coords(end)}`

function mountGuide(home: HTMLElement) {
  const search = home.querySelector<HTMLElement>(".hmi-v3-hero-search")
  const summary = home.querySelector<HTMLElement>(".hmi-v3-coverage-summary")
  const heading = home.querySelector<HTMLElement>(".hmi-v3-workflow-head")
  const cards = Array.from(home.querySelectorAll<HTMLElement>(".hmi-v3-workflow-step"))
  const chapters = Array.from(home.querySelectorAll<HTMLElement>(
    "#hmi-home-start-title, .hmi-home-metals-head h2, .hmi-v3-faq h2",
  ))
  if (!search || !heading || !summary || cards.length !== 3 || !chapters.length) return

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg")
  svg.setAttribute("class", "hmi-evidence-guide")
  svg.setAttribute("aria-hidden", "true")
  svg.setAttribute("focusable", "false")
  svg.innerHTML = `<defs><linearGradient id="hmi-guide-ink" gradientUnits="userSpaceOnUse" x1="0" x2="0">
    <stop stop-color="#f6ce78"/><stop offset="1" stop-color="#a48362"/>
  </linearGradient></defs>
  <path class="hmi-guide-trace"/><g class="hmi-guide-stations"/>
  <g class="hmi-guide-marker"><circle class="hmi-guide-pulse" r="13"/><circle class="hmi-guide-nib" r="7.5"/></g>`
  home.append(svg)
  const ink = svg.querySelector("linearGradient")!
  const trace = svg.querySelector("path")!
  const stationsLayer = svg.querySelector<SVGGElement>(".hmi-guide-stations")!
  const marker = svg.querySelector<SVGGElement>(".hmi-guide-marker")!
  const halo = svg.querySelector<SVGCircleElement>(".hmi-guide-pulse")!
  const masthead = document.querySelector<HTMLElement>(".hmi-topnav-shell")
  const reduced = matchMedia("(prefers-reduced-motion: reduce)")
  const events = new AbortController()

  let legs: Leg[] = []
  let stations: Station[] = []
  let stationMarks: SVGCircleElement[] = []
  let staticTrace = ""
  let frame = 0
  let dirty = true
  let lit = -2
  let ripple: Animation | undefined

  function measure() {
    // At zoom or a mobile breakpoint the masthead may occupy a different height.
    home.style.setProperty("--hmi-masthead-height", `${masthead?.offsetHeight ?? 0}px`)
    const box = home.getBoundingClientRect()
    const absoluteTop = box.top + window.scrollY
    const bounds = (el: Element) => {
      const r = el.getBoundingClientRect()
      return { x: r.left - box.left, y: r.top - box.top, w: r.width, h: r.height, bottom: r.bottom - box.top }
    }
    const field = bounds(search!)
    const intro = bounds(heading!)
    const [question, finding, source] = cards.map(bounds)
    const stacked = Math.abs(question.x - finding.x) < 8
    const height = document.documentElement.clientHeight
    const when = (p: Point, fraction: number) => absoluteTop + p.y - height * fraction
    const origin = point(
      Math.min(box.width - 15, field.x + field.w + Math.min(box.width * 0.07, 104)),
      field.y + field.h * 0.52,
    )
    const sockets = [question, finding, source].map((r) =>
      stacked ? point(r.x - 13, r.y + 32) : point(r.x + r.w * 0.5, r.y - 16))
    const [q, f, s] = sockets
    const legStart = point(stacked ? Math.max(12, Math.min(q.x - 8, intro.x - 14)) : Math.min(q.x, intro.x - 32), intro.y - 22)

    legs = []
    stations = []
    let cursor = origin
    let time = 3
    function travel(to: Point, c1: Point, c2: Point, arrival: number) {
      const end = Math.max(time + 1, arrival)
      legs.push({ from: cursor, c1, c2, to, begin: time, end })
      cursor = to
      time = end
    }
    function dock(card?: HTMLElement, paper = false) {
      stations.push({ point: cursor, at: time, card, paper })
      time += Math.min(42, height * 0.05)
    }

    const firstArrival = Math.max(160, when(q, stacked ? 0.64 : 0.77))
    const clearOfCopy = Math.max(origin.y + 40, bounds(summary!).bottom + 32)
    if (stacked) {
      const belowSearch = point(origin.x, clearOfCopy)
      travel(belowSearch, origin, belowSearch, firstArrival * 0.22)
    }
    travel(legStart, point(origin.x, Math.max(clearOfCopy, cursor.y + 22)), point(legStart.x, legStart.y - 75), firstArrival * 0.68)
    travel(q, point(legStart.x, intro.bottom), point(stacked ? legStart.x : q.x - 30, q.y - 34), firstArrival)
    dock(cards[0])
    const betweenCards = legs.length
    for (const [index, to] of [f, s].entries()) {
      if (stacked) {
        const rise = (to.y - cursor.y) * 0.32
        travel(to, point(cursor.x - 7, cursor.y + rise), point(to.x - 7, to.y - rise), when(to, 0.51))
      } else {
        const span = to.x - cursor.x
        const crest = Math.max(intro.bottom + 18, Math.min(cursor.y, to.y) - span * 0.29)
        travel(to, point(cursor.x + span * 0.29, crest), point(to.x - span * 0.29, crest), when(to, index ? 0.30 : 0.53))
      }
      dock(cards[index + 1])
    }
    staticTrace = `M${coords(q)}` + legs.slice(betweenCards).map(l => curve(l.c1, l.c2, l.to)).join("")

    // Turn outside the last card, then hand the reader to the index in the margin.
    const paper = chapters.map(bounds)
    const rail = Math.max(10, Math.min(...paper.map(r => r.x)) - 18)
    if (!stacked) {
      const edge = Math.min(box.width - 14, source.x + source.w + 22)
      const outside = point(edge, source.y + source.h * 0.35)
      travel(outside, point(s.x + source.w * 0.45, s.y - 26), point(edge, s.y - 10), when(outside, 0.34))
      const under = point(edge - 48, Math.max(question.bottom, finding.bottom, source.bottom) + 32)
      travel(under, point(edge, outside.y + 48), point(edge + 1, under.y - 16), when(under, 0.38))
    }
    for (const [index, r] of paper.entries()) {
      const target = point(Math.max(10, r.x - 15), r.y + r.h * 0.52)
      const gap = target.y - cursor.y
      const firstBend = stacked || cursor.x < box.width / 2 ? rail : cursor.x - box.width * 0.19
      travel(target, point(firstBend, cursor.y + gap * 0.32), point(rail, target.y - gap * 0.26), when(target, 0.48))
      dock(undefined, true)
      if (index === paper.length - 1) break
      // Stay outside subsequent text even when the next section has a wider measure.
      const margin = point(rail, target.y + Math.min(55, r.h + 12))
      travel(margin, point(target.x, target.y + 16), point(rail, margin.y - 12), when(margin, 0.48))
    }
    const extent = Math.ceil(legs[legs.length - 1].to.y + 25)
    svg.style.height = `${extent}px`
    svg.setAttribute("viewBox", `0 0 ${box.width} ${extent}`)
    ink.setAttribute("y1", String(source.bottom))
    ink.setAttribute("y2", String(paper[0].y - 10))
    stationMarks = stations.map(({ point: p, paper: onPaper }) => {
      const dot = document.createElementNS(svg.namespaceURI!, "circle") as SVGCircleElement
      dot.setAttribute("class", onPaper ? "hmi-guide-station on-paper" : "hmi-guide-station")
      dot.setAttribute("cx", String(p.x))
      dot.setAttribute("cy", String(p.y))
      dot.setAttribute("r", onPaper ? "3" : "4.1")
      return dot
    })
    stationsLayer.replaceChildren(...stationMarks)
    home.dataset.evidenceGuide = ""
  }

  function paint() {
    frame = 0
    if (dirty) { dirty = false; measure() }
    const scroll = Math.max(0, window.scrollY)
    const quiet = reduced.matches
    const visible = quiet ? 1 : Math.min(1, Math.max(0, (scroll - 2) / 22))
    svg.style.opacity = String(visible)
    marker.style.display = quiet ? "none" : ""
    let tip = legs[0].from
    let d = `M${coords(tip)}`
    if (quiet) {
      d = staticTrace
    } else {
      for (const leg of legs) {
        if (scroll <= leg.begin) break
        if (scroll >= leg.end) {
          d += curve(leg.c1, leg.c2, leg.to)
          tip = leg.to
          continue
        }
        // Split the current cubic at the scroll position (de Casteljau).
        const t = (scroll - leg.begin) / (leg.end - leg.begin)
        const a = mix(leg.from, leg.c1, t)
        const b = mix(leg.c1, leg.c2, t)
        const c = mix(leg.c2, leg.to, t)
        const ab = mix(a, b, t)
        tip = mix(ab, mix(b, c, t), t)
        d += curve(a, ab, tip)
        break
      }
    }
    trace.setAttribute("d", d)
    marker.setAttribute("transform", `translate(${coords(tip)})`)
    let current = -1
    stations.forEach((station, i) => {
      const reached = scroll >= station.at
      if (reached) current = i
      stationMarks[i].style.display = (quiet ? !!station.card : reached) ? "" : "none"
    })
    if (!visible || quiet) current = -2
    if (current !== lit) {
      cards.forEach((card, i) => card.toggleAttribute("data-guide-current", i === current))
      ripple?.cancel()
      if (visible && !quiet) {
        ripple = halo.animate(
          [{ opacity: 0.8, transform: "scale(0.55)" }, { opacity: 0, transform: "scale(1.3)" }],
          { duration: 1050, iterations: 2, easing: "ease-out" },
        )
      }
      lit = current
    }
  }

  function schedule() { if (!frame) frame = requestAnimationFrame(paint) }
  function reflow() { dirty = true; schedule() }
  const observer = new ResizeObserver(reflow)
  for (const el of [home, ...home.querySelectorAll(":scope > section"), ...cards]) observer.observe(el)
  if (masthead) observer.observe(masthead)
  window.addEventListener("scroll", schedule, { passive: true, signal: events.signal })
  window.addEventListener("resize", reflow, { signal: events.signal })
  window.addEventListener("pageshow", reflow, { signal: events.signal })
  reduced.addEventListener("change", reflow, { signal: events.signal })
  document.fonts?.addEventListener("loadingdone", reflow, { signal: events.signal })
  paint()
  return () => {
    events.abort()
    observer.disconnect()
    cancelAnimationFrame(frame)
    ripple?.cancel()
    delete home.dataset.evidenceGuide
    home.style.removeProperty("--hmi-masthead-height")
    cards.forEach(card => card.removeAttribute("data-guide-current"))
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
