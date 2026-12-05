import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

/**
 * First-visit onboarding: a short branded intro (logo, plus-sign motif and a progress line)
 * that lifts away to reveal the site. Shown once per browser session, skippable with a click,
 * tap or key press, and skipped entirely for reduced-motion users.
 */
const KEY = 'mypharma-intro-seen'
const DURATION = 2300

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
          className="fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-ink text-bone"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div aria-hidden className="plus-field absolute inset-0" />
          <div aria-hidden className="absolute -right-40 top-1/3 h-[32rem] w-[32rem] rounded-full bg-cyan/20 blur-[120px]" />

          <div className="relative flex flex-col items-center gap-8">
            <motion.img
              src="/img/site/logo.png"
              alt=""
              width={288}
              height={76}
              initial={{ opacity: 0, y: 18, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-14 w-auto brightness-0 invert md:h-20"
            />
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
              className="h-px w-56 origin-left bg-cyan md:w-80"
            />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="eyebrow text-cyan-soft/80"
            >
              Skin &amp; hair science · Made in Kerala
            </motion.p>
          </div>

          <button
            type="button"
            onClick={() => setShow(false)}
            className="absolute bottom-8 right-6 rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-bone/60 hover:text-bone md:right-10"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
