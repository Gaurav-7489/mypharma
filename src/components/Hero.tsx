import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Hero photo. Drop the image in `public/img/hero/` and put its path here,
 * e.g. '/img/hero/pipette.webp'. A light, clean studio shot works best (about 2000px wide).
 * While this is null the hero shows the brand liquid footage, re-toned to clinical white.
 */
const HERO_PHOTO: string | null = null
const HERO_PHOTO_ALT = 'A pipette releasing a drop of serum into a glass dish'

const rise = (delay: number, reduce: boolean | null) => ({
  initial: reduce ? false : { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: EASE },
})

/** Looping background video that only plays while on screen, and never for reduced-motion users. */
export function AmbientVideo({ name = 'liquid-blue', className = '', speed = 1 }: { name?: string; className?: string; speed?: number }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const v = ref.current
    if (!v || reduce) return
    // mobile browsers only autoplay when the video is muted as an attribute, not just a property
    v.muted = true
    v.defaultMuted = true
    v.setAttribute('muted', '')
    let visible = false
    const play = () => {
      if (!visible) return
      v.playbackRate = speed
      v.play().catch(() => {})
    }
    // some phones (battery saver, data saver) refuse autoplay until the first touch or scroll
    const kick = () => play()
    const opts = { passive: true } as const
    window.addEventListener('touchstart', kick, opts)
    window.addEventListener('pointerdown', kick, opts)
    window.addEventListener('scroll', kick, opts)
    v.addEventListener('canplay', play)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) play()
      else v.pause()
    })
    io.observe(v)
    return () => {
      io.disconnect()
      v.removeEventListener('canplay', play)
      window.removeEventListener('touchstart', kick)
      window.removeEventListener('pointerdown', kick)
      window.removeEventListener('scroll', kick)
    }
  }, [reduce, speed])
  return (
    <video ref={ref} className={className} poster={`/video/${name}-poster.jpg`} muted autoPlay={!reduce} loop playsInline preload={reduce ? 'none' : 'auto'} aria-hidden>
      <source src={`/video/${name}.webm`} type="video/webm" />
      <source src={`/video/${name}.mp4`} type="video/mp4" />
    </video>
  )
}

const stats = [
  ['64', 'Formulations'],
  ['17', 'Therapeutic ranges'],
  ['02', 'Product lines'],
] as const

