import { useEffect, useState } from 'react'
import type { BrokerDetectResult } from '../../lib/brokerDetect'
import type { DayPerformance } from '../../lib/edgeEngine'

// ──────── MiniBar ────────

export function MiniBar({ value, max, color, height = 3 }: { value: number; max: number; color: string; height?: number }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div style={{ width: '100%', height, background: '#4a6a3a33', borderRadius: 2, overflow: 'hidden' }}>
      <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 2, transition: 'width 0.3s' }} />
    </div>
  )
}

// ──────── BrokerBadge ────────

export function BrokerBadge({ result }: { result: BrokerDetectResult }) {
  const color = result.confidence >= 80 ? '#7ec95a' : result.confidence >= 50 ? '#d4a72c' : '#4a6a3a'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', background: result.confidence >= 80 ? '#7ec95a0d' : '#243018', border: `1px solid ${color}30`, borderRadius: 8 }}>
      <div style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color }}>{result.broker} {result.confidence >= 80 ? 'detected' : result.confidence >= 50 ? 'possible match' : '(unknown format)'}</div>
        <div style={{ fontSize: 11, color: '#6a8a5a' }}>{result.notes}</div>
      </div>
      <div style={{ fontFamily: 'monospace', fontSize: 13, fontWeight: 700, color }}>{result.confidence}%</div>
    </div>
  )
}

// ──────── SectionDivider ────────

export function SectionDivider() {
  return <div style={{ height: 1, background: '#4a6a3a', margin: '2.5rem 0' }} />
}

// ──────── ScoreGauge ────────

export function ScoreGauge({ current, improved }: { current: number; improved: number }) {
  const r = 60, circ = 2 * Math.PI * r
  const curOffset = circ * (1 - Math.min(current, 100) / 100)
  const impOffset = circ * (1 - Math.min(improved, 100) / 100)
  return (
    <div className="edge-result-card" style={{ background: '#1c2714', borderRadius: 20, padding: '2rem', border: '1px solid rgba(255,255,255,0.08)', maxWidth: 520, margin: '0 auto' }}>
      <div style={{ fontSize: 11, color: '#4a6a3a', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 16, textAlign: 'center' }}>Trading Efficiency Score</div>
      <div className="edge-gauge-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
        <div style={{ textAlign: 'center' }}>
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r={r} fill="none" stroke="#243018" strokeWidth="10" />
            <circle cx="70" cy="70" r={r} fill="none" stroke="#7ec95a" strokeWidth="10"
              strokeDasharray={circ} strokeDashoffset={curOffset}
              transform="rotate(-90 70 70)" strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.8s ease' }}
            />
            <text x="70" y="56" textAnchor="middle" fill="#9abf88" fontSize="9" fontWeight="600" fontFamily="'Inter',sans-serif">Your Score</text>
            <text x="70" y="85" textAnchor="middle" fill="#e8f0d8" fontSize="26" fontWeight="800" fontFamily="'Inter',sans-serif">{current}</text>
          </svg>
        </div>
        <div style={{ fontSize: 26, color: '#7ec95a', fontWeight: 700 }}>→</div>
        <div style={{ textAlign: 'center' }}>
          <svg width="140" height="140" viewBox="0 0 140 140">
            <circle cx="70" cy="70" r={r} fill="none" stroke="#243018" strokeWidth="10" />
            <circle cx="70" cy="70" r={r} fill="none" stroke="#9cc06a" strokeWidth="10"
              strokeDasharray={circ} strokeDashoffset={impOffset}
              transform="rotate(-90 70 70)" strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 0.8s ease' }}
            />
            <text x="70" y="56" textAnchor="middle" fill="#9abf88" fontSize="9" fontWeight="600" fontFamily="'Inter',sans-serif">Potential</text>
            <text x="70" y="85" textAnchor="middle" fill="#e8f0d8" fontSize="26" fontWeight="800" fontFamily="'Inter',sans-serif">{improved}</text>
          </svg>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginTop: 14, fontSize: 10, color: '#4a6a3a', fontFamily: 'monospace' }}>
        <span>Top 10%: 80+</span>
        <span>Average: 50</span>
        <span style={{ color: '#7ec95a', fontWeight: 700 }}>Upside: +{improved - current}</span>
      </div>
    </div>
  )
}

// ──────── ProfitDriverCard ────────

