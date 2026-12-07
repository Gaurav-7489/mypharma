import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { lines, productById, rangesOf, type Product } from '../data/catalog'
import NotFound from './NotFound'
import { Reveal } from '../components/Sections'
import { MagneticButton } from '../components/MagneticButton'

export default function ProductPage() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const p = productById.get(id)
  if (!p) return <NotFound />
  const rs = rangesOf(p)
  const related = Array.from(
    new Map(
      [...p.similar.map((s) => productById.get(s)), ...rs.flatMap((r) => r.products)]
        .filter((x): x is Product => !!x && x.id !== p.id)
        .map((x) => [x.id, x]),
    ).values(),
  ).slice(0, 4)

  return (
    <>
      <section className="relative overflow-hidden bg-bone pb-20 pt-32 md:pt-40">
        <div aria-hidden className="pointer-events-none absolute left-1/4 top-20 h-[40rem] w-[40rem] rounded-full bg-accent/15 blur-[140px]" />
        <div className="container-x relative">
          <button
            type="button"
            onClick={() => {
              // go back to the exact list the visitor came from; if they landed here directly, open the catalogue
              if (location.key !== 'default' && window.history.length > 1) navigate(-1)
              else navigate('/products')
            }}
            className="group mb-6 inline-flex items-center gap-2 rounded-full bg-ink/5 px-4 py-2 text-sm font-semibold text-ink ring-1 ring-inset ring-ink/10 transition-colors hover:bg-ink hover:text-bone"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            Back to products
          </button>
          <nav className="eyebrow mb-10 flex flex-wrap items-center gap-2 text-ink/70" aria-label="Breadcrumb">
            <Link to="/products" className="hover:text-ink">Products</Link>
            {rs[0] && (
              <>
                <span>/</span>
                <Link to={`/products/${rs[0].line}`} className="hover:text-ink">{lines[rs[0].line].name}</Link>
                <span>/</span>
                <Link to={`/products/${rs[0].line}?range=${rs[0].slug}`} className="hover:text-ink">{rs[0].label}</Link>
              </>
            )}
          </nav>
          <div className="grid items-start gap-12 md:grid-cols-2 md:gap-20">
            <TiltImage p={p} />
            <div className="md:sticky md:top-32">
              <div className="flex flex-wrap gap-2">
                {rs.map((r) => (
                  <Link key={r.line + r.slug} to={`/products/${r.line}?range=${r.slug}`} className="rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold text-accent-ink hover:bg-accent hover:text-ink">
                    {lines[r.line].name} · {r.label}
                  </Link>
                ))}
              </div>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="display mt-6 text-[clamp(3rem,7vw,6.5rem)]"
              >
                {p.name}
              </motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-6 text-lg leading-relaxed text-ink/70">
                {p.description || 'Detailed product information is available to healthcare professionals on request. Please contact our team for the full prescribing information.'}
              </motion.p>
              {p.contents.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }} className="mt-10">
                  <p className="eyebrow mb-3 text-ink/70">Composition</p>
                  <dl className="divide-y divide-ink/10 overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10">
                    {p.contents.map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[1fr_auto] gap-4 px-5 py-3 text-sm">
                        <dt className="font-medium">{k}</dt>
                        <dd className="text-right font-mono text-ink/60">{v || '—'}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              )}
              <div className="mt-10 flex flex-wrap gap-3">
                <MagneticButton as="a" href={`mailto:admin@mypharma.org.in?subject=${encodeURIComponent('Enquiry: ' + p.name)}`} variant="dark">
                  Enquire about {p.name}
                </MagneticButton>
              </div>
              <p className="mt-6 text-xs text-ink/70">Use only under the direction of a registered medical practitioner.</p>
            </div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-mist py-20 md:py-28">
          <div className="container-x">
            <h2 className="display mb-10 text-5xl md:text-6xl">
              From the same <em>range.</em>
            </h2>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {related.map((r, i) => (
                <Reveal as="li" key={r.id} delay={i * 0.06}>
                  <Link to={`/product/${r.id}`} className="group block overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10">
                    <div className="relative aspect-square">
                      {r.image ? (
                        <img src={r.image} alt={r.name} className="absolute inset-0 h-full w-full object-contain p-6 transition-transform duration-700 group-hover:scale-110" />
                      ) : (
                        <span className="display absolute inset-0 grid place-items-center text-3xl text-ink/30">{r.name}</span>
                      )}
                    </div>
                    <p className="border-t border-ink/10 p-4 font-bold">{r.name}</p>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}

function TiltImage({ p }: { p: Product }) {
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [0, 1], [-12, 12]), { stiffness: 150, damping: 18 })
  const gx = useTransform(mx, [0, 1], ['0%', '100%'])
  const gy = useTransform(my, [0, 1], ['0%', '100%'])
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgb(255 255 255 / .55), transparent 45%)`)
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="[perspective:1200px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
      onPointerLeave={() => {
        mx.set(0.5)
        my.set(0.5)
      }}
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-white shadow-[0_60px_120px_-50px_rgb(4_22_29/.5)] ring-1 ring-ink/10">
        {p.image ? (
          <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-contain p-10 md:p-14" style={{ transform: 'translateZ(40px)' }} />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-mist">
            <span className="display px-8 text-center text-6xl text-ink/30">{p.name}</span>
          </div>
        )}
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glare }} />
      </motion.div>
    </motion.div>
  )
}
