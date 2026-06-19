export interface Trade {
  id: number
  date: string
  pair: string
  direction: string
  resultR: number
  pnl: number
  strategy?: string
  session?: string
}

export interface EdgeGroup {
  label: string
  dimensions: Record<string, string>
  count: number
  wins: number
  losses: number
  winRate: number
  avgR: number
  expectancy: number
  avgWin: number
  avgLoss: number
  totalR: number
  profitFactor: number
  sharpe: number
  maxConsecLosses: number
  maxDrawdownR: number
  medianR: number
  consistency: number
  recencyDelta: number
  tTest: { t: number; p: number; ciLow: number; ciHigh: number }
  significant: boolean
  confidenceLevel: 'high' | 'medium' | 'low' | 'insufficient'
  score: number
  tradeIds: number[]
}

export interface EdgeAnalysisResult {
  overall: { totalTrades: number; avgR: number; winRate: number; expectancy: number; profitFactor: number }
  topEdges: EdgeGroup[]
  bottomEdges: EdgeGroup[]
}

export interface MatrixCell {
  row: string; col: string; value: number; count: number; winRate: number; profitFactor: number; totalR: number
}

export type MatrixMetric = 'expectancy' | 'winRate' | 'profitFactor'

export interface Verdict {
  label: 'strong' | 'weak' | 'thin' | 'no-data'
  emoji: string
  color: string
  reason: string
}

// ── Helpers ──────────────────────────────────────────────────────────────────────

function getR(t: Trade): number {
  if (t.resultR !== undefined && !isNaN(t.resultR)) return t.resultR
  return t.pnl ?? 0
}

function mean(xs: number[]): number {
  if (!xs.length) return 0
  return xs.reduce((a, b) => a + b, 0) / xs.length
}

function sampleStd(xs: number[]): number {
  if (xs.length < 2) return 0
  const m = mean(xs)
  const ss = xs.reduce((s, x) => s + (x - m) ** 2, 0)
  return Math.sqrt(ss / (xs.length - 1))
}

function median(xs: number[]): number {
  if (!xs.length) return 0
  const s = [...xs].sort((a, b) => a - b)
  const mid = Math.floor(s.length / 2)
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2
}

function tTestOneSample(xs: number[]): { t: number; p: number; ciLow: number; ciHigh: number } {
  const n = xs.length
  if (n < 2) return { t: 0, p: 1, ciLow: 0, ciHigh: 0 }
  const m = mean(xs)
  const s = sampleStd(xs)
  if (s === 0) return { t: n > 0 ? Infinity : 0, p: 0, ciLow: m, ciHigh: m }
  const se = s / Math.sqrt(n)
  const t = m / se
  const df = n - 1
  const crit = tCriticalTwoTailed(df, 0.05)
  return { t, p: tToP(t, df), ciLow: m - crit * se, ciHigh: m + crit * se }
}

function tCriticalTwoTailed(df: number, alpha: number): number {
  const table: Record<number, number> = {
    1: 12.706, 2: 4.303, 3: 3.182, 4: 2.776, 5: 2.571, 6: 2.447, 7: 2.365, 8: 2.306,
    9: 2.262, 10: 2.228, 11: 2.201, 12: 2.179, 13: 2.160, 14: 2.145, 15: 2.131,
    16: 2.120, 17: 2.110, 18: 2.101, 19: 2.093, 20: 2.086, 25: 2.060, 30: 2.042,
    40: 2.021, 60: 2.000, 120: 1.980,
  }
  if (table[df] !== undefined) return table[df]
  if (df > 120) return 1.96
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b)
  let lo = keys[0], hi = keys[keys.length - 1]
  for (let i = 0; i < keys.length - 1; i++) {
    if (df >= keys[i] && df <= keys[i + 1]) { lo = keys[i]; hi = keys[i + 1]; break }
  }
  if (lo === hi) return table[lo]
  return table[lo] + (table[hi] - table[lo]) * (df - lo) / (hi - lo)
}

function tToP(t: number, df: number): number {
  const absT = Math.abs(t)
  if (absT > 10) return 0
  if (absT < 0.1) return 1
  const approx = 2 * (1 - normalCDF(absT))
  if (df < 10) return Math.min(1, approx * (1 + 1.5 / df))
  return Math.min(1, approx)
}

