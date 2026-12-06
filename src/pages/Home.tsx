import { Hero } from '../components/Hero'
import { PourSection } from '../components/PourSection'
import { ImageTrail } from '../components/ImageTrail'
import { RangeIndex } from '../components/RangeIndex'
import { CareersTeaser, ContactBlock, Flagships, LinesStack, Marquee, Stats, Statement } from '../components/Sections'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Statement />
      <LinesStack />
      <PourSection />
      <Flagships />
      <ImageTrail />
      <RangeIndex />
      <Stats />
      <CareersTeaser />
      <ContactBlock />
    </>
  )
}
