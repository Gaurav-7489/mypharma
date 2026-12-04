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
    <section className="relative overflow-hidden bg-bone pb-20 pt-32 md:pb-28 md:pt-44" aria-label="Introduction">
      <div aria-hidden className="pointer-events-none absolute -right-32 top-10 h-[34rem] w-[34rem] rounded-full bg-cyan/20 blur-[120px]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <motion.p {...rise(0.1)} className="eyebrow mb-6 text-cyan-deep">
            Mypharma Laboratories · Est. 12.12.2012
          </motion.p>
          <motion.h1 {...rise(0.2)} className="display text-[clamp(3.2rem,7.6vw,7rem)] text-ink">
            Skin and hair science, <em className="text-cyan-deep">made in Kerala.</em>
          </motion.h1>
          <motion.p {...rise(0.35)} className="mt-8 max-w-lg text-lg leading-relaxed text-ink/80 md:text-xl">
            Over 60 dermatology formulations across 17 therapeutic ranges, kept <span className="font-display text-2xl text-ink">Patients Pocket Friendly</span>.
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
                <dd className="display text-5xl text-ink">{n}</dd>
                <dd className="eyebrow mt-1 text-ink/70">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="relative mx-auto h-[min(72svh,620px)] w-full max-w-[560px]" aria-hidden>
          <motion.img
            src="/img/products/mycan-tab.webp"
            alt=""
            initial={reduce ? false : { opacity: 0, y: 60, rotate: -6 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ delay: 0.3, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-0 top-[12%] w-[44%] rounded-2xl bg-white object-contain p-3 shadow-[0_40px_80px_-30px_rgb(4_22_29/.5)]"
            style={{ aspectRatio: '4 / 5' }}
          />
          <motion.img
            src="/img/products/mysunguard.webp"
            alt=""
            initial={reduce ? false : { opacity: 0, y: 80, rotate: 5 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ delay: 0.45, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 top-0 w-[46%] rounded-2xl bg-white object-contain p-3 shadow-[0_40px_80px_-30px_rgb(4_22_29/.5)]"
            style={{ aspectRatio: '4 / 5' }}
          />
          <motion.img
            src="/img/products/hairfaire-xl-serum.webp"
            alt=""
            initial={reduce ? false : { opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-[6%] left-[22%] w-[40%] rounded-2xl bg-ink object-contain p-4 shadow-[0_40px_80px_-30px_rgb(4_22_29/.6)]"
            style={{ aspectRatio: '4 / 5' }}
          />
          <LiquidGlass radius={20} strength={26} bezel={14} className="absolute bottom-[-2%] right-[2%] max-w-[240px] p-5 text-ink">
            <p className="eyebrow text-ink/70">Flagship</p>
            <p className="display mt-1 text-3xl">Hairfaire XL</p>
            <p className="mt-1 text-sm text-ink/75">Baicapil 2% serum for hair fall.</p>
          </LiquidGlass>
        </div>
      </div>
    </section>
  )
}
