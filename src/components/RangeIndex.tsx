import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { lines, ranges } from '../data/catalog'

const EASE = [0.16, 1, 0.3, 1] as const

/* A plain, printed-style index of every range. Replaces the scroll-driven flip book, which
   was too heavy for many phones: no sticky pinning, no per-frame work, hover effects are CSS only. */
export function RangeIndex() {
  return (
    <section className="relative bg-mist py-24 md:py-36" aria-label="Product ranges">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <h2 className="display text-[clamp(2.2rem,5.6vw,5.5rem)]">
            Every range, <em>one index.</em>
          </h2>
          <p className="max-w-xs text-sm text-ink/70 md:text-right">
            {ranges.length} therapeutic ranges across {lines.dermis.name} and {lines.cuteis.name}. Pick one to see its formulations.
          </p>
        </div>

        <div className="hidden grid-cols-[3rem_1fr_6rem_4rem] gap-4 border-b border-ink pb-3 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink/60 md:grid lg:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.3fr)_6rem_4rem]">
          <span>No.</span>
          <span>Range</span>
          <span className="hidden lg:block">For</span>
          <span>Line</span>
          <span className="text-right">Items</span>
        </div>

        <motion.ol
          className="border-t border-ink md:border-t-0"
          initial="hide"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -10% 0px' }}
          variants={{ show: { transition: { staggerChildren: 0.035 } } }}
        >
          {ranges.map((r, i) => {
            const thumbs = r.products.filter((p) => p.image).slice(0, 3)
            return (
              <motion.li
                key={r.line + r.slug}
                variants={{ hide: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}
              >
                <Link
                  to={`/products/${r.line}?range=${r.slug}`}
                  className="group relative isolate grid grid-cols-[2.75rem_1fr_auto] items-center gap-3 border-b border-ink/15 py-4 transition-colors duration-300 hover:text-bone active:bg-ink/5 md:grid-cols-[3.5rem_1fr_6rem_4rem] md:gap-4 md:py-5 lg:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,1.3fr)_6rem_4rem]"
                >
                  {/* ink wipe on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-sm bg-ink transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] [@media(hover:hover)]:group-hover:scale-y-100"
                  />
                  <span className="pl-0 font-mono text-xs text-ink/50 transition-[padding,color] duration-500 group-hover:text-accent md:text-sm [@media(hover:hover)]:group-hover:pl-3">
                    / {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="truncate text-xl font-semibold tracking-tight md:text-3xl">{r.label}</span>
                    {thumbs.length > 0 && (
                      <span className="pointer-events-none hidden shrink-0 -space-x-3 lg:flex" aria-hidden>
                        {thumbs.map((p, k) => (
                          <img
                            key={p.id}
                            src={p.image!}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="h-11 w-11 translate-y-2 rounded-lg bg-white object-contain p-1 opacity-0 shadow-md ring-1 ring-black/5 transition duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0 group-hover:opacity-100"
                            style={{ transitionDelay: `${k * 50}ms`, rotate: `${[-6, 3, -2][k]}deg` }}
                          />
                        ))}
                      </span>
                    )}
                  </span>
                  <span className="hidden min-w-0 truncate text-sm text-ink/60 transition-colors duration-300 group-hover:text-bone/70 lg:block">{r.blurb}</span>
                  <span className="hidden font-mono text-xs uppercase tracking-[0.12em] text-accent-ink transition-colors duration-300 group-hover:text-accent md:block">
                    {lines[r.line].name}
                  </span>
                  <span className="flex items-center justify-end gap-3 text-right">
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent-ink md:hidden">{lines[r.line].name}</span>
                    <span className="font-mono text-sm tabular-nums md:text-base">{String(r.products.length).padStart(2, '0')}</span>
                  </span>
                </Link>
              </motion.li>
            )
          })}
        </motion.ol>

        <div className="mt-10 flex justify-end">
          <Link to="/products" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink underline-offset-4 hover:underline">
            Browse all formulations
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
