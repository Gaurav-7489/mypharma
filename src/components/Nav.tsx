import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { LiquidGlass } from './LiquidGlass'
import { lines, rangesFor, type Line } from '../data/catalog'

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products', mega: true },
  { to: '/gallery', label: 'Gallery' },
  { to: '/careers', label: 'Careers' },
  { to: '/aboutus', label: 'About us' },
]

export function Nav() {
  const { pathname } = useLocation()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const [open, setOpen] = useState(false)
  // pages that open on a dark block (home and Careers heroes) use the light nav tone
  const onDark = (pathname === '/careers' || pathname === '/') && !scrolled

  // hide as soon as the reader scrolls down; only come back after a deliberate scroll up
  // (smooth scrolling produces tiny reverse steps that used to flash the bar over content)
  const upRun = useRef(0)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    const dy = y - prev
    setScrolled(y > window.innerHeight * 0.85)
    if (open || mega || y < 120) {
      upRun.current = 0
      setHidden(false)
      return
    }
    if (dy > 0) {
      upRun.current = 0
      setHidden(true)
    } else if (dy < 0) {
      upRun.current -= dy
      if (upRun.current > 80) setHidden(false)
    }
  })

  useEffect(() => {
    setOpen(false)
    setMega(false)
  }, [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
  }, [open])

  const tone = onDark ? 'text-bone' : 'text-ink'

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: hidden ? -130 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50 pt-3 md:pt-5"
        onMouseLeave={() => setMega(false)}
      >
        <div className="container-x">
          <LiquidGlass
            tone={onDark ? 'dark' : 'light'}
            radius={28}
            strength={46}
            bezel={18}
            className={`flex h-14 items-center justify-between pl-3 pr-2 transition-colors duration-500 md:h-16 md:pl-4 ${tone}`}
          >
            <Link to="/" className="flex shrink-0 items-center" aria-label="Mypharma Laboratories home">
              <Logo className="h-8 md:h-10" dark={onDark} />
            </Link>
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === '/'}
                  onMouseEnter={() => setMega(!!l.mega)}
                  onFocus={() => setMega(!!l.mega)}
                  className="relative rounded-full px-4 py-2 text-sm font-medium"
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className={`absolute inset-0 rounded-full ${onDark ? 'bg-bone/12' : 'bg-ink/[.06]'}`}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{l.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a
                href="mailto:admin@mypharma.org.in"
                className={`hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:inline-flex ${onDark ? 'bg-bone text-ink hover:bg-accent' : 'bg-ink text-bone hover:bg-accent hover:text-ink'}`}
              >
                Contact
              </a>
              <button
                className="grid h-11 w-11 place-items-center rounded-full lg:hidden"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
              >
                <span className="relative block h-3 w-5">
                  <motion.span animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }} className="absolute left-0 top-0 h-0.5 w-5 rounded bg-current" />
                  <motion.span animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }} className="absolute bottom-0 left-0 h-0.5 w-5 rounded bg-current" />
                </span>
              </button>
            </div>
          </LiquidGlass>

          <AnimatePresence>
            {mega && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2 hidden origin-top lg:block"
              >
                <LiquidGlass radius={28} strength={30} bezel={24} tone="light" style={{ background: '#fbfcfe', backdropFilter: 'none', WebkitBackdropFilter: 'none' }} className="grid grid-cols-[1.3fr_1fr_.9fr] gap-10 p-8 text-ink">
                  {(['dermis', 'cuteis'] as Line[]).map((line) => (
                    <div key={line}>
                      <p className="eyebrow mb-1 text-accent-ink">{lines[line].tagline}</p>
                      <Link to={`/products/${line}`} className="display mb-4 block text-4xl hover:text-accent-ink">
                        {lines[line].name}
                      </Link>
                      <ul className={`grid gap-x-6 gap-y-1.5 ${line === 'dermis' ? 'grid-cols-2' : ''}`}>
                        {rangesFor(line).map((r) => (
                          <li key={r.slug}>
                            <Link to={`/products/${line}?range=${r.slug}`} className="group flex items-center gap-2 text-sm text-ink/70 hover:text-ink">
                              <span className="h-px w-3 bg-ink/30 transition-all group-hover:w-5 group-hover:bg-accent" />
                              {r.label}
                              <span className="font-mono text-[10px] text-ink/55">{r.products.length}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <Link to="/products" className="group relative overflow-hidden rounded-2xl bg-ink p-6 text-bone">
                    <img src="/img/products/hairfaire-xl-serum.webp" alt="" className="absolute -right-6 bottom-0 w-40 rotate-6 rounded-lg opacity-90 transition-transform duration-700 group-hover:rotate-0 group-hover:scale-105" />
                    <p className="eyebrow text-accent-soft/70">Full catalogue</p>
                    <p className="display mt-2 max-w-[8ch] text-3xl">See all 60+ products</p>
                    <span className="mt-6 inline-block text-sm text-accent">Browse →</span>
                  </Link>
                </LiquidGlass>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-28 text-bone lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 + i * 0.04, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-bone/10"
                >
                  <NavLink to={l.to} end={l.to === '/'} className={({ isActive }) => `display flex items-baseline justify-between py-4 text-5xl ${isActive ? 'text-accent' : ''}`}>
                    {l.label}
                    <span className="font-mono text-xs text-bone/60">0{i + 1}</span>
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="mt-8 grid grid-cols-2 gap-6 text-sm">
              {(['dermis', 'cuteis'] as Line[]).map((line) => (
                <div key={line}>
                  <p className="eyebrow mb-2 text-accent-soft/60">{lines[line].name}</p>
                  <ul className="space-y-1.5 text-bone/70">
                    {rangesFor(line).map((r) => (
                      <li key={r.slug}>
                        <Link to={`/products/${line}?range=${r.slug}`}>{r.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </motion.div>
            <div className="mt-auto pt-10 text-sm text-bone/60">
              <a href="mailto:admin@mypharma.org.in" className="block">admin@mypharma.org.in</a>
              <a href="tel:+919072300502" className="block">+91 90723 00502</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/** Official Mypharma Laboratories logo. `dark` renders it white for dark surfaces. */
export function Logo({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  return (
    <img
      src="/img/site/logo.png"
      alt="Mypharma Laboratories"
      width={288}
      height={76}
      decoding="async"
      className={`w-auto max-w-none object-contain ${dark ? 'brightness-0 invert' : ''} ${className}`}
    />
  )
}
