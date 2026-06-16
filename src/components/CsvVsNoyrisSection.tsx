import { useScrollAnimation } from '../hooks/useScrollAnimation'

const rows = [
  { excel: 'Manual P&L formulas that break when sorting', noyris: '3-phase auto logging with real-time P&L & R' },
  { excel: 'Endless pivot tables to guess your edge', noyris: 'Edge Discovery using custom fields + multi-dim builder' },
  { excel: 'No risk alerts — find out too late', noyris: 'High-risk & position size alerts during entry' },
  { excel: 'Static charts you rebuild every week', noyris: 'Custom chart builder: 10+ types, any field × filter' },
  { excel: 'One journal, no structure for challenges', noyris: 'Multi-journal with funded challenge rules' },
]

export default function CsvVsNoyrisSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="csv-vs-noyris" ref={ref}>
      <div className="feature-inner" style={{ gridTemplateColumns: '1fr', textAlign: 'center', maxWidth: 800 }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <div className="section-label">Stop using spreadsheets</div>
          <h2 className="section-h">You're running a trading business on a tool built for <em>bookkeeping</em>.</h2>
          <p className="section-desc" style={{ margin: '0.5rem auto 0', maxWidth: 550 }}>
            If your trading journal lives in Excel, you're missing the insights that turn average traders into profitable ones.
          </p>
        </div>
        <div className="cmp-grid" style={{
          display: 'grid', gridTemplateColumns: '1fr 32px 1fr', gap: '0.75rem',
          alignItems: 'center', marginTop: '0.5rem',
        }}>
          <div className="cmp-col" style={{
            background: '#f0ece4', borderRadius: 12, padding: '1rem 1.2rem',
            border: '1px solid rgba(0,0,0,0.06)',
          }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#e05a5a', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.8rem' }}>Your Spreadsheet</div>
            {rows.map(r => (
              <div key={r.excel} style={{ fontSize: '0.82rem', color: '#888', lineHeight: 2, textAlign: 'left' }}>✗ {r.excel}</div>
            ))}
          </div>
          <div style={{ fontSize: '1.2rem', color: '#4a5c1e', fontWeight: 700 }}>→</div>
          <div className="cmp-col" style={{
            background: '#4a5c1e', borderRadius: 12, padding: '1rem 1.2rem',
          }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 700, color: '#b8d888', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.8rem' }}>With NOYRIS</div>
            {rows.map(r => (
              <div key={r.noyris} style={{ fontSize: '0.82rem', color: '#e8f0d8', lineHeight: 2, textAlign: 'left', fontWeight: 500 }}>✓ {r.noyris}</div>
            ))}
          </div>
        </div>
        <button
          className="cta-big"
          style={{ marginTop: '0.5rem', fontFamily: "'Inter',sans-serif" }}
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Stop spreadsheet trading —
        </button>
      </div>
    </section>
  )
}
