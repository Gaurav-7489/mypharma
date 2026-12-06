import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from 'motion/react'
import { flagships, lines, rangesFor, ranges, type Line, rangesOf } from '../data/catalog'
import { MagneticButton } from './MagneticButton'
import { LiquidGlass } from './LiquidGlass'

/* ---------- Reveal ---------- */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }: { children: ReactNode; delay?: number; y?: number; className?: string; as?: 'div' | 'li' }) {
  const C = as === 'li' ? motion.li : motion.div
  return (
    <C
      initial={{ opacity: 0, y: Math.min(y, 16) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px 10% 0px' }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </C>
  )
}

/* ---------- Marquee ---------- */
export function Marquee({ dark = false }: { dark?: boolean }) {
  const items = ranges.map((r) => r.label).filter((v, i, a) => a.indexOf(v) === i)
  const row = (
    <div className="flex shrink-0 items-center gap-6 pr-6 md:gap-8 md:pr-8">
      {items.map((t) => (
        <span key={t} className="flex items-center gap-6 whitespace-nowrap md:gap-8">
          <span className="display text-xl md:text-3xl">{t}</span>
          <svg viewBox="0 0 20 20" className="h-2.5 w-2.5 text-cyan md:h-3 md:w-3" aria-hidden>
            <path d="M10 0v20M0 10h20" stroke="currentColor" strokeWidth="5" />
          </svg>
        </span>
      ))}
    </div>
  )
  return (
    <div className={`relative overflow-hidden border-y py-3 md:py-4 ${dark ? 'border-bone/10 bg-ink text-bone' : 'border-line bg-bone text-ink'}`} aria-hidden>
      <div className="flex w-max animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
        {row}
        {row}
      </div>
    </div>
  )
}

/* ---------- Scroll-lit statement ---------- */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] })
  const text =
    'Mypharma has evolved into a knowledge-driven company with a multi-product portfolio, and we keep improving every formulation in step with developments in pharmaceutical science.'
  const words = text.split(' ')
  return (
    <section className="relative isolate overflow-hidden bg-bone py-28 md:py-44">
      <div className="container-x grid gap-10 md:grid-cols-[220px_1fr]">
        <p className="eyebrow text-ink/70">(01) Who we are</p>
        <div>
          <p ref={ref} className="display text-[clamp(2.2rem,4.8vw,4.6rem)] leading-[1.02]">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[(i / words.length) * 0.88, (i / words.length) * 0.88 + 0.12]}>
                {w}
              </Word>
            ))}
          </p>
          <div className="mt-12 flex flex-wrap gap-3">
            <MagneticButton as={Link} to="/aboutus" variant="dark">
              Read our story
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const em = /knowledge-driven|science\.|multi-product/.test(children)
  return (
    <span className="relative mr-[0.22em] inline-block">
      <motion.span style={{ opacity }} className={em ? 'italic text-cyan-deep' : ''}>
        {children}
      </motion.span>
    </span>
  )
}

