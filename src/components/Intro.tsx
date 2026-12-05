import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

/**
 * First-visit onboarding: a simple, logo-first welcome. The logo fades in on a light
 * background, a thin progress line fills, and the screen fades away.
 * Plays once per browser session. Skippable with a click, tap, key press or the Skip
 * button. Skipped entirely for reduced-motion users.
 */
const KEY = 'mypharma-intro-seen'
const DURATION = 2200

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
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-paper text-ink"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }}
        >
          <motion.img
            src="/img/site/logo.png"
            alt=""
            width={288}
            height={76}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="h-14 w-auto md:h-20"
          />

          <div className="mt-10 h-px w-48 overflow-hidden bg-ink/10 md:w-72">
            <motion.div
              className="h-full w-full origin-left bg-cyan-deep"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.3, duration: DURATION / 1000 - 0.6, ease: 'linear' }}
            />
          </div>

          <button
            type="button"
            onClick={() => setShow(false)}
            className="absolute bottom-8 right-6 rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-ink/50 transition-colors hover:text-ink md:right-10"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
