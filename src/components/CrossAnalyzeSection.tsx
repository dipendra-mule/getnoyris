import { Check, X } from 'lucide-react'
import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const views = [
  { x: 'Strategy', y: 'Session' },
  { x: 'Direction', y: 'Day' },
  { x: 'Setup Quality', y: 'Market' },
] as const

const resultSets: Record<string, { dim: string; wr: number; r: string; trades: number; signal: string }[]> = {
  'Strategy×Session': [
    { dim: 'Trend Follow × London', wr: 78, r: '2.1R', trades: 84, signal: 'proven' },
    { dim: 'Breakout × NY AM', wr: 71, r: '1.6R', trades: 52, signal: 'proven' },
    { dim: 'Scalping × London', wr: 45, r: '0.4R', trades: 31, signal: 'weak' },
  ],
  'Direction×Day': [
    { dim: 'Long × Tuesday', wr: 76, r: '1.9R', trades: 67, signal: 'proven' },
    { dim: 'Short × Friday', wr: 68, r: '1.3R', trades: 44, signal: 'proven' },
    { dim: 'Long × Monday', wr: 42, r: '-0.2R', trades: 38, signal: 'weak' },
  ],
  'Setup Quality×Market': [
    { dim: 'A+ Setup × NQ', wr: 82, r: '2.4R', trades: 41, signal: 'proven' },
    { dim: 'B Setup × EURUSD', wr: 64, r: '1.0R', trades: 56, signal: 'proven' },
    { dim: 'C Setup × BTC', wr: 38, r: '-0.5R', trades: 28, signal: 'weak' },
  ],
}

export default function CrossAnalyzeSection() {
  const ref = useScrollAnimation()
  const [viewIdx, setViewIdx] = useState(0)

  const view = views[viewIdx]
  const key = `${view.x}×${view.y}`
  const results = resultSets[key]

  return (
    <section className="feature-section fade-in" id="cross-analyze" ref={ref}>
      <div className="feature-inner">
        <div className="feature-visual">
          <div className="md-visual">
            <div className="hc-topbar">
              <div className="hc-dot" style={{ background: '#e05a5a' }} />
              <div className="hc-dot" style={{ background: '#d4a72c' }} />
              <div className="hc-dot" style={{ background: '#7ec95a' }} />
              <span className="hc-label">Multi-Dimension Analysis</span>
            </div>
            <div className="md-tabs">
              {views.map((v, i) => (
                <button
                  key={`${v.x}×${v.y}`}
                  className={`md-tab${i === viewIdx ? ' active' : ''}`}
                  onClick={() => setViewIdx(i)}
                >
                  {v.x} × {v.y}
                </button>
              ))}
            </div>
            <div className="md-results">
              <div className="md-results-label">Top dimension pairs by expectancy</div>
              <div className="md-table">
                <div className="md-th">
                  <span className="md-th-d">Combination</span>
                  <span className="md-th-m">WR</span>
                  <span className="md-th-m">R</span>
                  <span className="md-th-m">#</span>
                  <span className="md-th-m">Signal</span>
                </div>
                {results.map((d, i) => (
                  <div className="md-tr" key={d.dim}>
                    <span className="md-td-d">{d.dim}</span>
                    <span className="md-td-m" style={{ color: d.wr >= 60 ? '#7ec95a' : '#e05a5a' }}>{d.wr}%</span>
                    <span className="md-td-m">{d.r}</span>
                    <span className="md-td-m">{d.trades}</span>
                    <span className="md-td-m">
                      <span className={`md-signal md-signal-${d.signal}`}>
                        {d.signal === 'proven' ? <Check size={14} /> : <X size={14} />}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Investigate why</div>
          <h2 className="section-h">Cross-Analyze Every <em>Variable</em>.</h2>
          <p className="section-desc">
            Compare any two dimensions — strategy × session, direction × day, setup quality × market — and see the data instantly.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Any parameter heatmap — pick any two dimensions from strategy, session, day, pair, custom fields</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Heatmap chart builder: see win rate, R, or trade count as a color-coded grid</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Does Strategy A work better in London or New York?</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Are my shorts outperforming longs?</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Which setup quality rating actually matters?</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
