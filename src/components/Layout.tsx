import { useEffect, useLayoutEffect, useState } from 'react'
import { useLocation, useNavigationType, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ReactLenis, useLenis } from 'lenis/react'
import { Nav } from './Nav'
import { Footer } from './Footer'
import { allProducts } from '../data/catalog'

/* Warm the browser cache with every product photo once the first page has settled,
   so product lists and product pages show their images immediately instead of popping in. */
function preloadProductImages() {
  const run = () => {
    for (const p of allProducts) {
      if (!p.image) continue
      const img = new Image()
      img.decoding = 'async'
      img.src = p.image
    }
  }
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
  if (w.requestIdleCallback) w.requestIdleCallback(run, { timeout: 2500 })
  else setTimeout(run, 1200)
}

/* Scroll position of every history entry, so Back/Forward land where you left off. */
const scrollPositions = new Map<string, number>()

function useRememberScroll() {
  const { key } = useLocation()
  // the cleanup runs as the location changes, while the old page is still on screen
  useLayoutEffect(() => () => void scrollPositions.set(key, window.scrollY), [key])
}

/* New pages open at the top; Back/Forward restore the position the page was left at. */
function ScrollRestore() {
  const location = useLocation()
  const navigationType = useNavigationType()
  // pin the entry this page opened with: while it fades out the router already reports the next one
  const [{ key, navType }] = useState(() => ({ key: location.key, navType: navigationType }))
  const lenis = useLenis()
  useLayoutEffect(() => {
    const y = navType === 'POP' ? (scrollPositions.get(key) ?? 0) : 0
    const jump = () => {
      // Lenis still knows the previous page's height; refresh it or it clamps the jump
      lenis?.resize()
      lenis?.scrollTo(y, { immediate: true, force: true })
      window.scrollTo(0, y)
    }
    jump()
    // the page may still be settling (images, layout); land once more on the next frames
    let id = requestAnimationFrame(() => {
      jump()
      id = requestAnimationFrame(jump)
    })
    return () => cancelAnimationFrame(id)
  }, [key, navType, lenis])
  return null
}

export function Layout() {
  const location = useLocation()
  const outlet = useOutlet()
  useRememberScroll()
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    preloadProductImages()
  }, [])
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: !reduce }}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bone">
        Skip to content
      </a>
      <Nav />
      <AnimatePresence mode="wait">
        {/* short cross-fade between pages: feels instant on phones */}
        <motion.div
          key={location.pathname}
          className="relative"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.25, ease: 'easeOut' } }}
          exit={{ opacity: 0, transition: { duration: 0.12, ease: 'easeIn' } }}
        >
          <ScrollRestore />
          <main id="main">{outlet}</main>
          <Footer />
        </motion.div>
      </AnimatePresence>
    </ReactLenis>
  )
}