export function ProfitDriverCard({ driver, sign }: { driver: { label: string; dimensions: Record<string, string>; winRate: number; profitFactor: number; expectancy: number; totalPnL: number; percentOfTotalPnL: number; count: number; confidenceLevel: string }; sign: 1 | -1 }) {
  const isProfit = sign === 1
  const accentVar = isProfit ? '#7ec95a' : '#e05a5a'
  const dims = Object.entries(driver.dimensions)
  const pnlDisplay = `${driver.totalPnL >= 0 ? '+' : ''}$${Math.abs(driver.totalPnL).toLocaleString()}`
  const confColor = driver.confidenceLevel === 'high' ? '#7ec95a' : driver.confidenceLevel === 'medium' ? '#d4a72c' : '#e05a5a'

  return (
    <div className="edge-result-card" style={{ background: '#1c2714', borderRadius: 20, padding: '1.8rem', border: `1px solid ${accentVar}30`, maxWidth: 600, margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
        <span style={{ fontSize: 22 }}>{isProfit ? '📈' : '📉'}</span>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: accentVar, textTransform: 'uppercase', letterSpacing: 0.5 }}>
            {isProfit ? 'YOUR BIGGEST PROFIT DRIVER' : 'YOUR BIGGEST PROFIT KILLER'}
          </div>
          <div style={{ fontSize: 11, color: '#6a8a5a', marginTop: 2 }}>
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
      <div style={{ fontSize: 28, fontWeight: 800, color: isProfit ? '#7ec95a' : '#e05a5a', fontFamily: "'Playfair Display',serif", marginBottom: 14, letterSpacing: '-0.02em' }}>
        {pnlDisplay}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
        {[
          { label: 'Win Rate', value: `${driver.winRate.toFixed(0)}%`, color: driver.winRate >= 50 ? '#7ec95a' : '#e05a5a' },
          { label: 'Profit Factor', value: driver.profitFactor >= 99 ? '∞' : driver.profitFactor.toFixed(1), color: driver.profitFactor >= 1.5 ? '#7ec95a' : driver.profitFactor >= 1 ? '#d4a72c' : '#e05a5a' },
          { label: 'Expectancy', value: `${driver.expectancy >= 0 ? '+' : ''}${driver.expectancy.toFixed(2)}R`, color: driver.expectancy >= 0 ? '#7ec95a' : '#e05a5a' },
          { label: 'Trades', value: String(driver.count), color: '#4a6a3a' },
        ].map(s => (
          <div key={s.label} style={{ textAlign: 'center', background: '#243018', borderRadius: 8, padding: '8px 6px' }}>
            <div style={{ fontSize: 8, color: '#4a6a3a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{s.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: s.color, fontFamily: 'monospace' }}>{s.value}</div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 9, color: '#4a6a3a', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>Win Rate</div>
          <MiniBar value={driver.winRate} max={100} color={driver.winRate >= 50 ? '#7ec95a' : '#e05a5a'} height={5} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 4, background: `${confColor}18` }}>
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: confColor, flexShrink: 0 }} />
          <span style={{ fontSize: 10, fontWeight: 700, color: confColor, textTransform: 'capitalize' }}>{driver.confidenceLevel}</span>
        </div>
      </div>
      <div style={{ marginTop: 14, fontSize: 12, color: '#6a8a5a', lineHeight: 1.6, borderTop: `1px solid ${accentVar}20`, paddingTop: 14 }}>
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
  const accentColor = isBest ? '#7ec95a' : isWorst ? '#e05a5a' : '#d4a72c'
  return (
    <div className="edge-insight-card" style={{ background: '#1c2714', borderRadius: 16, padding: '1.2rem', border: `1px solid ${accentColor}25`, flex: 1, minWidth: 200 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: 22 }}>{day === 'Mon' ? '🌙' : day === 'Tue' ? '🔥' : day === 'Wed' ? '💧' : day === 'Thu' ? '🌳' : '🌟'}</span>
        {(isBest || isWorst) && <span style={{ fontSize: 9, fontWeight: 700, color: accentColor, background: `${accentColor}18`, padding: '2px 8px', borderRadius: 4, letterSpacing: '0.04em' }}>{isBest ? 'BEST' : 'WEAKEST'}</span>}
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: '#e8f0d8', marginBottom: 4 }}>{day}s</div>
      <div style={{ fontSize: 12, color: '#6a8a5a', lineHeight: 1.5, marginBottom: 8 }}>
        {data.percentBetter !== null && data.percentBetter !== 0
          ? `You perform ${isBest ? 'best' : isWorst ? 'worst' : ''} on ${day}s — ${Math.abs(data.percentBetter)}% ${data.percentBetter > 0 ? 'above' : 'below'} average`
          : `${day}s — ${data.winRate.toFixed(0)}% win rate`}
      </div>
      <div style={{ display: 'flex', gap: 8, fontSize: 10, color: '#4a6a3a' }}>
        <span>WR: {data.winRate.toFixed(0)}%</span>
        <span>Exp: {data.expectancy >= 0 ? '+' : ''}{data.expectancy.toFixed(2)}R</span>
        <span>{data.count} trades</span>
      </div>
      <MiniBar value={data.winRate} max={100} color={data.winRate >= 50 ? '#7ec95a' : '#e05a5a'} height={3} />
    </div>
  )
}

