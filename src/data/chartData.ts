// Seeded pseudo-random number generator
function mulberry32(a: number) {
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}

const rand = mulberry32(42)

function pick<T>(arr: T[]): T {
  return arr[Math.floor(rand() * arr.length)]
}

function rng(min: number, max: number): number {
  return min + rand() * (max - min)
}

function rngInt(min: number, max: number): number {
  return Math.floor(rng(min, max + 1))
}

// ── Equity Curve Data ──────────────────────────────────────────
export interface ECData { date: string; value: number; dd: number }
export function generateEquityCurve(): ECData[] {
  const points: ECData[] = []
  let cum = 0
  let peak = 0
  const start = new Date('2024-01-01')
  for (let i = 0; i < 180; i++) {
    const d = new Date(start)
    d.setDate(d.getDate() + i * 2)
    const change = rng(-400, 600)
    cum += change
    if (cum > peak) peak = cum
    const dd = Math.min(0, cum - peak)
    points.push({ date: d.toISOString().slice(0, 10), value: cum, dd })
  }
  return points
}

// ── Monthly P&L Data ──────────────────────────────────────────
export interface MonthlyPnL { month: string; pnl: number }
export function generateMonthlyPnL(): MonthlyPnL[] {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return months.map(m => ({ month: m, pnl: rng(-2000, 4000) }))
}

// ── Session × Day Heatmap ─────────────────────────────────────
export interface CellData { session: string; day: string; value: number; label: string }
export function generateSessionHeatmap(): CellData[] {
  const sessions = ['Asia', 'London', 'NY AM', 'Pacific']
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const cells: CellData[] = []
  for (const s of sessions) {
    for (const d of days) {
      const v = rngInt(-800, 1200)
      cells.push({ session: s, day: d, value: v, label: v >= 0 ? `+$${v}` : `-$${Math.abs(v)}` })
    }
  }
  return cells
}

// ── Win Rate by Session × Day ─────────────────────────────────
export function generateWinRateHeatmap(): CellData[] {
  const sessions = ['Asia', 'London', 'NY AM', 'Pacific']
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const cells: CellData[] = []
  for (const s of sessions) {
    for (const d of days) {
      const wr = rng(25, 78)
      const avgR = rng(-0.5, 2.5)
      cells.push({
        session: s, day: d, value: wr,
        label: `${wr.toFixed(0)}% WR\n${avgR > 0 ? '+' : ''}${avgR.toFixed(1)}R`
      })
    }
  }
  return cells
}

// ── R Distribution ────────────────────────────────────────────
export interface DistBin { bin: string; count: number; color: string }
export function generateRDistribution(): DistBin[] {
  return [
    { bin: '< -3R', count: rngInt(8, 20), color: '#e05a5a' },
    { bin: '-2R',   count: rngInt(15, 30), color: '#d07a40' },
    { bin: '-1R',   count: rngInt(30, 55), color: '#c09a50' },
    { bin: '0R',    count: rngInt(60, 90), color: '#7a9c5a' },
    { bin: '+1R',   count: rngInt(40, 70), color: '#6aba5a' },
    { bin: '+2R',   count: rngInt(20, 40), color: '#5aca7a' },
    { bin: '+3R',   count: rngInt(10, 25), color: '#4aba8a' },
    { bin: '>+3R',  count: rngInt(5, 18),  color: '#3a9a5a' },
  ]
}

// ── Strategy Radar Data ───────────────────────────────────────
export interface RadarDim { strategy: string; metrics: Record<string, number> }
export function generateRadarData(): RadarDim[] {
  const strategies = ['Trend\nFollow', 'Mean\nRevers.', 'Break-\nout', 'Scalping', 'Swing']
  const metrics = ['Win Rate', 'Avg R', 'Profit\nFactor', 'Trade\nCount', 'Expect-\nancy']
  return strategies.map(s => {
    const m: Record<string, number> = {}
    for (const met of metrics) {
      m[met] = rng(30, 95)
    }
    return { strategy: s, metrics: m }
  })
}

