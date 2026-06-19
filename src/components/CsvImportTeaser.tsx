import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function CsvImportTeaser() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="csv-teaser" ref={ref}>
      <div className="feature-inner">
        <div className="feature-visual">
          <div className="csv-mockup" style={{ maxWidth: 420 }}>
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
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6a8a5a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
              </div>
              <div className="csv-drop-text">Drop your CSV/TSV file here</div>
              <div className="csv-drop-sub">Supports MT4, TOS, IBKR, NinjaTrader, and more</div>
            </div>
            <div className="csv-detected">
              <span className="csv-detect-label">Auto-detected broker:</span>
              <span className="csv-detect-badge">ThinkorSwim</span>
              <span className="csv-detect-conf">99% match</span>
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Import existing trades</div>
          <h2 className="section-h">Don't lose your history. Import from any <em>broker</em>.</h2>
          <p className="section-desc">
            You've already got hundreds of trades in broker exports, CSV files, or 
            spreadsheets. NOYRIS auto-detects your broker, maps every column, and 
            imports your entire history in 30 seconds.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Auto-detects MT4/5, ThinkorSwim, IBKR, NinjaTrader, TradeStation, Darwinex</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Smart column mapping — date formats, direction conventions, locale — all handled</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
