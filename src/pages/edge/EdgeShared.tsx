import type { BrokerDetectResult } from '../../lib/brokerDetect'
import type { Trade, EdgeAnalysisResult, InsightReport, EdgeGroup, DayPerformance } from '../../lib/edgeEngine'

// ──────── MiniBar ────────

export function MiniBar({ value, max, color, height = 3 }: { value: number; max: number; color: string; height?: number }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div style={{ width: '100%', height, background: 'var(--border)', borderRadius: 2, overflow: 'hidden', margin: '6px 0' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 2, transition: 'width 0.3s' }} />
    </div>
  )
}

// ──────── BrokerBadge ────────

export function BrokerBadge({ result }: { result: BrokerDetectResult }) {
  const color = result.confidence >= 80 ? 'var(--profit)' : result.confidence >= 50 ? 'var(--warn)' : 'var(--muted)'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: 'var(--card)', border: `1px solid var(--border)`, borderRadius: 8 }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color }}>{result.broker} {result.confidence >= 80 ? 'detected' : result.confidence >= 50 ? 'possible match' : '(unknown format)'}</div>
        <div style={{ fontSize: 11, color: 'var(--muted)' }}>{result.notes}</div>
      </div>
      <div style={{ fontFamily: 'monospace', fontSize: 13, fontWeight: 700, color }}>{result.confidence}%</div>
    </div>
  )
}

// ──────── SectionDivider ────────

export function SectionDivider() {
  return <div style={{ height: 1, background: 'var(--border)', margin: '2.5rem 0' }} />
}

// ──────── ProfitDriverCard ────────

export function ProfitDriverCard({ driver, sign }: { driver: { label: string; dimensions: Record<string, string>; winRate: number; profitFactor: number; expectancy: number; totalPnL: number; percentOfTotalPnL: number; count: number; confidenceLevel: string }; sign: 1 | -1 }) {
  const isProfit = sign === 1
  const accentVar = isProfit ? 'var(--profit)' : 'var(--loss)'
  const dims = Object.entries(driver.dimensions)
  const pnlDisplay = `${driver.totalPnL >= 0 ? '+' : ''}$${Math.abs(driver.totalPnL).toLocaleString()}`
  const confColor = driver.confidenceLevel === 'high' ? 'var(--profit)' : driver.confidenceLevel === 'medium' ? 'var(--warn)' : 'var(--loss)'

  return (
    <div className="edge-result-card" style={{ background: 'var(--card)', borderRadius: 20, padding: '1.8rem', border: `1px solid var(--border)`, maxWidth: 600, margin: '0 auto' }}>
      <div style={{ marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: accentVar, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {isProfit ? 'YOUR BIGGEST PROFIT DRIVER' : 'YOUR BIGGEST PROFIT KILLER'}
          </div>
          <div style={{ fontSize: 11, color: 'var(--muted2)', marginTop: 2 }}>
            {isProfit
              ? `This combination generated ${driver.percentOfTotalPnL}% of your total profits`
              : `This combination is responsible for the majority of your losses`}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
        {dims.slice(0, 4).map(([k, v]) => (
          <span key={k} style={{ background: `${accentVar}20`, color: accentVar, padding: '4px 12px', borderRadius: 6, fontSize: 14, fontWeight: 700 }}>{v}</span>
        ))}
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, color: accentVar, fontFamily: "'Playfair Display',serif", marginBottom: 14, letterSpacing: '-0.02em' }}>
        {pnlDisplay}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Win Rate', value: `${driver.winRate.toFixed(0)}%`, color: driver.winRate >= 50 ? 'var(--profit)' : 'var(--loss)' },
          { label: 'Profit Factor', value: driver.profitFactor >= 99 ? '∞' : driver.profitFactor.toFixed(1), color: driver.profitFactor >= 1.5 ? 'var(--profit)' : driver.profitFactor >= 1 ? 'var(--warn)' : 'var(--loss)' },
          { label: 'Expectancy', value: `${driver.expectancy >= 0 ? '+' : ''}${driver.expectancy.toFixed(2)}R`, color: driver.expectancy >= 0 ? 'var(--profit)' : 'var(--loss)' },
          { label: 'Trades', value: String(driver.count), color: 'var(--muted)' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center', background: 'var(--card-hover)', borderRadius: 8, padding: '8px 6px' }}>
            <div style={{ fontSize: 8, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: s.color, fontFamily: 'monospace' }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 9, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>Win Rate</div>
          <MiniBar value={driver.winRate} max={100} color={driver.winRate >= 50 ? 'var(--profit)' : 'var(--loss)'} height={5} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 4, background: `${confColor}18` }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: confColor, flexShrink: 0 }} />
          <span style={{ fontSize: 10, fontWeight: 700, color: confColor, textTransform: 'capitalize' }}>{driver.confidenceLevel}</span>
        </div>
      </div>
      <div style={{ marginTop: 14, fontSize: 12, color: 'var(--muted2)', lineHeight: 1.6, borderTop: `1px solid var(--border)`, paddingTop: 14 }}>
        {isProfit
          ? `If you focused exclusively on this setup, your equity curve would be significantly smoother. This single combination drives the majority of your profitability.`
          : `Eliminating this single combination would dramatically improve your bottom line. This is the most consistent drain on your P&L.`}
      </div>
    </div>
  )
}

