import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
})

/**
 * Banner-style hero, matching the live site: a light grey field with large soft crosses,
 * a bold blue headline on the left, and the live banner animation (nurse on a blue sweep)
 * on the right. The headline is real text, so it stays selectable and readable by screen readers.
 */
export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section className="relative isolate overflow-hidden bg-[#efefef] pb-20 pt-28 text-ink md:pt-36" aria-label="Introduction">
      {/* soft background crosses, as in the banner */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <svg viewBox="0 0 20 20" className="absolute left-[47%] top-[9%] hidden h-10 w-10 text-[#0a9fd0] md:block" aria-hidden>
          <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="5" />
        </svg>
        <svg viewBox="0 0 20 20" className="absolute bottom-[6%] left-[47%] h-7 w-7 text-[#0a9fd0]" aria-hidden>
          <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="5" />
        </svg>
      </div>

      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-6">
        <div className="relative z-10">
          <motion.p {...rise(0.1)} className="eyebrow mb-6 text-[#0a7fa6]">
            Mypharma Laboratories · Est. 12.12.2012
          </motion.p>
          <motion.h1
            {...rise(0.2)}
            className="font-display text-[clamp(2.8rem,6.6vw,6rem)] font-bold leading-[1.08] tracking-[-0.025em] text-transparent bg-clip-text bg-[linear-gradient(90deg,#066a8f,#0aa3cc)]"
          >
            Only Monsoon Covers better than Us
          </motion.h1>
          <motion.p {...rise(0.35)} className="mt-8 max-w-lg text-lg leading-relaxed text-ink/75 md:text-xl">
            Over 60 dermatology formulations across 17 therapeutic ranges, kept <span className="font-semibold text-[#0a7fa6]">Patients Pocket Friendly</span>.
          </motion.p>
          <motion.div {...rise(0.5)} className="mt-10 flex flex-wrap gap-3">
            <MagneticButton as={Link} to="/products" variant="dark">
              Explore the formulary
            </MagneticButton>
            <MagneticButton as={Link} to="/aboutus" variant="ghost-dark">
              Our story
            </MagneticButton>
          </motion.div>
          <motion.dl {...rise(0.65)} className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-ink/15 pt-6">
            {[
              ['64', 'formulations'],
              ['17', 'ranges'],
              ['2012', 'founded'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="display text-[2.6rem] text-ink sm:text-5xl">{n}</dd>
                <dd className="eyebrow mt-1 text-[0.7rem] text-ink/65 sm:text-[0.8rem]">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* live banner animation: the nurse on the blue sweep; the left edge fades into the grey field */}
        <motion.div
          initial={reduce ? false : { opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto aspect-square w-full max-w-[680px] [mask-image:linear-gradient(90deg,transparent_0%,#000_22%)]"
        >
          <video
            className="h-full w-full object-cover"
            src="/img/site/hero-banner.mp4"
            poster="/img/site/hero-banner-poster.jpg"
            autoPlay={!reduce}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden
          />
        </motion.div>
      </div>
    </section>
  )
}
