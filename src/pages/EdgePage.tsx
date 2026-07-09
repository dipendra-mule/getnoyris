import { useState, useRef, useMemo, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { parseCSV, parseJSON, OUR_FIELDS, convertRowsToTradesWithMapping } from '../lib/csvParser'
import { detectBroker } from '../lib/brokerDetect'
import {
  runEdgeAnalysis, buildGenericMatrix,
  computeReportInsights,
} from '../lib/edgeEngine'
import { canRunEdgeAnalysis, recordEdgeAnalysis, getRemainingAnalyses, getResetTime, MAX_ANALYSES } from '../lib/rateLimit'
import type { BrokerDetectResult } from '../lib/brokerDetect'
import type { Trade, EdgeAnalysisResult } from '../lib/edgeEngine'

import SEO from '../seo/SEO'
import { useThemeColors } from '../theme'
import { STEPS, SAMPLE_TRADES } from './edge/EdgeShared'
import UploadPhase from './edge/UploadPhase'
import MapPhase from './edge/MapPhase'
import ResultsPhase from './edge/ResultsPhase'
import ErrorPhase from './edge/ErrorPhase'

type Phase = 'upload' | 'map' | 'results' | 'error'

export default function EdgePage() {
  const C = useThemeColors()
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)
  const [phase, setPhase] = useState<Phase>('upload')
  const [headers, setHeaders] = useState<string[]>([])
  const [parsedRows, setParsedRows] = useState<Record<string, string>[]>([])
  const [detection, setDetection] = useState<BrokerDetectResult | null>(null)
  const [colMap, setColMap] = useState<Record<string, string>>({})
  const [trades, setTrades] = useState<Trade[]>([])
  const [result, setResult] = useState<EdgeAnalysisResult | null>(null)
  const [error, setError] = useState('')
  const [fileName, setFileName] = useState('')
  const [remaining, setRemaining] = useState(() => getRemainingAnalyses())
  const [showLimitModal, setShowLimitModal] = useState(false)
  const [resetTime, setResetTime] = useState<Date | null>(null)

  const refreshRemaining = useCallback(() => {
    setRemaining(getRemainingAnalyses())
    setResetTime(getResetTime())
  }, [])

  useEffect(() => { refreshRemaining() }, [refreshRemaining])

  const insights = useMemo(() => {
    if (!result || trades.length === 0) return null
    return computeReportInsights(trades, result)
  }, [result, trades])

  const dimensionCount = useMemo(() => {
    if (!result) return 0
    const keys = new Set<string>()
    for (const e of result.topEdges) for (const k of Object.keys(e.dimensions)) keys.add(k)
    for (const e of result.bottomEdges) for (const k of Object.keys(e.dimensions)) keys.add(k)
    return keys.size || 0
  }, [result])

  const heatmapData = useMemo(() => {
    if (!result || trades.length === 0) return null
    const cells = buildGenericMatrix(trades, 'pair', 'direction', 'winRate')
    const rows = [...new Set(cells.map(c => c.row))]
    const cols = [...new Set(cells.map(c => c.col))]
    if (rows.length === 0 || cols.length === 0) return null
    const maxAbs = Math.max(...cells.map(c => Math.abs(c.value - 50)), 1)
    return { rows, cols, cells: cells.map(c => ({ row: c.row, col: c.col, value: c.winRate - 50, count: c.count, winRate: c.winRate, totalR: c.totalR })), maxAbs }
  }, [result, trades])

  const heatmapData2 = useMemo(() => {
    if (!result || trades.length === 0) return null
    const cells = buildGenericMatrix(trades, 'session', 'pair', 'winRate')
    const rows = [...new Set(cells.map(c => c.row))]
    const cols = [...new Set(cells.map(c => c.col))]
    if (rows.length === 0 || cols.length === 0) return null
    const maxAbs = Math.max(...cells.map(c => Math.abs(c.value - 50)), 1)
    return { rows, cols, cells: cells.map(c => ({ row: c.row, col: c.col, value: c.winRate - 50, count: c.count, winRate: c.winRate, totalR: c.totalR })), maxAbs }
  }, [result, trades])

  function handleFile(file: File) {
    if (!file.name.match(/\.(csv|tsv|json)$/i)) {
      setError('Please select a CSV, TSV, or JSON file'); setPhase('error'); return
    }
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const text = reader.result as string
        const { headers: h, rows: r } = file.name.endsWith('.json')
          ? parseJSON(text)
          : parseCSV(text, 'auto')
        if (!h.length) throw new Error('No data found in file')
        setHeaders(h)
        setParsedRows(r)
        const det = detectBroker(h, r.slice(0, 10))
        setDetection(det)
        const initialMap: Record<string, string> = {}
        for (const field of OUR_FIELDS) {
          const csvCol = det.map[field.key as keyof typeof det.map]
          if (csvCol && h.includes(csvCol)) initialMap[field.key] = csvCol
        }
        setColMap(initialMap)
        setPhase('map')
      } catch (e: any) {
        setError(e.message || 'Failed to parse file'); setPhase('error')
      }
    }
    reader.onerror = () => { setError('Failed to read file'); setPhase('error') }
    reader.readAsText(file)
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  function handleSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  function runAnalysisWith(tradeData: { date: string; pair: string; direction: 'Long' | 'Short'; pnl: number; strategy?: string; session?: string }[], label: string) {
    if (!canRunEdgeAnalysis()) {
      refreshRemaining()
      setShowLimitModal(true)
      return
    }
    try {
      const withIds: Trade[] = tradeData.map((t, i) => ({ ...t, id: i + 1, resultR: t.pnl }))
      const analysis = runEdgeAnalysis(withIds)
      recordEdgeAnalysis()
      refreshRemaining()
      setTrades(withIds)
      setResult(analysis)
      setFileName(label)
      setPhase('results')
    } catch (e: any) {
      setError(e.message || 'Analysis failed'); setPhase('error')
    }
  }

  function runAnalysis() {
    if (!detection || !parsedRows.length) return
    const required = ['datetime', 'symbol', 'pnl']
    const missing = required.filter(k => !colMap[k])
    if (missing.length) {
      setError('Please map all required fields: ' + missing.map(k => OUR_FIELDS.find(f => f.key === k)?.label || k).join(', '))
      setPhase('error'); return
    }
    try {
      const mapped = convertRowsToTradesWithMapping(parsedRows, colMap, detection)
      if (mapped.length < 3) throw new Error('Need at least 3 trades with valid P&L data')
      runAnalysisWith(mapped.map(t => ({ date: t.date, pair: t.pair, direction: t.direction, pnl: t.pnl, strategy: t.strategy, session: t.session })), fileName)
    } catch (e: any) {
      setError(e.message || 'Analysis failed'); setPhase('error')
    }
  }

  function loadSampleData() {
    setPhase('upload')
    setTimeout(() => {
      runAnalysisWith(SAMPLE_TRADES, 'Sample Data (35 trades)')
    }, 50)
  }

  function reset() {
    setPhase('upload')
    setHeaders([])
    setParsedRows([])
    setDetection(null)
    setColMap({})
    setTrades([])
    setResult(null)
    setError('')
    setFileName('')
  }

  const stepIdx = phase === 'upload' ? 0 : phase === 'map' ? 1 : phase === 'results' ? 2 : 0

  return (
    <div className="edge-page" style={{ background: C.BG, minHeight: '100vh' }}>
      <SEO
        title="Edge Discovery Engine"
        description="Upload your broker CSV and discover your winning and losing trading patterns — powered by the same statistical engine as the desktop app."
        canonical="https://noyris.app/edge"
        keywords="edge discovery, trading patterns, trade analysis, CSV trade import, statistical edge, trade performance analysis"
        jsonLd={{
          '@type': 'WebPage',
          '@id': 'https://noyris.app/edge',
          name: 'Edge Discovery Engine — NOYRIS',
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
              { '@type': 'ListItem', position: 2, name: 'Edge Discovery', item: 'https://noyris.app/edge' },
            ],
          },
        }}
      />
      <style>{`
        .edge-page{--card:#d0e0c0;--card-hover:#c0d4a8;--border:rgba(74,92,30,0.18);--border2:rgba(74,92,30,0.3);}
        @media(max-width:900px){
          .edge-page .edge-header{padding:1.5rem 1.5rem 0!important;}
          .edge-page .edge-main{padding:0 1.5rem 1.5rem!important;}
        }
        @media(max-width:600px){
          .edge-page .edge-header{padding:1rem 1rem 0!important;}
          .edge-page .edge-main{padding:0 1rem 1rem!important;}
          .edge-page .edge-header h1{font-size:22px!important;}
          .edge-page .edge-header>p{font-size:12px!important;}
          .edge-page [style*="repeat(4, 1fr)"],.edge-page [style*="grid-template-columns: repeat(4, 1fr)"]{grid-template-columns:repeat(2,1fr)!important;}
          .edge-page [style*="grid-template-columns: repeat(2, 1fr)"]{grid-template-columns:1fr!important;}
          .edge-page .edge-step-row{flex-wrap:wrap!important;gap:8px!important;justify-content:center!important;}
          .edge-page .edge-step-row>div{font-size:11px!important;}
        }
        @media(max-width:480px){
          .edge-page .edge-header{padding:0.8rem 0.8rem 0!important;}
          .edge-page .edge-main{padding:0 0.8rem 0.8rem!important;}
          .edge-page .edge-header h1{font-size:18px!important;}
          .edge-page .edge-header>p{font-size:11px!important;}
          .edge-page [style*="repeat(4, 1fr)"],.edge-page [style*="grid-template-columns: repeat(4, 1fr)"]{grid-template-columns:1fr!important;gap:6px!important;}
          .edge-page .edge-result-card{padding:1.2rem 0.8rem!important;}
          .edge-page .edge-result-card>div>div{font-size:10px!important;}
          .edge-page .edge-insight-card{min-width:0!important;padding:0.8rem!important;}
          .edge-page .edge-locked-grid{grid-template-columns:1fr!important;}
          .edge-page .edge-insight-cards{flex-direction:column!important;}
          .edge-page .edge-insight-card{min-width:0!important;width:100%!important;}
          .edge-page .edge-gauge-row{flex-direction:column!important;gap:16px!important;}
          .edge-page .edge-gauge-row>div>svg{width:100px!important;height:100px!important;}
          .edge-page .edge-gauge-row>div>div{font-size:20px!important;}
          .edge-page .edge-heatmap-wrap{max-width:100%!important;padding:0.6rem!important;}
        }
      `}</style>
      <div className="edge-header" style={{ maxWidth: 960, margin: '0 auto', padding: '1.5rem 1.5rem 0', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 8 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={C.ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: C.TXT, margin: 0 }}>Edge Discovery Engine</h1>
        </div>
          <p style={{ fontSize: 14, color: C.MUTED2, lineHeight: 1.6, maxWidth: 560, margin: '0 auto' }}>
          Upload your broker CSV and discover your winning and losing trading patterns — powered by the same statistical engine as the desktop app.
        </p>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 12, marginBottom: 4 }}>
          <span style={{
            fontSize: 12, fontWeight: 600, color: remaining > 0 ? C.ACCENT : C.LOSS,
            background: remaining > 0 ? `${C.ACCENT}12` : `${C.LOSS}12`,
            padding: '0.25rem 0.75rem', borderRadius: 100, letterSpacing: '0.03em',
          }}>
            {remaining > 0 ? `${remaining} of ${MAX_ANALYSES} free analyses remaining today` : 'Daily limit reached'}
          </span>
        </div>
        <div className="edge-step-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginTop: 24, marginBottom: 24 }}>
          {STEPS.map((s, i) => (
            <div key={s.num} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, fontFamily: 'monospace',
                  background: i <= stepIdx ? C.ACCENT : C.INP_BG,
                  color: i <= stepIdx ? '#fff' : C.MUTED,
                  border: i <= stepIdx ? 'none' : `1px solid ${C.BORDER2}`,
                }}>{s.num}</div>
                <span style={{ fontSize: 11, fontWeight: i <= stepIdx ? 600 : 400, color: i <= stepIdx ? C.TXT : C.MUTED }}>{s.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ width: 40, height: 1, background: i < stepIdx ? C.ACCENT : C.BORDER2, margin: '0 8px' }} />
              )}
            </div>
          ))}
        </div>
      </div>

      <main className="edge-main" style={{ maxWidth: 960, margin: '0 auto', padding: '0 1.5rem 2rem' }}>
        {phase === 'upload' && (
          <UploadPhase
            inputRef={inputRef}
            onDrop={handleDrop}
            onSelect={handleSelect}
            loadSampleData={loadSampleData}
          />
        )}
        {phase === 'map' && (
          <MapPhase
            detection={detection}
            headers={headers}
            parsedRows={parsedRows}
            colMap={colMap}
            setColMap={setColMap}
            onBack={reset}
            onRun={runAnalysis}
          />
        )}
        {phase === 'results' && result && insights && (
          <ResultsPhase
            result={result}
            trades={trades}
            fileName={fileName}
            detection={detection}
            insights={insights}
            dimensionCount={dimensionCount}
            heatmapData={heatmapData}
            heatmapData2={heatmapData2}
            onReset={reset}
          />
        )}
        {phase === 'error' && (
          <ErrorPhase error={error} onRetry={reset} />
        )}
    </main>

      {/* Rate Limit Modal */}
      {showLimitModal && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)',
        }} onClick={() => setShowLimitModal(false)}>
          <div style={{
            background: C.CARD, borderRadius: 20, padding: '2.5rem',
            maxWidth: 440, width: '90%', textAlign: 'center',
            border: `1px solid ${C.BORDER2}`,
            boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%', margin: '0 auto 16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: `${C.LOSS}15`, border: `2px solid ${C.LOSS}30`,
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={C.LOSS} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: C.TXT, marginBottom: 8 }}>
              Daily limit reached
            </h3>
            <p style={{ fontSize: 14, color: C.MUTED2, lineHeight: 1.6, marginBottom: 8 }}>
              You've used all {MAX_ANALYSES} free Edge Discovery analyses today.
              {resetTime && (
                <> Resets {resetTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.</>
              )}
            </p>
            <p style={{ fontSize: 13, color: C.MUTED2, lineHeight: 1.6, marginBottom: 20 }}>
              Get NOYRIS for unlimited Edge Discovery, 14 chart types, Risk Governor, and more.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                onClick={() => { setShowLimitModal(false); navigate('/pricing') }}
                style={{
                  width: '100%', fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700,
                  color: '#1c2714', background: 'linear-gradient(135deg, #9cc06a, #b8d888)',
                  border: 'none', padding: '0.85rem', borderRadius: 100, cursor: 'pointer',
                  letterSpacing: '0.02em',
                }}
              >
                Get NOYRIS — $249
              </button>
              <button
                onClick={() => setShowLimitModal(false)}
                style={{
                  width: '100%', fontSize: 13, fontWeight: 500,
                  color: C.MUTED2, background: 'transparent',
                  border: `1px solid ${C.BORDER2}`, padding: '0.7rem', borderRadius: 100,
                  cursor: 'pointer',
                }}
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
