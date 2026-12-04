import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'

const chapters = [
  {
    mark: '2012',
    title: 'A few products, one conviction',
    body: 'Mypharma Laboratories began on 12 December 2012 with a handful of formulations, and quickly crossed several milestones in the derma segment.',
  },
  {
    mark: 'No.1',
    title: 'Hairfaire, the flagship',
    body: 'Hairfaire grew into one of the largest-selling biotin combination ranges in Kerala, a testimony to the confidence of the medical fraternity.',
  },
  {
    mark: 'Top 10',
    title: 'Brands that lead their segment',
    body: 'Hairfaire and Myketo feature among the top-10 brands in ORG for their segments. Mysunguard and Mydew stand with them as mega brands.',
  },
  {
    mark: 'GMP',
    title: 'Quality at every stage',
    body: 'Manufactured with GMP-certified partners, with validation protocols and reports behind every batch. Strict QC from start to finish.',
  },
  {
    mark: 'PPF',
    title: 'Patients Pocket Friendly',
    body: 'Our founding concept: quality medicines at affordable prices, so that good dermatology reaches every patient.',
  },
]

// flask geometry (viewBox 0 0 400 620)
const FLASK = 'M150 150 L150 300 C150 330 70 380 70 470 C70 555 130 590 200 590 C270 590 330 555 330 470 C330 380 250 330 250 300 L250 150 Z'
const TOP_Y = 330
const BOTTOM_Y = 590

