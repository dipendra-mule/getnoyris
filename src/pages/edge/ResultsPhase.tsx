import { useState, useMemo } from 'react'
import type { Trade, EdgeAnalysisResult, DayPerformance } from '../../lib/edgeEngine'
import type { BrokerDetectResult } from '../../lib/brokerDetect'
import { computeReportInsights, computeTradingScore, computeImprovedScore } from '../../lib/edgeEngine'
import { HeatmapGridChart } from '../../components/charts'
import {
  ScoreGauge, ProfitDriverCard, InsightCard, SectionDivider,
  LOCKED_FEATURES, EmailCapture, ComparisonTable, PricingModal,
} from './EdgeShared'

export default function ResultsPhase({
  result, trades, fileName, detection, insights, currentScore, improvedScore, dimensionCount, heatmapData, onReset,
}: {
  result: EdgeAnalysisResult
  trades: Trade[]
  fileName: string
  detection: BrokerDetectResult | null
  insights: ReturnType<typeof computeReportInsights> | null
  currentScore: number
  improvedScore: number
  dimensionCount: number
  heatmapData: any
  onReset: () => void
}) {
  const [showPricing, setShowPricing] = useState(false)
  const [email, setEmail] = useState('')
  const [emailSubmitted, setEmailSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [saved, setSaved] = useState(false)

  const validDays = useMemo(() => {
    if (!insights) return []
    return insights.dayPerformance.filter(d => d.count >= 2)
  }, [insights])

  if (!insights) return null

  return (
    <div style={{ width: '100%', maxWidth: 800, margin: '0 auto' }}>

      {/* ═══ SECTION 1: HEADLINE ═══ */}
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Free Report</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, letterSpacing: '-0.03em', color: '#e8f0d8', margin: 0, lineHeight: 1.1 }}>
          Your Trading DNA<br />Analysis Is Ready
        </h2>
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap', fontSize: 11, color: '#6a8a5a' }}>
          <span>Analyzed <strong style={{ color: '#e8f0d8' }}>{trades.length}</strong> trades across <strong style={{ color: '#e8f0d8' }}>{dimensionCount}</strong> dimensions</span>
          <span>File: {fileName}</span>
          {detection && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: detection.confidence >= 70 ? '#7ec95a' : '#d4a72c' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: detection.confidence >= 70 ? '#7ec95a' : '#d4a72c', display: 'inline-block' }} />
              {detection.broker}
            </span>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 14 }}>
          <button
            onClick={() => {
              try {
                localStorage.setItem('edge_results', JSON.stringify({ trades, result, fileName, detection: detection ? { broker: detection.broker, confidence: detection.confidence } : null }))
                setSaved(true)
                setTimeout(() => setSaved(false), 2000)
              } catch {}
            }}
            style={{ background: 'none', border: '1px solid #4a6a3a', borderRadius: 6, padding: '6px 14px', fontSize: 10, color: '#6a8a5a', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'inherit' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
            {saved ? 'Saved!' : 'Save Results'}
          </button>
          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) }).catch(() => {})
            }}
            style={{ background: 'none', border: '1px solid #4a6a3a', borderRadius: 6, padding: '6px 14px', fontSize: 10, color: '#6a8a5a', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 5, fontFamily: 'inherit' }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
            {copied ? 'Copied!' : 'Share'}
          </button>
        </div>
      </div>

      <SectionDivider />

      {/* ═══ SECTION 2: EFFICIENCY SCORE ═══ */}
      <ScoreGauge current={currentScore} improved={improvedScore} />

      {insights.improvementPercent > 5 && (
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#7ec95a0d', border: '1px solid #7ec95a30', borderRadius: 100, padding: '8px 18px' }}>
            <span style={{ fontSize: 16 }}>⚡</span>
            <span style={{ fontSize: 12, color: '#7ec95a', fontWeight: 600 }}>
              Potential improvement: <strong>+{insights.improvementPercent}%</strong> in expectancy by eliminating your bottom setups
            </span>
          </div>
        </div>
      )}

      <SectionDivider />

      {/* ═══ SECTION 3: TOP PROFIT DRIVER ═══ */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
            Discovery #1 — Your Biggest Profit Driver
          </div>
        </div>
        {insights.topProfitDriver ? (
          <ProfitDriverCard driver={insights.topProfitDriver} sign={1} />
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', background: '#1c2714', borderRadius: 16, border: '1px solid #4a6a3a' }}>
            <div style={{ fontSize: 14, color: '#6a8a5a' }}>No positive expectancy patterns found with sufficient sample size yet.</div>
            <div style={{ fontSize: 12, color: '#4a6a3a', marginTop: 8 }}>Log more trades to discover your profit drivers.</div>
          </div>
        )}
      </div>

      <SectionDivider />

      {/* ═══ SECTION 4: TOP PROFIT KILLER ═══ */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
            Discovery #2 — Your Biggest Profit Killer
          </div>
        </div>
        {insights.topProfitKiller ? (
          <ProfitDriverCard driver={insights.topProfitKiller} sign={-1} />
        ) : (
          <div style={{ textAlign: 'center', padding: '2rem', background: '#1c2714', borderRadius: 16, border: '1px solid #4a6a3a' }}>
            <div style={{ fontSize: 14, color: '#6a8a5a' }}>No consistently losing patterns detected.</div>
          </div>
        )}
      </div>

      <SectionDivider />

      {/* ═══ SECTION 5: HEATMAP ═══ */}
      {heatmapData && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
              Performance Heatmap
            </div>
          </div>
          <div className="edge-heatmap-wrap" style={{ background: '#1c2714', borderRadius: 20, padding: '1.2rem', border: '1px solid rgba(255,255,255,0.08)', maxWidth: 580, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#e05a5a' }} />
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#d4a72c' }} />
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#7ec95a' }} />
              <span style={{ fontSize: 9, color: '#6a8a5a', marginLeft: 6, fontWeight: 500 }}>Win Rate — Pair × Direction</span>
              <span style={{ marginLeft: 'auto', fontSize: 8, color: '#4a6a3a', fontWeight: 600, letterSpacing: '0.03em' }}>
                Showing {heatmapData.rows.length} × {heatmapData.cols.length} of 150+ combinations
              </span>
            </div>
            <div style={{ background: '#243018', borderRadius: 8, padding: 10, minHeight: 140 }}>
              <HeatmapGridChart data={heatmapData} valueLabel="Win Rate delta" />
            </div>
          </div>
        </div>
      )}

      <SectionDivider />

      {/* ═══ SECTION 6: HIDDEN INSIGHTS ═══ */}
      {validDays.length >= 2 && (
        <div style={{ marginBottom: 24 }}>
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
              Hidden Patterns In Your Data
            </div>
            <div style={{ fontSize: 12, color: '#6a8a5a', marginTop: 4 }}>
              Your performance varies significantly by day of week
            </div>
          </div>
          <div className="edge-insight-cards" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => {
              const data = insights.dayPerformance.find(d => d.day === day)
              if (!data || data.count < 2) return null
              return <InsightCard key={day} day={day} data={data} allDays={insights.dayPerformance} />
            })}
          </div>
        </div>
      )}

      <SectionDivider />

      {/* ═══ EMAIL CAPTURE ═══ */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
            Want a Copy of Your Report?
          </div>
        </div>
        {!emailSubmitted ? (
          <EmailCapture onSubmit={(addr) => { setEmail(addr); setEmailSubmitted(true) }} />
        ) : (
          <div style={{ background: '#1c2714', borderRadius: 20, padding: '1.8rem', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center', maxWidth: 460, margin: '0 auto' }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>✅</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#7ec95a', marginBottom: 4 }}>You're on the list!</div>
            <div style={{ fontSize: 11, color: '#6a8a5a', lineHeight: 1.6 }}>
              We've sent a copy to <strong style={{ color: '#9abf88' }}>{email}</strong>. Check your inbox for the PDF and weekly trading insights.
            </div>
          </div>
        )}
      </div>

      <SectionDivider />

      {/* ═══ COMPARISON TABLE ═══ */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
            Your Report vs The Full App
          </div>
          <div style={{ fontSize: 12, color: '#6a8a5a', marginTop: 4 }}>
            See what's waiting when you unlock the complete edge discovery
          </div>
        </div>
        <ComparisonTable />
      </div>

      <SectionDivider />

      {/* ═══ SECTION 7: LOCKED TEASERS ═══ */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
            Unlock Complete Edge Discovery
          </div>
          <div style={{ fontSize: 12, color: '#6a8a5a', marginTop: 4 }}>
            The full report analyzes 150+ combinations across all dimensions
          </div>
        </div>
        <div className="edge-locked-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, maxWidth: 700, margin: '0 auto' }}>
          {LOCKED_FEATURES.map(f => (
            <div key={f.title} style={{
              background: '#1c2714', borderRadius: 12, padding: '1rem',
              border: '1px solid rgba(255,255,255,0.06)',
              filter: 'blur(2px)', opacity: 0.6,
              userSelect: 'none', pointerEvents: 'none',
            }}>
              <div style={{ fontSize: 18, marginBottom: 6 }}>{f.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#e8f0d8', marginBottom: 4 }}>{f.title}</div>
              <div style={{ fontSize: 10, color: '#4a6a3a', lineHeight: 1.5 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <SectionDivider />

      {/* ═══ SECTION 8: FINAL CTA ═══ */}
      <div style={{ textAlign: 'center', padding: '16px 0 32px' }}>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', fontWeight: 700, color: '#e8f0d8', marginBottom: 8 }}>
          Ready to transform your trading?
        </h3>
        <p style={{ fontSize: 13, color: '#6a8a5a', marginBottom: 20, maxWidth: 480, margin: '0 auto 20px', lineHeight: 1.6 }}>
          The desktop app auto-imports from 17+ brokers, tracks every trade with 3-phase logging, and gives you 14 chart types, unlimited edge dimensions, and automated PDF reports.
        </p>
        <button
          className="cta-big solid"
          onClick={() => setShowPricing(true)}
          style={{ fontSize: 15, padding: '1rem 2.5rem' }}
        >
          Unlock Complete Edge Discovery →
        </button>
        <div style={{ marginTop: 10, fontSize: 11, color: '#6a8a5a' }}>
          <span className="btn-ghost" style={{ display: 'inline-block', cursor: 'pointer', fontSize: 11 }} onClick={onReset}>
            ← Analyze a different file
          </span>
        </div>
      </div>

      {showPricing && <PricingModal onClose={() => setShowPricing(false)} />}

    </div>
  )
}
