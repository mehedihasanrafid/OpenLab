import { calculateVectors, parseCoordinate } from './vector.ts'

function near(actual: number | null, expected: number) {
  if (actual === null || Math.abs(actual - expected) > 1e-9) throw new Error(`Expected ${expected}, got ${actual}`)
}
const example = calculateVectors([3, 4], [4, 0])
near(example.dot, 12); near(example.normA, 5); near(example.normB, 4); near(example.cosine, 0.6)
near(example.angle, 53.13010235415599); near(example.projection![0], 3); near(example.projection![1], 0)
near(example.residual![1], 4); near(example.distance, Math.sqrt(17))
near(calculateVectors([1, 0], [0, 1]).dot, 0)
near(calculateVectors([1, 0], [-1, 0]).cosine, -1)
near(calculateVectors([-2, 3], [1, 1]).projection![0], 0.5)
if (calculateVectors([0, 0], [1, 0]).cosine !== null) throw new Error('Zero vector has no angle')
if (calculateVectors([1, 0], [0, 0]).projection !== null) throw new Error('Cannot project onto zero vector')
if (parseCoordinate('') !== null || parseCoordinate('11') !== null || parseCoordinate('1e-') !== null || parseCoordinate('Infinity') !== null || parseCoordinate('-10') !== -10) throw new Error('Coordinate validation failed')
console.log('Vector geometry checks passed')