/* ---------- Two lines: sticky stacking cards ---------- */
export function LinesStack() {
  const items: { line: Line; img: string[]; tone: string }[] = [
    { line: 'dermis', img: ['/img/products/myketo-lotion.webp', '/img/products/mycan-tab.webp', '/img/products/mysunguard.webp'], tone: 'bg-ink text-bone' },
    { line: 'cuteis', img: ['/img/products/gt-mine-1000.webp', '/img/products/hf-xl-serum.webp', '/img/products/cuteis-art.webp'], tone: 'bg-cyan text-ink' },
  ]
  return (
    <section className="relative bg-bone pb-24" aria-label="Product lines">
      <div className="container-x mb-12 flex items-end justify-between gap-6">
        <h2 className="display text-[clamp(2.6rem,7vw,6.5rem)]">
          Two lines,
          <br />
          <em>one discipline.</em>
        </h2>
        <p className="eyebrow hidden text-ink/70 md:block">(02) Our portfolio</p>
      </div>
      <div className="container-x">
        {items.map((it, i) => (
          <StackCard key={it.line} index={i} total={items.length}>
            <div className={`grid grid-cols-1 md:min-h-[78svh] overflow-hidden rounded-[2rem] md:grid-cols-[1.1fr_1fr] ${it.tone}`}>
              <div className="flex min-w-0 flex-col p-6 sm:p-8 md:p-14">
                <div className="flex items-center justify-between">
                  <span className="eyebrow min-w-0 opacity-70">{lines[it.line].tagline}</span>
                  <span className="shrink-0 whitespace-nowrap font-mono text-xs opacity-60">0{i + 1} / 02</span>
                </div>
                <h3 className="display mt-8 text-[clamp(3.5rem,11vw,10rem)] md:mt-10">{lines[it.line].name}</h3>
                <p className="mt-4 max-w-md opacity-75 md:text-lg">{lines[it.line].description}</p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-10">
                  {rangesFor(it.line).map((r) => (
                    <li key={r.slug}>
                      <Link
                        to={`/products/${it.line}?range=${r.slug}`}
                        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm ring-1 ring-inset transition ${it.line === 'dermis' ? 'ring-bone/20 hover:bg-bone hover:text-ink' : 'ring-ink/25 hover:bg-ink hover:text-bone'}`}
                      >
                        {r.label}
                        <span className="font-mono text-[10px] opacity-60">{r.products.length}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative hidden min-h-[320px] md:block">
                <div aria-hidden className={`absolute inset-0 ${it.line === 'dermis' ? 'bg-[radial-gradient(circle_at_60%_50%,rgb(25_182_224/.35),transparent_60%)]' : 'bg-[radial-gradient(circle_at_60%_50%,rgb(255_255_255/.5),transparent_60%)]'}`} />
                {it.img.map((src, k) => (
                  <motion.img
                    key={src}
                    src={src}
                    alt=""
                   
                    initial={{ opacity: 0, y: 60, rotate: 0 }}
                    whileInView={{ opacity: 1, y: 0, rotate: [-8, 4, -3][k] }}
                    viewport={{ once: true, margin: '0px 0px 10% 0px' }}
                    transition={{ duration: 0.7, delay: 0.06 * k, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute w-[46%] rounded-2xl bg-white object-contain p-3 shadow-[0_40px_80px_-30px_rgb(0_0_0/.6)]"
                    style={{ left: ['8%', '42%', '22%'][k], top: ['12%', '22%', '50%'][k], aspectRatio: '4 / 5' }}
                  />
                ))}
              </div>
            </div>
          </StackCard>
        ))}
      </div>
    </section>
  )
}
function StackCard({ children, index, total }: { children: ReactNode; index: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, index === total - 1 ? 1 : 0.9])
  const filter = useTransform(scrollYProgress, [0, 1], ['brightness(1)', index === total - 1 ? 'brightness(1)' : 'brightness(.6)'])
  return (
    <div ref={ref} className="mb-6 md:sticky md:mb-8" style={{ top: `calc(6rem + ${index * 1.5}rem)` }}>
      <motion.div style={{ scale, filter }} className="origin-top">
        {children}
      </motion.div>
    </div>
  )
}

/* ---------- Flagships: horizontal pinned scroll ---------- */
const flagshipNotes: Record<string, string> = {
  'hairfaire-xl-serum': 'Baicapil 2% serum for hair fall and certain kinds of alopecia.',
  'myketo-lotion': 'Ketoconazole + zinc pyrithione for dandruff and fungal scalp.',
  mysunguard: 'Broad-spectrum UVA/UVB protection, made for Kerala.',
  'mydew-cream': 'Paraffin barrier cream that locks in moisture for dry skin.',
  'gt-mine-1000': 'L-Glutathione: a powerful antioxidant for even skin tone.',
  'myvermecetin-12': 'Ivermectin for scabies, pediculosis and parasitic infestations.',
  alergifre: 'Levocetirizine 5 mg for allergic rhinitis and urticaria.',
  'mycan-tab': 'Fluconazole 150 mg for systemic and mucosal fungal infections.',
}
export function Flagships() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  useEffect(() => {
    const m = () => setDist(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth))
    m()
    window.addEventListener('resize', m)
    const ro = new ResizeObserver(m)
    if (track.current) ro.observe(track.current)
    return () => {
      window.removeEventListener('resize', m)
      ro.disconnect()
    }
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const xs = useSpring(useTransform(scrollYProgress, [0, 1], [0, -dist]), { stiffness: 140, damping: 30, mass: 0.3 })
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section ref={ref} className="relative bg-bone" style={{ height: `calc(100svh + ${dist}px)` }} aria-label="Flagship products">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="container-x mb-8 flex items-end justify-between gap-6">
          <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)]">
            Mega brands, <em>trusted daily.</em>
          </h2>
          <div className="hidden w-48 md:block">
            <p className="eyebrow mb-2 text-ink/70">(03) Flagships</p>
            <div className="h-px w-full bg-ink/15">
              <motion.div className="h-px bg-ink" style={{ width: bar }} />
            </div>
          </div>
        </div>
        <motion.div ref={track} style={{ x: xs }} className="flex w-max gap-5 pl-[clamp(1.25rem,4vw,3.5rem)] pr-[20vw]">
          {flagships.map((p, i) => (
            <Link
              to={`/product/${p.id}`}
              key={p.id}
              className="group relative flex h-[62svh] w-[78vw] max-w-[440px] shrink-0 flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ink/10 sm:w-[46vw] lg:w-[30vw]"
            >
              <div className="flex items-center justify-between p-5">
                <span className="font-mono text-xs text-ink/60">{String(i + 1).padStart(2, '0')}</span>
                <span className="eyebrow rounded-full bg-mist px-2.5 py-1 text-[10px] text-cyan-deep">{rangesOf(p)[0]?.label}</span>
              </div>
              <div className="relative flex-1">
                <img
                  src={p.image!}
                  alt={p.name}
                 
                  className="absolute inset-0 m-auto h-[88%] w-[82%] object-contain transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06] group-hover:-rotate-2"
                />
              </div>
              <div className="border-t border-ink/10 p-5">
                <h3 className="text-xl font-bold tracking-tight">{p.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-ink/60">{flagshipNotes[p.id]}</p>
              </div>
              <span className="absolute right-5 top-14 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-ink text-bone opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">↗</span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- Stats bento ---------- */
function Counter({ to, from = 0, suffix = '', prefix = '' }: { to: number; from?: number; suffix?: string; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(from)
  const reduce = useReducedMotion()
  const [v, setV] = useState(from)
  useEffect(() => {
    if (!inView) return
    if (reduce) return setV(to)
    const c = animate(mv, to, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(Math.round(x)) })
    return () => c.stop()
  }, [inView, to, mv, reduce])
  return (
    <span ref={ref}>
      {prefix}
      {v}
      {suffix}
    </span>
  )
}
/* Styled after the facts panel on the side of a medicine carton: thick rules, dotted leaders,
   a batch line and a barcode. Rows ink in once when the panel scrolls into view. */
const facts: { label: string; note?: string; to: number; from?: number }[] = [
  { label: 'Formulations', note: 'Prescription and cosmeceutical', to: 64 },
  { label: 'Therapeutic ranges', note: 'From anti-fungals to vitiligo', to: 17 },
  { label: 'Product lines', note: 'Dermis · Cuteis', to: 2 },
  { label: 'Top-10 ORG brands', note: 'Hairfaire · Myketo', to: 2 },
  { label: 'GMP manufacturing partners', note: 'Sunrise Remedies · Lyra Laboratories · Elegant International', to: 3 },
  { label: 'Kerala districts reached', note: 'Pan-Kerala, every district', to: 14 },
]
/* fixed bar widths so the barcode never changes between renders */
const BARS = [3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 1, 2, 3, 1, 1, 2, 1, 3]

export function Stats() {
  const reduce = useReducedMotion()
  const panel = {
    hide: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.15 } },
  }
  const row = {
    hide: { opacity: 0, y: reduce ? 0 : 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
  }
  const rule = {
    hide: { scaleX: reduce ? 1 : 0 },
    show: { scaleX: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
  }
  return (
    <section className="bg-ink py-24 text-bone md:py-36" aria-label="Mypharma in numbers">
      <div className="container-x grid items-start gap-14 lg:grid-cols-[1fr_minmax(0,600px)] lg:gap-20">
        <div className="lg:sticky lg:top-32">
          <p className="eyebrow mb-6 text-bone/75">(05) Since 2012</p>
          <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)]">
            By the <em className="text-cyan">numbers.</em>
          </h2>
          <p className="mt-6 max-w-sm text-bone/65 md:text-lg">
            What goes into Mypharma, listed the way we list what goes into every pack.
          </p>
        </div>

        <motion.div
          variants={panel}
          initial="hide"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -15% 0px' }}
          className="relative rounded-[6px] bg-paper p-5 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/.8)] sm:p-8"
        >
          <motion.div variants={row} className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[clamp(1.9rem,6vw,2.9rem)] font-extrabold leading-none tracking-[-0.03em]">Company Facts</p>
              <p className="mt-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink/60">Mypharma Laboratories · Kerala</p>
            </div>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink font-serif text-lg font-bold italic" aria-hidden>
              Rx
            </span>
          </motion.div>
          <motion.div variants={rule} className="mt-4 h-[10px] origin-left bg-ink" />
          <motion.p variants={row} className="mt-3 flex justify-between border-b border-ink pb-2 text-sm font-semibold">
            <span>Each company contains</span>
            <span>Qty.</span>
          </motion.p>

          <dl>
            {facts.map((f, i) => (
              <motion.div
                key={f.label}
                variants={row}
                className={`grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-3 py-3 ${i < facts.length - 1 ? 'border-b border-ink/25' : ''}`}
              >
                <dt className="min-w-0">
                  <span className="flex items-end gap-2">
                    <span className="text-base font-bold leading-tight sm:text-lg">{f.label}</span>
                    <span aria-hidden className="mb-[0.35em] hidden h-0 flex-1 border-b-2 border-dotted border-ink/30 sm:block" />
                  </span>
                  {f.note && <span className="mt-0.5 block text-xs leading-snug text-ink/60 sm:text-sm">{f.note}</span>}
                </dt>
                <dd className="display text-right text-[2.4rem] tabular-nums leading-none text-cyan-deep sm:text-6xl">
                  <Counter from={f.from} to={f.to} />
                </dd>
              </motion.div>
            ))}
          </dl>

          <motion.div variants={rule} className="mt-1 h-[6px] origin-left bg-ink" />
          <motion.div variants={row} className="mt-4 flex items-end justify-between gap-6">
            <div className="font-mono text-[0.68rem] uppercase leading-relaxed tracking-[0.1em] text-ink/70">
              <p>Mfd. since: 12.12.2012</p>
              <p>Concept: Patients Pocket Friendly</p>
              <p>Store: within reach of every patient</p>
            </div>
            <div className="shrink-0 text-center" aria-hidden>
              <div className="flex h-12 items-stretch gap-[2px]">
                {BARS.map((w, k) => (
                  <span key={k} className="bg-ink" style={{ width: w }} />
                ))}
              </div>
              <p className="mt-1 font-mono text-[0.6rem] tracking-[0.2em] text-ink/70">8 901212 2012 64</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- Careers teaser + contact ---------- */
export function CareersTeaser() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  return (
    <section ref={ref} className="relative overflow-hidden bg-bone py-24 md:py-36">
      <div className="container-x grid items-center gap-12 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
          <motion.img style={{ y }} src="/img/site/care.webp" alt="A woman applying moisturiser to her shoulder" className="absolute inset-0 h-[124%] w-full -translate-y-[12%] object-cover" />
          <LiquidGlass tone="dark" radius={22} strength={30} bezel={16} className="absolute bottom-5 left-5 right-5 p-5 text-bone !bg-ink/55">
            <p className="eyebrow text-cyan-soft">PPF · Patients Pocket Friendly</p>
            <p className="mt-1 text-sm text-bone">Quality medicines at affordable prices, our founding concept.</p>
          </LiquidGlass>
        </div>
        <div>
          <p className="eyebrow mb-5 text-cyan-deep">(06) Careers</p>
          <h2 className="display text-[clamp(2.2rem,4.6vw,4.6rem)]">
            Crafting beautiful futures through <em>skin & hair</em> pharmaceuticals.
          </h2>
          <p className="mt-6 max-w-md text-ink/65">
            Join a vibrant team covering all of Kerala, led by people with deep experience and built on a culture where everyone is treated equally.
          </p>
          <div className="mt-10">
            <MagneticButton as={Link} to="/careers" variant="dark">
              Join us
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactBlock() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const [topic, setTopic] = useState('Product enquiry')
  const topics = ['Product enquiry', 'Distribution', 'Medical rep visit', 'Careers', 'Other']
  const href = `mailto:admin@mypharma.org.in?subject=${encodeURIComponent(`${topic}${name ? ` — ${name}` : ''}`)}&body=${encodeURIComponent(msg)}`
  return (
    <section id="contact" className="relative isolate overflow-hidden bg-mist py-24 md:py-36" aria-label="Contact">
      <div aria-hidden className="plus-field-light pointer-events-none absolute inset-0 -z-10" />
      <div className="container-x grid gap-14 md:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow mb-5 text-cyan-deep">Connect with us</p>
          <h2 className="display text-[clamp(2.4rem,7vw,6.5rem)]">
            Building relationships, <em>one email away.</em>
          </h2>
          <div className="mt-10 space-y-4 break-all text-base sm:break-normal sm:text-lg">
            <a href="mailto:admin@mypharma.org.in" className="group flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-bone transition group-hover:bg-cyan group-hover:text-ink">@</span>
              admin@mypharma.org.in
            </a>
            <a href="tel:+919072300502" className="group flex items-center gap-4">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-bone transition group-hover:bg-cyan group-hover:text-ink">☏</span>
              +91 90723 00502
            </a>
          </div>
        </div>
        <form
          className="rounded-[2rem] bg-paper p-6 ring-1 ring-ink/10 md:p-10"
          onSubmit={(e) => {
            e.preventDefault()
            window.location.href = href
          }}
        >
          <fieldset>
            <legend className="eyebrow mb-4 text-ink/70">I'm reaching out about</legend>
            <div className="flex flex-wrap gap-2">
              {topics.map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setTopic(t)}
                  aria-pressed={topic === t}
                  className="relative rounded-full px-4 py-2 text-sm ring-1 ring-inset ring-ink/15"
                >
                  {topic === t && <motion.span layoutId="topic" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <span className={`relative transition-colors ${topic === t ? 'text-bone' : ''}`}>{t}</span>
                </button>
              ))}
            </div>
          </fieldset>
          <label className="mt-8 block">
            <span className="eyebrow text-ink/70">Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full border-b border-ink/20 bg-transparent py-3 text-xl outline-none transition focus:border-cyan" placeholder="Dr. / Mr. / Ms." />
          </label>
          <label className="mt-8 block">
            <span className="eyebrow text-ink/70">Message</span>
            <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} className="mt-2 w-full resize-none border-b border-ink/20 bg-transparent py-3 text-lg outline-none transition focus:border-cyan" placeholder="How can we help?" />
          </label>
          <div className="mt-10 flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-ink/70">This opens your email app with the message filled in.</p>
            <MagneticButton type="submit" variant="dark">
              Send email
            </MagneticButton>
          </div>
        </form>
      </div>
    </section>
  )
}
