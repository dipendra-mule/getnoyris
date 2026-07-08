import { FileText, ClipboardList, Image, Save } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const exportOptions = [
  { format: 'CSV Export', desc: 'All trades with custom fields, formulas resolved', icon: <FileText size={18} /> },
  { format: 'PDF Report', desc: 'Professional performance report with charts', icon: <ClipboardList size={18} /> },
  { format: 'Chart Screenshot', desc: 'Export any chart as PNG/SVG', icon: <Image size={18} /> },
  { format: 'Data Snapshot', desc: 'JSON export for backup or external analysis', icon: <Save size={18} /> },
]

export default function ExportSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="features-export" ref={ref}>
      <div className="feature-inner reversed">
        <div className="feature-visual">
          <div className="h-card" style={{ width: '100%', maxWidth: 440 }}>
            <div className="hc-topbar" style={{ marginBottom: '0.75rem' }}>
              <div className="hc-dot" style={{ background: '#e05a5a' }} />
              <div className="hc-dot" style={{ background: '#d4a72c' }} />
              <div className="hc-dot" style={{ background: '#7ec95a' }} />
              <span className="hc-label">Export</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
              {exportOptions.map((opt) => (
                <div key={opt.format} style={{
                  display: 'flex', alignItems: 'center', gap: '0.625rem',
                  padding: '0.6rem 0.7rem', borderRadius: '0.5rem',
                  cursor: 'pointer', transition: 'background 0.15s',
                }}
                  className="export-row"
                >
                  <span style={{ fontSize: '1.1rem' }}>{opt.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.72rem', color: '#e8f0d8', fontWeight: 700, letterSpacing: '0.12em' }}>{opt.format}</div>
                    <div style={{ fontSize: '0.62rem', color: '#6a8a5a' }}>{opt.desc}</div>
                  </div>
                  <span style={{ fontSize: '0.65rem', color: '#7ec95a' }}>Export →</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Export & reporting</div>
          <h2 className="section-h">Your data, your <em>format</em>.</h2>
          <p className="section-desc">
            Export trades, reports, and charts in the format you need. Share 
            performance reviews with your mentor or community — or keep a 
            local backup of everything.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">CSV export with all custom fields and formula values resolved</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">PDF performance reports ready for review sessions</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">PNG/SVG chart exports for presentations and social</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
