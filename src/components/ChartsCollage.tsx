import { useScrollAnimation } from '../hooks/useScrollAnimation'
import {
  EquityCurveChart, DistributionChart, StrategyComparisonChart,
  SessionDayHeatmapChart, RadarChartWidget,
  BubbleChartWidget, WaterfallChart, TreemapChartComponent,
  HeatmapGridChart, StandardChartWidget,
} from './charts'
import { generateBubbleWidgetData, generateWaterfallData, generateTreemapData, generateHeatmapGridData } from '../data/chartData'

const chartTypes = [
  'Equity Curve', 'R Distribution', 'Session Heatmap',
  'Bubble Chart', 'Radar Chart', 'Waterfall',
  'Treemap', 'Strategy Comparison', 'Heatmap Grid',
  'Pie Chart', 'Horizontal Bar',
]

const bubbleData = generateBubbleWidgetData()
const waterfallData = generateWaterfallData()
const treemapData = generateTreemapData()
const heatmapGridData = generateHeatmapGridData()
const pieData = [
  { label: 'EURUSD', value: 35 },
  { label: 'GBPUSD', value: 22 },
  { label: 'NQ FUT', value: 18 },
  { label: 'BTCUSD', value: 15 },
  { label: 'ES FUT', value: 10 },
]
const hbarData = [
  { label: 'EURUSD', value: 2.1 },
  { label: 'NQ FUT', value: 1.8 },
  { label: 'GBPUSD', value: 1.4 },
  { label: 'ES FUT', value: 0.8 },
  { label: 'BTCUSD', value: 0.5 },
  { label: 'XAUUSD', value: -0.3 },
  { label: 'AUDUSD', value: -0.7 },
  { label: 'EURJPY', value: -1.2 },
]
const cardW = 'min(50vw, 500px)'
const CH = 160

const row1 = [
  { label: 'Equity Curve', node: <EquityCurveChart height={CH} /> },
  { label: 'R Distribution', node: <DistributionChart height={CH} /> },
  { label: 'Strategy Comparison', node: <StrategyComparisonChart height={CH} /> },
]
const row2 = [
  { label: 'Session × Day Heatmap', node: <SessionDayHeatmapChart height={CH} /> },
  { label: 'Bubble', node: <BubbleChartWidget data={bubbleData} height={CH} /> },
  { label: 'Strategy Radar', node: <RadarChartWidget data={[
    { subject: 'Win Rate', 'Trend F.': 72, 'Reversal': 58, 'Breakout': 65, 'Scalping': 81, 'Swing': 45 },
    { subject: 'Avg R', 'Trend F.': 68, 'Reversal': 52, 'Breakout': 71, 'Scalping': 45, 'Swing': 63 },
    { subject: 'Profit Factor', 'Trend F.': 75, 'Reversal': 48, 'Breakout': 69, 'Scalping': 55, 'Swing': 70 },
    { subject: 'Consistency', 'Trend F.': 60, 'Reversal': 55, 'Breakout': 63, 'Scalping': 42, 'Swing': 78 },
    { subject: 'Trade Freq', 'Trend F.': 50, 'Reversal': 45, 'Breakout': 55, 'Scalping': 85, 'Swing': 35 },
  ]} /> },
]
const row3 = [
  { label: 'Waterfall', node: <WaterfallChart data={waterfallData} /> },
  { label: 'Treemap', node: <TreemapChartComponent data={treemapData} /> },
  { label: 'Heatmap Grid', node: <HeatmapGridChart data={heatmapGridData} /> },
]
const row4 = [
  { label: 'Pie Chart', node: <StandardChartWidget data={pieData} type="pie" height={CH} /> },
  { label: 'Horizontal Bar', node: <StandardChartWidget data={hbarData} type="bar" height={CH} horizontal /> },
  { label: 'Bubble', node: <BubbleChartWidget data={bubbleData} height={CH} /> },
]

function Row({ items, dir }: { items: typeof row1; dir: 'left' | 'right' }) {
  const repeated = Array.from({ length: 4 }, () => items).flat()
  return (
    <div className={`cc-row cc-row-${dir}`}>
      <div className="cc-track">
        {repeated.map((item, i) => (
          <div key={`${dir}-${i}`} className="cc-card" style={{ width: cardW, flexShrink: 0 }}>
            <div className="cc-label">{item.label}</div>
            <div style={{ height: CH, display: 'flex', flexDirection: 'column' }}>{item.node}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ChartsCollage() {
  const ref = useScrollAnimation()

  return (
    <section className="cc-section fade-in" id="charts-collage" ref={ref} aria-label="Charts Collage">
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <div className="section-label">11 chart types</div>
        <h2 className="section-h">Every angle of your trading, <em>visualized</em>.</h2>
        <p className="section-desc" style={{ margin: '0.5rem auto 0' }}>
          From equity curves to bubble charts, see your performance from every dimension.
        </p>
      </div>
      <Row items={row1} dir="left" />
      <Row items={row2} dir="right" />
      <Row items={row3} dir="left" />
      <Row items={row4} dir="right" />
      <div className="chart-types" style={{ justifyContent: 'center', marginTop: '2rem', maxWidth: 700, marginLeft: 'auto', marginRight: 'auto' }}>
        {chartTypes.map((c) => (
          <span className="chart-type" key={c}>{c}</span>
        ))}
      </div>
    </section>
  )
}