// ──────── InsightCard ────────

export function InsightCard({ day, data, allDays }: { day: string; data: DayPerformance; allDays: DayPerformance[] }) {
  if (data.count < 2) return null
  const betterDays = allDays.filter(d => d.count >= 2 && d.percentBetter !== null)
  const isBest = betterDays.length > 0 && (data.percentBetter ?? -Infinity) >= Math.max(...betterDays.map(d => d.percentBetter ?? -Infinity))
  const isWorst = betterDays.length > 0 && (data.percentBetter ?? Infinity) <= Math.min(...betterDays.map(d => d.percentBetter ?? Infinity))
  const accentColor = isBest ? 'var(--profit)' : isWorst ? 'var(--loss)' : 'var(--warn)'
  return (
    <div className="edge-insight-card" style={{ background: 'var(--card)', borderRadius: 16, padding: '1.2rem', border: `1px solid var(--border)`, flex: 1, minWidth: 200 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)' }}>{day}s</div>
        {(isBest || isWorst) && <span style={{ fontSize: 9, fontWeight: 700, color: accentColor, background: `${accentColor}18`, padding: '2px 8px', borderRadius: 4, letterSpacing: '0.04em' }}>{isBest ? 'BEST' : 'WEAKEST'}</span>}
      </div>
      <div style={{ fontSize: 12, color: 'var(--muted2)', lineHeight: 1.5, marginBottom: 8 }}>
        {data.percentBetter !== null && data.percentBetter !== 0
          ? `You perform ${isBest ? 'best' : isWorst ? 'worst' : ''} on ${day}s — ${Math.abs(data.percentBetter)}% ${data.percentBetter > 0 ? 'above' : 'below'} average`
          : `${day}s — ${data.winRate.toFixed(0)}% win rate`}
      </div>
      <div style={{ display: 'flex', gap: 8, fontSize: 10, color: 'var(--muted)' }}>
        <span>WR: {data.winRate.toFixed(0)}%</span>
        <span>Exp: {data.expectancy >= 0 ? '+' : ''}{data.expectancy.toFixed(2)}R</span>
        <span>{data.count} trades</span>
      </div>
      <MiniBar value={data.winRate} max={100} color={data.winRate >= 50 ? 'var(--profit)' : 'var(--loss)'} height={3} />
    </div>
  )
}

// ──────── Tier 1 Sentence Generation ────────

function getGroupPnL(trades: Trade[], group: EdgeGroup): number {
  return group.tradeIds.reduce((s, id) => {
    const t = trades.find(t => t.id === id)
    return s + (t ? t.pnl : 0)
  }, 0)
}

function dimLabel(dims: Record<string, string>): string {
  return Object.values(dims).slice(0, 3).join(' ')
}

export interface Tier1Sentence {
  text: string
  pnl: number
  type: 'positive' | 'negative' | 'opportunity'
}

export function generateTier1Sentences(
  trades: Trade[],
  analysis: EdgeAnalysisResult,
  insights: InsightReport
): { sentences: Tier1Sentence[]; totalCombos: number; totalCost: number; totalGain: number } {
  const sents: Tier1Sentence[] = []
  const topEdges = analysis.topEdges.filter(e => e.count >= 3)
  const bottomEdges = analysis.bottomEdges.filter(e => e.count >= 3)
  const totalCombos = topEdges.length + bottomEdges.length

  let negativeSent = ''
  let positiveSent = ''
  let negPnL = 0
  let posPnL = 0

  if (insights.topProfitKiller) {
    const k = insights.topProfitKiller
    negPnL = Math.abs(k.totalPnL)
    const label = dimLabel(k.dimensions)
    negativeSent = k.dimensions && Object.keys(k.dimensions).length >= 2
      ? `Your ${label} have cost you <strong>$${negPnL.toLocaleString()}</strong> over ${k.count} trades.`
      : `Your ${label} have cost you <strong>$${negPnL.toLocaleString()}</strong> over ${k.count} trades.`
    sents.push({ text: negativeSent, pnl: -negPnL, type: 'negative' })
  } else if (bottomEdges.length > 0) {
    const worst = bottomEdges[0]
    negPnL = Math.abs(getGroupPnL(trades, worst))
    const label = dimLabel(worst.dimensions)
    negativeSent = `Your ${label} have cost you <strong>$${negPnL.toLocaleString()}</strong> over ${worst.count} trades.`
    sents.push({ text: negativeSent, pnl: -negPnL, type: 'negative' })
  }

  if (insights.topProfitDriver) {
    const d = insights.topProfitDriver
    posPnL = d.totalPnL
    const label = dimLabel(d.dimensions)
    positiveSent = `Your ${label} made you <strong>+$${posPnL.toLocaleString()}</strong> over ${d.count} trades.`
    sents.push({ text: positiveSent, pnl: posPnL, type: 'positive' })
  } else if (topEdges.length > 0) {
    const best = topEdges[0]
    posPnL = getGroupPnL(trades, best)
    const label = dimLabel(best.dimensions)
    positiveSent = `Your ${label} made you <strong>+$${posPnL.toLocaleString()}</strong> over ${best.count} trades.`
    sents.push({ text: positiveSent, pnl: posPnL, type: 'positive' })
  }

  if (negPnL > 0 && posPnL > 0) {
    const opp = negPnL + posPnL
    sents.push({
      text: `If you cut the first and traded more of the second, you'd be sitting on <strong>$${opp.toLocaleString()}</strong> more than you are today.`,
      pnl: opp,
      type: 'opportunity',
    })
  }

  return { sentences: sents, totalCombos, totalCost: negPnL, totalGain: posPnL }
}

// ──────── ComparisonStrip (short, for Tier 2 top) ────────

// ──────── Constants ────────

export const STEPS = [
  { num: 1, label: 'Upload' },
  { num: 2, label: 'Map Columns' },
  { num: 3, label: 'Report' },
]

export const SAMPLE_TRADES = [
  { date: '2025-01-06', pair: 'EUR/USD', direction: 'Long' as const, pnl: 342, strategy: 'Swing', session: 'London' },
  { date: '2025-01-06', pair: 'GBP/USD', direction: 'Short' as const, pnl: -187, strategy: 'Swing', session: 'London' },
  { date: '2025-01-07', pair: 'BTC/USD', direction: 'Long' as const, pnl: 1250, strategy: 'Trend', session: 'New York' },
  { date: '2025-01-07', pair: 'EUR/USD', direction: 'Short' as const, pnl: -95, strategy: 'Scalp', session: 'London' },
  { date: '2025-01-08', pair: 'XAU/USD', direction: 'Long' as const, pnl: 670, strategy: 'Swing', session: 'Asia' },
  { date: '2025-01-08', pair: 'EUR/USD', direction: 'Long' as const, pnl: 155, strategy: 'Scalp', session: 'London' },
  { date: '2025-01-09', pair: 'GBP/USD', direction: 'Long' as const, pnl: 890, strategy: 'Swing', session: 'London' },
  { date: '2025-01-09', pair: 'BTC/USD', direction: 'Short' as const, pnl: -432, strategy: 'Trend', session: 'New York' },
  { date: '2025-01-10', pair: 'EUR/USD', direction: 'Short' as const, pnl: 78, strategy: 'Scalp', session: 'London' },
  { date: '2025-01-10', pair: 'XAU/USD', direction: 'Short' as const, pnl: -345, strategy: 'Swing', session: 'New York' },
  { date: '2025-01-13', pair: 'BTC/USD', direction: 'Long' as const, pnl: -210, strategy: 'Trend', session: 'Asia' },
  { date: '2025-01-13', pair: 'EUR/USD', direction: 'Long' as const, pnl: 423, strategy: 'Swing', session: 'London' },
  { date: '2025-01-14', pair: 'GBP/USD', direction: 'Short' as const, pnl: -567, strategy: 'Swing', session: 'New York' },
  { date: '2025-01-14', pair: 'EUR/USD', direction: 'Short' as const, pnl: 234, strategy: 'Scalp', session: 'London' },
  { date: '2025-01-15', pair: 'XAU/USD', direction: 'Long' as const, pnl: 1100, strategy: 'Swing', session: 'Asia' },
  { date: '2025-01-15', pair: 'BTC/USD', direction: 'Long' as const, pnl: 780, strategy: 'Trend', session: 'New York' },
  { date: '2025-01-16', pair: 'EUR/USD', direction: 'Long' as const, pnl: -120, strategy: 'Scalp', session: 'London' },
  { date: '2025-01-16', pair: 'GBP/USD', direction: 'Long' as const, pnl: -340, strategy: 'Swing', session: 'Asia' },
  { date: '2025-01-17', pair: 'EUR/USD', direction: 'Short' as const, pnl: 567, strategy: 'Swing', session: 'London' },
  { date: '2025-01-17', pair: 'XAU/USD', direction: 'Short' as const, pnl: 210, strategy: 'Scalp', session: 'New York' },
  { date: '2025-01-20', pair: 'BTC/USD', direction: 'Short' as const, pnl: -890, strategy: 'Trend', session: 'London' },
  { date: '2025-01-20', pair: 'EUR/USD', direction: 'Long' as const, pnl: 145, strategy: 'Scalp', session: 'Asia' },
  { date: '2025-01-21', pair: 'GBP/USD', direction: 'Short' as const, pnl: 678, strategy: 'Swing', session: 'New York' },
  { date: '2025-01-21', pair: 'EUR/USD', direction: 'Long' as const, pnl: -89, strategy: 'Scalp', session: 'London' },
  { date: '2025-01-22', pair: 'XAU/USD', direction: 'Long' as const, pnl: 1560, strategy: 'Swing', session: 'London' },
  { date: '2025-01-22', pair: 'BTC/USD', direction: 'Long' as const, pnl: -340, strategy: 'Trend', session: 'New York' },
  { date: '2025-01-23', pair: 'EUR/USD', direction: 'Short' as const, pnl: 890, strategy: 'Swing', session: 'Asia' },
  { date: '2025-01-23', pair: 'GBP/USD', direction: 'Long' as const, pnl: -234, strategy: 'Scalp', session: 'London' },
  { date: '2025-01-24', pair: 'EUR/USD', direction: 'Long' as const, pnl: -156, strategy: 'Scalp', session: 'London' },
  { date: '2025-01-24', pair: 'XAU/USD', direction: 'Short' as const, pnl: 445, strategy: 'Swing', session: 'New York' },
  { date: '2025-01-27', pair: 'BTC/USD', direction: 'Long' as const, pnl: 2100, strategy: 'Trend', session: 'London' },
  { date: '2025-01-27', pair: 'EUR/USD', direction: 'Short' as const, pnl: -78, strategy: 'Scalp', session: 'Asia' },
  { date: '2025-01-28', pair: 'GBP/USD', direction: 'Short' as const, pnl: 923, strategy: 'Swing', session: 'New York' },
  { date: '2025-01-28', pair: 'EUR/USD', direction: 'Long' as const, pnl: -210, strategy: 'Swing', session: 'London' },
  { date: '2025-01-29', pair: 'XAU/USD', direction: 'Long' as const, pnl: -670, strategy: 'Swing', session: 'Asia' },
]

