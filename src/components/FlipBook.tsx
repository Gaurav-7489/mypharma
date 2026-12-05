import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { Link } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import { lines, ranges, type Range } from '../data/catalog'
import { Logo } from './Nav'

/* ---------- pages ---------- */

type Page = { kind: 'cover' | 'paper'; node: ReactNode; folio?: number }
type Sheet = { front: Page; back: Page | null }

function RangeIntro({ r }: { r: Range }) {
  return (
    <div className="flex h-full flex-col p-8 md:p-12">
      <span className="eyebrow text-cyan-deep">{lines[r.line].name}</span>
      <h3 className="display mt-auto text-[clamp(1.75rem,11cqi,4.25rem)] [overflow-wrap:normal] [text-wrap:balance]">{r.label}</h3>
      <p className="mt-4 max-w-sm text-base leading-relaxed text-ink/80">{r.blurb}</p>
      <div className="mt-8 flex items-end justify-between border-t border-ink/20 pt-4">
        <span className="font-mono text-xs text-ink/75">{r.products.length} formulations</span>
        <Link to={`/products/${r.line}?range=${r.slug}`} className="text-sm font-semibold text-cyan-deep underline-offset-4 hover:underline">
          View range →
        </Link>
      </div>
    </div>
  )
}

function RangeGrid({ r }: { r: Range }) {
  const items = r.products.slice(0, 6)
  const cols = items.length > 4 ? 'grid-cols-3' : items.length > 2 ? 'grid-cols-2' : 'grid-cols-1'
  return (
    <div className="flex h-full flex-col p-6 md:p-8">
      <ul className={`grid flex-1 gap-3 ${cols}`}>
        {items.map((p) => (
          <li key={p.id} className="min-h-0">
            <Link to={`/product/${p.id}`} className="group flex h-full flex-col overflow-hidden rounded-md bg-[#f7eedd] shadow-[0_2px_0_rgb(43_26_13/.15)] ring-1 ring-[#2b1a0d]/15">
              <div className="relative min-h-0 flex-1">
                {p.image ? (
                  <img src={p.image} alt={p.name} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center px-1.5 text-center font-display text-xs font-semibold text-ink/70 [overflow-wrap:anywhere] sm:text-sm md:text-base">{p.name}</div>
                )}
              </div>
              <span className="truncate border-t border-[#2b1a0d]/15 px-2 py-1.5 text-[11px] font-bold uppercase tracking-wide text-ink">{p.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      {r.products.length > 6 && <p className="mt-3 font-mono text-xs text-ink/75">+{r.products.length - 6} more</p>}
    </div>
  )
}

function buildPages(): Page[] {
  const list: Page[] = []
  list.push({
    kind: 'cover',
    node: (
      <div className="flex h-full flex-col justify-between p-8 text-[#f3e3c3] md:p-12">
        <div className="flex items-center gap-3">
          <Logo className="h-8" dark />
        </div>
        <div className="border-y border-[#d9b872]/60 py-10 text-center">
          <p className="eyebrow text-[#e7c77f]">Formulary · Edition 2026</p>
          <h3 className="display mt-4 text-[clamp(2.25rem,10cqi,5.5rem)] text-[#e7c77f] [overflow-wrap:normal]">The Catalogue</h3>
        </div>
        <p className="text-center text-sm text-[#f3e3c3]/90">Dermis &amp; Cuteis · 17 ranges · 64 formulations</p>
      </div>
    ),
  })
  list.push({
    kind: 'paper',
    folio: 2,
    node: (
      <div className="flex h-full flex-col p-8 md:p-10">
        <p className="eyebrow text-cyan-deep">Contents</p>
        <ol className="mt-6 grid flex-1 content-start gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {ranges.map((r, i) => (
            <li key={r.line + r.slug} className="flex items-baseline gap-2 border-b border-dotted border-ink/30 py-1.5">
              <span className="font-mono text-xs text-ink/70">{String(i + 1).padStart(2, '0')}</span>
              <span className="truncate font-medium">{r.label}</span>
              <span className="ml-auto font-mono text-xs text-ink/75">{4 + 2 * i}</span>
            </li>
          ))}
        </ol>
      </div>
    ),
  })
  list.push({
    kind: 'paper',
    folio: 3,
    node: (
      <div className="flex h-full flex-col p-8 md:p-12">
        <p className="eyebrow text-cyan-deep">Two lines</p>
        <div className="mt-auto space-y-10">
          {(['dermis', 'cuteis'] as const).map((l, i) => (
            <div key={l} className="border-t border-ink/25 pt-6">
              <div className="flex items-baseline justify-between">
                <h3 className="display text-[clamp(2.5rem,13cqi,4.5rem)]">{lines[l].name}</h3>
                <span className="font-mono text-xs text-ink/70">Part {i ? 'II' : 'I'}</span>
              </div>
              <p className="mt-3 max-w-sm text-base text-ink/80">{lines[l].description}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  })
  ranges.forEach((r, i) => {
    list.push({ kind: 'paper', folio: 4 + 2 * i, node: <RangeIntro r={r} /> })
    list.push({ kind: 'paper', folio: 5 + 2 * i, node: <RangeGrid r={r} /> })
  })
  list.push({
    kind: 'cover',
    node: (
      <div className="flex h-full flex-col items-start justify-end p-8 text-[#f3e3c3] md:p-12">
        <p className="display text-[clamp(2rem,9cqi,3rem)] text-[#e7c77f] [overflow-wrap:normal]">Prescribed with confidence.</p>
        <Link to="/products" className="mt-6 rounded-full bg-[#e7c77f] px-5 py-2.5 text-sm font-semibold text-[#2b1a0d]">
          Browse everything →
        </Link>
      </div>
    ),
  })
  return list
}

function buildSheets(pages: Page[], narrow: boolean): Sheet[] {
  if (narrow) return pages.map((front) => ({ front, back: null }))
  const out: Sheet[] = []
  for (let i = 0; i < pages.length; i += 2) out.push({ front: pages[i], back: pages[i + 1] ?? null })
  return out
}

/* ---------- physical page ---------- */

function Face({ page, back, narrow }: { page: Page; back: boolean; narrow: boolean }) {
  const leather = page.kind === 'cover'
  const folio = page.folio
  const onLeft = back
  return (
    <div
      className={`@container absolute inset-0 overflow-hidden [backface-visibility:hidden] ${leather ? 'leather' : 'kraft'} ${narrow ? 'rounded-md' : back ? 'rounded-l-md' : 'rounded-r-md'}`}
      style={{
        transform: back ? 'rotateY(180deg)' : undefined,
        boxShadow: !back && !narrow && !leather ? '1px 1px 0 #c9ac7c, 2px 2px 0 #bd9c6c, 3px 3px 0 #a9865a' : undefined,
      }}
    >
      {page.node}
      {!narrow && !leather && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: back
              ? 'linear-gradient(270deg, rgba(43,26,13,.28), transparent 14%)'
              : 'linear-gradient(90deg, rgba(43,26,13,.28), transparent 12%)',
          }}
        />
      )}
      {folio && !leather && (
        <span className={`absolute bottom-4 font-mono text-[11px] text-ink/70 ${onLeft ? 'left-6' : 'right-6'}`}>{folio}</span>
      )}
    </div>
  )
}

function Leaf({ sheet, i, n, t, narrow }: { sheet: Sheet; i: number; n: number; t: MotionValue<number>; narrow: boolean }) {
  const rotateY = useTransform(t, [i, i + 1], [0, -180], { clamp: true })
  const zIndex = useTransform(t, (v) => (v <= i ? n - i : v < i + 1 ? n + 1 : i + 1))
  const shade = useTransform(rotateY, [0, -90, -180], [0, 0.3, 0])
  return (
    <motion.div
      className={`absolute inset-y-0 ${narrow ? 'left-0 w-full' : 'right-0 w-1/2'}`}
      style={{ rotateY, zIndex, transformStyle: 'preserve-3d', transformOrigin: 'left center' }}
    >
      <Face page={sheet.front} back={false} narrow={narrow} />
      {sheet.back && <Face page={sheet.back} back narrow={narrow} />}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-md bg-[#2b1a0d]" style={{ opacity: shade }} />
    </motion.div>
  )
}

/* ---------- scroll-driven book ---------- */

function useIsNarrow() {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.innerWidth < 900)
  useEffect(() => {
    const on = () => setNarrow(window.innerWidth < 900)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return narrow
}

export function FlipBook() {
  const narrow = useIsNarrow()
  const pages = useMemo(() => buildPages(), [])
  const sheets = useMemo(() => buildSheets(pages, narrow), [pages, narrow])
  const n = sheets.length
  const perSheet = narrow ? 18 : 60 // vh of scroll per sheet (shorter on phones so the book doesn't feel stuck)

  // chapter targets: flip amount at which that range's spread is fully open
  const chapters = [
    { label: 'Contents', t: 1 },
    ...ranges.map((r, i) => ({ label: r.label, line: r.line, t: narrow ? 3 + 2 * i : 2 + i })),
  ]

  const ref = useRef<HTMLElement>(null)
  const lenis = useLenis()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.35 })
  const t = useTransform(p, [0, 1], [0, n])
  const bookX = useTransform(t, narrow ? [0, n] : [0, 1, n - 1, n], narrow ? ['0%', '0%'] : ['22%', '0%', '0%', '-22%'])
  const progressW = useTransform(p, [0, 1], ['0%', '100%'])

  const [cur, setCur] = useState(0)
  useMotionValueEvent(t, 'change', (v) => {
    const k = Math.round(v)
    setCur((prev) => (prev === k ? prev : k))
  })

  const goTo = (target: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const dist = el.offsetHeight - window.innerHeight
    const y = top + dist * (target / n)
    if (lenis) lenis.scrollTo(y, { duration: 1.6 })
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  // active chapter = last chapter whose target has been reached
  let activeIdx = 0
  chapters.forEach((c, idx) => {
    if (c.t <= cur) activeIdx = idx
  })
  const activeChapter = chapters[activeIdx]

  return (
    <section
      ref={ref}
      className="relative bg-mist"
      style={{ height: `${n * perSheet + 100}svh` }}
      aria-label="Product catalogue book"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-2 overflow-hidden py-20 md:py-24">
        <div className="container-x">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow mb-3 hidden text-cyan-deep md:block">The formulary · scroll to turn the pages</p>
              <h2 className="display text-[clamp(2.2rem,5.6vw,5.5rem)]">
                Leaf through <em>the catalogue.</em>
              </h2>
            </div>
            <p className="font-mono text-sm text-ink/80">
              {activeChapter.label}
              {'line' in activeChapter && activeChapter.line ? ` · ${lines[activeChapter.line].name}` : ''}
            </p>
          </div>

          <div className="mb-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:flex-wrap md:overflow-visible" role="list" aria-label="Chapters">
            {chapters.map((c, idx) => (
              <button
                key={c.label + idx}
                role="listitem"
                onClick={() => goTo(c.t)}
                aria-current={idx === activeIdx ? 'true' : undefined}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${idx === activeIdx ? 'bg-ink text-bone' : 'bg-white/80 text-ink ring-1 ring-ink/15 hover:bg-white'}`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center [perspective:2600px]">
          <div
            className={`relative ${narrow ? 'aspect-[3/4] w-[min(84vw,400px)]' : 'aspect-[3/2] w-[min(86vw,1000px,calc((100svh-330px)*1.5))]'}`}
            aria-hidden={false}
          >
            {/* hard cover board behind the block */}
            <div aria-hidden className="leather absolute -inset-3 rounded-xl shadow-[0_50px_90px_-30px_rgb(4_22_29/.6)]" />
            <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ x: bookX }}>
              {sheets.map((s, i) => (
                <Leaf key={i} sheet={s} i={i} n={n} t={t} narrow={narrow} />
              ))}
            </motion.div>
          </div>
        </div>

        <div className="container-x mt-8">
          <div className="h-1 w-full overflow-hidden rounded-full bg-ink/15">
            <motion.div className="h-full bg-ink" style={{ width: progressW }} />
          </div>
        </div>
      </div>
    </section>
  )
}
