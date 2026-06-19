import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  const ref = useScrollAnimation()
  return (
    <section className="close-section fade-in" ref={ref} aria-label="Call to Action">
      <h2 className="close-h">
        Stop guessing
        <br />
        what your <em>edge</em> is.
      </h2>
      <button
        className="cta-big solid"
        onClick={() => window.open('https://noyris.app', '_blank')}
        aria-label="Get NOYRIS for $249 lifetime"
      >
        Get NOYRIS — $249 lifetime <ArrowRight size={14} />
      </button>
      <p style={{ marginTop: '1.5rem', fontSize: '0.8rem' }}>
        Desktop app · 100% offline · 30-day guarantee
      </p>
    </section>
  )
}
