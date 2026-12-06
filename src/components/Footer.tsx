import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Logo } from './Nav'
import { lines, rangesFor, type Line } from '../data/catalog'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])
  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink text-bone">
      <div className="container-x grid gap-12 pb-10 pt-20 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:pt-28">
        <div>
          <Logo className="h-12" dark />
          <p className="mt-6 max-w-xs text-sm text-bone/60">Pharmaceutical and cosmetic products, delivered all over Kerala since 2012.</p>
          <div className="mt-8 space-y-1 text-sm">
            <a className="block hover:text-accent" href="mailto:admin@mypharma.org.in">admin@mypharma.org.in</a>
            <a className="block hover:text-accent" href="tel:+919072300502">+91 90723 00502</a>
          </div>
        </div>
        {(['dermis', 'cuteis'] as Line[]).map((l) => (
          <div key={l}>
            <p className="eyebrow mb-4 text-accent-soft/60">{lines[l].name}</p>
            <ul className="space-y-1.5 text-sm text-bone/70">
              {rangesFor(l).map((r) => (
                <li key={r.slug}>
                  <Link className="hover:text-bone" to={`/products/${l}?range=${r.slug}`}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="eyebrow mb-4 text-accent-soft/60">Company</p>
          <ul className="space-y-1.5 text-sm text-bone/70">
            {[['/', 'Home'], ['/aboutus', 'About us'], ['/products', 'Products'], ['/gallery', 'Gallery'], ['/careers', 'Careers']].map(([to, l]) => (
              <li key={to}><Link className="hover:text-bone" to={to}>{l}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="overflow-hidden" aria-hidden>
        <motion.p style={{ y }} className="wordmark -mb-[0.08em] select-none whitespace-nowrap text-center text-[21vw] opacity-80">
          Mypharma
        </motion.p>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-bone/10 py-6 text-xs text-bone/60 md:flex-row">
        <p>© {new Date().getFullYear()} Mypharma Laboratories. All rights reserved.</p>
        <p>Product information is for healthcare professionals. Use only as directed by a physician.</p>
      </div>
    </footer>
  )
}
