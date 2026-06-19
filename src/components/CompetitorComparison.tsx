import { Check, X } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

function cellValue(val: string) {
  if (val === '✓') return <Check size={12} style={{ display: 'inline' }} />
  if (val === '✗') return <X size={12} style={{ display: 'inline' }} />
  return val
}

const features = [
  { label: 'Price', noyris: '$249 lifetime', tv: '$29/mo', ew: '$199/yr', ts: '$30/mo', tvz: '$22/mo' },
  { label: '100% Offline + Desktop App', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: '✗' },
  { label: 'Edge Discovery using Custom Fields', noyris: '✓', tv: '✗', ew: 'Partial', ts: '✗', tvz: 'Partial' },
  { label: 'Multi-Dimension Edge Builder', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: '✗' },
  { label: 'Cross Analysis + Heatmap Charts', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: 'Partial' },
  { label: 'Custom Chart Builder (10+ types, filters)', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: 'Partial' },
  { label: '3-Phase Logging System', noyris: '✓', tv: '✗', ew: 'Partial', ts: '✗', tvz: '✗' },
  { label: 'Auto Mapping + Transform Rules', noyris: '✓', tv: 'Partial', ew: '✗', ts: '✓', tvz: 'Partial' },
  { label: 'Insights & Alerts (risk/size)', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: '✗' },
  { label: 'Risk Governor (circuit breakers + position sizing)', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: '✗' },
  { label: 'Strict Mode (block losing setups real-time)', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: '✗' },
  { label: 'Funded Account Rule Presets', noyris: '✓', tv: '✗', ew: '✗', ts: 'Partial', tvz: '✗' },
  { label: 'Trading Plan Generation', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: '✗' },
  { label: 'Multi-Journal + Funded Rules', noyris: '✓', tv: '✓', ew: '✓', ts: '✗', tvz: '✓' },
  { label: '100+ Themes (profit/loss colors)', noyris: '✓', tv: '✗', ew: 'Partial', ts: '✗', tvz: '✗' },
  { label: 'Full Customization Presets', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: '✗' },
  { label: 'Lifetime License', noyris: '✓', tv: '✗', ew: '✗', ts: '✗', tvz: '✗' },
]

const cols = [
  { key: 'noyris', label: 'NOYRIS', accent: true },
  { key: 'tv', label: 'Tradervue' },
  { key: 'ew', label: 'Edgewonk' },
  { key: 'ts', label: 'Tradersync' },
  { key: 'tvz', label: 'TradesViz' },
]

export default function CompetitorComparison() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="comparison" ref={ref}>
      <div className="feature-inner" style={{ gridTemplateColumns: '1fr', textAlign: 'center', maxWidth: 800 }}>
        <div>
          <div className="section-label">Compare alternatives</div>
          <h2 className="section-h">How does NOYRIS <em>compare</em>?</h2>
          <p className="section-desc" style={{ margin: '0.5rem auto 0', maxWidth: 500 }}>
            One payment. Lifetime access. Offline privacy. No other trading journal offers all three.
          </p>
        </div>
        <div style={{ overflowX: 'auto', marginTop: '0.5rem' }}>
          <table className="comp-table" style={{
            width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', textAlign: 'left',
          }}>
            <thead>
              <tr>
                <th style={thStyle}>Feature</th>
                {cols.map(c => (
                  <th key={c.key} style={{
                    ...thStyle, color: c.accent ? '#7ec95a' : '#888',
                    fontWeight: c.accent ? 700 : 500,
                  }}>{c.label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {features.map((f, i) => (
                <tr key={f.label} style={{ background: i % 2 === 0 ? 'rgba(0,0,0,0.02)' : 'transparent' }}>
                  <td style={tdStyle}>{f.label}</td>
                  {cols.map(c => (
                    <td key={c.key} style={{
                      ...tdStyle,
                      color: c.accent ? '#7ec95a' : (f[c.key as keyof typeof f] === '✗' ? '#e05a5a' : '#555'),
                      fontWeight: c.accent ? 600 : 400,
                    }}>
                      {cellValue(String(f[c.key as keyof typeof f]))}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

const thStyle: React.CSSProperties = {
  padding: '0.6rem 0.8rem', borderBottom: '2px solid #4a5c1e',
  fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.06em',
  whiteSpace: 'nowrap',
}

const tdStyle: React.CSSProperties = {
  padding: '0.55rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.06)',
  whiteSpace: 'nowrap',
}
