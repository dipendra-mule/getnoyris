import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { EquityCurveChart, StandardChartWidget } from './charts'

const CHART_TYPES = [
  'Equity Curve', 'R Distribution', 'Session Heatmap', 'PnL Calendar',
  'Bubble Chart', 'Radar Chart', 'Waterfall', 'CDF',
  'Treemap', 'Funnel', 'Strategy Comparison', 'Monte Carlo',
  'Duration Scatter', 'Rolling Expectancy',
]

export default function DashboardSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="features-dashboard" ref={ref}>
      <div className="feature-inner reversed">
        <div className="feature-visual">
          <div className="dash-mockup">
            <div className="hc-topbar">
              <div className="hc-dot" style={{ background: '#e05a5a' }} />
              <div className="hc-dot" style={{ background: '#d4a72c' }} />
              <div className="hc-dot" style={{ background: '#7ec95a' }} />
              <span className="hc-label">Dashboard · KPI Overview</span>
            </div>
            <div className="dm-kpis">
              <div className="dm-kpi"><div className="dm-kpi-lbl">TRADES</div><div className="dm-kpi-val">847</div></div>
              <div className="dm-kpi"><div className="dm-kpi-lbl">WIN RATE</div><div className="dm-kpi-val amber">64.3%</div></div>
              <div className="dm-kpi"><div className="dm-kpi-lbl">PROFIT FACTOR</div><div className="dm-kpi-val">2.18</div></div>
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
          <div className="section-label">Dashboard & analytics</div>
          <h2 className="section-h">Everything you need to <em>measure</em> your performance.</h2>
          <p className="section-desc">
            A configurable dashboard with real-time KPIs, 14 chart types, and deep analytical
            tools — all working together to show you exactly how you're trading.
          </p>
          <div className="feature-pts" style={{ marginTop: '0.5rem' }}>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Custom chart builder: 10+ chart types with any custom field as metric or filter</span>
            </div>
          </div>
          <div className="chart-types">
            {CHART_TYPES.map((c) => (
              <span className="chart-type" key={c}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
