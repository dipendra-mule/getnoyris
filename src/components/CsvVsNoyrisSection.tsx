import { Check, X, ArrowRight, ChevronUp, ChevronDown } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { ACCENT, LOSS, PROFIT, WARN, CARD, BORDER, DARK_BG, DARK_CARD, DARK_TXT, DARK_MUTED, DARK_ACCENT, DARK_STAT } from '../theme'

const trades = [
  { date: '2025-03-12', sym: 'EURUSD', dir: 'Long', entry: 1.0832, exit: 1.0878, pnl: '+46', wr: true },
  { date: '2025-03-12', sym: 'GBPJPY', dir: 'Short', entry: 186.45, exit: 187.02, pnl: '-57', wr: false },
  { date: '2025-03-13', sym: 'XAUUSD', dir: 'Long', entry: 2150.0, exit: 2168.3, pnl: '+183', wr: true },
  { date: '2025-03-13', sym: 'USDCAD', dir: 'Short', entry: 1.3521, exit: 1.3488, pnl: '+33', wr: true },
  { date: '2025-03-14', sym: 'ETHUSD', dir: 'Long', entry: 3210, exit: 3185, pnl: '-25', wr: false },
  { date: '2025-03-14', sym: 'AAPL', dir: 'Long', entry: 172.3, exit: 174.1, pnl: '+18', wr: true },
]

export default function CsvVsNoyrisSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="csv-vs-noyris" ref={ref}>
      <div className="feature-inner" style={{ gridTemplateColumns: '1fr', textAlign: 'center', maxWidth: 840 }}>
        <div style={{ marginBottom: '0.5rem' }}>
          <div className="section-label">Stop using spreadsheets</div>
          <h2 className="section-h">You're running a trading business on a tool built for <em>bookkeeping</em>.</h2>
          <p className="section-desc" style={{ margin: '0.5rem auto 0', maxWidth: 550 }}>
            If your trading journal lives in Excel, you're missing the insights that turn average traders into profitable ones.
          </p>
        </div>

        <div className="cmp-grid" style={{
          display: 'grid', gridTemplateColumns: '1fr 32px 1fr', gap: '1rem',
          alignItems: 'center', marginTop: '0.5rem',
        }}>
          {/* ── Spreadsheet ── */}
          <div style={{
            background: CARD, borderRadius: 12, padding: '1rem',
            border: `1px solid ${BORDER}`, textAlign: 'left',
          }}>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, color: LOSS, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
              <X size={14} style={{ verticalAlign: 'middle', marginRight: 2 }} /> Your Spreadsheet
            </div>
            <div style={{ display: 'flex', gap: 4, marginBottom: 8, alignItems: 'center' }}>
              <div style={{ flex: 1, background: '#fff', border: '1px solid #ddd', borderRadius: 4, padding: '4px 8px', fontSize: '0.55rem', color: '#999', fontFamily: 'monospace' }}>
                =IF(F2&gt;0,"Profit","Loss")
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '2px', fontSize: '0.5rem', fontFamily: 'monospace', fontWeight: 600, color: '#999', marginBottom: 2, padding: '0 4px' }}>
              <span>Date</span><span>Sym</span><span>Dir</span><span>Entry</span><span>Exit</span><span style={{ textAlign: 'right' }}>P&amp;L</span>
            </div>
            {trades.map((t, i) => (
              <div key={i} style={{
                display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '2px',
                padding: '5px 4px', borderRadius: 4, fontSize: '0.55rem', fontFamily: 'monospace',
                background: i % 2 === 0 ? 'rgba(0,0,0,0.02)' : 'transparent',
                alignItems: 'center',
              }}>
                <span style={{ color: '#888' }}>{t.date.slice(5)}</span>
                <span style={{ color: '#555', fontWeight: 600 }}>{t.sym}</span>
                <span style={{ color: t.dir === 'Long' ? PROFIT : LOSS, display: 'inline-flex', alignItems: 'center' }}>{t.dir === 'Long' ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</span>
                <span style={{ color: '#777' }}>{t.entry.toFixed(t.entry < 100 ? 4 : 1)}</span>
                <span style={{ color: '#777' }}>{t.exit.toFixed(t.exit < 100 ? 4 : 1)}</span>
                <span style={{ textAlign: 'right', fontWeight: 700, color: t.wr ? PROFIT : LOSS }}>{t.pnl}</span>
              </div>
            ))}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: '2px',
              padding: '5px 4px', borderRadius: 4, fontSize: '0.55rem', fontFamily: 'monospace',
              borderTop: '1px solid #ddd', marginTop: 4, color: '#888',
            }}>
              <span style={{ gridColumn: 'span 5', textAlign: 'right', fontWeight: 600 }}>SUM:</span>
              <span style={{ textAlign: 'right', fontWeight: 700, color: PROFIT }}>+$198</span>
            </div>
            <div style={{ fontSize: '0.6rem', color: LOSS, marginTop: '0.5rem', padding: '6px 8px', background: 'rgba(224,90,90,0.08)', borderRadius: 6, textAlign: 'center' }}>
              Manual formulas. No edge detection. No alerts.
            </div>
          </div>

          <div style={{ fontSize: '1.3rem', color: ACCENT, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><ArrowRight size={20} /></div>

          {/* ── NOYRIS ── */}
          <div style={{
            background: DARK_BG, borderRadius: 12, padding: '1rem',
            textAlign: 'left',
          }}>
            <div style={{ fontSize: '0.6rem', fontWeight: 700, color: PROFIT, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
              <Check size={14} style={{ verticalAlign: 'middle', marginRight: 2 }} /> What NOYRIS Found
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', gap: 5 }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: LOSS }} />
                <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: WARN }} />
                <span style={{ width: 7, height: 7, borderRadius: '50%', display: 'inline-block', background: PROFIT }} />
              </div>
              <span style={{ fontSize: '0.55rem', color: DARK_MUTED, fontWeight: 500 }}>Edge Discovery Engine</span>
            </div>
            <div style={{
              background: DARK_CARD, borderRadius: 8, padding: '0.85rem',
              marginBottom: '0.5rem',
            }}>
              <div style={{ fontSize: '0.68rem', color: DARK_TXT, lineHeight: 1.7 }}>
                Your <strong style={{ color: LOSS }}>GBPJPY scalps</strong> during NY AM session have cost you{' '}
                <strong style={{ color: LOSS }}>$2,340</strong> over 23 trades. Your{' '}
                <strong style={{ color: PROFIT }}>London Tuesday trend trades</strong> made you{' '}
                <strong style={{ color: PROFIT }}>$4,890</strong> over 31 trades.
              </div>
            </div>
            <div style={{
              background: DARK_CARD, borderRadius: 8, padding: '0.85rem',
              borderLeft: `3px solid ${WARN}`,
            }}>
              <div style={{ fontSize: '0.68rem', color: DARK_TXT, lineHeight: 1.7 }}>
                If you cut the first and traded more of the second, you'd be sitting on{' '}
                <strong style={{ color: PROFIT }}>$7,230</strong> more than you are today.
              </div>
              <div style={{
                marginTop: '0.5rem', paddingTop: '0.5rem',
                borderTop: `1px solid ${DARK_MUTED}33`,
                fontSize: '0.55rem', color: DARK_STAT, fontStyle: 'italic',
              }}>
                Edge: Trend Follow · London · Tuesday · 78% WR · +2.1R expectancy
              </div>
            </div>
          </div>
        </div>

        <button
          className="cta-big"
          style={{ marginTop: '0.5rem' }}
          onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
        >
          Stop spreadsheet trading —
        </button>
      </div>
    </section>
  )
}