const pillars = ['Science', 'Formulation', 'Manufacturing', 'Quality']

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14])
  const arcY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  // on phones the hero is taller than the screen, so the copy stays put instead of drifting and fading
  const [wide, setWide] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const on = () => setWide(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  const drift = !reduce && wide

  return (
    <section ref={ref} className="relative isolate flex flex-col overflow-hidden bg-bone text-ink lg:h-[100svh] lg:min-h-[720px]" aria-label="Introduction">
      {/* faint column rules, as on a lab notebook */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_right,rgb(7_26_51/.05)_1px,transparent_1px)] bg-[length:calc(100%/6)_100%]" />

      <div className="relative flex flex-1 flex-col lg:flex-row lg:items-center">
        {/* copy */}
        <motion.div style={drift ? { y: copyY, opacity: fade } : undefined} className="container-x relative z-10 pb-10 pt-28 md:pt-36 lg:pb-0 lg:pt-20">
          <motion.p {...rise(0.1, reduce)} className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-ink/80">
            <span>Dermatology</span>
            <span aria-hidden className="text-ink/30">/</span>
            <span>Haircare</span>
            <span aria-hidden className="text-ink/30">/</span>
            <span>Skincare</span>
          </motion.p>
          <motion.span
            aria-hidden
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
            className="mt-4 block h-[2px] w-16 origin-left bg-accent-ink"
          />

          <h1 className="display mt-7 text-[clamp(2.7rem,6.2vw,5.6rem)] leading-[0.98] tracking-[-0.02em]! md:mt-9">
            {['Dermatology', 'Formulations', 'from Kerala.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.07em]">
                <motion.span
                  className={`block ${i === 2 ? 'text-accent-ink' : ''}`}
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.25 + i * 0.1, duration: 1.1, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p {...rise(0.6, reduce)} className="mt-6 max-w-[34ch] text-base leading-relaxed text-ink/65 md:mt-8 md:text-lg lg:max-w-[38ch]">
            A technology-driven pharmaceutical company developing safe, effective and accessible skin and hair care formulations.
          </motion.p>

          <motion.div {...rise(0.75, reduce)} className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4 sm:gap-x-6 md:mt-10">
            <MagneticButton as={Link} to="/products" variant="dark" className="max-sm:px-5">
              Explore formulations
            </MagneticButton>
            <Link to="/aboutus" className="group inline-flex items-center gap-3 text-sm font-semibold">
              <span className="grid h-11 w-11 shrink-0 place-items-center sm:h-12 sm:w-12 rounded-full ring-1 ring-inset ring-ink/25 transition-colors duration-300 group-hover:bg-ink group-hover:text-bone group-hover:ring-ink">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden>
                  <path d="M4 12 12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              Our story
            </Link>
          </motion.div>
        </motion.div>

        {/* media: full-bleed on the right with a diagonal edge; below the copy on phones */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: wide ? 0 : 24, x: wide ? 40 : 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: 0.2, duration: 1.4, ease: EASE }}
          className="hero-media relative mx-[clamp(1.25rem,4vw,3.5rem)] mb-8 aspect-[4/3] overflow-hidden rounded-[28px] ring-1 ring-ink/5 sm:aspect-[16/10] lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:mb-0 lg:aspect-auto lg:w-[57%] lg:rounded-none lg:ring-0"
        >
          <motion.div style={{ scale: reduce ? 1 : mediaScale }} className="absolute inset-0">
            {HERO_PHOTO ? (
              <img src={HERO_PHOTO} alt={HERO_PHOTO_ALT} className="h-full w-full object-cover" fetchPriority="high" decoding="async" />
            ) : (
              <AmbientVideo className="hero-liquid h-full w-full object-cover" speed={1.35} />
            )}
          </motion.div>
          {/* soften the edge where the media meets the page */}
          <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(100deg,var(--color-bone)_8%,rgb(244_247_251/0)_34%)] lg:block" />
          {/* medical-blue arc, the brand accent */}
          <motion.div
            aria-hidden
            style={{ y: reduce ? 0 : arcY }}
            className="absolute -bottom-[30%] -right-[14%] aspect-square w-[58%] rounded-full bg-[radial-gradient(circle_at_30%_30%,#3b82d6_0%,var(--color-accent-ink)_45%,var(--color-ink-2)_100%)] opacity-90 mix-blend-multiply lg:-bottom-[30%] lg:-right-[14%] lg:w-[52%]"
          />
        </motion.div>

        {/* right rail */}
        <motion.div {...rise(0.9, reduce)} className="absolute right-0 top-28 z-10 hidden w-[13%] min-w-[180px] border-l border-ink/10 pl-8 xl:block" style={{ height: 'calc(100% - 7rem)' }}>
          <span aria-hidden className="block h-[2px] w-8 bg-accent-ink" />
          <ul className="eyebrow mt-6 space-y-2.5 text-ink/75">
            {pillars.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* stats band */}
      <motion.div {...rise(1, reduce)} className="relative z-10 border-t border-ink/10 bg-bone/80 backdrop-blur-md">
        <div className="container-x grid grid-cols-3 gap-y-6 py-6 md:py-8 lg:grid-cols-[1fr_1fr_1fr_1.3fr] lg:items-center">
          {stats.map(([n, l], i) => (
            <div key={l} className={`flex min-w-0 flex-col justify-start ${i > 0 ? 'border-l border-ink/10 pl-3 sm:pl-8' : 'pr-3'}`}>
              <p className="display text-[2rem] leading-none sm:text-4xl md:text-5xl">{n}</p>
              <p className="eyebrow mt-2 min-h-[2.6em] text-[0.58rem] leading-snug tracking-[0.08em] text-ink/60 sm:min-h-0 sm:text-[0.7rem] sm:tracking-[0.12em]">{l}</p>
            </div>
          ))}
          <p className="col-span-3 border-l-2 border-accent-ink pl-5 text-lg leading-snug md:text-xl lg:col-span-1 lg:ml-8">
            A dermatology-led pharmaceutical company from Kerala.
          </p>
        </div>
      </motion.div>
    </section>
  )
}
