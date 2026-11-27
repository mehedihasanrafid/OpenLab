export const bodies = [
  { id: 'sun', name: 'Sun', kind: 'Star', fact: 'Deep in its core, hydrogen nuclei fuse into helium. The energy released eventually reaches Earth as light and heat.', feature: 'Energy source', value: 'Nuclear fusion' },
  { id: 'mercury', name: 'Mercury', kind: 'Rocky planet', fact: 'Mercury is the smallest planet. Craters cover much of its surface, preserving the marks of ancient impacts.', feature: 'One orbit', value: '88 Earth days' },
  { id: 'venus', name: 'Venus', kind: 'Rocky planet', fact: 'Venus spins in the opposite direction to Earth. One turn takes longer than a trip around the Sun.', feature: 'One rotation', value: '243 Earth days' },
  { id: 'earth', name: 'Earth', kind: 'Rocky planet', fact: 'Liquid oceans cover most of Earth’s surface. Its atmosphere is mostly nitrogen, with oxygen the next most abundant gas.', feature: 'Natural satellite', value: 'The Moon' },
  { id: 'mars', name: 'Mars', kind: 'Rocky planet', fact: 'Iron minerals in the soil rust, giving Mars its reddish color. Its two small moons are named Phobos and Deimos.', feature: 'Giant volcano', value: 'Olympus Mons' },
  { id: 'jupiter', name: 'Jupiter', kind: 'Gas giant', fact: 'Jupiter is the largest planet in our solar system. Its colorful bands are clouds carried by powerful winds.', feature: 'Giant storm', value: 'Great Red Spot' },
  { id: 'saturn', name: 'Saturn', kind: 'Gas giant', fact: 'From far away its rings look solid. Up close, they are countless separate pieces, mostly ice, orbiting the planet.', feature: 'Atmosphere', value: 'Mostly hydrogen and helium' },
  { id: 'uranus', name: 'Uranus', kind: 'Ice giant', fact: 'Uranus spins almost on its side. Methane in its atmosphere absorbs red light, giving the planet a blue-green appearance.', feature: 'Axial tilt', value: 'About 98°' },
  { id: 'neptune', name: 'Neptune', kind: 'Ice giant', fact: 'Neptune is the farthest planet from the Sun. Winds race through its cold atmosphere faster than the speed of sound.', feature: 'One orbit', value: 'About 165 Earth years' },
] as const

// Display units and initial angles are chosen for legibility. Time is animation time.
const radii = [0, 48, 76, 103, 132, 178, 223, 265, 304]
const phase = [0, 2.3, -.45, 3.7, 1.42, .36, 2.8, 4.3, 5.42]
const periods = [1, 38, 52, 68, 84, 108, 131, 158, 188]
export const bodySizes = [21, 5, 8, 9, 7, 19, 31, 12, 12]
export const defaultCamera = { yaw: 0, elevation: .57, zoom: 1 }
export type Camera = typeof defaultCamera
export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
export function orbitPoint(index: number, seconds: number) {
  return circlePoint(radii[index], phase[index] + seconds * 2 * Math.PI / periods[index])
}
export function circlePoint(radius: number, angle: number) {
  return { x: radius * Math.cos(angle), y: 0, z: radius * Math.sin(angle) }
}
export const orbitRadii: readonly number[] = radii
export function project(point: { x: number; y: number; z: number }, camera: Camera, map: boolean) {
  if (map) return { x: point.x, y: point.z, depth: 0, scale: 1 }
  const { yaw, elevation, zoom } = camera
  const side = point.x * Math.cos(yaw) - point.z * Math.sin(yaw)
  const forward = point.x * Math.sin(yaw) + point.z * Math.cos(yaw)
  const depth = forward * Math.cos(elevation) + point.y * Math.sin(elevation)
  const scale = zoom * 960 / (960 - depth)
  return { x: side * scale, y: (forward * Math.sin(elevation) - point.y * Math.cos(elevation)) * scale, depth, scale }
}
export function elapsedStep(deltaMs: number, speed: number) {
  return clamp(deltaMs, 0, 100) * speed / 1000
}

