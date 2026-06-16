import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { HeatmapGridChart } from './charts'

interface CellData {
  row: string; col: string; value: number; count: number; winRate: number; totalR: number;
}
interface HeatmapData {
  rows: string[]; cols: string[]; cells: CellData[]; maxAbs: number;
}

function makeHeatmap(rows: string[], cols: string[], seed: number[][]): HeatmapData {
  const cells: CellData[] = []
  let maxAbs = 0
  for (let ri = 0; ri < rows.length; ri++) {
    for (let ci = 0; ci < cols.length; ci++) {
      const wr = seed[ri]?.[ci] ?? 50
      const val = wr - 50
      if (Math.abs(val) > maxAbs) maxAbs = Math.abs(val)
      cells.push({
        row: rows[ri],
        col: cols[ci],
        value: val,
        count: Math.floor(Math.random() * 30 + 5),
        winRate: wr,
        totalR: (wr - 50) * 0.04,
      })
    }
  }
  return { rows, cols, cells, maxAbs }
}

const heatmapData: Record<string, HeatmapData> = {
  'Session × Day': makeHeatmap(
    ['Asia', 'London', 'NY AM', 'Pacific'],
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    [
      [62, 58, 55, 71, 60],
      [68, 75, 65, 70, 59],
      [45, 48, 42, 38, 44],
      [28, 32, 30, 35, 33],
    ],
  ),
  'Strategy × Direction': makeHeatmap(
    ['Trend F.', 'Breakout', 'Swing', 'Scalping'],
    ['Long', 'Short', 'Breakout'],
    [
      [78, 65, 72],
      [71, 58, 69],
      [62, 55, 60],
      [45, 32, 38],
    ],
  ),
  'Setup × Outcome': makeHeatmap(
    ['A+ Setup', 'B Setup', 'C Setup', 'No Setup'],
    ['Win', 'Loss', 'Breakeven'],
    [
      [84, 16, 0],
      [66, 34, 0],
      [38, 62, 0],
      [45, 55, 0],
    ],
  ),
}

const views = [
  { label: 'Session × Day', badges: [
    { text: 'London Tue — 75% WR, 1.8R', type: 'proven' as const },
    { text: 'Asia Thu — 71% WR, 1.5R', type: 'proven' as const },
    { text: 'Pacific Mon — 28% WR', type: 'avoid' as const },
    { text: 'NY AM — needs more data', type: 'caution' as const },
  ]},
  { label: 'Strategy × Direction', badges: [
    { text: 'Trend Follow Long — 78% WR, 2.1R', type: 'proven' as const },
    { text: 'Breakout Short — 69% WR, 1.4R', type: 'proven' as const },
    { text: 'Scalping Short — 32% WR', type: 'avoid' as const },
    { text: 'Swing Long — needs more data', type: 'caution' as const },
  ]},
  { label: 'Setup × Outcome', badges: [
    { text: 'A+ Setup — 84% WR, 2.6R', type: 'proven' as const },
    { text: 'B Setup — 66% WR, 1.1R', type: 'proven' as const },
    { text: 'C Setup — 38% WR', type: 'avoid' as const },
    { text: 'No Setup — needs more data', type: 'caution' as const },
  ]},
]

export default function EdgeDiscoverySection() {
  const ref = useScrollAnimation()
  const [viewIdx, setViewIdx] = useState(0)
  const current = views[viewIdx]
  const data = heatmapData[current.label]

  return (
    <section className="feature-section fade-in" id="features-edge" ref={ref}>
      <div className="feature-inner reversed">
        <div className="feature-visual">
          <div className="edge-visual">
            <div className="hc-topbar">
              <div className="hc-dot" style={{ background: '#e05a5a' }} />
              <div className="hc-dot" style={{ background: '#d4a72c' }} />
              <div className="hc-dot" style={{ background: '#7ec95a' }} />
              <span className="hc-label">Edge Discovery · {current.label}</span>
            </div>
            <div className="edge-tabs">
              {views.map((v, i) => (
                <button
                  key={v.label}
                  className={`edge-tab${i === viewIdx ? ' active' : ''}`}
                  onClick={() => setViewIdx(i)}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <div className="edge-heatmap" style={{ minHeight: 240 }}>
              <div className="eh-label">WIN RATE BY {current.label.replace(' × ', ' × ').toUpperCase()}</div>
              <HeatmapGridChart data={data} />
            </div>
            <div className="edge-insights">
              {current.badges.slice(0, 2).map((b, i) => (
                <span key={b.text} className={`edge-insight ${b.type}`}>
                  <span className="ei-icon">{i === 0 ? '▲' : '▼'}</span>
                  {b.text}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Edge Discovery</div>
          <h2 className="section-h">Automatically find your <em>statistical edge</em>.</h2>
          <p className="section-desc">
            NOYRIS analyzes your trades across every dimension — pair, strategy, session, 
            direction, day of week, setup quality — and surfaces what's working with 
            statistical proof.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Edge scoring using your custom fields — win rate × avg R × sample size × consistency</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Multi-dimension edge builder: scan every combination of strategy, session, day, pair, and your custom fields</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Proven edges, dragging combos, and low-confidence flags</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Cross-analysis: any two dimensions compared (Strategy × Session, etc.)</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Auto-generated trading plan recommendations</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
