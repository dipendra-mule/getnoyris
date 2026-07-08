import { X, ArrowRight, Check } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const comparisons = [
  { without: 'Random observations', with: 'Statistical evidence', win: true },
  { without: 'Guessing what works', with: 'Actionable insights', win: true },
  { without: 'Journal entries', with: 'Data-driven decisions', win: true },
  { without: 'More trades', with: 'Better trades', win: true },
]

export default function HundredTradesCtaSection() {
  const ref = useScrollAnimation()
  return (
    <section className="section fade-in" id="hundred-trades" ref={ref} style={{ textAlign: 'center' }}>
      <div className="section-label">What Happens After 100 Trades?</div>
      <h2 className="section-h" style={{ maxWidth: 500, margin: '0 auto 1rem' }}>
        Most traders still don't know their <em>edge</em>.
      </h2>
      <p className="section-desc" style={{ maxWidth: 460, margin: '0 auto 2rem', fontSize: '0.9rem', lineHeight: 1.7 }}>
        NOYRIS does. The more trades you log, the smarter your analysis becomes.
      </p>

      <div style={{
        maxWidth: 600, margin: '0 auto 2.5rem',
        display: 'grid', gridTemplateColumns: '1fr 2.5rem 1fr',
        gap: '0.75rem', alignItems: 'center',
      }}>
        <div style={{
          background: '#f0ece4', borderRadius: 12, padding: '1.2rem 1.5rem',
          border: '1px solid rgba(0,0,0,0.06)',
        }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#e05a5a', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.8rem' }}>Without NOYRIS</div>
          {comparisons.map(c => (
            <div key={c.without} style={{ fontSize: '0.82rem', color: '#888', lineHeight: 2, textAlign: 'left' }}><X size={14} style={{ display: 'inline', marginRight: 4 }} /> {c.without}</div>
          ))}
        </div>

        <div style={{ fontSize: '1.5rem', color: '#4a5c1e', fontWeight: 700 }}><ArrowRight size={14} /></div>

        <div style={{
          background: '#4a5c1e', borderRadius: 12, padding: '1.2rem 1.5rem',
        }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#b8d888', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.8rem' }}>With NOYRIS</div>
          {comparisons.map(c => (
            <div key={c.with} style={{ fontSize: '0.82rem', color: '#e8f0d8', lineHeight: 2, textAlign: 'left', fontWeight: 500 }}><Check size={14} style={{ display: 'inline', marginRight: 4 }} /> {c.with}</div>
          ))}
        </div>
      </div>

      <button
        className="cta-big solid"
        onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
        aria-label="Get NOYRIS for $249"
      >
        Download Now →
      </button>
    </section>
  )
}
