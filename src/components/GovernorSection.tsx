import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { ACCENT, LOSS, PROFIT, WARN, CARD, BORDER, DARK_BG, DARK_CARD, DARK_TXT, DARK_MUTED, DARK_ACCENT, DARK_STAT } from '../theme'

export default function GovernorSection() {
  const ref = useScrollAnimation()

  const statusCards = [
    { label: 'Losing Streak', value: '3', sub: 'Reduce 25%', color: WARN },
    { label: 'Drawdown', value: '-4.2%', sub: '-$420', color: WARN },
    { label: 'Today', value: '+$186', sub: '4 trades · 75% WR', color: PROFIT },
    { label: 'Circuit Breakers', value: '0 Tripped', sub: 'All clear', color: PROFIT },
  ]

  return (
    <section className="feature-section fade-in" id="governor" ref={ref}>
      <div className="feature-inner">
        <div className="feature-visual">
          <div style={{
            background: DARK_BG, borderRadius: 16, padding: '1rem',
            maxWidth: 420, width: '100%',
          }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: LOSS }} />
              <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: WARN }} />
              <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: PROFIT }} />
              <span style={{ fontSize: '0.5rem', color: DARK_MUTED, marginLeft: 4, fontWeight: 500 }}>Risk Governor · Trade Blocked</span>
            </div>
            <div style={{ background: DARK_CARD, borderRadius: 10, padding: '1rem', marginBottom: 10, borderLeft: `3px solid ${LOSS}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={LOSS} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                  <line x1="12" y1="9" x2="12" y2="13" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: LOSS }}>Trade Blocked by Governor</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
                <span style={{ background: `${LOSS}20`, color: LOSS, padding: '3px 10px', borderRadius: 5, fontSize: '0.75rem', fontWeight: 700 }}>GBPJPY</span>
                <span style={{ background: `${LOSS}20`, color: LOSS, padding: '3px 10px', borderRadius: 5, fontSize: '0.75rem', fontWeight: 700 }}>Short</span>
                <span style={{ background: `${LOSS}20`, color: LOSS, padding: '3px 10px', borderRadius: 5, fontSize: '0.75rem', fontWeight: 700 }}>NY AM</span>
                <span style={{ background: `${LOSS}20`, color: LOSS, padding: '3px 10px', borderRadius: 5, fontSize: '0.75rem', fontWeight: 700 }}>Scalp</span>
              </div>
              <div style={{ fontSize: '0.65rem', color: DARK_STAT, lineHeight: 1.6, marginBottom: 10 }}>
                This setup matches a known losing pattern. It has cost you{' '}
                <strong style={{ color: LOSS }}>$2,340</strong> over 23 trades.
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <div style={{ flex: 1, padding: '8px 12px', borderRadius: 6, border: `1px solid ${DARK_MUTED}33`, fontSize: '0.6rem', color: DARK_MUTED, textAlign: 'center', cursor: 'pointer' }}>
                  Go Back
                </div>
                <div style={{ flex: 1, padding: '8px 12px', borderRadius: 6, background: WARN, fontSize: '0.6rem', color: '#1c2714', fontWeight: 700, textAlign: 'center', cursor: 'pointer' }}>
                  Override & Continue
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4 }}>
              {statusCards.map(c => (
                <div key={c.label} style={{ background: DARK_CARD, borderRadius: 6, padding: '6px' }}>
                  <div style={{ fontSize: '0.4rem', color: DARK_MUTED, letterSpacing: '0.06em', marginBottom: 1, fontWeight: 600 }}>{c.label}</div>
                  <div style={{ fontSize: '0.65rem', fontWeight: 700, color: c.color }}>{c.value}</div>
                  <div style={{ fontSize: '0.4rem', color: DARK_MUTED }}>{c.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Risk Governor</div>
          <h2 className="section-h">Your edge is useless if you don't <em>follow</em> it.</h2>
          <p className="section-desc">
            NOYRIS enforces your trading rules in real-time — blocking losing setups, sizing every position, and stopping you before a bad day becomes a blown account.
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
