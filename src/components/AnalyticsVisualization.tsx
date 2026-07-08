import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { EquityCurveChart, StandardChartWidget } from './charts'
import { useThemeColors } from '../theme'

export default function AnalyticsVisualization() {
  const ref = useScrollAnimation()
  const C = useThemeColors()

  return (
    <section className="feature-section fade-in" id="analytics-vis" ref={ref} aria-label="Analytics and Visualization">
      <div className="feature-inner">
        <div className="feature-visual">
          <div className="dash-mockup">
            <div className="hc-topbar">
              <div className="hc-dot" style={{ background: C.LOSS }} />
              <div className="hc-dot" style={{ background: C.WARN }} />
              <div className="hc-dot" style={{ background: C.PROFIT }} />
              <span className="hc-label">Dashboard · KPI Overview</span>
            </div>
            <div className="dm-kpis">
              <div className="dm-kpi"><div className="dm-kpi-lbl">TRADES</div><div className="dm-kpi-val">847</div></div>
              <div className="dm-kpi"><div className="dm-kpi-lbl">WIN RATE</div><div className="dm-kpi-val amber">64.3%</div></div>
              <div className="dm-kpi"><div className="dm-kpi-lbl">C.PROFIT FACTOR</div><div className="dm-kpi-val">2.18</div></div>
              <div className="dm-kpi"><div className="dm-kpi-lbl">DISCIPLINE</div><div className="dm-kpi-val">81%</div></div>
            </div>
            <div className="dm-charts-row">
              <div className="dm-chart">
                <div className="dm-chart-label">EQUITY CURVE</div>
                <EquityCurveChart height={120} />
              </div>
              <div className="dm-chart">
                <div className="dm-chart-label">MONTHLY P&L</div>
                <StandardChartWidget type="bar" height={120} />
              </div>
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Analytics & visualization</div>
          <h2 className="section-h">See your real performance in <em>seconds</em>.</h2>
          <p className="section-desc">
            Not spreadsheets. Not manual calculations. A live dashboard that shows 
            exactly what's working, what's slipping, and where your edge really is.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Know your real win rate, profit factor, and discipline score at a glance</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Spot drawdown patterns before they compound into losses</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Track your discipline score vs. P&L — see where emotions cost you</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
