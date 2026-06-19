import { useState, useMemo } from 'react'
import type { Trade, EdgeAnalysisResult, InsightReport, DayPerformance } from '../../lib/edgeEngine'
import type { BrokerDetectResult } from '../../lib/brokerDetect'

import { HeatmapGridChart } from '../../components/charts'
import { Zap, ArrowRight, ArrowLeft, TrendingUp, TrendingDown } from 'lucide-react'
import {
  ProfitDriverCard, InsightCard,
  LOCKED_FEATURES, LockedFeatureIcon, EmailCapture, ComparisonTable, PricingModal,
  generateTier1Sentences,
} from './EdgeShared'

export default function ResultsPhase({
  result, trades, fileName, detection, insights, currentScore, improvedScore, dimensionCount, heatmapData, onReset,
}: {
  result: EdgeAnalysisResult
  trades: Trade[]
  fileName: string
  detection: BrokerDetectResult | null
  insights: InsightReport | null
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
    <div style={{ width: '100%', maxWidth: 800, margin: '0 auto' }}>

      {/* ─── HEADER ─── */}
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 8 }}>Your Edge Analysis</div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 900, letterSpacing: '-0.03em', color: '#e8f0d8', margin: 0, lineHeight: 1.1 }}>
          What Your Data Reveals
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
                localStorage.setItem('edge_results', JSON.stringify({ trades, result, fileName }))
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

      {/* ─── SCORE GAUGES ─── */}
      <div className="edge-gauge-row" style={{ display: 'flex', justifyContent: 'center', gap: 32, marginBottom: 32 }}>
        {[{ label: 'Current Score', value: currentScore, color: currentScore >= 60 ? '#7ec95a' : currentScore >= 40 ? '#d4a72c' : '#e05a5a' },
          { label: 'Improved Score', value: improvedScore, color: improvedScore >= 60 ? '#7ec95a' : improvedScore >= 40 ? '#d4a72c' : '#e05a5a' },
        ].map(g => {
          const r = 36, circ = 2 * Math.PI * r, offset = circ * (1 - g.value / 100)
          return (
            <div key={g.label} style={{ textAlign: 'center' }}>
              <svg width="90" height="90" viewBox="0 0 90 90">
                <circle cx="45" cy="45" r={r} fill="none" stroke="#243018" strokeWidth="6" />
                <circle cx="45" cy="45" r={r} fill="none" stroke={g.color} strokeWidth="6"
                  strokeDasharray={circ} strokeDashoffset={offset}
                  transform="rotate(-90 45 45)" strokeLinecap="round" style={{ transition: 'stroke-dashoffset 0.6s ease' }} />
                <text x="45" y="40" textAnchor="middle" fill="#e8f0d8" fontSize="20" fontWeight="800" fontFamily="monospace">
                  {g.value}
                </text>
                <text x="45" y="58" textAnchor="middle" fill="#6a8a5a" fontSize="8" fontWeight="600">
                  / 100
                </text>
              </svg>
              <div style={{ fontSize: 10, color: '#4a6a3a', fontWeight: 600, marginTop: 4 }}>{g.label}</div>
            </div>
          )
        })}
      </div>

      {/* ─── TIER 1: DOLLAR INSIGHTS ─── */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 9, color: '#4a6a3a', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 12, textAlign: 'center' }}>
          Your Edge in Dollars
        </div>
        {tier1.sentences.map((s, i) => {
          const colors = {
            negative: { bg: '#2a1a1a', border: '#e05a5a', text: '#e8f0d8', accent: '#e05a5a' },
            positive: { bg: '#1a2a1a', border: '#7ec95a', text: '#e8f0d8', accent: '#7ec95a' },
            opportunity: { bg: '#1c2714', border: '#d4a72c', text: '#e8f0d8', accent: '#d4a72c' },
          }
          const c = colors[s.type]
          return (
            <div key={i} style={{
              background: c.bg, borderRadius: 12, padding: '1.2rem 1.4rem',
              marginBottom: 8,
              border: `1px solid ${c.border}30`,
              borderLeft: `3px solid ${c.border}`,
            }}>
              <div style={{ fontSize: '0.82rem', color: c.text, lineHeight: 1.7, fontWeight: 500 }} dangerouslySetInnerHTML={{ __html: s.text }} />
            </div>
          )
        })}
      </div>

      {/* ─── EMAIL GATE ─── */}
      {!emailSubmitted ? (
        <div style={{ marginBottom: 32 }}>
          {/* Locked teaser */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 10, color: '#6a8a5a', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600 }}>
                +{tier1.totalCombos} More Combinations in Your Data
              </div>
              <div style={{ fontSize: 12, color: '#6a8a5a', marginTop: 4 }}>
                Enter your email to unlock the full breakdown
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, maxWidth: 700, margin: '0 auto' }}>
              {LOCKED_FEATURES.map(f => (
                <div key={f.title} style={{
                  background: '#1c2714', borderRadius: 12, padding: '1rem',
                  border: '1px solid rgba(255,255,255,0.06)',
                  filter: 'blur(2px)', opacity: 0.6,
                  userSelect: 'none', pointerEvents: 'none',
                }}>
                  <div style={{ fontSize: 18, marginBottom: 6, display: 'flex' }}><LockedFeatureIcon icon={f.icon} /></div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#e8f0d8', marginBottom: 4 }}>{f.title}</div>
                  <div style={{ fontSize: 10, color: '#9abf88', lineHeight: 1.5 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
          <EmailCapture onSubmit={(addr) => { setEmail(addr); setEmailSubmitted(true) }} />
        </div>
      ) : (
        <>

          {/* ═══ SECTION 1: KEY DISCOVERIES ═══ */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 9, color: '#4a6a3a', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16, textAlign: 'center' }}>
              Key Discoveries
            </div>

            {insights.improvementPercent > 5 && (
              <div style={{ textAlign: 'center', marginBottom: 16 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#7ec95a0d', border: '1px solid #7ec95a30', borderRadius: 100, padding: '6px 16px' }}>
                  <span style={{ display: 'flex', color: '#7ec95a' }}><Zap size={14} /></span>
                  <span style={{ fontSize: 11, color: '#7ec95a', fontWeight: 600 }}>
                    Potential improvement: <strong>+{insights.improvementPercent}%</strong> in expectancy by eliminating your bottom setups
                  </span>
                </div>
              </div>
            )}

            <div style={{
              display: 'grid',
              gridTemplateColumns: hasBoth ? '1fr 1fr' : '1fr',
              gap: 16,
              alignItems: 'start',
            }}>
              {insights.topProfitDriver ? (
                <ProfitDriverCard driver={insights.topProfitDriver} sign={1} />
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', background: '#1c2714', borderRadius: 16, border: '1px solid #4a6a3a' }}>
                  <div style={{ fontSize: 14, color: '#6a8a5a' }}>No positive expectancy patterns found with sufficient sample size yet.</div>
                  <div style={{ fontSize: 12, color: '#9abf88', marginTop: 8 }}>Log more trades to discover your profit drivers.</div>
                </div>
              )}
              {insights.topProfitKiller && (
                <ProfitDriverCard driver={insights.topProfitKiller} sign={-1} />
              )}
            </div>
          </div>

          {/* ═══ SECTION 2: PERFORMANCE ANALYSIS ═══ */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 9, color: '#4a6a3a', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16, textAlign: 'center' }}>
              Performance Analysis
            </div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 16,
              alignItems: 'start',
            }}>
              {/* Heatmap */}
              {heatmapData && (
                <div style={{ background: '#1c2714', borderRadius: 20, padding: '1.2rem', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#e05a5a' }} />
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#d4a72c' }} />
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#7ec95a' }} />
                    <span style={{ fontSize: 9, color: '#6a8a5a', marginLeft: 6, fontWeight: 500 }}>Win Rate — Pair × Direction</span>
                    <span style={{ marginLeft: 'auto', fontSize: 8, color: '#9abf88', fontWeight: 600, letterSpacing: '0.03em' }}>
                      {heatmapData.rows.length} × {heatmapData.cols.length} of 150+
                    </span>
                  </div>
                  <div style={{ background: '#243018', borderRadius: 8, padding: 10, minHeight: 140 }}>
                    <HeatmapGridChart data={heatmapData} valueLabel="Win Rate delta" />
                  </div>
                </div>
              )}

              {/* Day Insights */}
              {validDays.length >= 2 && (
                <div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map(day => {
                      const data = insights.dayPerformance.find(d => d.day === day)
                      if (!data || data.count < 2) return null
                      return <InsightCard key={day} day={day} data={data} allDays={insights.dayPerformance} />
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ═══ SECTION 3: FULL FEATURE COMPARISON ═══ */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ fontSize: 9, color: '#4a6a3a', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 16, textAlign: 'center' }}>
              Full Feature Comparison
            </div>
            <ComparisonTable />
          </div>

          {/* ═══ SECTION 4: CONVERSION CTA ═══ */}
          <div style={{
            textAlign: 'center', padding: '2.5rem 1.5rem',
            background: '#1c2714', borderRadius: 20,
            border: '1px solid #7ec95a20',
            marginBottom: 16,
          }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 800, color: '#e8f0d8', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
              This analysis took us 4 seconds.
            </h3>
            <p style={{ fontSize: 13, color: '#6a8a5a', marginBottom: 12, maxWidth: 480, margin: '0 auto 12px', lineHeight: 1.6 }}>
              It took you forever to find it manually. Get NOYRIS — never re-run a CSV import again.
            </p>
            <div style={{ fontSize: 11, color: '#9abf88', marginBottom: 20 }}>
              <strong style={{ color: '#7ec95a', fontSize: 18 }}>$249</strong> one-time · lifetime license · all future updates
            </div>
            <button
              className="cta-big solid"
              onClick={() => setShowPricing(true)}
              style={{ fontSize: 15, padding: '1rem 2.5rem' }}
            >
              Get NOYRIS for $249 <ArrowRight size={14} style={{ display: 'inline' }} />
            </button>
            <div style={{ marginTop: 10, fontSize: 11, color: '#6a8a5a' }}>
              <span className="btn-ghost" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer', fontSize: 11 }} onClick={onReset}>
                <ArrowLeft size={12} /> Analyze a different file
              </span>
            </div>
          </div>
        </>
      )}

      {showPricing && <PricingModal onClose={() => setShowPricing(false)} />}

    </div>
  )
}
