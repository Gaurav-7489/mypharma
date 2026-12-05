import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

/**
 * First-visit onboarding: a branded intro that plays once per browser session.
 * Plus-signs converge on the logo, pulse rings radiate out, the tagline types in
 * letter by letter, and the screen splits open to reveal the site.
 * Skippable with a click, tap, key press or the Skip button. Skipped for reduced motion.
 */
const KEY = 'mypharma-intro-seen'
const DURATION = 3000
const EASE = [0.16, 1, 0.3, 1] as const
const TAGLINE = 'Skin & hair science · Made in Kerala'

// positions (percent of the stage) for the plus-signs that converge on the logo
const CROSSES = [
  { x: -38, y: -30, s: 1.0, d: 0.0 },
  { x: 40, y: -26, s: 0.7, d: 0.1 },
  { x: -44, y: 22, s: 0.6, d: 0.18 },
  { x: 36, y: 28, s: 0.9, d: 0.06 },
  { x: 2, y: -40, s: 0.5, d: 0.14 },
  { x: -10, y: 38, s: 0.55, d: 0.22 },
]

function Cross({ x, y, s, d }: (typeof CROSSES)[number]) {
  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 20 20"
      className="absolute left-1/2 top-1/2 h-16 w-16 text-cyan md:h-24 md:w-24"
      initial={{ x: `${x}vw`, y: `${y}vh`, opacity: 0, rotate: -200, scale: 0.4 }}
      animate={{ x: '0vw', y: '0vh', opacity: [0, 0.9, 0.9, 0], rotate: 0, scale: s }}
      transition={{ delay: d, duration: 1.5, ease: EASE, times: [0, 0.3, 0.7, 1] }}
      style={{ translateX: '-50%', translateY: '-50%' }}
    >
      <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </motion.svg>
  )
}

export function Intro() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return !sessionStorage.getItem(KEY)
    } catch {
      return false
    }
  })

  useEffect(() => {
    if (!show) return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* storage unavailable: the intro simply shows again next time */
    }
    if (reduce) {
      setShow(false)
      return
    }
    const done = () => setShow(false)
    const t = window.setTimeout(done, DURATION)
    window.addEventListener('pointerdown', done, { once: true })
    window.addEventListener('keydown', done, { once: true })
    return () => {
      window.clearTimeout(t)
      window.removeEventListener('pointerdown', done)
      window.removeEventListener('keydown', done)
    }
  }, [show, reduce])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          role="status"
          aria-label="Welcome to Mypharma Laboratories"
          className="fixed inset-0 z-[80] overflow-hidden text-bone"
        >
          {/* split curtain: top and bottom halves lift away on exit */}
          <motion.div
            aria-hidden
            className="plus-field absolute inset-x-0 top-0 h-1/2 bg-ink"
            exit={{ y: '-101%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          />
          <motion.div
            aria-hidden
            className="plus-field absolute inset-x-0 bottom-0 h-1/2 bg-ink"
            exit={{ y: '101%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
          />
          <div aria-hidden className="absolute -right-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-cyan/20 blur-[120px]" />

          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-0 w-0"
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          >
            {CROSSES.map((c, i) => (
              <Cross key={i} {...c} />
            ))}
            {[0, 0.6].map((d) => (
              <motion.span
                key={d}
                className="absolute left-0 top-0 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan/60 md:h-64 md:w-64"
                initial={{ scale: 0.3, opacity: 0.8 }}
                animate={{ scale: 2.6, opacity: 0 }}
                transition={{ delay: 0.9 + d, duration: 1.6, ease: 'easeOut', repeat: 0 }}
              />
            ))}
          </motion.div>

          <motion.div
            className="relative z-10 flex h-full flex-col items-center justify-center gap-8 px-6"
            exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: 'easeIn' } }}
          >
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.75, duration: 0.9, ease: EASE }}
            >
              <motion.img
                src="/img/site/logo.png"
                alt=""
                width={288}
                height={76}
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ delay: 0.9, duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
                className="h-14 w-auto brightness-0 invert md:h-20"
              />
            </motion.div>

            <div className="relative h-px w-56 overflow-hidden bg-bone/15 md:w-96">
              <motion.div
                className="absolute inset-y-0 left-0 w-full origin-left bg-cyan shadow-[0_0_12px_2px_rgb(25_182_224/.8)]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.4, duration: 1.2, ease: [0.65, 0, 0.35, 1] }}
              />
            </div>

            <p className="eyebrow flex flex-wrap justify-center text-cyan-soft/90" aria-hidden>
              {TAGLINE.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6 + i * 0.025, duration: 0.3 }}
                  className="inline-block whitespace-pre"
                >
                  {ch}
                </motion.span>
              ))}
            </p>
          </motion.div>

          <motion.button
            type="button"
            onClick={() => setShow(false)}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="absolute bottom-8 right-6 z-10 rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-bone/60 transition-colors hover:text-bone md:right-10"
          >
            Skip
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