function normalCDF(x: number): number {
  const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741
  const a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911
  const sign = x < 0 ? -1 : 1
  x = Math.abs(x) / Math.SQRT2
  const t = 1 / (1 + p * x)
  const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x)
  return 0.5 * (1 + sign * y)
}

// ── Group analysis ───────────────────────────────────────────────────────────────

function analyzeGroup(trades: Trade[], label: string, dimensions: Record<string, string>): EdgeGroup {
  const rs = trades.map(getR)
  const wins = trades.filter(t => getR(t) > 0)
  const losses = trades.filter(t => getR(t) < 0)
  const winRate = trades.length ? wins.length / trades.length * 100 : 0
  const avgR = mean(rs)
  const avgWin = wins.length ? mean(wins.map(getR)) : 0
  const avgLoss = losses.length ? mean(losses.map(getR)) : 0
  const expectancy = (winRate / 100) * avgWin + (1 - winRate / 100) * avgLoss
  const totalR = rs.reduce((a, b) => a + b, 0)
  const grossWins = wins.reduce((s, t) => s + getR(t), 0)
  const grossLosses = Math.abs(losses.reduce((s, t) => s + getR(t), 0))
  const profitFactor = grossLosses === 0 ? (grossWins > 0 ? 99 : 0) : grossWins / grossLosses
  const sharpe = sampleStd(rs) === 0 ? 0 : avgR / sampleStd(rs)
  const maxConsecLosses = calcMaxConsecLosses(trades)
  const maxDrawdownR = calcMaxDrawdownR(trades)
  const consistency = calcConsistency(trades)
  const recencyDelta = calcRecencyDelta(trades)
  const tt = tTestOneSample(rs)
  const significant = tt.p < 0.05 && trades.length >= 8
  const confidenceLevel = trades.length >= 30 && significant ? 'high' : trades.length >= 15 && significant ? 'medium' : trades.length >= 8 ? 'low' : 'insufficient'
  const score = calcEdgeScore(expectancy, sharpe, consistency, recencyDelta, significant, trades.length)

  return {
    label, dimensions, count: trades.length, wins: wins.length, losses: losses.length,
    winRate, avgR, expectancy, avgWin, avgLoss, totalR, profitFactor, sharpe,
    maxConsecLosses, maxDrawdownR, medianR: median(rs), consistency, recencyDelta,
    tTest: tt, significant, confidenceLevel, score, tradeIds: trades.map(t => t.id),
  }
}

function calcMaxConsecLosses(trades: Trade[]): number {
  let max = 0, cur = 0
  const sorted = [...trades].sort((a, b) => a.date.localeCompare(b.date))
  for (const t of sorted) {
    if (getR(t) < 0) { cur++; max = Math.max(max, cur) }
    else cur = 0
  }
  return max
}

function calcMaxDrawdownR(trades: Trade[]): number {
  let peak = 0, cur = 0, maxDD = 0
  const sorted = [...trades].sort((a, b) => a.date.localeCompare(b.date))
  for (const t of sorted) {
    cur += getR(t)
    if (cur > peak) peak = cur
    const dd = peak - cur
    if (dd > maxDD) maxDD = dd
  }
  return +maxDD.toFixed(2)
}

function calcConsistency(trades: Trade[]): number {
  const sorted = [...trades].sort((a, b) => a.date.localeCompare(b.date))
  if (sorted.length < 6) return 0
  const chunkSize = Math.max(5, Math.floor(sorted.length / 4))
  const chunks: Trade[][] = []
  for (let i = 0; i < sorted.length; i += chunkSize) chunks.push(sorted.slice(i, i + chunkSize))
  if (chunks.length < 2) return 0
  const profitable = chunks.filter(c => c.reduce((s, t) => s + getR(t), 0) > 0).length
  return profitable / chunks.length
}

function calcRecencyDelta(trades: Trade[]): number {
  const sorted = [...trades].sort((a, b) => a.date.localeCompare(b.date))
  if (sorted.length < 10) return 0
  const recentN = Math.min(Math.floor(sorted.length / 2), 15)
  const recent = sorted.slice(-recentN)
  const older = sorted.slice(0, -recentN)
  const recentAvg = mean(recent.map(getR))
  const olderAvg = mean(older.map(getR))
  return +(recentAvg - olderAvg).toFixed(3)
}

