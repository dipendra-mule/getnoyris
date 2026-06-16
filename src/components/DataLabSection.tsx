import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function DataLabSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="features-datalab" ref={ref}>
      <div className="feature-inner reversed">
        <div className="feature-visual">
          <div className="dl-visual">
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
                <div className="dl-field-type">Select</div>
                <div className="dl-field-name">Market Regime</div>
                <div className="dl-field-demo">Trending / Ranging / Volatile</div>
              </div>
              <div className="dl-field">
                <div className="dl-field-type">Boolean</div>
                <div className="dl-field-name">News Present?</div>
                <div className="dl-field-demo">✓ / ✗</div>
              </div>
              <div className="dl-field">
                <div className="dl-field-type">Formula</div>
                <div className="dl-field-name">Risk-Adjusted Return</div>
                <div className="dl-field-demo">pnl / (risk% × account)</div>
              </div>
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Data Lab</div>
          <h2 className="section-h">Extend your <em>data model</em>.</h2>
          <p className="section-desc">
            Create custom fields, write formulas with Math.js, and build bespoke
            charts from any combination of metrics. Your journal, your rules.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Field types: Number, Text, Boolean, Select, Formula</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Formula engine with 15+ available variables</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Custom chart builder: any metric × any group-by</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Field analytics: distribution, totals, averages per field</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
