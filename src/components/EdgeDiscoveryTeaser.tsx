import { useNavigate } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { HeatmapGridChart } from './charts'
import { useThemeColors } from '../theme'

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

const data = makeHeatmap(
  ['Asia', 'London', 'NY AM', 'Pacific'],
  ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  [
    [62, 58, 55, 71, 60],
    [68, 75, 65, 70, 59],
    [45, 48, 42, 38, 44],
    [28, 32, 30, 35, 33],
  ],
)

const insights = [
  { text: 'London Tue — 75% WR, 1.8R', type: 'proven' as const },
  { text: 'Pacific Mon — 28% WR, avoid', type: 'avoid' as const },
]

export default function EdgeDiscoveryTeaser() {
  const ref = useScrollAnimation()
  const navigate = useNavigate()
  const C = useThemeColors()

  return (
    <section className="feature-section fade-in" id="edge-teaser" ref={ref} aria-label="Edge Discovery">
      <div className="feature-inner reversed">
        <div className="feature-visual">
          <div className="edge-visual">
            <div className="hc-topbar">
<div className="hc-dot" style={{ background: C.LOSS }} />
<div className="hc-dot" style={{ background: C.WARN }} />
<div className="hc-dot" style={{ background: C.PROFIT }} />
              <span className="hc-label">Edge Discovery · Session × Day</span>
            </div>
            <div className="edge-heatmap" style={{ minHeight: 200 }}>
              <div className="eh-label">WIN RATE BY SESSION × DAY</div>
              <HeatmapGridChart data={data} />
            </div>
            <div className="edge-insights">
              {insights.map((b) => (
                <span key={b.text} className={`edge-insight ${b.type}`}>
                  <span className="ei-icon">{b.type === 'proven' ? '▲' : '▼'}</span>
                  {b.text}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Edge Discovery</div>
          <h2 className="section-h">Stop guessing. Know what <em>works</em>.</h2>
          <p className="section-desc">
            Most traders repeat the same mistakes — they just don't track them. 
            NOYRIS analyzes every trade across session, strategy, direction, and day 
            to surface your real edge with statistical proof.
          </p>
          <div className="feature-pts" style={{ marginBottom: '1.2rem' }}>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Which session×day combos actually make money?</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Which setups are silently draining your account?</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon">✦</span>
              <span className="feature-pt-text">Statistical edge scoring — not gut feel</span>
            </div>
          </div>
          <button
            className="btn-ghost"
            onClick={() => navigate('/features')}
            style={{ fontSize: '0.82rem', padding: '0.5rem 1.2rem' }}
          >
            Explore all dimensions →
          </button>
        </div>
      </div>
    </section>
  )
}
