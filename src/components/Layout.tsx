import { useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ReactLenis, useLenis } from 'lenis/react'
import { Nav } from './Nav'
import { Footer } from './Footer'
import { Intro } from './Intro'

function ScrollToTop() {
  const { pathname } = useLocation()
  const lenis = useLenis()
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  }, [pathname, lenis])
  return null
}

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: !reduce }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bone">
        Skip to content
      </a>
      <Intro />
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <motion.div key={location.pathname} className="relative">
          <ScrollToTop />
          <main id="main">{outlet}</main>
          <Footer />
          {/* curtain transition */}
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[60] origin-bottom bg-ink"
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.05 } }}
            exit={{ scaleY: 0 }}
            style={{ transformOrigin: 'top' }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-[60] bg-ink"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 0 }}
            exit={{ scaleY: 1, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
            style={{ transformOrigin: 'bottom' }}
          />
        </motion.div>
      </AnimatePresence>
    </ReactLenis>
  )
}