function calcEdgeScore(expectancy: number, sharpe: number, consistency: number, recencyDelta: number, significant: boolean, count: number): number {
  const eNorm = Math.max(-1, Math.min(1, expectancy / 1.5))
  const sNorm = Math.max(-1, Math.min(1, sharpe / 2))
  const cNorm = Math.max(0, Math.min(1, consistency))
  const rNorm = Math.max(-0.5, Math.min(0.5, recencyDelta / 1))
  const sigBonus = significant ? 0.15 : 0
  const sampleBonus = Math.min(1, count / 20)
  return +((eNorm * 0.35 + sNorm * 0.2 + cNorm * 0.2 + rNorm * 0.1 + sigBonus) * sampleBonus * 100).toFixed(1)
}

// ── Group builder ────────────────────────────────────────────────────────────────

function getDayOfWeek(dateStr: string): string {
  if (!dateStr) return 'Unknown'
  try {
    const d = new Date(dateStr)
    if (isNaN(d.getTime())) return 'Unknown'
    return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()]
  } catch {
    return 'Unknown'
  }
}

function buildGroups(trades: Trade[]): { label: string; dimensions: Record<string, string>; trades: Trade[] }[] {
  const groups: { label: string; dimensions: Record<string, string>; filter: (t: Trade) => boolean }[] = []
  const pairs = [...new Set(trades.map(t => t.pair))]
  const sessions = [...new Set(trades.map(t => t.session).filter((s): s is string => Boolean(s)))]
  const directions = ['Long', 'Short'] as const
  const strategies = [...new Set(trades.map(t => t.strategy).filter((s): s is string => Boolean(s)))]
  const days = [...new Set(trades.map(t => getDayOfWeek(t.date)))]

  for (const p of pairs) {
    groups.push({ label: p, dimensions: { Pair: p }, filter: t => t.pair === p })
    for (const s of sessions) {
      groups.push({ label: `${p} / ${s}`, dimensions: { Pair: p, Session: s }, filter: t => t.pair === p && t.session === s })
    }
    for (const d of directions) {
      groups.push({ label: `${p} ${d}`, dimensions: { Pair: p, Direction: d }, filter: t => t.pair === p && t.direction === d })
    }
  }

  for (const s of sessions) {
    groups.push({ label: s, dimensions: { Session: s }, filter: t => t.session === s })
  }

  for (const st of strategies) {
    groups.push({ label: st, dimensions: { Strategy: st }, filter: t => t.strategy === st })
    for (const s of sessions) {
      groups.push({ label: `${st} / ${s}`, dimensions: { Strategy: st, Session: s }, filter: t => t.strategy === st && t.session === s })
    }
  }

  for (const d of directions) {
    groups.push({ label: d, dimensions: { Direction: d }, filter: t => t.direction === d })
    for (const day of days) {
      groups.push({ label: `${d} / ${day}`, dimensions: { Direction: d, Day: day }, filter: t => t.direction === d && getDayOfWeek(t.date) === day })
    }
  }

  for (const day of days) {
    groups.push({ label: day, dimensions: { Day: day }, filter: t => getDayOfWeek(t.date) === day })
  }

  // 3D combos
  for (const p of pairs) {
    for (const d of directions) {
      for (const day of days) {
        groups.push({ label: `${p} ${d} / ${day}`, dimensions: { Pair: p, Direction: d, Day: day }, filter: t => t.pair === p && t.direction === d && getDayOfWeek(t.date) === day })
      }
    }
    for (const st of strategies) {
      for (const s of sessions) {
        groups.push({ label: `${p} / ${st} / ${s}`, dimensions: { Pair: p, Strategy: st, Session: s }, filter: t => t.pair === p && t.strategy === st && t.session === s })
      }
    }
    for (const s of sessions) {
      for (const d of directions) {
        groups.push({ label: `${p} ${d} / ${s}`, dimensions: { Pair: p, Direction: d, Session: s }, filter: t => t.pair === p && t.direction === d && t.session === s })
      }
    }
  }
  for (const st of strategies) {
    for (const d of directions) {
      for (const day of days) {
        groups.push({ label: `${st} ${d} / ${day}`, dimensions: { Strategy: st, Direction: d, Day: day }, filter: t => t.strategy === st && t.direction === d && getDayOfWeek(t.date) === day })
      }
    }
    for (const s of sessions) {
      for (const d of directions) {
        groups.push({ label: `${st} / ${s} ${d}`, dimensions: { Strategy: st, Session: s, Direction: d }, filter: t => t.strategy === st && t.session === s && t.direction === d })
      }
    }
  }

  return groups
    .map(g => ({ ...g, trades: trades.filter(g.filter) }))
    .filter(g => g.trades.length >= 3)
}

