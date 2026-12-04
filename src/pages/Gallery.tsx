import { useEffect, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { useLenis } from 'lenis/react'
import { PageHeader } from '../components/PageHeader'
import { gallery, galleryCategories, type GalleryItem } from '../data/gallery'

export default function Gallery() {
  const [cat, setCat] = useState<(typeof galleryCategories)[number]['key']>('all')
  const [open, setOpen] = useState<GalleryItem | null>(null)
  const lenis = useLenis()
  const items = gallery.filter((g) => cat === 'all' || g.category === cat)

  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, lenis])

  return (
    <>
      <PageHeader eyebrow="Gallery" title={['Moments', <em key="g">along the way.</em>]}>
        Conferences, international trips and the everyday life of the Mypharma family.
      </PageHeader>
      <section className="bg-bone pb-28">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Gallery category">
            {galleryCategories.map((c) => (
              <button key={c.key} role="tab" aria-selected={cat === c.key} onClick={() => setCat(c.key)} className="relative rounded-full px-5 py-2.5 text-sm font-semibold ring-1 ring-inset ring-ink/15">
                {cat === c.key && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                <span className={`relative ${cat === c.key ? 'text-bone' : 'text-ink/70'}`}>{c.label}</span>
              </button>
            ))}
          </div>
          <LayoutGroup>
            {items.length ? (
              <motion.ul layout className="columns-2 gap-3 md:columns-3 md:gap-4 [&>li]:mb-3 md:[&>li]:mb-4">
                <AnimatePresence mode="popLayout">
                  {items.map((g, i) => (
                    <motion.li
                      key={g.src}
                      layout
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="break-inside-avoid"
                    >
                      <button onClick={() => setOpen(g)} className="group block w-full overflow-hidden rounded-2xl bg-white ring-1 ring-ink/10" aria-label={`Open photo: ${g.alt}`}>
                        <motion.img
                          layoutId={`g-${g.src}`}
                          src={g.src}
                          alt={g.alt}
                          loading="lazy"
                          style={{ aspectRatio: `${g.w} / ${g.h}` }}
                          className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid place-items-center rounded-[2rem] border border-dashed border-ink/20 py-28 text-center">
                <p className="display text-5xl">Photos coming soon.</p>
                <p className="mt-3 max-w-sm text-ink/60">We're curating this album, so check back shortly.</p>
              </motion.div>
            )}
            <AnimatePresence>
              {open && (
                <motion.div
                  className="fixed inset-0 z-[70] grid place-items-center bg-ink/85 p-4 backdrop-blur-md md:p-12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOpen(null)}
                  role="dialog"
                  aria-modal="true"
                  aria-label={open.alt}
                >
                  <motion.img layoutId={`g-${open.src}`} src={open.src} alt={open.alt} className="max-h-full max-w-full rounded-2xl object-contain" />
                  <button className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-bone text-ink" aria-label="Close" onClick={() => setOpen(null)}>
                    ✕
                  </button>
                  <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-bone/70">{open.alt}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </LayoutGroup>
        </div>
      </section>
    </>
  )
}
