export type Vector = readonly [number, number]

export function calculateVectors(a: Vector, b: Vector) {
  const dot = a[0] * b[0] + a[1] * b[1]
  const normA = Math.hypot(...a)
  const normB = Math.hypot(...b)
  const cosine = normA && normB ? Math.max(-1, Math.min(1, dot / normA / normB)) : null
  const projection: Vector | null = normB ? [dot / (normB * normB) * b[0], dot / (normB * normB) * b[1]] : null
  const residual: Vector | null = projection ? [a[0] - projection[0], a[1] - projection[1]] : null
  return { dot, normA, normB, cosine, angle: cosine === null ? null : Math.acos(cosine) * 180 / Math.PI, projection, residual, distance: Math.hypot(a[0] - b[0], a[1] - b[1]) }
}

export function parseCoordinate(value: string): number | null {
  if (!value.trim()) return null
  const number = Number(value)
  return Number.isFinite(number) && number >= -10 && number <= 10 ? number : null
}
