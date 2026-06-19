import { Check } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const profiles = [
  'Traders with 50+ logged trades',
  'Traders preparing for funded accounts',
  'Traders tired of spreadsheets',
  'Traders who want objective performance analysis',
  'Traders looking for statistical confidence',
]

export default function WhoIsForSection() {
  const ref = useScrollAnimation()
  return (
    <section className="section fade-in" id="who-is-for" ref={ref}>
      <div className="section-label">Who Is NOYRIS For?</div>
      <h2 className="section-h">Perfect For <em>You</em>?</h2>
      <p className="section-desc" style={{ maxWidth: 480, marginBottom: '1.5rem' }}>
        If you recognize yourself in any of these, NOYRIS was built for you.
      </p>
      <div className="sg-benefits">
        {profiles.map(p => (
          <div className="sg-benefit" key={p}><Check size={12} style={{ display: 'inline', color: '#7ec95a', marginRight: 4 }} /> {p}</div>
        ))}
      </div>
    </section>
  )
}
