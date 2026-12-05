import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'
import { LiquidGlass } from './LiquidGlass'

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
})

// Organic blob used for the large blue sweep, matching the brand banner's curved shapes
const SWEEP = 'rounded-[46%_54%_38%_62%/52%_38%_62%_48%]'

function Cross({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`absolute h-6 w-6 text-cyan md:h-8 md:w-8 ${className}`} aria-hidden>
      <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="5" />
    </svg>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7fafb_0%,#eaf4f7_100%)] pb-20 pt-28 text-ink md:pb-28 md:pt-40"
      aria-label="Introduction"
    >
      <div aria-hidden className="plus-field-light absolute inset-0 -z-10" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <motion.p {...rise(0.1)} className="eyebrow mb-6 text-cyan-deep">
            Mypharma Laboratories · Est. 12.12.2012
          </motion.p>
          <motion.h1 {...rise(0.2)} className="display text-[clamp(2.6rem,7.6vw,6.4rem)] text-ink">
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

        {/* Visual: blue sweep, tilted nurse portrait with double white outline, small product reel */}
        <div className="relative mx-auto aspect-square w-full max-w-[600px]" aria-hidden>
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -6 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className={`absolute inset-[6%_0_0_10%] ${SWEEP} bg-[radial-gradient(90%_70%_at_30%_100%,rgb(0_170_190/.9),transparent_70%),linear-gradient(160deg,#0a9fd0_0%,#0a86b8_50%,#0a6e9c_100%)] shadow-[0_60px_120px_-50px_rgb(4_60_80/.55)]`}
          />
          <div className={`absolute inset-[2%_6%_10%_14%] ${SWEEP} bg-[linear-gradient(200deg,rgb(255_255_255/.22),transparent_45%)]`} />

          {/* tilted white outlines, as in the banner */}
          <div className="absolute inset-[16%_4%_18%_12%] -rotate-[9deg] rounded-[2.6rem] border-2 border-white/90" />
          <div className="absolute inset-[20%_2%_15%_10%] -rotate-[6deg] rounded-[2.8rem] border-2 border-white/60" />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-[18%_7%_20%_15%] -rotate-[8deg] overflow-hidden rounded-[2.4rem] shadow-[0_40px_80px_-30px_rgb(4_40_60/.6)]"
          >
            <img src="/img/site/hero-nurse.webp" alt="" width={909} height={810} fetchPriority="high" className="h-full w-full object-cover object-[60%_30%]" />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ delay: 0.45, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[2%] left-[-2%] w-[38%] overflow-hidden rounded-2xl bg-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/.6)] ring-4 ring-white/90"
            style={{ aspectRatio: '4 / 5' }}
          >
            <video
              className="h-full w-full object-cover"
              src="/img/site/hero-reel.mp4"
              poster="/img/site/hero-reel-poster.jpg"
              autoPlay={!reduce}
              muted
              loop
              playsInline
              preload="metadata"
            />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.6, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.8, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-[0%] top-[0%] grid h-24 w-24 place-items-center rounded-full bg-ink text-cyan-soft md:h-28 md:w-28"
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

          <Cross className="left-[2%] top-[10%]" />
          <Cross className="bottom-[6%] right-[8%] h-5 w-5" />

          <LiquidGlass tone="dark" radius={20} strength={26} bezel={14} className="absolute bottom-[8%] right-[2%] max-w-[220px] p-5 text-bone">
            <p className="eyebrow text-cyan-soft/80">Flagship</p>
            <p className="display mt-1 text-3xl">Hairfaire XL</p>
            <p className="mt-1 text-sm text-bone/80">Baicapil 2% serum for hair fall.</p>
          </LiquidGlass>
        </div>
      </div>
    </section>
  )
}
