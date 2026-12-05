import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { MagneticButton } from '../components/MagneticButton'
import { Reveal } from '../components/Sections'
import { LiquidGlass } from '../components/LiquidGlass'

const values = [
  { k: '01', t: 'People first', d: 'Our employees are the most important people in the organisation.' },
  { k: '02', t: 'Equal by default', d: 'A healthy workplace where everyone is treated equally, without discrimination.' },
  { k: '03', t: 'Experienced leadership', d: 'Headed by people with deep experience in pharmaceutical sales and marketing.' },
  { k: '04', t: 'Growth together', d: 'Our culture has driven growth in both sales and manpower across all of Kerala.' },
]

const interests = ['Sales & Marketing', 'Field force', 'Operations', 'Other']

export default function Careers() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const [name, setName] = useState('')
  const [interest, setInterest] = useState(interests[0])
  const [note, setNote] = useState('')

  const mailto = `mailto:admin@mypharma.org.in?subject=${encodeURIComponent(`Application: ${interest}${name ? ` — ${name}` : ''}`)}&body=${encodeURIComponent(
    `${note}\n\n(Please attach your CV to this email.)`,
  )}`

  return (
    <>
      <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-ink text-bone">
        <motion.div style={{ y, scale }} aria-hidden className="absolute inset-0">
          <img src="/img/site/career.webp" alt="" className="h-full w-full object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
        </motion.div>
        <div className="container-x relative flex min-h-[100svh] flex-col justify-end pb-16 pt-40">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="eyebrow mb-6 text-cyan-soft/80">
            Careers at Mypharma
          </motion.p>
          <h1 className="display text-[clamp(3.2rem,9vw,9rem)]">
            {['Crafting beautiful futures', 'through skin & hair', 'pharmaceuticals.'].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 1 ? 'italic text-cyan-soft' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-lg text-bone/70">Unleash your potential in a vibrant team, creating innovative skin and hair solutions for a brighter, healthier tomorrow.</p>
            <MagneticButton as="a" href="#apply" variant="light">
              Join us
            </MagneticButton>
          </div>
        </div>
      </section>

      <section className="bg-bone py-24 md:py-36">
        <div className="container-x grid gap-14 md:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow mb-5 text-cyan-deep">Life at Mypharma</p>
            <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)]">
              A culture that <em>grows people.</em>
            </h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {values.map((v, i) => (
              <Reveal as="li" key={v.k} delay={i * 0.07} className="group rounded-3xl bg-white p-7 ring-1 ring-ink/10 transition-colors duration-500 hover:bg-ink hover:text-bone">
                <span className="font-mono text-xs text-cyan-deep group-hover:text-cyan">{v.k}</span>
                <h3 className="mt-8 text-2xl font-bold tracking-tight">{v.t}</h3>
                <p className="mt-2 text-sm opacity-70">{v.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="apply" className="relative overflow-hidden bg-ink py-24 text-bone md:py-36">
        <div aria-hidden className="absolute -left-40 top-0 h-[40rem] w-[40rem] rounded-full bg-cyan/20 blur-[140px]" />
        <div className="container-x relative grid gap-14 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-5 text-cyan-soft/70">Career opportunities</p>
            <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)]">
              Ready to work hard <em className="text-cyan">and grow?</em>
            </h2>
            <p className="mt-6 max-w-md text-bone/65">
              We offer careers to qualified, enthusiastic and energetic people who are ready to work hard to achieve their goals. Send your application to{' '}
              <a href="mailto:admin@mypharma.org.in" className="text-cyan underline-offset-4 hover:underline">
                admin@mypharma.org.in
              </a>
              .
            </p>
          </div>
          <LiquidGlass
            as="form"
            tone="dark"
            radius={32}
            strength={30}
            bezel={22}
            className="p-6 md:p-10"
            onSubmit={(e: React.FormEvent) => {
              e.preventDefault()
              window.location.href = mailto
            }}
          >
            <label className="block">
              <span className="eyebrow text-bone/75">Full name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} required className="mt-2 w-full border-b border-bone/20 bg-transparent py-3 text-xl outline-none focus:border-cyan" />
            </label>
            <fieldset className="mt-8">
              <legend className="eyebrow mb-3 text-bone/75">Area of interest</legend>
              <div className="flex flex-wrap gap-2">
                {interests.map((t) => (
                  <button type="button" key={t} aria-pressed={interest === t} onClick={() => setInterest(t)} className="relative rounded-full px-4 py-2 text-sm ring-1 ring-inset ring-bone/20">
                    {interest === t && <motion.span layoutId="interest" className="absolute inset-0 rounded-full bg-cyan" />}
                    <span className={`relative ${interest === t ? 'text-ink' : ''}`}>{t}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="mt-8 block">
              <span className="eyebrow text-bone/75">About you</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="mt-2 w-full resize-none border-b border-bone/20 bg-transparent py-3 outline-none focus:border-cyan" placeholder="Experience, location, what drives you…" />
            </label>
            <div className="mt-10 flex items-center justify-between gap-4">
              <p className="text-xs text-bone/75">Opens your email app. Remember to attach your CV.</p>
              <MagneticButton type="submit" variant="cyan">
                Apply
              </MagneticButton>
            </div>
          </LiquidGlass>
        </div>
      </section>
    </>
  )
}
