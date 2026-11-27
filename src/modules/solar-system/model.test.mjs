import assert from 'node:assert/strict'
import { test } from 'node:test'
import { bodies, bodySizes, circlePoint, defaultCamera, elapsedStep, orbitPoint, orbitRadii, project } from './model.ts'

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} vs ${expected}`)
}
test('the catalog and scene agree on all nine bodies in solar order', () => {
  assert.deepEqual(bodies.map(b => b.id), 'sun mercury venus earth mars jupiter saturn uranus neptune'.split(' '))
  assert.equal(bodySizes.length, bodies.length)
  assert.equal(orbitRadii.length, bodies.length)
  for (const i of bodies.keys()) {
    const point = orbitPoint(i, 123)
    near(Math.hypot(point.x, point.z), orbitRadii[i])
    if (i) assert.ok(orbitRadii[i] > orbitRadii[i - 1])
  }
})
test('quarter turn and a full illustrative Mercury orbit', () => {
  const p = circlePoint(7, Math.PI / 2)
  near(p.x, 0)
  near(p.z, 7)
  const first = orbitPoint(1, 0), quarter = orbitPoint(1, 9.5), last = orbitPoint(1, 38)
  near(quarter.x, -first.z)
  near(quarter.z, first.x)
  near(last.x, first.x)
  near(last.z, first.z)
})
test('camera rotation, perspective and overhead coordinates', () => {
  const camera = { yaw: Math.PI / 2, elevation: 0, zoom: 1 }
  const nearSide = project({ x: 160, z: 0, y: 0 }, camera, false)
  near(nearSide.x, 0)
  near(nearSide.depth, 160)
  near(nearSide.scale, 1.2)
  const map = project({ x: 35, z: -12, y: 0 }, defaultCamera, true)
  assert.deepEqual(map, { x: 35, y: -12, depth: 0, scale: 1 })
})
test('animation seconds scale with speed and stalls are bounded', () => {
  near(elapsedStep(50, 4), .2)
  near(elapsedStep(5000, 1), .1)
  near(elapsedStep(-50, 1), 0)
})

