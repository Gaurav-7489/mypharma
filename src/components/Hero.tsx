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
    <section className="hero-bg relative isolate overflow-hidden pb-20 pt-28 text-bone md:pb-28 md:pt-44" aria-label="Introduction">
      <div aria-hidden className="plus-field absolute inset-0 -z-10" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p {...rise(0.1)} className="eyebrow mb-6 text-cyan-soft">
            Mypharma Laboratories · Est. 12.12.2012
          </motion.p>
          <motion.h1 {...rise(0.2)} className="display text-[clamp(2.6rem,8.4vw,7rem)] text-bone">
            Skin and hair science, <em className="!text-cyan">made in Kerala.</em>
          </motion.h1>
          <motion.p {...rise(0.35)} className="mt-8 max-w-lg text-lg leading-relaxed text-bone/80 md:text-xl">
            Over 60 dermatology formulations across 17 therapeutic ranges, kept <span className="font-display font-semibold text-bone">Patients Pocket Friendly</span>.
          </motion.p>
          <motion.div {...rise(0.5)} className="mt-10 flex flex-wrap gap-3">
            <MagneticButton as={Link} to="/products" variant="cyan">
              Explore the formulary
            </MagneticButton>
            <MagneticButton as={Link} to="/aboutus" variant="ghost">
              Our story
            </MagneticButton>
          </motion.div>
          <motion.dl {...rise(0.65)} className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-bone/15 pt-6">
            {[
              ['64', 'formulations'],
              ['17', 'ranges'],
              ['2012', 'founded'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="display text-[2.6rem] text-bone sm:text-5xl">{n}</dd>
                <dd className="eyebrow mt-1 text-[0.7rem] text-bone/65 sm:text-[0.8rem]">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Visual: nurse portrait in an arch, with a small looping product reel */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px]" aria-hidden>
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 rounded-[2.5rem] border border-cyan/25 bg-[radial-gradient(120%_80%_at_30%_0%,rgb(25_182_224/.35),transparent_60%)]"
          />
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-[9%] bottom-[12%] top-[7%] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-cyan-deep shadow-[0_50px_100px_-40px_rgb(0_0_0/.7)] ring-1 ring-bone/15"
          >
            <img
              src="/img/site/hero-nurse.webp"
              alt=""
              width={909}
              height={810}
              fetchPriority="high"
              className="h-full w-full object-cover object-[60%_30%]"
            />
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ delay: 0.45, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[4%] left-[-2%] w-[42%] overflow-hidden rounded-2xl bg-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/.7)] ring-1 ring-bone/20 sm:left-0"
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
            className="absolute right-[2%] top-[2%] grid h-28 w-28 place-items-center rounded-full bg-cyan text-ink md:h-32 md:w-32"
          >
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full animate-[spin_26s_linear_infinite] motion-reduce:animate-none" aria-hidden>
              <defs>
                <path id="hero-badge-path" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text fontSize="10.5" letterSpacing="2.2" fontFamily="JetBrains Mono, monospace" fill="currentColor">
                <textPath href="#hero-badge-path">PATIENTS POCKET FRIENDLY · PPF ·</textPath>
              </text>
            </svg>
            <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden>
              <path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
            </svg>
          </motion.div>

          <LiquidGlass tone="dark" radius={20} strength={26} bezel={14} className="absolute bottom-[10%] right-[-2%] max-w-[230px] p-5 text-bone sm:right-0">
            <p className="eyebrow text-cyan-soft/80">Flagship</p>
            <p className="display mt-1 text-3xl">Hairfaire XL</p>
            <p className="mt-1 text-sm text-bone/80">Baicapil 2% serum for hair fall.</p>
          </LiquidGlass>
        </div>
      </div>
    </section>
  )
}
