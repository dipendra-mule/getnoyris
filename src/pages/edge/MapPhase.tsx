import type { BrokerDetectResult } from '../../lib/brokerDetect'
import { OUR_FIELDS } from '../../lib/csvParser'
import { BrokerBadge } from './EdgeShared'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function MapPhase({
  detection, headers, parsedRows, colMap, setColMap, onBack, onRun,
}: {
  detection: BrokerDetectResult | null
  headers: string[]
  parsedRows: Record<string, string>[]
  colMap: Record<string, string>
  setColMap: (m: Record<string, string>) => void
  onBack: () => void
  onRun: () => void
}) {
  return (
    <div style={{ maxWidth: 640, margin: '0 auto' }}>
      {detection && <BrokerBadge result={detection} />}
      <div style={{ marginTop: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: '#6a8a5a', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>Preview ({parsedRows.length} rows)</div>
        <div style={{ overflowX: 'auto', background: '#1c2714', borderRadius: 10, border: '1px solid #4a6a3a' }}>
          <table style={{ width: '100%', fontSize: 10, borderCollapse: 'collapse', fontFamily: 'monospace' }}>
            <thead>
              <tr style={{ background: '#243018' }}>
                {headers.slice(0, 6).map(h => <th key={h} style={{ padding: '6px 8px', textAlign: 'left', color: '#6a8a5a', fontWeight: 600, whiteSpace: 'nowrap', borderBottom: '1px solid #4a6a3a' }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {parsedRows.slice(0, 5).map((row, i) => (
                <tr key={i} style={{ borderBottom: '1px solid #4a6a3a' }}>
                  {headers.slice(0, 6).map(h => <td key={h} style={{ padding: '5px 8px', color: '#e8f0d8', whiteSpace: 'nowrap', maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis' }}>{row[h] || ''}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div style={{ background: '#1c2714', borderRadius: 12, padding: 16, border: '1px solid #4a6a3a' }}>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, color: '#e8f0d8' }}>Map Columns</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
          {OUR_FIELDS.map(f => (
            <div key={f.key} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#6a8a5a', width: 100, flexShrink: 0 }}>
                {f.label}{f.required && <span style={{ color: '#e05a5a' }}>*</span>}
              </div>
              <select
                value={colMap[f.key] || ''}
                onChange={e => setColMap({ ...colMap, [f.key]: e.target.value })}
                style={{ flex: 1, padding: '5px 8px', background: '#243018', border: `1px solid ${colMap[f.key] ? '#7ec95a60' : '#4a6a3a'}`, borderRadius: 6, color: '#e8f0d8', fontSize: 11, outline: 'none', fontFamily: 'inherit' }}
              >
                <option value="">— Skip —</option>
                {headers.map(h => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 20 }}>
        <button className="btn-ghost" onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}><ArrowLeft size={14} /> Back</button>
        <button className="btn-solid" onClick={onRun} style={{ fontSize: 13, padding: '0.6rem 2rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          Generate My Report <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
