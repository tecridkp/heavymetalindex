export type Point = { x: number; y: number }
export const point = (x: number, y: number): Point => ({ x, y })
const span = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y)
const mix = (a: Point, b: Point, t: number) => point(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t)

// Measure the route once, in pixels. Scroll then advances by travelled distance
// regardless of how tightly spaced a curve's control points happen to be.
export class GuidePath {
  private samples: (Point & { distance: number })[]
  get end() { return this.samples[this.samples.length - 1] }
  constructor(start: Point) { this.samples = [{ ...start, distance: 0 }] }

  private add(p: Point) {
    const length = span(this.end, p)
    if (length > 0) this.samples.push({ ...p, distance: this.end.distance + length })
  }

  curve(a: Point, b: Point, to: Point) {
    const from = this.end
    const steps = Math.max(4, Math.ceil((span(from, a) + span(a, b) + span(b, to)) / 6))
    for (let i = 1; i <= steps; i++) {
      const t = i / steps
      this.add(mix(mix(mix(from, a, t), mix(a, b, t), t), mix(mix(a, b, t), mix(b, to, t), t), t))
    }
  }

  // Fillet the gutter turns. The route stays inside the empty space its layout
  // points describe, even when cards stack or their text wraps onto extra lines.
  through(...stops: Point[]) {
    for (let i = 0; i < stops.length - 1; i++) {
      const bend = stops[i], next = stops[i + 1], from = this.end
      const before = span(from, bend), after = span(bend, next)
      if (!before || !after) continue
      const radius = Math.min(before * .48, after * .48, 52)
      this.add(mix(bend, from, radius / before))
      this.curve(mix(this.end, bend, 2 / 3), mix(bend, next, radius / after / 3), mix(bend, next, radius / after))
    }
    this.add(stops[stops.length - 1])
  }

  at(distance: number): Point {
    if (distance <= 0) return this.samples[0]
    if (distance >= this.end.distance) return this.end
    let low = 0, high = this.samples.length - 1
    while (high - low > 1) {
      const mid = (low + high) >>> 1
      if (this.samples[mid].distance < distance) low = mid
      else high = mid
    }
    const a = this.samples[low], b = this.samples[high]
    return mix(a, b, (distance - a.distance) / (b.distance - a.distance))
  }
}

export function follow(position: number, velocity: number, target: number, seconds: number) {
  // Analytic critically damped spring, identical time constant on 60 and 120 Hz displays.
  const omega = 19
  const offset = position - target
  const carry = velocity + omega * offset
  const decay = Math.exp(-omega * seconds)
  return { position: target + (offset + carry * seconds) * decay, velocity: (velocity - omega * carry * seconds) * decay }
}

export type Cue = { scroll: number; distance: number }

// Monotone cubic interpolation preserves every landing and smoothly changes
// speed between long flights and closely spaced details.
export function distanceAt(cues: Cue[], scroll: number) {
  if (scroll <= cues[0].scroll) return cues[0].distance
  const index = cues.findIndex(cue => cue.scroll > scroll)
  if (index < 0) return cues[cues.length - 1].distance
  const a = cues[index - 1], b = cues[index]
  const gap = b.scroll - a.scroll, slope = (b.distance - a.distance) / gap
  const tangent = (other: number) => other * slope > 0 ? 2 * other * slope / (other + slope) : 0
  const prev = cues[index - 2], next = cues[index + 1]
  const enter = prev ? tangent((a.distance - prev.distance) / (a.scroll - prev.scroll)) : slope
  const leave = next ? tangent((next.distance - b.distance) / (next.scroll - b.scroll)) : slope
  const t = (scroll - a.scroll) / gap, u = 1 - t
  return a.distance * u * u * (1 + 2 * t) + enter * gap * t * u * u
    + b.distance * t * t * (3 - 2 * t) - leave * gap * t * t * u
}
