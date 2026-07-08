import { MUTED2, ACCENT } from '../../theme'
import { ArrowRight } from 'lucide-react'

export default function UploadPhase({
  onDrop, onSelect, loadSampleData, inputRef,
}: {
  onDrop: (e: React.DragEvent) => void
  onSelect: (e: React.ChangeEvent<HTMLInputElement>) => void
  loadSampleData: () => void
  inputRef: any
}) {
  return (
    <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
      <div
        style={{ background: 'var(--card)', borderRadius: 20, padding: '1.2rem', border: '1px solid var(--border)', cursor: 'pointer', boxShadow: '0 12px 40px rgba(0,0,0,0.06)' }}
        onDragOver={e => e.preventDefault()}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 5 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--loss)', display: 'inline-block' }} /><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--warn)', display: 'inline-block' }} /><span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--profit)', display: 'inline-block' }} /></div>
          <span style={{ fontSize: 9, color: 'var(--muted2)', fontWeight: 500, letterSpacing: 0.03 }}>Free Demo — Generate Your Report</span>
        </div>
        <div style={{ background: 'var(--card-hover)', border: '1.5px dashed var(--border2)', borderRadius: 10, padding: '2.5rem 1.4rem', textAlign: 'center', marginBottom: 12 }}>
          <div style={{ marginBottom: 8 }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--muted2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>
          <div style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500, marginBottom: 4 }}>Drop your broker CSV here</div>
          <div style={{ fontSize: 11, color: 'var(--muted2)' }}>or click to browse — MT4, TOS, IBKR, NinjaTrader, +17 brokers</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
          {['MT4/5', 'cTrader', 'ThinkorSwim', 'IBKR', 'NinjaTrader', 'Binance', 'Bybit', 'Tradovate', '+ more'].map(b => (
            <span key={b} style={{ background: 'var(--card-hover)', color: 'var(--muted2)', padding: '3px 8px', borderRadius: 4, fontSize: 10, fontFamily: 'monospace' }}>{b}</span>
          ))}
        </div>
        <input ref={inputRef} type="file" accept=".csv,.tsv,.json" onChange={onSelect} style={{ display: 'none' }} />
        <div style={{ textAlign: 'center', marginTop: 14, fontSize: 11, color: 'var(--muted)' }}>
          Your data stays in your browser. <strong>100% private.</strong>
        </div>
      </div>
      <div style={{ marginTop: 20, fontSize: 12, color: MUTED2 }}>
        No CSV handy?{' '}
        <span onClick={loadSampleData} style={{ color: ACCENT, fontWeight: 600, cursor: 'pointer', textDecoration: 'underline' }}>
          Try with sample data <ArrowRight size={12} style={{ display: 'inline', verticalAlign: 'middle' }} />
        </span>
      </div>
    </div>
  )
}
