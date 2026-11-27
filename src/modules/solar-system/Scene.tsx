import { memo, useEffect, useMemo, useRef, useState } from 'react'
import type { Dispatch, SetStateAction, PointerEvent } from 'react'
import { bodies, bodySizes, circlePoint, clamp, elapsedStep, orbitPoint, orbitRadii, project } from './model'
import type { Camera } from './model'

export function portrait(id: string) {
  return new URL(`./art/${id}.webp`, import.meta.url).href
}

const Stars = memo(function Stars() {
  // Fixed seed keeps the backdrop still when a student pauses or changes views.
  let seed = 241
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return <g fill="#dddff8">{Array.from({ length: 195 }, (_, i) =>
    <circle key={i} cx={random() * 800 - 400} cy={random() * 700 - 350}
      r={.35 + random() * .75} opacity={.25 + random() * .6} />)}</g>
})

type Props = {
  selected: number
  select: (index: number) => void
  camera: Camera
  setCamera: Dispatch<SetStateAction<Camera>>
  playing: boolean
  speed: number
  map: boolean
}

export function Scene({ selected, select, camera, setCamera, playing, speed, map }: Props) {
  const [seconds, setSeconds] = useState(0)
  const drag = useRef<{ x: number; y: number; moved: boolean; camera: Camera; body?: string } | null>(null)
  useEffect(() => {
    if (!playing) return
    let previous: number | null = null
    let frame = 0
    function tick(now: number) {
      if (previous === null) previous = now
      if (now - previous >= 1000 / 24) {
        const advance = elapsedStep(now - previous, speed)
        setSeconds(value => value + advance)
        previous = now
      }
      frame = requestAnimationFrame(tick)
    }
    function restart() {
      cancelAnimationFrame(frame)
      previous = null
      if (!document.hidden) frame = requestAnimationFrame(tick)
    }
    restart()
    document.addEventListener('visibilitychange', restart)
    return () => {
      cancelAnimationFrame(frame)
      document.removeEventListener('visibilitychange', restart)
    }
  }, [playing, speed])

  const paths = useMemo(() => orbitRadii.slice(1).map(radius => {
    const points = Array.from({ length: 96 }, (_, i) => {
      const point = project(circlePoint(radius, i * Math.PI / 48), camera, map)
      return point.x.toFixed(2) + ',' + point.y.toFixed(2)
    })
    return 'M' + points.join('L') + 'Z'
  }), [camera, map])

  function down(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const body = (event.target as Element).closest('[data-body]')?.getAttribute('data-body')
    drag.current = { x: event.clientX, y: event.clientY, moved: false, camera, body: body ?? undefined }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  function move(event: PointerEvent<SVGSVGElement>) {
    const start = drag.current
    if (!start || !event.isPrimary) return
    const dx = event.clientX - start.x, dy = event.clientY - start.y
    if (Math.abs(dx) + Math.abs(dy) < 5 && !start.moved) return
    start.moved = true
    if (!map) setCamera({ ...start.camera, yaw: start.camera.yaw + dx * .007,
      elevation: clamp(start.camera.elevation + dy * .005, .17, 1.44) })
  }
  function up(event: PointerEvent<SVGSVGElement>) {
    if (!event.isPrimary) return
    if (drag.current && !drag.current.moved && drag.current.body !== undefined) select(Number(drag.current.body))
    drag.current = null
  }
  const points = bodies.map((body, i) => ({
    body, i, ...project(orbitPoint(i, seconds), camera, map),
  })).sort((a, b) => a.depth - b.depth)
  return <svg className="solar-scene" viewBox={map ? '-350 -335 700 670' : '-365 -214 730 465'}
    role="img" aria-label={map ? 'Overhead map of eight planetary orbits around the Sun' : 'Perspective view of the solar system. Use the camera buttons or drag to orbit.'}
    onPointerDown={down} onPointerMove={move} onPointerUp={up} onLostPointerCapture={() => { drag.current = null }}>
    <defs><radialGradient id="solar-halo"><stop stopColor="#ffbc55" stopOpacity=".48"/>
      <stop offset=".42" stopColor="#f28c40" stopOpacity=".12"/><stop offset="1" stopColor="#f28c40" stopOpacity="0"/></radialGradient></defs>
    <Stars />
    {paths.map((path, i) => <path key={i} d={path} fill="none" stroke={selected === i + 1 ? '#a99bb7' : '#57647e'}
      strokeWidth={selected === i + 1 ? 1.3 : .8} />)}
    {points.map(({ body, i, x, y, scale }) => {
      const size = bodySizes[i] * scale
      return <g data-body={i} key={body.id} transform={`translate(${x} ${y})`} className="solar-marker">
        <title>{body.name}</title>
        {i === 0 && <circle r={size * 3} fill="url(#solar-halo)" pointerEvents="none"/>}
        <circle r={Math.max(size + 2, 12)} fill="transparent"/>
        <image href={portrait(body.id)} x={-size} y={-size} width={size * 2} height={size * 2}/>
        {i === selected && <g pointerEvents="none"><circle r={size + 4} fill="none" stroke="#eddbac" strokeDasharray="3 4"/>
          <text textAnchor="middle" y={size + 20}>{body.name}</text></g>}
      </g>
    })}
  </svg>
}

