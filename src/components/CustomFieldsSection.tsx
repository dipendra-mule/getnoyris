import { Check } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const fieldTypes = [
  { type: 'Number', example: 'Commission Paid', icon: '#' },
  { type: 'Text', example: 'Market Notes', icon: 'T' },
  { type: 'Boolean', example: 'News Present?', icon: <Check size={12} /> },
  { type: 'Select', example: 'Market Regime', icon: <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><rect x="1" y="1" width="10" height="10" rx="1"/></svg> },
]

export default function CustomFieldsSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="features-custom-fields" ref={ref}>
      <div className="feature-inner">
        <div className="feature-visual">
          <div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {fieldTypes.map((f) => (
              <div key={f.type} className="h-card" style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.8rem 1rem',
              }}>
                <div style={{
                  width: '2rem', height: '2rem', borderRadius: '0.5rem',
                  background: 'rgba(126,201,90,0.15)', color: '#7ec95a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700, flexShrink: 0,
                }}>
                  {f.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.72rem', color: '#6a8a5a', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>{f.type}</div>
                  <div style={{ fontSize: '0.82rem', color: '#e8f0d8', fontWeight: 500 }}>{f.example}</div>
                </div>
                <span style={{ fontSize: '0.6rem', color: '#4a6a3a' }}>+ Add</span>
              </div>
            ))}
            <div className="h-card" style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.7rem 1rem',
              border: '1px dashed rgba(126,201,90,0.3)', background: 'transparent',
              cursor: 'pointer',
            }}>
              <span style={{ color: '#7ec95a', fontSize: '1rem' }}>+</span>
              <span style={{ fontSize: '0.78rem', color: '#7ec95a' }}>Create new custom field</span>
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Custom Fields</div>
          <h2 className="section-h">Your journal. Your <em>data model</em>.</h2>
          <p className="section-desc">
            Every trader tracks different data. Add custom fields for anything — 
            market regime, emotion state, setup quality, commission costs — and 
            they integrate into every chart and analysis.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">4 field types: Number, Text, Boolean, Select</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Custom fields appear inline in the trade entry form</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Use them in charts, formulas, edge discovery, and filters</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
