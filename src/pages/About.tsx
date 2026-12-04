import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { PageHeader } from '../components/PageHeader'
import { ContactBlock, Marquee, Reveal } from '../components/Sections'
import { PourSection } from '../components/PourSection'
import { LiquidGlass } from '../components/LiquidGlass'

const leaders = [
  { name: 'Sreekumar P K', role: 'Founder & CEO', img: '/img/site/sreekumar.webp', pos: 'center 20%' },
  { name: 'Sreekanth Omanakuttan', role: 'General Manager', img: '/img/site/sreekanth.webp', pos: 'center 15%' },
  { name: 'Athulya', role: 'Manager HR', img: '/img/site/athulya.webp', pos: 'center 22%' },
]

const partners = ['Sunrise Remedies Pvt. Ltd.', 'Lyra Laboratories Pvt. Ltd.', 'Elegant International']

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About Mypharma" title={["Kerala's leading", <em key="a">pharmaceutical hub.</em>]}>
        Advancing healthcare with dedication and innovation, from a few products in 2012 to a leading name in the derma segment.
      </PageHeader>

      <Story />
      <PourSection />
      <Quality />
      <Marquee dark />
      <Leadership />
      <ContactBlock />
    </>
  )
}

function Story() {
  return (
    <section className="bg-bone pb-24 md:pb-36">
      <div className="container-x grid gap-12 md:grid-cols-[220px_1fr_1fr] md:gap-16">
        <p className="eyebrow text-ink/70">(01) Our story</p>
        <Reveal>
          <p className="text-lg leading-relaxed text-ink/75 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-[5.5rem] first-letter:leading-[0.8] first-letter:text-cyan-deep">
            Mypharma Laboratories came into existence with just a few products on 12-12-2012. In a short span of time we crossed several milestones to emerge as a leading pharma company in the
            derma segment. Today <strong>Hairfaire</strong>, the flagship brand of the company, is one of the largest-selling biotin combination ranges in Kerala, a testimony to the confidence the
            medical fraternity places in Mypharma Laboratories. That feat was made possible by a relentless pursuit of new launches.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-lg leading-relaxed text-ink/75">
            Over the years Mypharma has evolved into a knowledge-driven company with a multi-product portfolio and is fast becoming a market leader. Mega brands like Hairfaire, Mysunguard,
            Myketo lotion and Mydew are already great contributors, and the introduction of Hairfaire XL Serum, Myvermectin and Mydew Soft Lotion has added feathers to the cap.
          </p>
          <blockquote className="mt-10 border-l-2 border-cyan pl-6">
            <p className="display text-3xl md:text-4xl">“Hairfaire and Myketo feature in the top 10 brands in ORG of their segments.”</p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  )
}

function Quality() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  return (
    <section ref={ref} className="relative overflow-hidden bg-bone py-24 md:py-36">
      <div className="container-x grid items-center gap-14 md:grid-cols-2">
        <div>
          <p className="eyebrow mb-5 text-cyan-deep">(02) Quality</p>
          <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)]">
            Quality at all stages. <em>Priced for patients.</em>
          </h2>
          <p className="mt-6 max-w-lg text-ink/70">
            We apply stringent quality control at every stage of manufacturing to ensure total customer satisfaction. Our concept is “PPF”, Patients Pocket Friendly: quality medicines at affordable
            prices. Every production activity is backed by documentation, including validation protocols and validation reports.
          </p>
          <div className="mt-10">
            <p className="eyebrow mb-4 text-ink/70">GMP-certified manufacturing partners</p>
            <ul className="space-y-2">
              {partners.map((p, i) => (
                <Reveal as="li" key={p} delay={i * 0.08} className="flex items-center justify-between border-b border-ink/10 py-3 text-lg">
                  {p}
                  <span className="font-mono text-xs text-cyan-deep">GMP</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#dff3f8,#a9dfee)]">
          <motion.img style={{ y }} src="/img/site/doctor.webp" alt="A smiling doctor in a pharmacy" loading="lazy" className="absolute inset-0 h-full w-full scale-125 object-contain" />
          <LiquidGlass radius={24} strength={32} bezel={18} className="absolute left-5 top-5 px-5 py-4 text-ink">
            <p className="display text-5xl">PPF</p>
            <p className="eyebrow text-ink/60">Patients Pocket Friendly</p>
          </LiquidGlass>
        </div>
      </div>
    </section>
  )
}

function Leadership() {
  return (
    <section className="bg-ink py-24 text-bone md:py-36">
      <div className="container-x">
        <div className="mb-14 flex items-end justify-between">
          <h2 className="display text-[clamp(2.8rem,6vw,5.5rem)]">
            Our <em className="text-cyan">leadership.</em>
          </h2>
          <p className="eyebrow hidden text-bone/75 md:block">(03) People</p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {leaders.map((l, i) => (
            <Reveal as="li" key={l.name} delay={i * 0.08} className="group relative aspect-[3/4] overflow-hidden rounded-[1.75rem] bg-ink-2">
                <img
                  src={l.img}
                  alt={l.name}
                  loading="lazy"
                  style={{ objectPosition: l.pos }}
                  className="absolute inset-0 h-full w-full object-cover grayscale transition duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <LiquidGlass tone="dark" radius={20} strength={28} bezel={14} className="absolute inset-x-4 bottom-4 flex items-end justify-between p-4">
                  <div>
                    <p className="text-lg font-bold">{l.name}</p>
                    <p className="eyebrow text-cyan-soft/80">{l.role}</p>
                  </div>
                  <span className="font-mono text-xs text-bone/75">0{i + 1}</span>
                </LiquidGlass>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
