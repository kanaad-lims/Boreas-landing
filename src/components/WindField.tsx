import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

interface Streamline {
  points: number[]
  signal: boolean
  bright: boolean
  width: number
  alpha: number
  dash: [number, number]
  speed: number
  phase: number
  boost: number
}

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n))

const mulberry32 = (seed: number) => () => {
  seed |= 0
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/**
 * The north wind as a continuous current map: long streamlines seeded off the
 * leading edges, traced until they leave the frame. The static map holds the
 * composition; tracers run along the same paths so the field reads as one
 * uninterrupted flow. Under reduced motion only the map is painted.
 */
export default function WindField({ className = '' }: { className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const baseRef = useRef<HTMLCanvasElement>(null)
  const liveRef = useRef<HTMLCanvasElement>(null)
  const reduce = useReducedMotion() ?? false

  useEffect(() => {
    const wrap = wrapRef.current
    const base = baseRef.current
    const live = liveRef.current
    const host = wrap?.parentElement
    if (!wrap || !base || !live || !host) return undefined

    const bctx = base.getContext('2d')
    const lctx = live.getContext('2d')
    if (!bctx || !lctx) return undefined

    bctx.lineCap = 'butt'
    bctx.lineJoin = 'round'
    lctx.lineCap = 'butt'
    lctx.lineJoin = 'round'

    let width = 1
    let height = 1
    let lastW = 0
    let lastH = 0
    let lines: Streamline[] = []
    let frameId = 0
    let running = false
    let onScreen = true
    let lastFrame = 0
    const pointer = { x: 0, y: 0, active: false }

    // A divergence-free stream function: long currents that swell and bend
    // without collapsing into one another.
    const flowAt = (x: number, y: number) => {
      const u =
        1.12 -
        50 * 0.0131 * Math.sin(x * 0.00393 + 0.6) * Math.sin(y * 0.0131 - 0.4) -
        15 * 0.0196 * Math.sin(x * 0.00698 + 1.7) * Math.sin(y * 0.0196 + 1.1)
      const v =
        -50 * 0.00393 * Math.cos(x * 0.00393 + 0.6) * Math.cos(y * 0.0131 - 0.4) -
        15 * 0.00698 * Math.cos(x * 0.00698 + 1.7) * Math.cos(y * 0.0196 + 1.1) -
        0.05
      const len = Math.hypot(u, v) || 1
      return { u: u / len, v: v / len }
    }

    const trace = (ctx: CanvasRenderingContext2D, points: number[]) => {
      ctx.beginPath()
      ctx.moveTo(points[0], points[1])
      for (let i = 2; i < points.length; i += 2) {
        ctx.lineTo(points[i], points[i + 1])
      }
    }

    const buildLine = (
      x: number,
      y: number,
      rng: () => number,
      index: number,
    ): Streamline => {
      const points: number[] = [x, y]
      const step = 7
      const maxSteps = Math.ceil((width + height) / step)

      for (let i = 0; i < maxSteps; i += 1) {
        const { u, v } = flowAt(x, y)
        x += u * step
        y += v * step
        points.push(x, y)
        if (x > width + 80 || y < -90 || y > height + 90) break
      }

      const signal = index % 14 === 3
      const bright = index % 4 === 0
      const longDash = index % 5 === 2
      const dash: [number, number] = signal
        ? [30 + rng() * 34, 220 + rng() * 180]
        : longDash
          ? [16 + rng() * 20, 92 + rng() * 80]
          : bright
            ? [4 + rng() * 6, 28 + rng() * 40]
            : [2.5 + rng() * 3.5, 32 + rng() * 52]

      return {
        points,
        signal,
        bright,
        width: signal ? 1.3 : longDash ? 1.05 : 0.9,
        alpha: signal ? 0.9 : bright ? 0.78 : 0.6,
        dash,
        speed: signal ? 64 + rng() * 50 : 16 + rng() * 26,
        phase: rng() * (dash[0] + dash[1]),
        boost: 1,
      }
    }

    const buildField = () => {
      const rng = mulberry32(0x9e3779b9)
      const rows = clamp(Math.round(height / 30), 18, 34)
      const extra = clamp(Math.round(width / 240), 4, 8)
      const next: Streamline[] = []

      for (let i = 0; i < rows; i += 1) {
        const y = ((i + 0.5) / rows) * height + (rng() - 0.5) * (height / rows) * 0.55
        const x = -12 - rng() * width * 0.1
        next.push(buildLine(x, y, rng, i))
      }

      for (let i = 0; i < extra; i += 1) {
        const x = ((i + 0.5) / extra) * width + (rng() - 0.5) * 70
        next.push(buildLine(x, -12 - rng() * height * 0.12, rng, rows + i))
      }

      for (let i = 0; i < extra; i += 1) {
        const x = ((i + 0.5) / extra) * width + (rng() - 0.5) * 70
        next.push(buildLine(x, height + 12 + rng() * height * 0.12, rng, rows + extra + i))
      }

      return next
    }

    const paintBase = () => {
      bctx.clearRect(0, 0, width, height)

      for (const line of lines) {
        trace(bctx, line.points)
        bctx.strokeStyle = line.signal
          ? 'rgba(255, 77, 31, 0.26)'
          : `rgba(242, 240, 233, ${line.bright ? 0.13 : 0.075})`
        bctx.lineWidth = line.signal ? 1 : 0.75
        bctx.stroke()
      }
    }

    const sizeCanvas = (
      canvas: HTMLCanvasElement,
      ctx: CanvasRenderingContext2D,
      dpr: number,
    ) => {
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const resize = () => {
      const rect = wrap.getBoundingClientRect()
      const nextW = Math.max(1, Math.round(rect.width))
      const nextH = Math.max(1, Math.round(rect.height))
      if (nextW === lastW && nextH === lastH) return
      lastW = nextW
      lastH = nextH
      width = nextW
      height = nextH

      lines = buildField()

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      sizeCanvas(base, bctx, dpr)
      sizeCanvas(live, lctx, dpr)
      paintBase()
      lctx.clearRect(0, 0, width, height)
    }

    const frame = (now: number) => {
      if (!running) return
      const delta = lastFrame ? Math.min(48, now - lastFrame) : 16.667
      lastFrame = now

      lctx.clearRect(0, 0, width, height)

      for (const line of lines) {
        let nearest = Number.POSITIVE_INFINITY
        if (pointer.active) {
          for (let i = 0; i < line.points.length; i += 8) {
            const dx = line.points[i] - pointer.x
            const dy = line.points[i + 1] - pointer.y
            const dist2 = dx * dx + dy * dy
            if (dist2 < nearest) nearest = dist2
          }
        }

        const radius = 270
        const gust =
          nearest < radius * radius
            ? 1 + (1 - Math.sqrt(nearest) / radius) ** 2 * 2.4
            : 1
        line.boost += (gust - line.boost) * Math.min(1, delta / 170)

        const period = line.dash[0] + line.dash[1]
        line.phase -= delta * 0.001 * line.speed * line.boost
        line.phase = ((line.phase % period) + period) % period

        trace(lctx, line.points)
        lctx.setLineDash(line.dash)
        lctx.lineDashOffset = line.phase
        lctx.lineWidth = line.width * (1 + (line.boost - 1) * 0.18)
        lctx.strokeStyle = line.signal
          ? `rgba(255, 77, 31, ${clamp(0.52 * line.alpha + (line.boost - 1) * 0.14, 0, 0.92)})`
          : `rgba(242, 240, 233, ${clamp(
              0.5 * line.alpha + (line.boost - 1) * 0.1,
              0,
              0.78,
            )})`
        lctx.stroke()
      }

      lctx.setLineDash([])
      frameId = window.requestAnimationFrame(frame)
    }

    const setRunning = (next: boolean) => {
      if (reduce || next === running) return
      running = next

      if (next) {
        lastFrame = 0
        frameId = window.requestAnimationFrame(frame)
      } else if (frameId) {
        window.cancelAnimationFrame(frameId)
        frameId = 0
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(wrap)

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? false
        setRunning(onScreen && !document.hidden)
      },
      { threshold: 0 },
    )
    visibilityObserver.observe(wrap)

    const onVisibility = () => setRunning(onScreen && !document.hidden)
    const onPointerMove = (event: PointerEvent) => {
      const rect = wrap.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
    }
    const onPointerLeave = () => {
      pointer.active = false
    }

    host.addEventListener('pointermove', onPointerMove)
    host.addEventListener('pointerleave', onPointerLeave)
    host.addEventListener('pointerup', onPointerLeave)
    host.addEventListener('pointercancel', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibility)

    resize()

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerleave', onPointerLeave)
      host.removeEventListener('pointerup', onPointerLeave)
      host.removeEventListener('pointercancel', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduce])

  return (
    <div ref={wrapRef} className={`wind${className ? ` ${className}` : ''}`} aria-hidden="true">
      <canvas ref={baseRef} className="wind__base" />
      <canvas ref={liveRef} className="wind__live" />
    </div>
  )
}