// ── Strategy Comparison Data ──────────────────────────────────
export interface StrategyEq { date: string; strategies: Record<string, number> }
export function generateStrategyComparison(): StrategyEq[] {
  const names = ['Trend F.', 'Reversal', 'Breakout', 'Scalping', 'Swing']
  const points: StrategyEq[] = []
  const cums: Record<string, number> = {}
  for (const n of names) cums[n] = 0
  const start = new Date('2024-03-01')
  for (let i = 0; i < 60; i++) {
    const d = new Date(start)
    d.setDate(d.getDate() + i * 5)
    const entry: StrategyEq = { date: d.toISOString().slice(0, 10), strategies: {} }
    for (const n of names) {
      cums[n] += rng(-300, 500)
      entry.strategies[n] = Math.round(cums[n] * 10) / 10
    }
    points.push(entry)
  }
  return points
}

// ── Trade Scatter Data ────────────────────────────────────────
export interface ScatterPoint { trade: number; rMultiple: number; pnl: number; won: boolean }
export function generateScatterData(): ScatterPoint[] {
  return Array.from({ length: 100 }, (_, i) => {
    const won = rand() > 0.38
    const r = won ? rng(0.1, 4.5) : rng(-3.5, -0.1)
    return { trade: i + 1, rMultiple: r, pnl: r * 400, won }
  })
}

// ── Waterfall Data ────────────────────────────────────────────
export interface WaterfallItem { label: string; value: number; isTotal: boolean }
export function generateWaterfallData(): WaterfallItem[] {
  const items = [
    { label: 'Starting\nBalance', value: 10000, isTotal: false },
    { label: 'Jan', value: rng(-800, 1200), isTotal: false },
    { label: 'Feb', value: rng(-600, 1500), isTotal: false },
    { label: 'Mar', value: rng(-400, 1800), isTotal: false },
    { label: 'Apr', value: rng(-900, 1100), isTotal: false },
    { label: 'May', value: rng(-500, 1400), isTotal: false },
    { label: 'Jun', value: rng(-700, 1600), isTotal: false },
    { label: 'End\nBalance', value: 0, isTotal: true },
  ]
  let running = items[0].value
  for (let i = 1; i < items.length - 1; i++) {
    running += items[i].value
  }
  items[items.length - 1].value = running
  return items
}

// ── Treemap Data ──────────────────────────────────────────────
export interface TreemapItem { name: string; value: number; color: string }
export function generateTreemapData(): TreemapItem[] {
  return [
    { name: 'EURUSD', value: rngInt(15, 35), color: '#7ec95a' },
    { name: 'GBPUSD', value: rngInt(10, 25), color: '#6aba5a' },
    { name: 'NQ FUT', value: rngInt(20, 40), color: '#5aca7a' },
    { name: 'BTCUSD', value: rngInt(8, 20), color: '#4aba8a' },
    { name: 'ES FUT', value: rngInt(12, 28), color: '#d4a72c' },
    { name: 'EURJPY', value: rngInt(5, 15), color: '#c09a50' },
    { name: 'XAUUSD', value: rngInt(8, 18), color: '#d07a40' },
    { name: 'AUDUSD', value: rngInt(4, 12), color: '#e05a5a' },
  ]
}