// ── Public API ───────────────────────────────────────────────────────────────────

export function runEdgeAnalysis(trades: Trade[]): EdgeAnalysisResult {
  if (!trades.length) return emptyResult()

  const sorted = [...trades].sort((a, b) => a.date.localeCompare(b.date))
  const allRs = sorted.map(getR)
  const grossWins = allRs.filter(r => r > 0).reduce((s, r) => s + r, 0)
  const grossLosses = Math.abs(allRs.filter(r => r < 0).reduce((s, r) => s + r, 0))
  const overall = {
    totalTrades: trades.length,
    avgR: +mean(allRs).toFixed(3),
    winRate: +(trades.filter(t => getR(t) > 0).length / trades.length * 100).toFixed(1),
    expectancy: +mean(allRs).toFixed(3),
    profitFactor: grossLosses === 0 ? (grossWins > 0 ? 99 : 0) : +(grossWins / grossLosses).toFixed(2),
  }

  const groups = buildGroups(sorted)
  const analyzed = groups.map(g => analyzeGroup(g.trades, g.label, g.dimensions))
  const sorted2 = analyzed.sort((a, b) => b.score - a.score)

  const topEdges = sorted2.filter(e => e.expectancy > 0).slice(0, 8)
  const bottomEdges = sorted2.filter(e => e.expectancy < 0).sort((a, b) => a.score - b.score).slice(0, 5)

  return { overall, topEdges, bottomEdges }
}

function emptyResult(): EdgeAnalysisResult {
  return {
    overall: { totalTrades: 0, avgR: 0, winRate: 0, expectancy: 0, profitFactor: 0 },
    topEdges: [], bottomEdges: [],
  }
}

// ── Generic Matrix ───────────────────────────────────────────────────────────────

export function getDimValue(t: Trade, dim: string): string | undefined {
  switch (dim) {
    case 'pair': return t.pair
    case 'session': return t.session
    case 'strategy': return t.strategy
    case 'direction': return t.direction
    case 'day': return getDayOfWeek(t.date)
    default: return undefined
  }
}

export function getUniqueDimValues(trades: Trade[], dimKey: string): string[] {
  if (dimKey === 'day') return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  if (dimKey === 'direction') return ['Long', 'Short']
  const vals = trades.map(t => getDimValue(t, dimKey)).filter((v): v is string => Boolean(v))
  return [...new Set(vals)]
}

