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

    const drop = (x: number, y: number, vx: number, vy: number) => {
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
          x: [x, x + vx * 9],
          y: [y, y + vy * 9 + 30],
          scale: [0.3, 1, 1, 0.6],
          opacity: [0, 1, 1, 0],
          rotate: [rot * 1.6, rot, rot * 0.6],
          filter: ['blur(8px)', 'blur(0px)', 'blur(0px)', 'blur(6px)'],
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

    let raf = 0
    const t0 = performance.now()
    const ghost = () => {
      raf = requestAnimationFrame(ghost)
      if (performance.now() - lastReal < 2500) return
      const t = (performance.now() - t0) / 1000
      const w = el.clientWidth
      const h = el.clientHeight
      handle(w / 2 + Math.sin(t * 0.9) * w * 0.38, h / 2 + Math.sin(t * 1.7) * h * 0.3)
    }
    raf = requestAnimationFrame(ghost)
    return () => {
      el.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [reduce, inView])

  return (
    <section ref={host} className="relative isolate h-[100svh] min-h-[560px] cursor-crosshair overflow-hidden bg-bone" aria-label="Product range">
      {Array.from({ length: POOL }, (_, i) => (
        <div
          key={i}
          ref={(n) => {
            imgs.current[i] = n
          }}
          className="pointer-events-none absolute left-0 top-0 -ml-[clamp(55px,8vw,110px)] -mt-[clamp(70px,10vw,140px)] w-[clamp(110px,16vw,220px)] overflow-hidden rounded-xl bg-white opacity-0 shadow-[0_30px_60px_-20px_rgb(4_22_29/.45)] ring-1 ring-ink/10"
          aria-hidden
        >
          <img className="aspect-[4/5] w-full object-contain p-3" alt="" decoding="async" />
        </div>
      ))}
      <div className="pointer-events-none relative z-[999] flex h-full flex-col items-center justify-center px-6 text-center mix-blend-difference">
        <p className="eyebrow mb-6 text-bone">Hover to browse · 60+ formulations</p>
        <h2 className="display text-[clamp(3.5rem,13vw,13rem)] text-bone">
          Seventeen <em>ranges.</em>
          <br />
          One <em>standard.</em>
        </h2>
      </div>
      <div className="absolute inset-x-0 bottom-8 z-[1000] flex justify-center">
        <Link to="/products" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bone transition hover:bg-cyan hover:text-ink">
          Open the full catalogue
        </Link>
      </div>
    </section>
  )
}
