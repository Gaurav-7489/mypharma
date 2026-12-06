import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'

const EASE = [0.16, 1, 0.3, 1] as const

const rise = (delay: number, reduce: boolean | null) => ({
  initial: reduce ? false : { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: EASE },
})

/** Looping background video that only plays while on screen, and never for reduced-motion users. */
export function AmbientVideo({ name = 'liquid-graphite', className = '' }: { name?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const v = ref.current
    if (!v || reduce) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [reduce])
  return (
    <video ref={ref} className={className} poster={`/video/${name}-poster.jpg`} muted loop playsInline preload={reduce ? 'none' : 'auto'} aria-hidden>
      <source src={`/video/${name}.webm`} type="video/webm" />
      <source src={`/video/${name}.mp4`} type="video/mp4" />
    </video>
  )
}

const strip = [
  { src: '/img/products/hf-xl-serum.webp', name: 'Hairfaire XL' },
  { src: '/img/products/myketo-lotion.webp', name: 'Myketo' },
  { src: '/img/products/mysunguard.webp', name: 'Mysunguard' },
  { src: '/img/products/mydew-cream.webp', name: 'Mydew' },
]

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.2])
  const markY = useTransform(scrollYProgress, [0, 1], ['18%', '-10%'])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])

  return (
    <section ref={ref} className="relative isolate h-[100svh] min-h-[680px] overflow-hidden bg-ink text-bone" aria-label="Introduction">
      {/* footage */}
      <motion.div aria-hidden style={{ scale: reduce ? 1 : videoScale }} className="absolute inset-0 -z-20">
        <AmbientVideo className="h-full w-full object-cover" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(11_15_16/.7)_0%,rgb(11_15_16/.15)_30%,rgb(11_15_16/.2)_60%,rgb(11_15_16/.85)_100%)]" />
      <div aria-hidden className="hairline-grid absolute inset-0 -z-10 opacity-60" />

      {/* corner labels */}
      <motion.div {...rise(0.1, reduce)} className="container-x absolute inset-x-0 top-24 flex items-start justify-between gap-6 md:top-28">
        <p className="eyebrow text-bone/70">/ Mypharma Laboratories</p>
        <p className="eyebrow hidden text-right text-bone/70 sm:block">
          Kerala, India
          <br />
          Est. 12.12.2012
        </p>
      </motion.div>

      {/* headline */}
      <motion.div style={reduce ? undefined : { y: copyY, opacity: fade }} className="container-x absolute inset-x-0 top-[22%] flex flex-col items-center text-center md:top-[24%]">
        <h1 className="display max-w-[15ch] text-[clamp(2.5rem,5.6vw,5.4rem)] leading-[1.02]">
          {['Skin and hair science,', 'made in Kerala.'].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: '110%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.25 + i * 0.12, duration: 1.1, ease: EASE }}
              >
                {i === 1 ? <em>{line}</em> : line}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p {...rise(0.6, reduce)} className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-bone/70 md:text-base">
          Over 60 dermatology formulations across 17 therapeutic ranges, kept <span className="text-bone">Patients Pocket Friendly</span>.
        </motion.p>
        <motion.div {...rise(0.75, reduce)} className="mt-8 flex flex-wrap justify-center gap-3">
          <MagneticButton as={Link} to="/products" variant="light">
            Explore the formulary
          </MagneticButton>
          <MagneticButton as={Link} to="/aboutus" variant="ghost">
            Our story
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* bottom: stats + flagship strip, then the wordmark */}
      <div className="absolute inset-x-0 bottom-0">
        <motion.div {...rise(0.95, reduce)} className="container-x relative z-10 flex items-end justify-between gap-6 border-b border-bone/10 pb-5">
          <dl className="grid grid-cols-3 gap-6 sm:gap-10">
            {[
              ['64', 'Formulations'],
              ['17', 'Ranges'],
              ['02', 'Product lines'],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="eyebrow mt-1 text-[0.6rem] text-bone/55 sm:text-[0.68rem]">{l}</dt>
                <dd className="display text-3xl sm:text-4xl">{n}</dd>
              </div>
            ))}
          </dl>
          <div className="hidden items-end gap-3 md:flex">
            <p className="eyebrow mb-1 mr-2 text-right text-[0.65rem] text-bone/55">
              / Flagships
              <br />
              04 of 64
            </p>
            {strip.map((p, i) => (
              <motion.div
                key={p.name}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05 + i * 0.07, duration: 0.8, ease: EASE }}
                className="h-16 w-16 overflow-hidden rounded-lg bg-paper p-1.5 ring-1 ring-white/10 lg:h-20 lg:w-20"
              >
                <img src={p.src} alt={p.name} className="h-full w-full object-contain" decoding="async" />
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.p
          aria-hidden
          style={{ y: reduce ? '18%' : markY }}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.6, ease: EASE }}
          className="wordmark -mb-[0.06em] select-none whitespace-nowrap text-center text-[21vw]"
        >
          Mypharma
        </motion.p>
      </div>
    </section>
  )
}
