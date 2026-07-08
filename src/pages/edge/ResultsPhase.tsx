import { useState, useMemo } from 'react'
import type { Trade, EdgeAnalysisResult, InsightReport, DayPerformance } from '../../lib/edgeEngine'
import type { BrokerDetectResult } from '../../lib/brokerDetect'

import { HeatmapGridChart } from '../../components/charts'
import { ArrowRight, ArrowLeft } from 'lucide-react'
import {
  ProfitDriverCard, InsightCard,
  generateTier1Sentences,
} from './EdgeShared'

export default function ResultsPhase({
  result, trades, fileName, detection, insights, dimensionCount, heatmapData, heatmapData2, onReset,
}: {
  result: EdgeAnalysisResult
  trades: Trade[]
  fileName: string
  detection: BrokerDetectResult | null
  insights: InsightReport | null
  dimensionCount: number
  heatmapData: any
  heatmapData2: any
  onReset: () => void
}) {
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)

  const tier1 = useMemo(() => {
    if (!insights) return null
    return generateTier1Sentences(trades, result, insights)
  }, [trades, result, insights])

  const validDays = useMemo(() => {
    if (!insights) return []
    return insights.dayPerformance.filter(d => d.count >= 2)
  }, [insights])

  if (!insights || !tier1) return null

  const hasDriver = !!insights.topProfitDriver
  const hasKiller = !!insights.topProfitKiller
  const hasBoth = hasDriver && hasKiller

  return (
    <div style={{ width: '100%', maxWidth: 860, margin: '0 auto' }}>

      {/* HEADER */}
      <div style={{ textAlign: 'center', marginBottom: 28 }}>
        <div style={{ fontSize: 10, color: 'var(--muted2)', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Your Edge Analysis</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, letterSpacing: '-0.03em', color: 'var(--text)', margin: 0, lineHeight: 1.1 }}>
          What Your Data Reveals
        </h2>
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', fontSize: 11, color: 'var(--muted2)' }}>
          <span>Analyzed <strong style={{ color: 'var(--text)' }}>{trades.length}</strong> trades across <strong style={{ color: 'var(--text)' }}>{dimensionCount}</strong> dimensions</span>
          <span>File: {fileName}</span>
          {detection && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: detection.confidence >= 70 ? 'var(--profit)' : 'var(--warn)' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: detection.confidence >= 70 ? 'var(--profit)' : 'var(--warn)', display: 'inline-block' }} />
              {detection.broker}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 14 }}>
          <button
            onClick={() => {
              try {
                localStorage.setItem('edge_results', JSON.stringify({ trades, result, fileName }))
                setSaved(true)
                setTimeout(() => setSaved(false), 2000)
              } catch {}
            }}
            style={{ background: 'none', border: '1px solid var(--border2)', borderRadius: 6, padding: '6px 14px', fontSize: 10, color: 'var(--muted2)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'inherit' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            {saved ? 'Saved!' : 'Save Results'}
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) }).catch(() => {})
            }}
            style={{ background: 'none', border: '1px solid var(--border2)', borderRadius: 6, padding: '6px 14px', fontSize: 10, color: 'var(--muted2)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'inherit' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            {copied ? 'Copied!' : 'Share'}
          </button>
        </div>
      </div>

      {/* KEY DISCOVERIES */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 9, color: 'var(--muted2)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 14, textAlign: 'center' }}>
          Key Discoveries
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 14,
          alignItems: 'start',
        }}>
          {insights.topProfitDriver ? (
            <ProfitDriverCard driver={insights.topProfitDriver} sign={1} />
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 14, color: 'var(--muted2)' }}>No positive expectancy patterns found with sufficient sample size yet.</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>Log more trades to discover your profit drivers.</div>
            </div>
          )}
          {insights.topProfitKiller ? (
            <ProfitDriverCard driver={insights.topProfitKiller} sign={-1} />
          ) : (
            <div style={{ textAlign: 'center', padding: '2rem', background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 14, color: 'var(--muted2)' }}>No negative expectancy patterns with sufficient sample size.</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 8 }}>Keep trading the way you are.</div>
            </div>
          )}
        </div>
      </div>

      {/* TIER 1 INSIGHTS */}
      <div style={{ marginBottom: 28 }}>
        {insights.improvementPercent > 5 && (
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <div style={{ display: 'inline-flex', background: 'transparent', border: '1px solid var(--profit)', borderRadius: 100, padding: '6px 16px' }}>
              <span style={{ fontSize: 11, color: 'var(--profit)', fontWeight: 600 }}>
                Potential improvement: <strong>+{insights.improvementPercent}%</strong> in expectancy by eliminating your bottom setups
              </span>
            </div>
          </div>
        )}
        <div style={{ fontSize: 9, color: 'var(--muted2)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 10, textAlign: 'center' }}>
          Your Edge in Dollars
        </div>
        {tier1.sentences.map((s, i) => {
          const c = s.type === 'negative'
            ? { bg: '#fef2f2', border: 'var(--loss)', text: 'var(--text)' }
            : s.type === 'positive'
            ? { bg: '#f0fdf4', border: 'var(--profit)', text: 'var(--text)' }
            : { bg: '#fefce8', border: 'var(--warn)', text: 'var(--text)' }
          return (
            <div key={i} style={{
              background: c.bg, borderRadius: 10, padding: '1rem 1.2rem',
              marginBottom: 6,
              border: `1px solid ${c.border}25`,
              borderLeft: `3px solid ${c.border}`,
            }}>
              <div style={{ fontSize: '0.82rem', color: c.text, lineHeight: 1.6, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: s.text }} />
            </div>
          )
        })}
      </div>

      {/* PERFORMANCE ANALYSIS */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 9, color: 'var(--muted2)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 14, textAlign: 'center' }}>
          Performance Analysis
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: heatmapData && heatmapData2 ? '1fr 1fr' : '1fr',
          gap: 14,
          alignItems: 'start',
        }}>
          {heatmapData && (
            <div style={{ background: 'var(--card)', borderRadius: 16, padding: '1rem', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--loss)' }} />
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--warn)' }} />
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--profit)' }} />
                <span style={{ fontSize: 9, color: 'var(--muted2)', marginLeft: 6, fontWeight: 500 }}>Win Rate — Pair x Direction</span>
                <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.03em' }}>
                  {heatmapData.rows.length} x {heatmapData.cols.length}
                </span>
              </div>
              <div style={{ background: 'var(--card-hover)', borderRadius: 8, padding: 8, minHeight: 140 }}>
                <HeatmapGridChart data={heatmapData} valueLabel="Win Rate delta" />
              </div>
            </div>
          )}

          {heatmapData2 && (
            <div style={{ background: 'var(--card)', borderRadius: 16, padding: '1rem', border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 12 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--loss)' }} />
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--warn)' }} />
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--profit)' }} />
                <span style={{ fontSize: 9, color: 'var(--muted2)', marginLeft: 6, fontWeight: 500 }}>Win Rate — Session x Pair</span>
                <span style={{ marginLeft: 'auto', fontSize: 8, color: 'var(--muted)', fontWeight: 600, letterSpacing: '0.03em' }}>
                  {heatmapData2.rows.length} x {heatmapData2.cols.length}
                </span>
              </div>
              <div style={{ background: 'var(--card-hover)', borderRadius: 8, padding: 8, minHeight: 140 }}>
                <HeatmapGridChart data={heatmapData2} valueLabel="Win Rate delta" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* DAY-BY-DAY ANALYSIS */}
      {validDays.length >= 2 && (
        <div style={{ marginBottom: 32 }}>
          <div style={{ fontSize: 9, color: 'var(--muted2)', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 14, textAlign: 'center' }}>
            Day-by-Day Analysis
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => {
              const data = insights.dayPerformance.find(d => d.day === day)
              if (!data || data.count < 2) return null
              return <InsightCard key={day} day={day} data={data} allDays={insights.dayPerformance} />
            })}
          </div>
        </div>
      )}

      {/* CTA */}
      <div style={{
        textAlign: 'center', padding: '2rem 1.5rem',
        background: 'var(--card)', borderRadius: 16,
        border: '1px solid var(--border)',
        marginBottom: 16,
      }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 800, color: 'var(--text)', margin: '0 0 6px', letterSpacing: '-0.02em' }}>
          This analysis took us 4 seconds.
        </h3>
        <p style={{ fontSize: 13, color: 'var(--muted2)', marginBottom: 12, maxWidth: 480, margin: '0 auto 12px', lineHeight: 1.6 }}>
          It took you forever to find it manually. Get NOYRIS — never re-run a CSV import again.
        </p>
        <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 16 }}>
          <strong style={{ color: 'var(--profit)', fontSize: 18 }}>$249</strong> one-time · lifetime license · all future updates
        </div>
        <button
          className="cta-big solid"
          onClick={() => window.open('https://noyris.app', '_blank')}
          style={{ fontSize: 15, padding: '1rem 2.5rem' }}
        >
          Get NOYRIS for $249 <ArrowRight size={14} style={{ display: 'inline' }} />
        </button>
        <div style={{ marginTop: 10, fontSize: 11, color: 'var(--muted)' }}>
          <span className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer', fontSize: 11 }} onClick={onReset}>
            <ArrowLeft size={12} /> Analyze a different file
          </span>
        </div>
      </div>

    </div>
  )
}
