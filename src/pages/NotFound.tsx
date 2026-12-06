import { Link } from 'react-router-dom'
import { MagneticButton } from '../components/MagneticButton'

export default function NotFound() {
  return (
    <section className="grid min-h-[90svh] place-items-center bg-bone px-6 pt-24 text-center">
      <div>
        <p className="eyebrow text-accent-ink">Error 404</p>
        <h1 className="display mt-4 text-[clamp(5rem,18vw,16rem)]">
          Lost <em>dose.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-ink/60">This page isn't in our formulary. Let's get you back on track.</p>
        <div className="mt-10">
          <MagneticButton as={Link} to="/" variant="dark">
            Back home
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
