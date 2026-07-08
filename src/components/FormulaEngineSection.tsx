import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function FormulaEngineSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="features-formula" ref={ref}>
      <div className="feature-inner reversed">
        <div className="feature-visual">
          <div className="dl-visual" style={{ maxWidth: 480 }}>
            <div className="dl-formula-card">
              <div className="fc-label">Formula field — auto-calculated</div>
              <div className="fc-expr">slippageCost = entryPrice * positionSize * 0.001</div>
            </div>
            <div className="dl-field-cards">
              <div className="dl-field">
                <div className="dl-field-type">Number</div>
                <div className="dl-field-name">Slippage Cost</div>
                <div className="dl-field-demo">1.5</div>
              </div>
              <div className="dl-field">
                <div className="dl-field-type">Formula</div>
                <div className="dl-field-name">Risk-Adjusted Return</div>
                <div className="dl-field-demo">pnl / (risk% × account)</div>
              </div>
              <div className="dl-field">
                <div className="dl-field-type">Formula</div>
                <div className="dl-field-name">Expectancy per Trade</div>
                <div className="dl-field-demo">avgWin * winRate - avgLoss * lossRate</div>
              </div>
            </div>
            <div style={{
              marginTop: '1rem', background: '#f0ece4', borderRadius: '0.625rem',
              padding: '0.8rem 1rem', border: '1px solid rgba(0,0,0,0.06)',
              fontSize: '0.75rem', color: '#555', lineHeight: 1.7
            }}>
              <strong style={{ color: '#4a5c1e' }}>Available variables:</strong>{' '}
              entryPrice, exitPrice, positionSize, pnl, risk%, account, direction, 
              market, session, day, strategy, setupQuality, commission, slippage, duration
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Formula Engine</div>
          <h2 className="section-h">Create custom <em>metrics</em> with Math.js.</h2>
          <p className="section-desc">
            Don't see the metric you need? Build it. NOYRIS includes a full Math.js 
            formula engine with 15+ built-in variables per trade.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">15+ variables available: entry/exit price, P&L, risk%, duration, and more</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Real-time calculation — values update instantly when trades change</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Zero coding required — write plain math expressions</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Use formulas in charts, tables, and custom reports</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
