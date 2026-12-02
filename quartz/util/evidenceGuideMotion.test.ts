import test from "node:test"
import assert from "node:assert/strict"
import { GuidePath, distanceAt, follow, point } from "./evidenceGuideMotion"

test("the guide reaches the same position after a wheel step at different refresh rates", () => {
  const end = [30, 60, 120].map(hz => {
    let state = { position: 0, velocity: 0 }
    for (let frame = 0; frame < hz / 2; frame++) {
      const next = follow(state.position, state.velocity, 480, 1 / hz)
      assert.ok(next.position > state.position && next.position < 480)
      state = next
    }
    return state.position
  })
  assert.ok(Math.max(...end) - Math.min(...end) < 1e-9)
})

test("unevenly spaced contacts preserve forward and reverse reading order without dead zones", () => {
  const cues = [
    { scroll: 0, distance: 0 }, { scroll: 125, distance: 810 },
    { scroll: 165, distance: 875 }, { scroll: 470, distance: 2400 },
  ]
  for (const cue of cues) assert.equal(distanceAt(cues, cue.scroll), cue.distance)
  for (let y = 1; y <= 470; y++) assert.ok(distanceAt(cues, y) > distanceAt(cues, y - 1))
})

test("the path passes through the measured sockets and rounds the intervening gutter turns", () => {
  const path = new GuidePath(point(8, 118))
  path.through(point(8, 200), point(40, 200), point(40, 160))
  const first = path.end.distance
  path.curve(point(60, 100), point(110, 100), point(135, 160))
  assert.deepEqual({x: path.at(first).x, y: path.at(first).y}, point(40, 160))
  assert.deepEqual({x: path.end.x, y: path.end.y}, point(135, 160))
  assert.ok(path.at((first + path.end.distance) / 2).y < 120)
  for (let d = 1; d < path.end.distance; d++) {
    const a = path.at(d - 1), b = path.at(d)
    assert.ok(Math.hypot(a.x - b.x, a.y - b.y) <= 1.00001)
  }
})
