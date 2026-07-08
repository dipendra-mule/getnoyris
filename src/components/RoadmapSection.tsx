import { useScrollAnimation } from '../hooks/useScrollAnimation'

const phases = [
  {
    phase: 'In Progress',
    items: ['Mobile companion app (view-only)', 'AI trade scoring engine', 'Multi-account consolidation'],
    color: '#7ec95a',
  },
  {
    phase: 'Next',
    items: ['TradingView chart integration', 'Auto journal sync via API', 'Broker API trade import'],
    color: '#d4a72c',
  },
  {
    phase: 'Later',
    items: ['Community edge sharing', 'Paper trading journal', 'Team/coach accounts'],
    color: '#6a8a5a',
  },
]

export default function RoadmapSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="features-roadmap" ref={ref}>
      <div className="feature-inner" style={{ gridTemplateColumns: '1fr', textAlign: 'center', maxWidth: 700 }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <div className="section-label">Roadmap</div>
          <h2 className="section-h">What's <em>coming</em> next.</h2>
          <p className="section-desc" style={{ margin: '0.5rem auto 0' }}>
            NOYRIS is actively developed. Here's what's on the horizon.
          </p>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem',
          marginTop: '1rem', textAlign: 'left',
        }}>
          {phases.map((p) => (
            <div key={p.phase} className="h-card" style={{ padding: '1.2rem 1rem' }}>
              <div style={{
                fontSize: '0.72rem', fontWeight: 700, color: p.color,
                textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.8rem',
              }}>
                {p.phase}
              </div>
              <ul style={{
                listStyle: 'none', padding: 0, margin: 0,
                display: 'flex', flexDirection: 'column', gap: '0.4rem',
              }}>
                {p.items.map((item) => (
                  <li key={item} style={{
                    fontSize: '0.78rem', color: '#e8f0d8', lineHeight: 1.5,
                    paddingLeft: '1rem', position: 'relative',
                  }}>
                    <span style={{
                      position: 'absolute', left: 0, top: '0.3em',
                      width: 6, height: 6, borderRadius: 6, background: p.color,
                      display: 'inline-block',
                    }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
