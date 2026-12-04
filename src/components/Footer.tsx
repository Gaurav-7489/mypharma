import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Logo } from './Nav'
import { lines, rangesFor, type Line } from '../data/catalog'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])
  const letter = 'MYPHARMA'.split('')
  return (
    <footer ref={ref} className="relative overflow-hidden bg-ink text-bone">
      <div className="container-x grid gap-12 pb-10 pt-20 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:pt-28">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" dark />
            <div className="leading-none">
              <p className="text-lg font-extrabold">MYPHARMA</p>
              <p className="eyebrow text-[10px] text-bone/50">Laboratories</p>
            </div>
          </div>
          <p className="mt-6 max-w-xs text-sm text-bone/60">Pharmaceutical and cosmetic products, delivered all over Kerala since 2012.</p>
          <div className="mt-8 space-y-1 text-sm">
            <a className="block hover:text-cyan" href="mailto:admin@mypharma.org.in">admin@mypharma.org.in</a>
            <a className="block hover:text-cyan" href="tel:+919072300502">+91 90723 00502</a>
          </div>
        </div>
        {(['dermis', 'cuteis'] as Line[]).map((l) => (
          <div key={l}>
            <p className="eyebrow mb-4 text-cyan-soft/60">{lines[l].name}</p>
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
          <p className="eyebrow mb-4 text-cyan-soft/60">Company</p>
          <ul className="space-y-1.5 text-sm text-bone/70">
            {[['/', 'Home'], ['/aboutus', 'About us'], ['/products', 'Products'], ['/gallery', 'Gallery'], ['/careers', 'Careers']].map(([to, l]) => (
              <li key={to}><Link className="hover:text-bone" to={to}>{l}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x" aria-hidden>
        <motion.div style={{ y }} className="flex select-none justify-between font-extrabold leading-[0.78] tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(191_234_246/.35)] text-[clamp(4rem,17.5vw,17rem)]">
          {letter.map((c, i) => (
            <motion.span key={i} whileHover={{ color: '#19b6e0', y: -12 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }}>
              {c}
            </motion.span>
          ))}
        </motion.div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t border-bone/10 py-6 text-xs text-bone/40 md:flex-row">
        <p>© {new Date().getFullYear()} Mypharma Laboratories. All rights reserved.</p>
        <p>Product information is for healthcare professionals. Use only as directed by a physician.</p>
      </div>
    </footer>
  )
}