export function PourSection() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.min(chapters.length - 1, Math.floor(v * chapters.length * 0.999))))

  const level = useTransform(p, [0.04, 0.95], [BOTTOM_Y + 6, TOP_Y - 10])
  const tilt = useTransform(p, [0, 0.5, 1], [-3, 3, -2])
  const stream = useTransform(p, [0, 0.05, 0.92, 0.97], [0, 1, 1, 0])
  const dropperY = useTransform(p, [0, 0.05, 0.95, 1], [-30, 0, 0, -40])

  return (
    <section ref={ref} className="relative h-[460vh] bg-ink text-bone" aria-label="Our story">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_70%_60%,rgb(25_182_224/.16),transparent_70%)]" />
        <div className="container-x relative grid h-full grid-cols-1 items-center gap-6 py-20 md:grid-cols-[1fr_1fr] md:gap-16">
          {/* copy */}
          <div className="relative z-10 order-2 md:order-1">
            <p className="eyebrow mb-6 text-cyan-soft/70">Our story · drop by drop</p>
            <div className="relative min-h-[15rem] md:min-h-[19rem]">
              {chapters.map((c, i) => (
                <motion.div
                  key={c.mark}
                  initial={false}
                  animate={i === active ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: i < active ? -30 : 30, filter: 'blur(8px)' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                  aria-hidden={i !== active}
                >
                  <p className="display text-[clamp(4rem,9vw,8rem)] text-cyan">{c.mark}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">{c.title}</h3>
                  <p className="mt-4 max-w-md text-bone/65 md:text-lg">{c.body}</p>
                </motion.div>
              ))}
            </div>
            <ol className="mt-8 flex gap-2" aria-label="Story progress">
              {chapters.map((c, i) => (
                <li key={c.mark} className="h-1 flex-1 overflow-hidden rounded-full bg-bone/10">
                  <motion.span className="block h-full bg-cyan" initial={false} animate={{ width: i <= active ? '100%' : '0%' }} transition={{ duration: 0.5 }} />
                </li>
              ))}
            </ol>
          </div>

          {/* pour scene */}
          <div className="relative order-1 mx-auto h-[44svh] w-full max-w-[420px] md:order-2 md:h-[82svh]">
            <svg viewBox="0 0 400 620" className="h-full w-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="serum" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#7fe0f7" />
                  <stop offset=".35" stopColor="#19b6e0" />
                  <stop offset="1" stopColor="#065a78" />
                </linearGradient>
                <linearGradient id="glassG" x1="0" x2="1">
                  <stop offset="0" stopColor="#fff" stopOpacity=".22" />
                  <stop offset=".25" stopColor="#fff" stopOpacity=".04" />
                  <stop offset=".8" stopColor="#fff" stopOpacity=".02" />
                  <stop offset="1" stopColor="#fff" stopOpacity=".16" />
                </linearGradient>
                <clipPath id="flaskClip">
                  <path d={FLASK} />
                </clipPath>
                <filter id="goo">
                  <feGaussianBlur stdDeviation="3" result="b" />
                  <feColorMatrix in="b" values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9" />
                </filter>
              </defs>

              {/* pipette */}
              <motion.g style={{ rotate: tilt, y: dropperY, transformOrigin: '200px 0px', transformBox: 'view-box' }}>
                <path d="M178 -30h44v46c0 14-8 24-22 24s-22-10-22-24Z" fill="#12394a" stroke="#bfeaf6" strokeOpacity=".3" />
                <path d="M184 -22c4-4 10-5 14-4" stroke="#fff" strokeOpacity=".3" strokeWidth="3" fill="none" strokeLinecap="round" />
                <rect x="186" y="38" width="28" height="12" rx="2" fill="#0a2631" stroke="#bfeaf6" strokeOpacity=".3" />
                <path d="M190 50h20l-5 70-5 14-5-14Z" fill="url(#glassG)" stroke="#bfeaf6" strokeOpacity=".55" strokeWidth="1.4" />
                <path d="M192.6 88h14.8l-2.4 32-5 13-5-13Z" fill="url(#serum)" />
              </motion.g>

              {/* stream */}
              <Stream progress={p} opacity={stream} level={level} reduce={!!reduce} />

              {/* flask */}
              <g clipPath="url(#flaskClip)">
                <rect x="0" y="0" width="400" height="620" fill="rgb(255 255 255 / .03)" />
                <Liquid level={level} reduce={!!reduce} />
              </g>
              <path d={FLASK} fill="url(#glassG)" stroke="#bfeaf6" strokeOpacity=".55" strokeWidth="2" />
              <path d="M150 150h100" stroke="#bfeaf6" strokeOpacity=".55" strokeWidth="6" strokeLinecap="round" />
              <path d="M100 430c-10 40 0 90 40 120" stroke="#fff" strokeOpacity=".25" strokeWidth="5" fill="none" strokeLinecap="round" />
              {/* graduations */}
              {chapters.map((c, i) => {
                const y = BOTTOM_Y - ((i + 1) / chapters.length) * (BOTTOM_Y - TOP_Y) + 12
                return (
                  <g key={c.mark} opacity={i <= active ? 1 : 0.35} style={{ transition: 'opacity .4s' }}>
                    <line x1="300" x2="322" y1={y} y2={y} stroke="#bfeaf6" strokeWidth="1.5" />
                    <text x="338" y={y + 4} fill="#bfeaf6" fontSize="12" fontFamily="JetBrains Mono Variable, monospace">{c.mark}</text>
                  </g>
                )
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stream({ progress, opacity, level, reduce }: { progress: MotionValue<number>; opacity: MotionValue<number>; level: MotionValue<number>; reduce: boolean }) {
  const pathRef = useRef<SVGPathElement>(null)
  const dropsRef = useRef<SVGGElement>(null)
  useEffect(() => {
    let raf = 0
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick)
      const o = opacity.get()
      const lv = level.get()
      const startX = 200
      const startY = 146
      const wob = reduce ? 0 : Math.sin(t / 140) * 1.6
      const w = 5 + o * 3
      const d = `M${startX - w / 2} ${startY - 14} C${startX - w / 2 + wob} ${startY + 60}, ${startX - w * 0.35 - wob} ${lv - 80}, ${startX - 2.5} ${lv}
                 L${startX + 2.5} ${lv} C${startX + w * 0.35 - wob} ${lv - 80}, ${startX + w / 2 + wob} ${startY + 60}, ${startX + w / 2} ${startY - 14} Z`
      pathRef.current?.setAttribute('d', d)
      pathRef.current?.setAttribute('opacity', String(o))
      // splash droplets near the surface
      const g = dropsRef.current
      if (g) {
        Array.from(g.children).forEach((c, i) => {
          const ph = ((t / 700 + i / 6) % 1)
          const ang = (i % 2 ? 1 : -1) * (0.4 + (i % 3) * 0.35)
          const x = 200 + Math.sin(ang) * ph * 38
          const y = lv - Math.sin(ph * Math.PI) * (16 + (i % 3) * 8)
          c.setAttribute('cx', String(x))
          c.setAttribute('cy', String(y))
          c.setAttribute('opacity', String(o * (1 - ph)))
        })
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [opacity, level, progress, reduce])
  return (
    <g filter="url(#goo)">
      <path ref={pathRef} fill="#19b6e0" />
      <g ref={dropsRef} fill="#7fe0f7">
        {Array.from({ length: 6 }, (_, i) => (
          <circle key={i} r={3 + (i % 3)} cx="200" cy="500" opacity="0" />
        ))}
      </g>
    </g>
  )
}

function Liquid({ level, reduce }: { level: MotionValue<number>; reduce: boolean }) {
  const front = useRef<SVGPathElement>(null)
  const back = useRef<SVGPathElement>(null)
  const bubbles = useRef<SVGGElement>(null)
  useEffect(() => {
    let raf = 0
    const wave = (y: number, t: number, amp: number, k: number, ph: number) => {
      let d = `M0 ${y}`
      for (let x = 0; x <= 400; x += 20) d += ` L${x} ${y + Math.sin(x * k + t + ph) * amp + Math.sin(x * k * 2.3 - t * 1.4) * amp * 0.35}`
      return d + ' L400 640 L0 640 Z'
    }
    const tick = (ms: number) => {
      raf = requestAnimationFrame(tick)
      const t = reduce ? 0 : ms / 600
      const y = level.get()
      front.current?.setAttribute('d', wave(y, t, 6, 0.025, 0))
      back.current?.setAttribute('d', wave(y - 4, t * 0.8, 7, 0.02, 2))
      if (bubbles.current) {
        Array.from(bubbles.current.children).forEach((c, i) => {
          const sp = 0.00004 + (i % 4) * 0.00002
          const ph = reduce ? 0.5 : ((ms * sp * 1000) / 1000 + i * 0.137) % 1
          const by = 600 - ph * (600 - y)
          c.setAttribute('cy', String(by))
          c.setAttribute('cx', String(120 + ((i * 53) % 160) + Math.sin(ms / 400 + i) * 4))
          c.setAttribute('opacity', String(by > y + 6 ? 0.5 * (1 - ph * 0.6) : 0))
        })
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [level, reduce])
  return (
    <>
      <path ref={back} fill="#0a7fa6" opacity=".55" />
      <path ref={front} fill="url(#serum)" />
      <g ref={bubbles} fill="none" stroke="#bfeaf6" strokeWidth="1.2">
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} r={2 + (i % 3) * 1.5} cx="200" cy="600" />
        ))}
      </g>
    </>
  )
}