// ──────── Constants ────────

export const LOCKED_FEATURES = [
  { icon: '🎯', title: 'Best Day + Session Combination', desc: 'Find your optimal trading schedule across all dimensions' },
  { icon: '🧠', title: 'Market Condition Analysis', desc: 'How volatility, trend direction, and news affect your edge' },
  { icon: '📐', title: 'Position Size Optimization', desc: 'Kelly-based sizing recommendations for each setup' },
  { icon: '📊', title: 'Equity Curve Simulator', desc: 'Monte Carlo forward-testing of your strategy' },
  { icon: '🔬', title: 'Full 150+ Combination Matrix', desc: 'Every pair × session × direction × day × strategy analyzed' },
  { icon: '📄', title: 'Complete PDF Report', desc: 'Print-ready analysis for your trading journal' },
]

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

export const COMPARE_ROWS = [
  { feature: 'Trading Efficiency Score', free: '✓', paid: '✓' },
  { feature: 'Top Profit Driver Analysis', free: '✓', paid: '✓' },
  { feature: 'Top Profit Killer Analysis', free: '✓', paid: '✓' },
  { feature: 'Performance Heatmap', free: 'Limited (Pair × Direction)', paid: 'Full 150+ matrix' },
  { feature: 'Day-of-Week Insights', free: '✓', paid: '✓' },
  { feature: 'Best Day + Session', free: '', paid: '✓' },
  { feature: 'Market Condition Analysis', free: '', paid: '✓' },
  { feature: 'Position Size Optimization', free: '', paid: '✓' },
  { feature: 'Equity Curve Simulator', free: '', paid: '✓' },
  { feature: 'Full 150+ Combination Matrix', free: '', paid: '✓' },
  { feature: 'Complete PDF Report', free: 'Download', paid: '✓' },
  { feature: 'Auto CSV Import (17+ brokers)', free: 'Manual', paid: 'Auto' },
  { feature: '14 Chart Types', free: '', paid: '✓' },
  { feature: 'Unlimited Trade Journals', free: '', paid: '✓' },
]

// ──────── EmailCapture ────────

