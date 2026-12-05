import { useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ReactLenis, useLenis } from 'lenis/react'
import { Nav } from './Nav'
import { Footer } from './Footer'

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
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        {/* short cross-fade between pages: feels instant on phones */}
        <motion.div
          key={location.pathname}
          className="relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } }}
          exit={{ opacity: 0, transition: { duration: 0.12, ease: 'easeIn' } }}
        >
          <ScrollToTop />
          <main id="main">{outlet}</main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </ReactLenis>
  )
}
