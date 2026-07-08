import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useThemeColors } from '../theme'

export default function GovernorSection() {
  const ref = useScrollAnimation()
  const C = useThemeColors()

  const statusCards = [
    { label: 'Losing Streak', value: '3', sub: 'Reduce 25%', color: C.WARN },
    { label: 'Drawdown', value: '-4.2%', sub: '-$420', color: C.WARN },
    { label: 'Today', value: '+$186', sub: '4 trades · 75% WR', color: C.PROFIT },
    { label: 'Circuit Breakers', value: '0 Tripped', sub: 'All clear', color: C.PROFIT },
  ]

  return (
    <section className="feature-section fade-in" id="governor" ref={ref} aria-label="Trade Governor">
      <div className="feature-inner">
        <div className="feature-visual">
          <div style={{
            background: C.DARK_BG, borderRadius: 16, padding: '1rem',
            maxWidth: 420, width: '100%',
          }}>
            <div style={{ display: 'flex', gap: '0.375rem', marginBottom: '0.625rem' }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: C.LOSS }} />
              <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: C.WARN }} />
              <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: C.PROFIT }} />
              <span style={{ fontSize: '0.72rem', color: C.DARK_MUTED, marginLeft: '0.25rem', fontWeight: 500 }}>Risk Governor · Challenge Rules Active</span>
            </div>
            <div style={{ background: C.DARK_CARD, borderRadius: '0.625rem', padding: '1rem', marginBottom: '0.625rem', borderLeft: `3px solid ${C.LOSS}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.625rem' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.LOSS} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: C.LOSS }}>Trade Blocked by Governor</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '0.625rem' }}>
                <span style={{ background: `${C.LOSS}20`, color: C.LOSS, padding: '0.2rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', fontWeight: 700 }}>GBPJPY</span>
                <span style={{ background: `${C.LOSS}20`, color: C.LOSS, padding: '0.2rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', fontWeight: 700 }}>Short</span>
                <span style={{ background: `${C.LOSS}20`, color: C.LOSS, padding: '0.2rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', fontWeight: 700 }}>NY AM</span>
                <span style={{ background: `${C.LOSS}20`, color: C.LOSS, padding: '0.2rem 0.625rem', borderRadius: '0.375rem', fontSize: '0.75rem', fontWeight: 700 }}>Scalp</span>
              </div>
              <div style={{ fontSize: '0.65rem', color: C.DARK_STAT, lineHeight: 1.6, marginBottom: '0.625rem' }}>
                This setup matches a known losing pattern. It has cost you{' '}
                <strong style={{ color: C.LOSS }}>$2,340</strong> over 23 trades.
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ flex: 1, padding: '0.5rem 0.75rem', borderRadius: '0.375rem', border: `1px solid ${C.DARK_MUTED}33`, fontSize: '0.82rem', color: C.DARK_MUTED, textAlign: 'center', cursor: 'pointer' }}>
                  Go Back
                </div>
                <div style={{ flex: 1, padding: '0.5rem 0.75rem', borderRadius: '0.375rem', background: C.WARN, fontSize: '0.82rem', color: '#1c2714', fontWeight: 700, textAlign: 'center', cursor: 'pointer' }}>
                  Override & Continue
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.25rem' }}>
              {statusCards.map(c => (
                <div key={c.label} style={{ background: C.DARK_CARD, borderRadius: '0.375rem', padding: '0.375rem' }}>
                  <div style={{ fontSize: '0.72rem', color: C.DARK_MUTED, letterSpacing: '0.06em', marginBottom: '0.0625rem', fontWeight: 600 }}>{c.label}</div>
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, color: c.color }}>{c.value}</div>
                  <div style={{ fontSize: '0.65rem', color: C.DARK_MUTED }}>{c.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Risk Governor</div>
          <h2 className="section-h">Your edge is useless if you don't <em>follow</em> it.</h2>
          <p className="section-desc">
            NOYRIS enforces your prop firm challenge rules in real-time — blocking trades that would breach daily loss limits, sizing positions within drawdown constraints, and preventing costly blowouts.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Auto-blocks trades matching your proven losing patterns — before you enter</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Sizes every position using Kelly criterion adjusted for your current streak and drawdown</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Circuit breakers stop you after a bad day, week, or drawdown limit</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Funded account presets: FTMO, Topstep, 5ers, Apex — rules built in</span>
            </div>
          </div>
          <button
            className="btn-ghost"
            style={{ fontSize: '0.82rem', padding: '0.5rem 1rem', marginTop: '0.5rem' }}
            onClick={() => document.getElementById('comparison')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See how we compare →
          </button>
        </div>
      </div>
    </section>
  )
}
