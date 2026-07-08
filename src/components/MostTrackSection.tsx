import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useThemeColors } from '../theme'

const winners = [
  { combo: 'London · Tue · Trend F.', wr: 78, r: '2.1R', trades: 84 },
  { combo: 'Asia · Thu · Breakout', wr: 74, r: '1.7R', trades: 52 },
  { combo: 'NY AM · Wed · Swing', wr: 71, r: '1.4R', trades: 38 },
]

const losers = [
  { combo: 'Pacific · Mon · Scalping', wr: 24, r: '-0.8R', trades: 31 },
  { combo: 'NY PM · Fri · Grid', wr: 31, r: '-0.4R', trades: 27 },
  { combo: 'London · Wed · Martingale', wr: 38, r: '0.1R', trades: 19 },
]

export default function MostTrackSection() {
  const ref = useScrollAnimation()
  const C = useThemeColors()

  return (
    <section className="feature-section fade-in" id="most-track" ref={ref} aria-label="Most Track">
      <div className="feature-inner">
        <div className="feature-visual">
          <div className="mt-card-stack">
            <div className="h-card mt-stack-win">
              <div className="hc-topbar">
                <div className="hc-dot" style={{ background: '#e05a5a' }} />
                <div className="hc-dot" style={{ background: '#d4a72c' }} />
                <div className="hc-dot" style={{ background: '#7ec95a' }} />
                <span className="hc-label">Pattern Discovery</span>
              </div>
              <div className="mt-card-head-inline">
                <span className="mt-card-icon win">▲</span>
                <span className="mt-card-ttl">Winning Combinations</span>
                <span className="mt-card-badge win">PROVEN</span>
              </div>
              <div className="mt-card-rows">
                {winners.map(w => (
                  <div className="mt-card-row" key={w.combo}>
                    <div className="mt-row-left">
                      <span className="mt-row-combo">{w.combo}</span>
                      <div className="mt-row-track">
                        <div className="mt-row-fill win" style={{ width: `${w.wr}%` }} />
                      </div>
                    </div>
                    <div className="mt-row-right">
                      <span className="mt-row-wr win">{w.wr}%</span>
                      <span className="mt-row-r">{w.r}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="h-card mt-stack-loss">
              <div className="mt-card-head-inline">
                <span className="mt-card-icon loss">▼</span>
                <span className="mt-card-ttl">Dragging You Down</span>
                <span className="mt-card-badge loss">WEAK</span>
              </div>
              <div className="mt-card-rows">
                {losers.map(l => (
                  <div className="mt-card-row" key={l.combo}>
                    <div className="mt-row-left">
                      <span className="mt-row-combo">{l.combo}</span>
                      <div className="mt-row-track">
                        <div className="mt-row-fill loss" style={{ width: `${l.wr}%` }} />
                      </div>
                    </div>
                    <div className="mt-row-right">
                      <span className="mt-row-wr loss">{l.wr}%</span>
                      <span className="mt-row-r">{l.r}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-insight">
                <span className="mt-insight-icon">✦</span>
                <span>Your strongest edge: <strong>Trend Follow · London · Tuesday</strong></span>
                <span className="mt-insight-r">+2.1R</span>
              </div>
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Proof of Insight</div>
          <h2 className="section-h">Your trades are hiding your <em>edge</em>.</h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '0.5rem' }}>
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: C.LOSS, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.4rem' }}>Before NOYRIS</div>
              <div style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7 }}>
                200 trades logged. Overall P&amp;L: <strong>+$2,800</strong>. But which setups actually drive those profits? Which ones silently drain the account?
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: C.PROFIT, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.4rem' }}>After NOYRIS</div>
              <div style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7 }}>
                <strong>Trend Follow · London · Tuesday</strong> — 78% win rate, +2.1R expectancy.<br />
                Asia session exposed: <strong style={{ color: C.LOSS }}>-62% win rate</strong>, -$2,400 drain.<br />
                Breakout setup confirmed: 68% WR, 1.4R.<br />
                Reversal setup flagged: <span style={{ color: C.LOSS }}>41% WR, avoid</span>.
              </div>
            </div>

            <div style={{ background: C.CARD, borderRadius: 10, padding: '1rem 1.2rem', border: `1px solid ${C.BORDER}` }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: C.WARN, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '0.3rem' }}>✦ Hidden Insight Discovered</div>
              <div style={{ fontSize: '0.85rem', color: '#333', lineHeight: 1.6 }}>
                Stop trading breakouts in NY session. That single change increased expectancy by <strong>+0.6R</strong>.
              </div>
            </div>

            <div style={{ fontSize: '0.88rem', color: C.ACCENT, fontWeight: 500, fontStyle: 'italic', lineHeight: 1.5 }}>
              The edge was in the data all along. NOYRIS found it.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