export function buildGenericMatrix(
  trades: Trade[],
  rowKey: string,
  colKey: string,
  metric: MatrixMetric = 'expectancy',
): MatrixCell[] {
  const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const allDirections = ['Long', 'Short']
  const rows: string[] = rowKey === 'day' ? allDays : rowKey === 'direction' ? allDirections : [...new Set(trades.map(t => getDimValue(t, rowKey)).filter((v): v is string => Boolean(v)))]
  const cols: string[] = colKey === 'day' ? allDays : colKey === 'direction' ? allDirections : [...new Set(trades.map(t => getDimValue(t, colKey)).filter((v): v is string => Boolean(v)))]
  const result: MatrixCell[] = []

  const metricOrder: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 }
  rows.sort((a, b) => (metricOrder[a] || 0) - (metricOrder[b] || 0))
  cols.sort((a, b) => (metricOrder[a] || 0) - (metricOrder[b] || 0))

  for (const r of rows) {
    for (const c of cols) {
      const subset = trades.filter(t => getDimValue(t, rowKey) === r && getDimValue(t, colKey) === c)
      if (subset.length === 0) {
        result.push({ row: r, col: c, value: 0, count: 0, winRate: 0, profitFactor: 0, totalR: 0 })
        continue
      }
      const rs = subset.map(getR)
      const wins = subset.filter(t => getR(t) > 0)
      const losses = subset.filter(t => getR(t) < 0)
      let value: number
      if (metric === 'expectancy') {
        const avgWin = wins.length ? mean(wins.map(getR)) : 0
        const avgLoss = losses.length ? mean(losses.map(getR)) : 0
        const wr = wins.length / subset.length
        value = wr * avgWin + (1 - wr) * avgLoss
      } else if (metric === 'winRate') {
        value = wins.length / subset.length * 100
      } else {
        const grossWins = wins.reduce((s, t) => s + getR(t), 0)
        const grossLosses = Math.abs(losses.reduce((s, t) => s + getR(t), 0))
        value = grossLosses === 0 ? (grossWins > 0 ? 99 : 0) : grossWins / grossLosses
      }
      const winRate = wins.length / subset.length * 100
      const grossWins = wins.reduce((s, t) => s + getR(t), 0)
      const grossLosses = Math.abs(losses.reduce((s, t) => s + getR(t), 0))
      const profitFactor = grossLosses === 0 ? (grossWins > 0 ? 99 : 0) : grossWins / grossLosses
      const totalR = rs.reduce((a, b) => a + b, 0)
      result.push({ row: r, col: c, value: +value.toFixed(3), count: subset.length, winRate: +winRate.toFixed(1), profitFactor: +profitFactor.toFixed(2), totalR: +totalR.toFixed(2) })
    }
  }
  return result
}

// ── Verdict ───────────────────────────────────────────────────────────────────────

export function classifyEdge(group: { expectancy: number; count: number }): Verdict {
  if (group.count < 3) return { label: 'no-data', emoji: '', color: '#6b7280', reason: 'Insufficient data' }
  if (group.expectancy > 0 && group.count >= 8) return { label: 'strong', emoji: '', color: '#22c55e', reason: 'Positive expectancy with solid sample' }
  if (group.expectancy > 0 && group.count < 8) return { label: 'thin', emoji: '', color: '#eab308', reason: 'Positive but needs more trades' }
  return { label: 'weak', emoji: '', color: '#ef4444', reason: 'Negative expectancy' }
}

// ── Report Insights (conversion funnel) ─────────────────────────────────────────

export interface ProfitDriverInfo {
  label: string
  dimensions: Record<string, string>
  winRate: number
  profitFactor: number
  expectancy: number
  totalPnL: number
  percentOfTotalPnL: number
  count: number
  confidenceLevel: string
}

export interface DayPerformance {
  day: string
  expectancy: number
  winRate: number
  count: number
  totalPnL: number
  percentBetter: number | null
}

export interface InsightReport {
  topProfitDriver: ProfitDriverInfo | null
  topProfitKiller: ProfitDriverInfo | null
  dayPerformance: DayPerformance[]
  currentExpectancy: number
  estimatedImprovedExpectancy: number
  improvementPercent: number
}

function getGroupPnL(trades: Trade[], group: EdgeGroup): number {
  return group.tradeIds.reduce((s, id) => {
    const t = trades.find(t => t.id === id)
    return s + (t ? t.pnl : 0)
  }, 0)
}

function buildDriverInfo(trades: Trade[], group: EdgeGroup, totalPnL: number): ProfitDriverInfo {
  const groupPnL = getGroupPnL(trades, group)
  return {
    label: group.label,
    dimensions: group.dimensions,
    winRate: group.winRate,
    profitFactor: group.profitFactor,
    expectancy: group.expectancy,
    totalPnL: groupPnL,
    percentOfTotalPnL: Math.round(Math.abs(groupPnL) / Math.max(Math.abs(totalPnL), 1) * 100),
    count: group.count,
    confidenceLevel: group.confidenceLevel,
  }
}

