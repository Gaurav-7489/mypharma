import { useEffect, useRef } from 'react'
import { animate, useReducedMotion, useInView } from 'motion/react'
import { withImages } from '../data/catalog'
import { Link } from 'react-router-dom'

const POOL = 14

/**
 * Cursor photo trail: product shots are dropped along the pointer's path,
 * each one popping in, drifting with the cursor's velocity and fading out.
 * On touch devices (or when idle) a ghost cursor traces a Lissajous curve.
 */
export function ImageTrail() {
  const host = useRef<HTMLElement>(null)
  const imgs = useRef<(HTMLDivElement | null)[]>([])
  const copy = useRef<HTMLDivElement>(null)
  const cta = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const inView = useInView(host, { margin: '-20% 0px' })

  useEffect(() => {
    const el = host.current
    if (!el || reduce || !inView) return
    const sources = withImages.filter((_, i) => i % 2 === 0).concat(withImages.filter((_, i) => i % 2 === 1))
    let idx = 0
    let srcIdx = 0
    let z = 1
    let last = { x: -999, y: -999 }
    let prev = { x: 0, y: 0, t: 0 }
    let lastReal = 0
    const spacing = () => Math.max(70, el.clientWidth / 14)

    /* areas the photos must never cover: the headline block and the button */
    let zones: DOMRect[] = []
    const measure = () => {
      const r = el.getBoundingClientRect()
      zones = [copy.current, cta.current]
        .filter((n): n is HTMLDivElement => !!n)
        .map((n) => {
          const b = n.getBoundingClientRect()
          return new DOMRect(b.left - r.left, b.top - r.top, b.width, b.height)
        })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)

    /* would a photo centred at (x, y) touch any text? */
    const blocked = (x: number, y: number) => {
      const node = imgs.current[0]
      const hw = (node?.offsetWidth ?? 160) / 2 + 12
      const hh = (node?.offsetHeight ?? 200) / 2 + 12
      return zones.some((z) => x + hw > z.left && x - hw < z.right && y + hh > z.top && y - hh < z.bottom)
    }

    const drop = (x: number, y: number, vx: number, vy: number) => {
      if (blocked(x, y) || blocked(x + vx * 4, y + vy * 4 + 16)) return
      const node = imgs.current[idx % POOL]
      idx++
      if (!node) return
      const img = node.querySelector('img')!
      const p = sources[srcIdx++ % sources.length]
      img.src = p.image!
      img.alt = ''
      node.style.zIndex = String(z++)
      const rot = (Math.random() - 0.5) * 24
      animate(
        node,
        {
          x: [x, x + vx * 4],
          y: [y, y + vy * 4 + 16],
          scale: [0.3, 1, 1, 0.6],
          opacity: [0, 1, 1, 0],
          rotate: [rot * 1.6, rot, rot * 0.6],
        },
        { duration: 1.5, ease: [0.16, 1, 0.3, 1], times: [0, 0.18, 0.7, 1] },
      )
    }

    const handle = (x: number, y: number) => {
      const now = performance.now()
      const dt = Math.max(16, now - prev.t)
      const vx = ((x - prev.x) / dt) * 16
      const vy = ((y - prev.y) / dt) * 16
      prev = { x, y, t: now }
      if (Math.hypot(x - last.x, y - last.y) > spacing()) {
        last = { x, y }
        drop(x, y, vx, vy)
      }
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = el.getBoundingClientRect()
      lastReal = performance.now()
      handle(e.clientX - r.left, e.clientY - r.top)
    }
    el.addEventListener('pointermove', onMove)

    /* tap / click on empty space: a small burst of photos fanning out from that spot */
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('a,button')) return
      const r = el.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      lastReal = performance.now()
      const n = 4
      const off = Math.random() * Math.PI * 2
      for (let k = 0; k < n; k++) {
        const a = off + (k / n) * Math.PI * 2
        const d = Math.min(90, el.clientWidth / 8)
        drop(x + Math.cos(a) * d * 0.4, y + Math.sin(a) * d * 0.4, Math.cos(a) * d * 0.25, Math.sin(a) * d * 0.25)
      }
      last = { x, y }
    }
    el.addEventListener('pointerdown', onDown)

    let raf = 0
    const t0 = performance.now()
    const ghost = () => {
      raf = requestAnimationFrame(ghost)
      if (performance.now() - lastReal < 2500) return
      const t = (performance.now() - t0) / 1000
      const w = el.clientWidth
      const h = el.clientHeight
      handle(w / 2 + Math.sin(t * 0.9) * w * 0.47, h / 2 + Math.sin(t * 1.7) * h * 0.44)
    }
    raf = requestAnimationFrame(ghost)
    return () => {
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerdown', onDown)
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [reduce, inView])

  return (
    <section ref={host} className="relative isolate h-[100svh] min-h-[560px] cursor-crosshair touch-manipulation overflow-hidden bg-bone [--tw:clamp(96px,min(14vw,24svh),200px)]" aria-label="Product range">
      {Array.from({ length: POOL }, (_, i) => (
        <div
          key={i}
          ref={(n) => {
            imgs.current[i] = n
          }}
          className="pointer-events-none absolute left-0 top-0 -ml-[calc(var(--tw)/2)] -mt-[calc(var(--tw)*0.625)] w-[var(--tw)] overflow-hidden rounded-xl bg-white opacity-0 shadow-[0_30px_60px_-20px_rgb(4_22_29/.45)] ring-1 ring-ink/10"
          aria-hidden
        >
          <img className="aspect-[4/5] w-full object-contain p-3" alt="" decoding="async" />
        </div>
      ))}
      <div className="pointer-events-none relative z-[999] flex h-full flex-col items-center justify-center px-6 text-center">
        <div ref={copy} className="max-w-full">
          <p className="eyebrow mb-5 text-ink/60">
            <span className="hidden md:inline">Move the cursor or click anywhere</span>
            <span className="md:hidden">Tap anywhere</span> · 60+ formulations
          </p>
          <h2 className="display text-[clamp(2.9rem,min(9vw,15svh),8.5rem)] text-ink">
            Seventeen <em>ranges.</em>
            <br />
            One <em>standard.</em>
          </h2>
        </div>
      </div>
      <div ref={cta} className="absolute bottom-10 left-1/2 z-[1000] -translate-x-1/2">
        <Link to="/products" className="block whitespace-nowrap rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bone transition hover:bg-accent hover:text-ink">
          Open the full catalogue
        </Link>
      </div>
    </section>
  )
}
