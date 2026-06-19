import { useScrollAnimation } from '../hooks/useScrollAnimation'

const MAPPING_ROWS = [
  { field: 'Date/Time', auto: '2024-06-15 09:30:00', confidence: 98 },
  { field: 'Pair / Symbol', auto: 'EURUSD', confidence: 95 },
  { field: 'Direction', auto: 'Buy', confidence: 92 },
  { field: 'Entry Price', auto: '1.07450', confidence: 99 },
  { field: 'Exit Price', auto: '1.08120', confidence: 99 },
  { field: 'Quantity', auto: '10,000', confidence: 90 },
  { field: 'P&L', auto: '+$320.50', confidence: 97 },
]

export default function CsvImportSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="features-csv" ref={ref}>
      <div className="feature-inner reversed">
        <div className="feature-text">
          <div className="section-label">CSV import</div>
          <h2 className="section-h">Import from any <em>broker</em>. Instantly.</h2>
          <p className="section-desc">
            Smart broker auto-detection, intelligent field mapping, and
            transform rules — get your entire trade history into NOYRIS in minutes.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Supports MT4/5, ThinkorSwim, IBKR, NinjaTrader, TradeStation, Darwinex</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Auto-detects date formats, direction conventions, and locale — no manual setup</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Auto column mapping + transform rules: date formats, multipliers, regex extraction</span>
            </div>
          </div>
        </div>
        <div className="feature-visual">
          <div className="csv-mockup">
            <div className="csv-topbar">
              <div className="csv-dots">
                <span style={{ background: '#e05a5a' }} />
                <span style={{ background: '#d4a72c' }} />
                <span style={{ background: '#7ec95a' }} />
              </div>
              <span className="csv-top-label">Import Wizard</span>
            </div>

            <div className="csv-drop-zone">
              <div className="csv-drop-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6a8a5a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <div className="csv-drop-text">Drop your CSV/TSV file here</div>
              <div className="csv-drop-sub">or click to browse — supports MT4, TOS, IBKR, and more</div>
            </div>

            <div className="csv-detected">
              <span className="csv-detect-label">Auto-detected broker:</span>
              <span className="csv-detect-badge">ThinkorSwim</span>
              <span className="csv-detect-conf">99% match</span>
            </div>

            <div className="csv-preview">
              <div className="csv-preview-label">Column mapping preview</div>
              <div className="csv-table">
                <div className="csv-th">
                  <span className="csv-th-f">Trade Field</span>
                  <span className="csv-th-a">Auto-detected value</span>
                  <span className="csv-th-c">Conf.</span>
                </div>
                {MAPPING_ROWS.map((r, i) => (
                  <div className="csv-tr" key={i}>
                    <span className="csv-td-f">{r.field}</span>
                    <span className="csv-td-a">{r.auto}</span>
                    <span className="csv-td-c">
                      <span className={`csv-conf-dot ${r.confidence >= 95 ? 'high' : r.confidence >= 85 ? 'mid' : 'low'}`} />
                      {r.confidence}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
