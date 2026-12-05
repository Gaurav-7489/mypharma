import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'
import { LiquidGlass } from './LiquidGlass'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
})

export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section
      className="plus-field-light relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7fafb_0%,#eaf4f7_100%)] pb-0 pt-28 text-ink md:pt-40"
      aria-label="Introduction"
    >
      <div className="container-x relative">
        <div className="max-w-4xl">
          <motion.p {...rise(0.1)} className="eyebrow mb-6 text-cyan-deep">
            Mypharma Laboratories · Est. 12.12.2012
          </motion.p>
          <motion.h1 {...rise(0.2)} className="display text-[clamp(2.6rem,7.6vw,6.8rem)] text-ink">
            Skin and hair science,{' '}
            <em className="!bg-[linear-gradient(90deg,#066a8f,#0aa3cc)] bg-clip-text !text-transparent">made in Kerala.</em>
          </motion.h1>
          <motion.p {...rise(0.35)} className="mt-8 max-w-lg text-lg leading-relaxed text-ink/75 md:text-xl">
            Over 60 dermatology formulations across 17 therapeutic ranges, kept <span className="font-semibold text-cyan-deep">Patients Pocket Friendly</span>.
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
      </div>

      {/* Full-width video band, edge to edge of the screen */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative mt-16 h-[min(80svh,760px)] min-h-[420px] w-full overflow-hidden bg-cyan-deep md:mt-20"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
          src="/img/site/hero-banner.mp4"
          poster="/img/site/hero-banner-poster.jpg"
          autoPlay={!reduce}
          muted
          loop
          playsInline
          preload="auto"
          aria-label="Animated Mypharma banner featuring a smiling healthcare professional"
          role="img"
        />
        {/* soft fade from the page colour into the video */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f7fafb] to-transparent" />

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -90 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.8, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-[5vw] top-[12%] grid h-24 w-24 place-items-center rounded-full bg-ink text-cyan-soft md:h-28 md:w-28"
          aria-hidden
        >
          <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_26s_linear_infinite] motion-reduce:animate-none" aria-hidden>
            <defs>
              <path id="hero-badge-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <text fontSize="10.5" letterSpacing="2.2" fontFamily="JetBrains Mono, monospace" fill="currentColor">
              <textPath href="#hero-badge-path">PATIENTS POCKET FRIENDLY · PPF ·</textPath>
            </text>
          </svg>
          <svg viewBox="0 0 20 20" className="h-6 w-6 text-cyan" aria-hidden>
            <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="5" />
          </svg>
        </motion.div>

        <LiquidGlass tone="dark" radius={20} strength={26} bezel={14} className="absolute bottom-[8%] left-[5vw] max-w-[260px] p-5 text-bone">
          <p className="eyebrow text-cyan-soft/80">Flagship</p>
          <p className="display mt-1 text-3xl">Hairfaire XL</p>
          <p className="mt-1 text-sm text-bone/80">Baicapil 2% serum for hair fall.</p>
        </LiquidGlass>
      </motion.div>
    </section>
  )
}
