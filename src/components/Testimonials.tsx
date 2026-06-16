import { testimonials } from '../data/testimonials'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Testimonials() {
  const ref = useScrollAnimation()

  return (
    <section className="testi-section fade-in" ref={ref} aria-label="Testimonials">
      <div className="section-label">From traders</div>
      <h2 className="section-h">They found their <em>edge</em>.</h2>
      <div className="testi-grid">
        {testimonials.map((t) => (
          <div className="testi" key={t.name}>
            <p className="testi-quote">{t.quote}</p>
            <div className="testi-who">{t.role}</div>
            <div className="testi-name">{t.name}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
