import { GlassHero } from '../components/GlassHero'
import { PourSection } from '../components/PourSection'
import { ImageTrail } from '../components/ImageTrail'
import { FlipBook } from '../components/FlipBook'
import { CareersTeaser, ContactBlock, Flagships, LinesStack, Marquee, Stats, Statement } from '../components/Sections'

export default function Home() {
  return (
    <>
      <GlassHero />
      <Marquee />
      <Statement />
      <LinesStack />
      <PourSection />
      <Flagships />
      <ImageTrail />
      <FlipBook />
      <Stats />
      <CareersTeaser />
      <ContactBlock />
    </>
  )
}