function computeDayPerformance(trades: Trade[]): DayPerformance[] {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  const totalExpectancy = mean(trades.map(t => getR(t)))
  return days.map(day => {
    const dayTrades = trades.filter(t => getDayOfWeek(t.date) === day)
    if (dayTrades.length < 2) {
      return { day, expectancy: 0, winRate: 0, count: 0, totalPnL: 0, percentBetter: null }
    }
    const rs = dayTrades.map(t => getR(t))
    const exp = mean(rs)
    const wr = dayTrades.filter(t => getR(t) > 0).length / dayTrades.length * 100
    const totalPnL = dayTrades.reduce((s, t) => s + t.pnl, 0)
    const pctBetter = totalExpectancy !== 0
      ? Math.round((exp - totalExpectancy) / Math.abs(totalExpectancy) * 100)
      : 0
    return { day, expectancy: exp, winRate: wr, count: dayTrades.length, totalPnL, percentBetter: pctBetter }
  })
}

export function computeReportInsights(trades: Trade[], analysis: EdgeAnalysisResult): InsightReport {
  const totalPnL = trades.reduce((s, t) => s + t.pnl, 0)
  const topGroups = analysis.topEdges.filter(e => e.count >= 3)
  const bottomGroups = analysis.bottomEdges.filter(e => e.count >= 3 && e.expectancy < 0)
  const topDriver = topGroups.length > 0 ? buildDriverInfo(trades, topGroups[0], totalPnL) : null
  const topKiller = bottomGroups.length > 0 ? buildDriverInfo(trades, bottomGroups[0], totalPnL) : null
  const dayPerformance = computeDayPerformance(trades)
  const killIds = new Set<number>()
  for (const g of bottomGroups.slice(0, 3)) for (const id of g.tradeIds) killIds.add(id)
  let improvedExp = analysis.overall.expectancy
  if (killIds.size > 0 && killIds.size < trades.length) {
    improvedExp = mean(trades.filter(t => !killIds.has(t.id)).map(t => getR(t)))
  }
  const pct = analysis.overall.expectancy !== 0
    ? Math.round((improvedExp - analysis.overall.expectancy) / Math.abs(analysis.overall.expectancy) * 100)
    : 0
  return {
    topProfitDriver: topDriver,
    topProfitKiller: topKiller,
    dayPerformance,
    currentExpectancy: analysis.overall.expectancy,
    estimatedImprovedExpectancy: improvedExp,
    improvementPercent: pct,
  }
}

function toRValues(rs: number[]): number[] {
  const meanAbs = mean(rs.map(Math.abs))
  if (meanAbs <= 10) return rs
  const losses = rs.filter(r => r < 0).map(Math.abs)
  const riskEst = losses.length > 0 ? median(losses) : meanAbs
  if (riskEst === 0) return rs
  return rs.map(r => r / riskEst)
}

export function computeTradingScore(trades: Trade[]): number {
  if (trades.length < 3) return 0
  const raw = trades.map(t => getR(t))
  const rs = toRValues(raw)
  const wr = trades.filter((_, i) => raw[i] > 0).length / trades.length
  const wrScore = Math.min(30, wr / 0.6 * 30)
  const exp = mean(rs)
  const expScore = Math.min(30, Math.max(0, (exp + 1) / 2 * 30))
  const grossWins = raw.filter(r => r > 0).reduce((s, r) => s + r, 0)
  const grossLosses = Math.abs(raw.filter(r => r < 0).reduce((s, r) => s + r, 0))
  const pf = grossLosses === 0 ? 99 : grossWins / grossLosses
  const pfScore = Math.min(20, Math.max(0, pf / 3 * 20))
  const std = sampleStd(rs)
  const sharpe = std === 0 ? 0 : exp / std
  const sharpeScore = Math.min(20, Math.max(0, (sharpe + 0.5) / 1.5 * 20))
  return Math.round(Math.min(100, wrScore + expScore + pfScore + sharpeScore))
}

export function computeImprovedScore(trades: Trade[], analysis: EdgeAnalysisResult): number {
  const killIds = new Set<number>()
  for (const g of analysis.bottomEdges.filter(e => e.count >= 3 && e.expectancy < 0).slice(0, 3)) {
    for (const id of g.tradeIds) killIds.add(id)
  }
  if (killIds.size === 0 || killIds.size >= trades.length) return computeTradingScore(trades)
  return computeTradingScore(trades.filter(t => !killIds.has(t.id)))
}
