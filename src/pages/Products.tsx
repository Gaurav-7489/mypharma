import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useNavigationType, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { allProducts, findRange, lines, rangesFor, rangesOf, type Line, type Product } from '../data/catalog'
import { PageHeader } from '../components/PageHeader'
import { LiquidGlass } from '../components/LiquidGlass'
import { ContactBlock } from '../components/Sections'

type Filter = 'all' | Line

export default function Products() {
  const { line: lineParam } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  // coming back from a product: show the list as it was, without replaying the entry animation
  const returning = useNavigationType() === 'POP'
  const line: Filter = lineParam === 'dermis' || lineParam === 'cuteis' ? lineParam : 'all'
  const rangeSlug = params.get('range') ?? ''
  const range = line !== 'all' ? findRange(line, rangeSlug) : undefined
  const [q, setQ] = useState('')
  const [focused, setFocused] = useState(false)
  // tuck the filter bar away with the nav on scroll-down; bring it back on scroll-up
  const { scrollY } = useScroll()
  const [barHidden, setBarHidden] = useState(false)
  const upRun = useRef(0)
  const sentinel = useRef<HTMLDivElement>(null)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const dy = y - (scrollY.getPrevious() ?? 0)
    // only tuck the bar away once it is actually pinned under the nav
    const pinned = (sentinel.current?.getBoundingClientRect().top ?? 1e9) < 120
    if (!pinned) {
      upRun.current = 0
      setBarHidden(false)
    } else if (dy > 0) {
      upRun.current = 0
      setBarHidden(true)
    } else if (dy < 0) {
      upRun.current -= dy
      if (upRun.current > 80) setBarHidden(false)
    }
  })
  const hideBar = barHidden && !focused

  const list = useMemo(() => {
    let base: Product[]
    if (range) base = range.products
    else if (line !== 'all') base = Array.from(new Map(rangesFor(line).flatMap((r) => r.products).map((p) => [p.id, p])).values())
    else base = allProducts
    const term = q.trim().toLowerCase()
    if (term) base = base.filter((p) => (p.name + ' ' + p.description + ' ' + p.contents.map((c) => c.join(' ')).join(' ')).toLowerCase().includes(term))
    return base
  }, [line, range, q])

  const setLine = (l: Filter) => navigate(l === 'all' ? '/products' : `/products/${l}`)

  return (
    <>
      <PageHeader
        eyebrow={range ? `${lines[range.line].name} · ${range.label} range` : line !== 'all' ? lines[line].tagline : 'The full formulary'}
        title={range ? [range.label, <em key="r">range.</em>] : line !== 'all' ? [lines[line].name, <em key="l">collection.</em>] : ['Every', <em key="p">formulation.</em>]}
        aside={<p className="font-mono text-sm text-ink/70">{String(list.length).padStart(2, '0')} products</p>}
      >
        {range ? range.blurb : line !== 'all' ? lines[line].description : 'Browse 60+ dermatology products across Dermis and Cuteis: filter by line and range, or search by name or ingredient.'}
      </PageHeader>

      <div ref={sentinel} aria-hidden />
      <div
        className={`sticky top-[5.25rem] z-30 transition-[transform,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] will-change-transform md:top-[6.5rem] ${hideBar ? 'pointer-events-none -translate-y-[calc(100%+7rem)] opacity-0' : ''}`}
      >
        <div className="container-x">
          <LiquidGlass radius={24} strength={34} bezel={18} className="flex flex-col gap-3 p-2.5 text-ink md:flex-row md:items-center">
            <div className="flex shrink-0 gap-1 rounded-full bg-ink/[.05] p-1" role="tablist" aria-label="Product line">
              {(['all', 'dermis', 'cuteis'] as Filter[]).map((l) => (
                <button key={l} role="tab" aria-selected={line === l} onClick={() => setLine(l)} className="relative rounded-full px-4 py-2 text-sm font-semibold">
                  {line === l && <motion.span layoutId="line-pill" className="absolute inset-0 rounded-full bg-ink shadow" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className={`relative transition-colors ${line === l ? 'text-bone' : 'text-ink/70'}`}>{l === 'all' ? 'All' : lines[l].name}</span>
                </button>
              ))}
            </div>
            <label className="relative flex-1">
              <span className="sr-only">Search products</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Search by name or ingredient (e.g. biotin, ketoconazole)"
                className="w-full rounded-full bg-white/60 px-5 py-2.5 text-sm outline-none ring-1 ring-ink/10 placeholder:text-ink/60 focus:ring-accent"
              />
            </label>
          </LiquidGlass>
          <AnimatePresence initial={false}>
            {line !== 'all' && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <div className="flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
                  <button
                    onClick={() => setParams({})}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 ring-inset ${!range ? 'bg-accent text-ink ring-accent' : 'bg-bone/80 text-ink/70 ring-ink/10 backdrop-blur'}`}
                  >
                    All ranges
                  </button>
                  {rangesFor(line).map((r) => (
                    <button
                      key={r.slug}
                      onClick={() => setParams({ range: r.slug })}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium ring-1 ring-inset ${range?.slug === r.slug ? 'bg-accent text-ink ring-accent' : 'bg-bone/80 text-ink/70 ring-ink/10 backdrop-blur'}`}
                    >
                      {r.label} <span className="font-mono opacity-50">{r.products.length}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <section className="bg-bone pb-28 pt-8">
        <div className="container-x">
          <motion.ul layout className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
            <AnimatePresence mode="popLayout" initial={!returning}>
              {list.map((p, i) => (
                <ProductCard key={p.id} p={p} i={i} />
              ))}
            </AnimatePresence>
          </motion.ul>
          {list.length === 0 && (
            <div className="py-24 text-center">
              <p className="display text-5xl">Nothing found.</p>
              <p className="mt-3 text-ink/60">Try another ingredient or clear the search.</p>
            </div>
          )}
        </div>
      </section>
      <ContactBlock />
    </>
  )
}

function ingredients(p: Product) {
  const first = p.name.split(/[\s-]/)[0].toLowerCase()
  return p.contents
    .map((c) => c[0])
    .filter((k) => !k.toLowerCase().startsWith(first) && !/other|content/i.test(k))
    .slice(0, 2)
    .join(' · ')
}

function ProductCard({ p, i }: { p: Product; i: number }) {
  const rs = rangesOf(p)
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: Math.min(i, 12) * 0.03, duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.25 } }}
    >
      <Link to={`/product/${p.id}`} className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-ink/[.08] transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(4_22_29/.35)]">
        <div className="relative aspect-square overflow-hidden bg-[radial-gradient(circle_at_50%_60%,#fff,#eaf1f9)]">
          {p.image ? (
            <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-contain p-6 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-110" />
          ) : (
            <div className="absolute inset-0 grid place-items-center">
              <span className="display text-3xl text-ink/30 md:text-4xl">{p.name}</span>
            </div>
          )}
          <span className="absolute left-3 top-3 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-ink backdrop-blur">
            {rs[0] ? `${lines[rs[0].line].name} · ${rs[0].label}` : ''}
          </span>
        </div>
        <div className="flex flex-1 items-start justify-between gap-3 p-4 md:p-5">
          <div className="min-w-0">
            <h3 className="truncate font-bold tracking-tight md:text-lg">{p.name}</h3>
            <p className="mt-0.5 line-clamp-1 text-xs text-ink/70">{ingredients(p) || 'Details on request'}</p>
          </div>
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink/5 text-sm transition group-hover:rotate-45 group-hover:bg-accent">↗</span>
        </div>
      </Link>
    </motion.li>
  )
}