// ── Bubble Widget Data ─────────────────────────────────────────
export interface BubbleItem { name: string; x: number; y: number; r: number; color: string }
export interface BubbleWidgetPoint { label: string; value: number; n: number }
export function generateBubbleWidgetData(): BubbleWidgetPoint[] {
  return [
    { label: 'EURUSD', value: 2.1, n: 28 },
    { label: 'GBPUSD', value: 1.8, n: 22 },
    { label: 'NQ FUT', value: 2.4, n: 32 },
    { label: 'BTCUSD', value: 3.2, n: 18 },
    { label: 'ES FUT', value: 1.2, n: 24 },
    { label: 'EURJPY', value: -0.5, n: 14 },
    { label: 'XAUUSD', value: 0.8, n: 16 },
    { label: 'AUDUSD', value: -1.1, n: 12 },
  ]
}
export function generateBubbleData(): BubbleItem[] {
  return [
    { name: 'EURUSD',    x: 0.82, y: 2.1, r: 28, color: '#7ec95a' },
    { name: 'GBPUSD',    x: 0.71, y: 1.8, r: 22, color: '#6aba5a' },
    { name: 'NQ FUT',    x: 0.65, y: 2.4, r: 32, color: '#5aca7a' },
    { name: 'BTCUSD',    x: 0.58, y: 3.2, r: 18, color: '#4aba8a' },
    { name: 'ES FUT',    x: 0.55, y: 1.2, r: 24, color: '#d4a72c' },
    { name: 'EURJPY',    x: 0.48, y: -0.5, r: 14, color: '#c09a50' },
    { name: 'XAUUSD',    x: 0.52, y: 0.8, r: 16, color: '#d07a40' },
    { name: 'AUDUSD',    x: 0.38, y: -1.1, r: 12, color: '#e05a5a' },
  ]
}

// ── CDF Data ──────────────────────────────────────────────────
export interface CDFPoint { percentile: number; rValue: number }
export interface CDFWidgetPoint { percentile: number; value: number; group?: string }
export function generateCDFWidgetData(): CDFWidgetPoint[] {
  const points: CDFWidgetPoint[] = []
  for (let i = 1; i <= 100; i++) {
    const t = i / 100
    const value = -2.5 + t * 5.5 + Math.sin(t * Math.PI * 2) * 0.4
    points.push({ percentile: i, value })
  }
  return points
}
export function generateCDFData(): CDFPoint[] {
  const points: CDFPoint[] = []
  for (let i = 1; i <= 100; i++) {
    const t = i / 100
    const rValue = -2.5 + t * 5.5 + Math.sin(t * Math.PI * 2) * 0.4
    points.push({ percentile: i, rValue })
  }
  return points
}

// ── Heatmap Grid Data ─────────────────────────────────────────
export interface HeatmapGridCell { row: string; col: string; value: number; count: number; winRate: number; totalR: number }
export interface HeatmapGridDataSet { rows: string[]; cols: string[]; cells: HeatmapGridCell[]; maxAbs: number }
export function generateHeatmapGridData(): HeatmapGridDataSet {
  const sessions = ['Asia', 'London', 'NY AM', 'Pacific']
  const pairs = ['EURUSD', 'GBPUSD', 'NQ FUT', 'BTCUSD', 'ES FUT']
  const cells: HeatmapGridCell[] = []
  let maxAbs = 0
  for (const s of sessions) {
    for (const p of pairs) {
      const val = rng(-800, 1200)
      const cnt = rngInt(5, 40)
      const wr = rng(30, 80)
      const tr = rng(-5, 8)
      cells.push({ row: s, col: p, value: val, count: cnt, winRate: wr, totalR: tr })
      if (Math.abs(val) > maxAbs) maxAbs = Math.abs(val)
    }
  }
  return { rows: sessions, cols: pairs, cells, maxAbs }
}

// ── Edge Discovery Heatmap (Session × Day) ─────────────────────
export function generateEdgeHeatmapData(): HeatmapGridDataSet {
  const sessions = ['Asia', 'London', 'NY AM', 'Pacific']
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const winRates: number[][] = [
    [62, 58, 55, 71, 60],
    [68, 75, 65, 70, 59],
    [45, 48, 42, 38, 44],
    [28, 32, 30, 35, 33],
  ]
  const cells: HeatmapGridCell[] = []
  let maxAbs = 0
  for (let ri = 0; ri < sessions.length; ri++) {
    for (let ci = 0; ci < days.length; ci++) {
      const wr = winRates[ri][ci]
      const val = wr - 50
      if (Math.abs(val) > maxAbs) maxAbs = Math.abs(val)
      cells.push({
        row: sessions[ri],
        col: days[ci],
        value: val,
        count: Math.floor(Math.random() * 30 + 5),
        winRate: wr,
        totalR: (wr - 50) * 0.04,
      })
    }
  }
  return { rows: sessions, cols: days, cells, maxAbs }
}
