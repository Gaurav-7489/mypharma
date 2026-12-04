import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router-dom'
import { lines, ranges, type Range } from '../data/catalog'
import { LiquidGlass } from './LiquidGlass'
import { Logo } from './Nav'

type Page = { key: string; node: ReactNode; dark?: boolean }

function useIsNarrow() {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.innerWidth < 900)
  useEffect(() => {
    const on = () => setNarrow(window.innerWidth < 900)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return narrow
}

function RangeIntro({ r, n }: { r: Range; n: number }) {
  return (
    <div className="flex h-full flex-col p-6 md:p-9">
      <div className="flex items-center justify-between">
        <span className="eyebrow text-cyan-deep">{lines[r.line].name}</span>
        <span className="font-mono text-[10px] text-ink/40">CH. {String(n).padStart(2, '0')}</span>
      </div>
      <h3 className="display mt-auto text-[clamp(2.4rem,4.4vw,4.4rem)]">{r.label}</h3>
      <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/65">{r.blurb}</p>
      <div className="mt-6 flex items-end justify-between border-t border-ink/10 pt-4">
        <span className="font-mono text-[11px] text-ink/50">{r.products.length} formulations</span>
        <Link to={`/products/${r.line}?range=${r.slug}`} className="text-xs font-semibold text-cyan-deep hover:underline" onPointerDown={(e) => e.stopPropagation()}>
          View range →
        </Link>
      </div>
    </div>
  )
}

function RangeGrid({ r }: { r: Range }) {
  const items = r.products.slice(0, 6)
  return (
    <div className="flex h-full flex-col p-5 md:p-7">
      <ul className={`grid flex-1 gap-2.5 ${items.length > 4 ? 'grid-cols-3 grid-rows-2' : items.length > 2 ? 'grid-cols-2 grid-rows-2' : 'grid-cols-1 grid-rows-2'}`}>
        {items.map((p) => (
          <li key={p.id} className="group relative flex min-h-0 flex-col overflow-hidden rounded-lg bg-white ring-1 ring-ink/[.07]">
            <Link to={`/product/${p.id}`} className="flex min-h-0 flex-1 flex-col" onPointerDown={(e) => e.stopPropagation()}>
              <div className="relative min-h-0 flex-1">
                {p.image ? (
                  <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-mist font-display text-xl text-ink/40">{p.name.split(' ')[0]}</div>
                )}
              </div>
              <span className="truncate border-t border-ink/[.06] px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-ink/70">{p.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      {r.products.length > 6 && <p className="mt-2 text-right font-mono text-[10px] text-ink/40">+{r.products.length - 6} more in the range</p>}
    </div>
  )
}

export function FlipBook() {
  const narrow = useIsNarrow()
  const reduce = useReducedMotion()

  const pages: Page[] = useMemo(() => {
    const list: Page[] = [
      {
        key: 'cover',
        dark: true,
        node: (
          <div className="relative flex h-full flex-col justify-between overflow-hidden p-7 text-bone md:p-10">
            <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan/25 blur-3xl" />
            <div className="relative flex items-center gap-3">
              <Logo className="h-10 w-10" dark />
              <span className="eyebrow text-bone/70">Mypharma Laboratories</span>
            </div>
            <div className="relative">
              <p className="eyebrow text-cyan-soft/70">Formulary · Edition 2026</p>
              <h3 className="display mt-3 text-[clamp(3rem,6vw,5.5rem)]">
                The <em className="text-cyan-soft">Catalogue</em>
              </h3>
              <p className="mt-4 max-w-xs text-sm text-bone/60">Dermis & Cuteis: 17 therapeutic ranges in one book. Turn the page →</p>
            </div>
          </div>
        ),
      },
      {
        key: 'inside',
        node: (
          <div className="flex h-full flex-col p-7 md:p-10">
            <p className="eyebrow text-cyan-deep">Contents</p>
            <ol className="mt-5 grid flex-1 grid-cols-1 content-start gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              {ranges.map((r, i) => (
                <li key={r.line + r.slug} className="flex items-baseline gap-2 border-b border-dashed border-ink/10 py-1">
                  <span className="font-mono text-[10px] text-ink/40">{String(i + 1).padStart(2, '0')}</span>
                  <span className="truncate">{r.label}</span>
                  <span className="ml-auto font-mono text-[10px] text-cyan-deep">{r.line === 'dermis' ? 'D' : 'C'}</span>
                </li>
              ))}
            </ol>
          </div>
        ),
      },
      {
        key: 'opener',
        node: (
          <div className="flex h-full flex-col p-7 md:p-10">
            <p className="eyebrow text-cyan-deep">Two lines</p>
            <div className="mt-auto space-y-8">
              {(['dermis', 'cuteis'] as const).map((l, i) => (
                <div key={l} className="border-t border-ink/10 pt-5">
                  <div className="flex items-baseline justify-between">
                    <h3 className="display text-5xl md:text-6xl">{lines[l].name}</h3>
                    <span className="font-mono text-[10px] text-ink/40">PART {i ? 'II' : 'I'}</span>
                  </div>
                  <p className="mt-2 max-w-sm text-sm text-ink/60">{lines[l].description}</p>
                </div>
              ))}
            </div>
          </div>
        ),
      },
    ]
    ranges.forEach((r, i) => {
      list.push({ key: `${r.line}-${r.slug}-a`, node: <RangeIntro r={r} n={i + 1} /> })
      list.push({ key: `${r.line}-${r.slug}-b`, node: <RangeGrid r={r} /> })
    })
    list.push({
      key: 'back',
      dark: true,
      node: (
        <div className="flex h-full flex-col items-start justify-end p-7 text-bone md:p-10">
          <p className="display text-4xl md:text-5xl">
            Prescribed with <em className="text-cyan-soft">confidence.</em>
          </p>
          <Link to="/products" className="mt-6 rounded-full bg-bone px-5 py-2.5 text-sm font-semibold text-ink" onPointerDown={(e) => e.stopPropagation()}>
            Browse everything →
          </Link>
        </div>
      ),
    })
    if (list.length % 2) list.push({ key: 'end', dark: true, node: <div /> })
    return list
  }, [])

  // a "leaf" has a front and a back; on narrow screens every page is its own leaf
  const leaves = useMemo(() => {
    if (narrow) return pages.map((p) => ({ front: p, back: null as Page | null }))
    const out: { front: Page; back: Page | null }[] = []
    for (let i = 0; i < pages.length; i += 2) out.push({ front: pages[i], back: pages[i + 1] ?? null })
    return out
  }, [pages, narrow])

  const [flipped, setFlipped] = useState(0) // number of leaves turned
  const total = leaves.length
  const go = useCallback((n: number) => setFlipped(Math.max(0, Math.min(total - (narrow ? 1 : 0), n))), [total, narrow])

  useEffect(() => setFlipped(0), [narrow])

  const bookRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = bookRef.current
    if (!el) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(flipped + 1)
      if (e.key === 'ArrowLeft') go(flipped - 1)
    }
    el.addEventListener('keydown', onKey)
    return () => el.removeEventListener('keydown', onKey)
  }, [flipped, go])

  // swipe / drag to turn
  const drag = useRef<{ x: number } | null>(null)
  const onDown = (e: React.PointerEvent) => (drag.current = { x: e.clientX })
  const onUp = (e: React.PointerEvent) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    drag.current = null
    if (Math.abs(dx) > 40) go(flipped + (dx < 0 ? 1 : -1))
    else {
      const r = bookRef.current!.getBoundingClientRect()
      go(flipped + (e.clientX > r.left + r.width / 2 ? 1 : -1))
    }
  }

  // pages: cover, contents, opener, then [intro, grid] per range → intro is always a left-hand page
  const chapterLeaf = (rangeIndex: number) => (narrow ? 3 + rangeIndex * 2 : rangeIndex + 2)

  const closed = !narrow && flipped === 0
  const atEnd = !narrow && flipped === total

  return (
    <section className="relative overflow-hidden bg-mist py-24 md:py-36" aria-label="Product catalogue book">
      <div className="container-x">
        <div className="mb-10 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-4 text-cyan-deep">The formulary</p>
            <h2 className="display text-[clamp(3rem,7vw,6.5rem)]">
              Leaf through <em>the catalogue.</em>
            </h2>
          </div>
          <p className="max-w-sm text-ink/60">Every range, chapter by chapter. Click, drag or use your arrow keys to turn the pages.</p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          {ranges.map((r, i) => {
            const target = chapterLeaf(i)
            const on = narrow ? flipped === target || flipped === target + 1 : flipped === target
            return (
              <button
                key={r.line + r.slug}
                onClick={() => go(target)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${on ? 'bg-ink text-bone' : 'bg-white/70 text-ink/70 ring-1 ring-ink/10 hover:bg-white'}`}
              >
                {r.label}
                <span className="ml-1.5 font-mono text-[9px] opacity-50">{r.line === 'dermis' ? 'D' : 'C'}</span>
              </button>
            )
          })}
        </div>

        <div className="relative mx-auto flex justify-center [perspective:2600px]">
          <motion.div
            ref={bookRef}
            tabIndex={0}
            role="group"
            aria-roledescription="book"
            aria-label={`Catalogue, page ${flipped + 1} of ${total}`}
            onPointerDown={onDown}
            onPointerUp={onUp}
            animate={{ x: closed ? '-25%' : atEnd ? '25%' : '0%' }}
            transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
            className={`relative select-none touch-pan-y outline-none ${narrow ? 'aspect-[3/4] w-[min(86vw,420px)]' : 'aspect-[3/2] w-[min(92vw,1080px)]'}`}
          >
            <div aria-hidden className={`pointer-events-none absolute -bottom-6 h-12 rounded-[50%] bg-ink/25 blur-2xl transition-all duration-700 ${closed ? 'left-[55%] right-[5%]' : atEnd ? 'left-[5%] right-[55%]' : 'left-[5%] right-[5%]'}`} />
            {/* left-hand static page base (inside cover) */}
            {!narrow && <div className="absolute inset-y-0 left-0 w-1/2 rounded-l-xl bg-paper" style={{ opacity: closed ? 0 : 1, transition: 'opacity .4s' }} />}
            {!narrow && <div className="absolute inset-y-0 right-0 w-1/2 rounded-r-xl bg-paper" style={{ opacity: atEnd ? 0 : 1, transition: 'opacity .4s' }} />}
            {leaves.map((leaf, i) => {
              const isFlipped = i < flipped
              const z = isFlipped ? i + 1 : total - i + 1
              return (
                <motion.div
                  key={leaf.front.key + (narrow ? '-n' : '')}
                  className={`absolute inset-y-0 ${narrow ? 'left-0 w-full' : 'right-0 w-1/2'}`}
                  style={{ transformStyle: 'preserve-3d', transformOrigin: 'left center', zIndex: z }}
                  initial={false}
                  animate={{ rotateY: isFlipped ? -180 : 0 }}
                  transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 60, damping: 16, mass: 0.9 }}
                >
                  <Face page={leaf.front} side="front" narrow={narrow} />
                  <Face page={leaf.back} side="back" narrow={narrow} />
                </motion.div>
              )
            })}
            {/* spine */}
            {!narrow && !closed && !atEnd && <div aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 z-[999] w-16 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgb(4_22_29/.12)_45%,rgb(4_22_29/.2)_50%,rgb(4_22_29/.12)_55%,transparent)]" />}
          </motion.div>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3">
          <LiquidGlass as="button" radius={999} strength={24} bezel={12} onClick={() => go(flipped - 1)} disabled={flipped === 0} className="grid h-12 w-12 place-items-center text-ink disabled:opacity-30" aria-label="Previous page">
            ←
          </LiquidGlass>
          <span className="w-24 text-center font-mono text-xs text-ink/60">
            {String(flipped + 1).padStart(2, '0')} / {String(total + (narrow ? 0 : 1)).padStart(2, '0')}
          </span>
          <LiquidGlass as="button" radius={999} strength={24} bezel={12} onClick={() => go(flipped + 1)} disabled={flipped >= total - (narrow ? 1 : 0)} className="grid h-12 w-12 place-items-center text-ink disabled:opacity-30" aria-label="Next page">
            →
          </LiquidGlass>
        </div>
      </div>
    </section>
  )
}

function Face({ page, side, narrow }: { page: Page | null; side: 'front' | 'back'; narrow: boolean }) {
  const back = side === 'back'
  const rounded = narrow ? 'rounded-xl' : back ? 'rounded-l-xl' : 'rounded-r-xl'
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${rounded} ${page?.dark ? 'bg-ink' : 'paper-tex'}`}
      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: back ? 'rotateY(180deg)' : undefined }}
    >
      {page?.node}
      {/* page curl shading */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: back
            ? 'linear-gradient(270deg, rgb(4 22 29 / .14), transparent 12%)'
            : 'linear-gradient(90deg, rgb(4 22 29 / .14), transparent 10%, transparent 92%, rgb(255 255 255 / .4))',
        }}
      />
    </div>
  )
}
