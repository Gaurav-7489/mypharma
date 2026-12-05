import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'

const EASE = [0.16, 1, 0.3, 1] as const

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: EASE },
})

/* Superellipse ("squircle") path in 0..1 box units, used for the portrait mask and its outline rings. */
const SQUIRCLE = 'M0.5,0 C0.92,0 1,0.08 1,0.5 C1,0.92 0.92,1 0.5,1 C0.08,1 0,0.92 0,0.5 C0,0.08 0.08,0 0.5,0 Z'

/* Large droplet that sweeps down the right half of the hero, as in the brand reel. */
function Droplet({ id, className = '' }: { id: string; className?: string }) {
  return (
    <svg viewBox="0 0 800 900" preserveAspectRatio="xMinYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}-fill`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a7cc4" />
          <stop offset="0.55" stopColor="#0b93c9" />
          <stop offset="1" stopColor="#10b2c4" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.35" cy="0.72" r="0.45">
          <stop offset="0" stopColor="#1cc6cf" stopOpacity="0.7" />
          <stop offset="1" stopColor="#1cc6cf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-lobe`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a6fb8" stopOpacity="0" />
          <stop offset="1" stopColor="#0a6fb8" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {/* the drop */}
      <path d="M330 0 C 250 190, 30 330, 30 575 C 30 770, 180 900, 380 900 L 800 900 L 800 0 Z" fill={`url(#${id}-fill)`} />
      <path d="M330 0 C 250 190, 30 330, 30 575 C 30 770, 180 900, 380 900 L 800 900 L 800 0 Z" fill={`url(#${id}-glow)`} />
      {/* darker inner lobe, top right */}
      <path d="M520 0 C 470 120, 520 300, 640 360 C 720 400, 800 380, 800 380 L 800 0 Z" fill={`url(#${id}-lobe)`} />
      {/* lighter teal swell, bottom right */}
      <ellipse cx="700" cy="900" rx="330" ry="120" fill="#16b9cf" opacity="0.55" />
      {/* soft highlight */}
      <ellipse cx="610" cy="60" rx="200" ry="110" fill="#1fc3d6" opacity="0.18" />
    </svg>
  )
}

function Plus({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 20 20" className={`absolute ${className}`} style={style} aria-hidden>
      <path d="M7 0h6v7h7v6h-7v7H7v-7H0V7h7z" fill="currentColor" />
    </svg>
  )
}

/* Plus signs that pop in, hang, and pop out on a loop at staggered times. */
const POPS: { c: string; d: number; dur: number; tone: string }[] = [
  { c: 'left-[4%] top-[18%] hidden h-8 w-8 lg:block', d: 0, dur: 6, tone: 'text-[#1497cf]' },
  { c: 'left-[34%] top-[9%] h-5 w-5 md:h-9 md:w-9', d: 1.2, dur: 7, tone: 'text-[#1497cf]' },
  { c: 'left-[22%] top-[62%] h-4 w-4 md:h-6 md:w-6', d: 2.4, dur: 6.5, tone: 'text-[#7cc6e6]' },
  { c: 'left-[40%] top-[48%] h-8 w-8 md:h-14 md:w-14', d: 0.6, dur: 8, tone: 'text-[#8ccbe8]/80' },
  { c: 'left-[8%] bottom-[10%] h-5 w-5 md:h-7 md:w-7', d: 3.1, dur: 6, tone: 'text-[#1497cf]' },
  { c: 'left-[30%] bottom-[14%] h-4 w-4 md:h-5 md:w-5', d: 4, dur: 7.5, tone: 'text-[#9fd2ea]' },
  { c: 'left-[18%] top-[30%] hidden h-4 w-4 lg:block', d: 1.8, dur: 5.5, tone: 'text-[#9fd2ea]' },
]

/* Points around the ring where the sparkles sit (fractions of the frame box). */
const SPARKS = Array.from({ length: 26 }, (_, i) => {
  const a = (i / 26) * Math.PI * 2 + 0.4
  // superellipse-ish radius so dots hug the squircle ring
  const c = Math.cos(a)
  const s = Math.sin(a)
  const k = 1 / Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), 0.25)
  const jitter = ((i * 37) % 11) / 100
  return {
    x: 50 + c * k * (52 + jitter * 40),
    y: 50 + s * k * (52 + jitter * 40),
    size: 3 + ((i * 7) % 5),
    delay: ((i * 13) % 17) / 6,
  }
})

