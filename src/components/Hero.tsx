import { useEffect, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'

const EASE = [0.16, 1, 0.3, 1] as const

const rise = (delay: number, reduce: boolean | null) => ({
  initial: reduce ? false : { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: EASE },
})

/** Looping background video that only plays while on screen, and never for reduced-motion users. */
export function AmbientVideo({ className = '', still = false }: { className?: string; still?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const v = ref.current
    if (!v || reduce || still) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [reduce, still])
  if (still) return <img src="/video/blush-cream-poster.jpg" alt="" aria-hidden className={className} />
  return (
    <video
      ref={ref}
      className={className}
      poster="/video/blush-cream-poster.jpg"
      muted
      loop
      playsInline
      preload={reduce ? 'none' : 'auto'}
      aria-hidden
    >
      <source src="/video/blush-cream.webm" type="video/webm" />
      <source src="/video/blush-cream.mp4" type="video/mp4" />
    </video>
  )
}

/** Circular text badge that turns slowly. */
function Badge() {
  const text = 'Patients Pocket Friendly · Since 2012 · '
  return (
    <div className="relative grid h-28 w-28 place-items-center rounded-full bg-rose text-bone shadow-[0_20px_40px_-18px_rgb(168_68_93/.7)] sm:h-36 sm:w-36">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin-slow_22s_linear_infinite] motion-reduce:animate-none" aria-hidden>
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text fontSize="8.6" letterSpacing="1.6" fill="currentColor" style={{ textTransform: 'uppercase', fontFamily: 'var(--font-sans)', fontWeight: 600 }}>
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="font-display text-3xl italic sm:text-4xl" aria-hidden>
        PPF
      </span>
      <span className="sr-only">Patients Pocket Friendly, since 2012</span>
    </div>
  )
}

function ProductCard({ src, name, tag, className, anim }: { src: string; name: string; tag: string; className: string; anim: string }) {
  return (
    <div className={`absolute ${className}`}>
      <div className={`rounded-[1.4rem] bg-white p-2.5 shadow-[0_30px_60px_-24px_rgb(43_27_32/.4)] ring-1 ring-ink/5 ${anim} motion-reduce:animate-none`}>
        <div className="aspect-square overflow-hidden rounded-2xl bg-[#faf5f3]">
          <img src={src} alt="" className="h-full w-full object-contain p-2" decoding="async" />
        </div>
        <p className="flex items-center justify-between gap-3 px-1 pb-0.5 pt-2.5 text-[0.8rem]">
          <span className="font-semibold">{name}</span>
          <span className="hidden text-rose sm:inline">{tag}</span>
        </p>
      </div>
    </div>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const archY = useTransform(scrollYProgress, [0, 1], ['0%', '8%'])

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-bone text-ink" aria-label="Introduction">
      {/* soft blush wash */}
      <div aria-hidden className="absolute -right-[10%] -top-[20%] -z-10 aspect-square w-[70%] rounded-full bg-[radial-gradient(circle,rgb(246_215_222/.9),transparent_65%)]" />
      <div aria-hidden className="absolute -bottom-[30%] -left-[15%] -z-10 aspect-square w-[50%] rounded-full bg-[radial-gradient(circle,rgb(246_231_228/.9),transparent_65%)]" />

      {/* phones and tablets: the cream video sits behind the headline, washed out so text stays readable */}
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[100svh] lg:hidden">
        <AmbientVideo className="h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(251_246_241/.35)_0%,rgb(251_246_241/.7)_45%,#fbf6f1_100%)]" />
      </div>

      <div className="container-x grid min-h-[100svh] items-stretch gap-12 pb-12 pt-28 md:pt-32 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-12">
        {/* copy */}
        <div className="flex min-w-0 flex-col justify-between gap-12 lg:pt-8">
          <div>
            <motion.p {...rise(0.1, reduce)} className="eyebrow flex items-center gap-3 text-rose">
              <span className="h-px w-8 bg-rose/60" aria-hidden />
              <span className="hidden sm:inline">Dermatology · </span>Kerala · Since 12.12.2012
            </motion.p>
            <h1 className="display mt-6 text-[clamp(3rem,7vw,7.4rem)] leading-[0.95]">
              {[
                <>Skin and hair</>,
                <>science, <em>made</em></>,
                <em>in Kerala.</em>,
              ].map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className="block"
                    initial={reduce ? false : { y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.2 + i * 0.12, duration: 1, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p {...rise(0.6, reduce)} className="mt-7 max-w-[30rem] text-lg leading-relaxed text-ink/70 md:text-xl">
              Over 60 dermatology formulations across 17 therapeutic ranges, kept{' '}
              <span className="font-semibold text-rose">Patients Pocket Friendly</span>.
            </motion.p>
            <motion.div {...rise(0.75, reduce)} className="mt-9 flex flex-wrap gap-3">
              <MagneticButton as={Link} to="/products" variant="dark">
                Explore the formulary
              </MagneticButton>
              <MagneticButton as={Link} to="/aboutus" variant="ghost-dark">
                Our story
              </MagneticButton>
            </motion.div>
          </div>

          <motion.dl {...rise(0.9, reduce)} className="grid max-w-lg grid-cols-3 gap-4 border-t border-ink/15 pt-6">
            {[
              ['64', 'Formulations'],
              ['17', 'Ranges'],
              ['2', 'Product lines'],
            ].map(([n, l]) => (
              <div key={l} className="flex min-w-0 flex-col-reverse">
                <dt className="mt-1 truncate text-[0.68rem] font-medium uppercase tracking-[0.12em] text-ink/60 sm:text-xs">{l}</dt>
                <dd className="display text-4xl sm:text-5xl">{n}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* arch with video */}
        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <motion.div
            style={{ y: reduce ? 0 : archY }}
            initial={reduce ? false : { opacity: 0, clipPath: 'inset(100% 0 0 0 round 999px 999px 28px 28px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0 round 999px 999px 28px 28px)' }}
            transition={{ delay: 0.15, duration: 1.4, ease: EASE }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[28px] bg-blush lg:aspect-auto lg:h-full"
          >
            <motion.div style={{ scale: reduce ? 1 : videoScale }} className="absolute inset-0">
              <AmbientVideo className="hidden h-full w-full object-cover lg:block" />
              <AmbientVideo still className="h-full w-full object-cover lg:hidden" />
            </motion.div>
            {/* inner rim */}
            <div aria-hidden className="absolute inset-3 rounded-t-[999px] rounded-b-[20px] ring-1 ring-white/60" />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 1, ease: EASE }}
          >
            <ProductCard
              src="/img/products/mydew-cream.webp"
              name="Mydew Cream"
              tag="Moisturising"
              anim="animate-[float-a_7s_ease-in-out_infinite]"
              className="-left-4 bottom-[12%] w-[44%] max-w-[220px] sm:-left-10 lg:-left-16"
            />
            <ProductCard
              src="/img/products/hf-xl-serum.webp"
              name="Hairfaire XL"
              tag="Hair care"
              anim="animate-[float-b_8s_ease-in-out_infinite]"
              className="-right-2 top-[16%] w-[38%] max-w-[190px] sm:right-6"
            />
          </motion.div>

          <motion.div
            className="absolute bottom-5 right-5 sm:bottom-7 sm:right-7"
            initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -40 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 1.1, duration: 1, ease: EASE }}
          >
            <Badge />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