export function EmailCapture({ onSubmit }: { onSubmit: (email: string) => void }) {
  const [input, setInput] = useState('')
  const [valid, setValid] = useState(true)
  return (
    <div style={{ background: '#1c2714', borderRadius: 20, padding: '1.8rem', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center', maxWidth: 460, margin: '0 auto' }}>
      <div style={{ fontSize: 22, marginBottom: 4 }}>📄</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#e8f0d8', marginBottom: 4 }}>Get Your Free PDF Report</div>
      <div style={{ fontSize: 11, color: '#6a8a5a', lineHeight: 1.6, marginBottom: 16, maxWidth: 340, margin: '0 auto 16px' }}>
        We'll send you a print-ready PDF of this analysis — plus weekly trading insights to your inbox.
      </div>
      <div style={{ display: 'flex', gap: 8, maxWidth: 360, margin: '0 auto' }}>
        <input
          type="email" placeholder="your@email.com" value={input}
          onChange={e => { setInput(e.target.value); setValid(true) }}
          style={{ flex: 1, padding: '10px 14px', borderRadius: 8, border: `1px solid ${valid ? '#4a6a3a' : '#e05a5a'}`, background: '#243018', color: '#e8f0d8', fontSize: 12, outline: 'none', fontFamily: 'inherit' }}
        />
        <button
          onClick={() => { if (input.includes('@') && input.includes('.')) { onSubmit(input.trim()); setValid(true) } else setValid(false) }}
          style={{ padding: '10px 18px', borderRadius: 8, border: 'none', background: '#7ec95a', color: '#1c2714', fontWeight: 700, fontSize: 12, cursor: 'pointer', whiteSpace: 'nowrap', fontFamily: 'inherit' }}
        >Send Free Report →</button>
      </div>
      {!valid && <div style={{ fontSize: 10, color: '#e05a5a', marginTop: 8 }}>Please enter a valid email address</div>}
      <div style={{ fontSize: 9, color: '#4a6a3a', marginTop: 10 }}>No spam. Unsubscribe anytime.</div>
    </div>
  )
}

// ──────── ComparisonTable ────────

export function ComparisonTable() {
  return (
    <div style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 60px 60px', gap: 0, fontSize: 10 }}>
        <div style={{ padding: '8px 10px', fontWeight: 600, color: '#e8f0d8', borderBottom: '1px solid #243018' }}>Feature</div>
        <div style={{ padding: '8px 6px', fontWeight: 600, color: '#7ec95a', textAlign: 'center', borderBottom: '1px solid #243018', fontSize: 9 }}>Free</div>
        <div style={{ padding: '8px 6px', fontWeight: 600, color: '#9cc06a', textAlign: 'center', borderBottom: '1px solid #243018', fontSize: 9 }}>Full</div>
        {COMPARE_ROWS.map(row => (
          <div key={row.feature} style={{ display: 'contents' }}>
            <div style={{ padding: '7px 10px', color: row.paid && !row.free ? '#6a8a5a' : '#e8f0d8', borderBottom: '1px solid rgba(255,255,255,0.04)', fontSize: 10 }}>
              {row.feature}
            </div>
            <div style={{ padding: '7px 6px', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.04)', color: row.free ? '#7ec95a' : '#4a6a3a', fontSize: 10 }}>
              {row.free || '—'}
            </div>
            <div style={{ padding: '7px 6px', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.04)', color: '#9cc06a', fontSize: 10 }}>
              {row.paid}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ──────── PricingModal ────────

export function PricingModal({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', padding: '1rem' }}
      onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: '#1c2714', borderRadius: 24, padding: '2.5rem 2rem', border: '1px solid rgba(255,255,255,0.1)', maxWidth: 420, width: '100%', textAlign: 'center', position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 14, right: 18, background: 'none', border: 'none', color: '#4a6a3a', fontSize: 20, cursor: 'pointer', fontFamily: 'inherit' }}>✕</button>
        <div style={{ fontSize: 32, marginBottom: 8 }}>🔓</div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 900, color: '#e8f0d8', margin: '0 0 4px', letterSpacing: '-0.02em' }}>Unlock Your Full Edge</h3>
        <p style={{ fontSize: 12, color: '#6a8a5a', lineHeight: 1.6, marginBottom: 20, maxWidth: 320, margin: '0 auto 20px' }}>
          The desktop app gives you every dimension, every chart, and every insight — with auto-import from your broker.
        </p>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 4, marginBottom: 6 }}>
          <sup style={{ color: '#6a8a5a', fontSize: 14 }}>$</sup>
          <span style={{ fontSize: 44, fontWeight: 900, color: '#e8f0d8', fontFamily: "'Playfair Display', serif", letterSpacing: '-0.03em' }}>249</span>
          <span style={{ fontSize: 12, color: '#4a6a3a' }}>/ lifetime</span>
        </div>
        <div style={{ fontSize: 10, color: '#4a6a3a', marginBottom: 20 }}>One payment. Yours forever. All future updates included.</div>
        <button
          onClick={() => { window.open('https://noyris.app', '_blank') }}
          style={{ display: 'block', width: '100%', padding: '14px', borderRadius: 10, border: 'none', background: '#7ec95a', color: '#1c2714', fontWeight: 800, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit', marginBottom: 12 }}
        >Get NOYRIS for $249 →</button>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: '#4a6a3a', fontSize: 11, cursor: 'pointer', fontFamily: 'inherit', textDecoration: 'underline' }}>
          Maybe later
        </button>
        <div style={{ fontSize: 9, color: '#4a6a3a', marginTop: 10 }}>30-day money-back guarantee</div>
      </div>
    </div>
  )
}