/* Drifting specks over the droplet. */
const SPECKS = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 53) % 100,
  y: (i * 71) % 100,
  s: 2 + ((i * 3) % 4),
  d: ((i * 17) % 23) / 4,
  dur: 7 + ((i * 5) % 6),
}))

function Portrait({ reduce }: { reduce: boolean | null }) {
  return (
    <div className="relative aspect-[10/9] w-full">
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath id="hero-squircle" clipPathUnits="objectBoundingBox">
            <path d={SQUIRCLE} />
          </clipPath>
        </defs>
      </svg>

      {/* glowing outline rings */}
      <motion.svg
        viewBox="0.05 0.06 0.9 0.9"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full translate-x-[2%] -translate-y-[2%] overflow-visible"
        initial={reduce ? false : { opacity: 0, rotate: -14, scale: 0.9 }}
        animate={{ opacity: 1, rotate: -4, scale: 1 }}
        transition={{ delay: 0.7, duration: 1.4, ease: EASE }}
        aria-hidden
      >
        <path d={SQUIRCLE} fill="none" stroke="white" strokeWidth={2.5} vectorEffect="non-scaling-stroke" />
      </motion.svg>
      <motion.svg
        viewBox="0.03 0.02 0.94 0.94"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible animate-[hero-ring_9s_ease-in-out_infinite] motion-reduce:animate-none"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 0.75 }}
        transition={{ delay: 1, duration: 1.2 }}
        aria-hidden
      >
        <path d={SQUIRCLE} fill="none" stroke="white" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </motion.svg>

      {/* sparkles hugging the ring */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {SPARKS.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#bff4ff] shadow-[0_0_10px_3px_rgb(120_225_255/.75)] animate-[hero-twinkle_3.2s_ease-in-out_infinite] motion-reduce:animate-none"
            style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size, animationDelay: `${p.delay}s` }}
          />
        ))}
      </div>

      {/* the portrait itself */}
      <motion.div
        className="absolute inset-0 -rotate-[3deg] drop-shadow-[0_40px_50px_rgb(4_40_70/.35)]"
        initial={reduce ? false : { opacity: 0, scale: 0.85, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 1.2, ease: EASE }}
      >
        <div className="h-full w-full bg-white" style={{ clipPath: 'url(#hero-squircle)' }}>
          <img
            src="/img/site/hero-nurse.webp"
            alt="Smiling Mypharma healthcare professional in scrubs with a stethoscope"
            width={909}
            height={810}
            fetchPriority="high"
            className="h-full w-full object-cover object-[60%_30%]"
          />
        </div>
      </motion.div>
    </div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const headline = ['Skin and hair', 'science, made', 'in Kerala.']

  return (
    <section
      className="relative isolate overflow-hidden bg-[#f1f3f5] text-ink lg:flex lg:min-h-[100svh] lg:items-center"
      aria-label="Introduction"
    >
      {/* soft grey discs on the left, as in the reel */}
      <div aria-hidden className="absolute -left-[18%] top-[8%] -z-20 aspect-square w-[70%] rounded-full bg-white/70 lg:w-[46%]" />
      <div aria-hidden className="absolute -bottom-[30%] -left-[10%] -z-20 aspect-square w-[60%] rounded-full bg-[#e7eaee] lg:w-[34%]" />

      {/* big pale crosses */}
      <Plus className="left-[30%] top-[6%] -z-10 hidden h-40 w-40 text-[#c9d3f4]/60 lg:block" />
      <Plus className="-left-6 bottom-[2%] -z-10 hidden h-28 w-28 text-[#d6dcf5]/70 lg:block" />

      {/* popping crosses */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 lg:right-[50%]">
        {POPS.map((p, i) => (
          <Plus
            key={i}
            className={`${p.c} ${p.tone} animate-[hero-pop_var(--dur)_ease-in-out_infinite] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100`}
            style={{ '--dur': `${p.dur}s`, animationDelay: `${p.d}s` } as React.CSSProperties}
          />
        ))}
      </div>

      {/* desktop droplet, bleeding off the right edge */}
      <motion.div
        aria-hidden
        className="absolute inset-y-0 right-0 -z-10 hidden w-[56%] lg:block"
        initial={reduce ? false : { opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <Droplet id="drop-lg" className="h-full w-full" />
        <div className="absolute inset-0 overflow-hidden">
          {SPECKS.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white/80 animate-[hero-speck_var(--dur)_ease-in-out_infinite] motion-reduce:animate-none"
              style={{ left: `${20 + s.x * 0.8}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s`, '--dur': `${s.dur}s` } as React.CSSProperties}
            />
          ))}
        </div>
        <svg viewBox="0 0 24 24" className="absolute bottom-[14%] right-[9%] h-10 w-10 text-white/70 animate-[hero-twinkle_4s_ease-in-out_infinite] motion-reduce:animate-none">
          <path d="M12 0c.8 6.4 5.6 11.2 12 12-6.4.8-11.2 5.6-12 12-.8-6.4-5.6-11.2-12-12C6.4 11.2 11.2 6.4 12 0z" fill="currentColor" />
        </svg>
      </motion.div>

      <div className="container-x relative grid w-full items-center gap-12 pb-16 pt-28 md:pt-36 lg:grid-cols-[1fr_1fr] lg:gap-8 lg:py-32">
        {/* copy */}
        <div className="min-w-0">
          <motion.p {...rise(0.1)} className="eyebrow mb-6 text-[0.72rem] text-cyan-deep sm:text-[0.8rem]">
            Mypharma Laboratories · Est. 12.12.2012
          </motion.p>
          <h1 className="font-display text-[clamp(2.4rem,5.2vw,4.75rem)] font-bold leading-[1.12] tracking-[-0.03em]">
            {headline.map((line, i) => (
              <motion.span
                key={line}
                className="block bg-[linear-gradient(90deg,#1366a6_0%,#1188b8_45%,#14a3a3_100%)] bg-clip-text pb-[0.06em] text-transparent"
                initial={reduce ? false : { opacity: 0, y: 28, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.2 + i * 0.14, duration: 0.9, ease: EASE }}
              >
                {line}
              </motion.span>
            ))}
          </h1>
          <motion.p {...rise(0.65)} className="mt-7 max-w-lg text-base leading-relaxed text-ink/75 sm:text-lg md:text-xl">
            Over 60 dermatology formulations across 17 therapeutic ranges, kept{' '}
            <span className="font-semibold text-cyan-deep">Patients Pocket Friendly</span>.
          </motion.p>
          <motion.div {...rise(0.8)} className="mt-9 flex flex-wrap gap-3">
            <MagneticButton as={Link} to="/products" variant="dark">
              Explore the formulary
            </MagneticButton>
            <MagneticButton as={Link} to="/aboutus" variant="ghost-dark">
              Our story
            </MagneticButton>
          </motion.div>
          <motion.dl {...rise(0.95)} className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-ink/15 pt-6 sm:gap-6">
            {[
              ['64', 'Formulations'],
              ['17', 'Ranges'],
              ['2012', 'Founded'],
            ].map(([n, l]) => (
              <div key={l} className="flex min-w-0 flex-col-reverse">
                <dt className="mt-1 truncate font-mono text-[0.62rem] uppercase tracking-[0.08em] text-ink/65 sm:text-[0.75rem] sm:tracking-[0.12em]">{l}</dt>
                <dd className="display text-[2.1rem] text-ink sm:text-5xl">{n}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* visual */}
        <div className="relative mx-auto mt-4 w-full max-w-[460px] md:max-w-[520px] lg:mr-0 lg:mt-0">
          {/* phone/tablet droplet sits behind the portrait */}
          <motion.div
            aria-hidden
            className="absolute -inset-x-[10%] -bottom-[10%] -top-[6%] -z-10 overflow-hidden rounded-[48%_52%_44%_56%/38%_42%_58%_62%] lg:hidden"
            initial={reduce ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <Droplet id="drop-sm" className="h-full w-full" />
            {SPECKS.slice(0, 16).map((s, i) => (
              <span
                key={i}
                className="absolute rounded-full bg-white/80 animate-[hero-speck_var(--dur)_ease-in-out_infinite] motion-reduce:animate-none"
                style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s`, '--dur': `${s.dur}s` } as React.CSSProperties}
              />
            ))}
          </motion.div>
          <div className="px-[8%] py-[6%] lg:p-0">
            <Portrait reduce={reduce} />
          </div>
        </div>
      </div>
    </section>
  )
}
