import { useScrollAnimation } from '../hooks/useScrollAnimation'

const phases = [
  { num: '1', title: 'Setup Plan', desc: 'Strategy, market, direction, SL/TP, risk %, setup quality, pre-trade checklist.' },
  { num: '2', title: 'Entry Log', desc: 'Entry price, position size, emotion state, tags, and custom field values.' },
  { num: '3', title: 'Post Review', desc: 'Exit price, P&L, R multiple, mistakes, discipline score, notes & screenshot.' },
]

export default function TradeLoggingSection() {
  const ref = useScrollAnimation()

  return (
    <section className="feature-section fade-in" id="features-logging" ref={ref}>
      <div className="feature-inner">
        <div className="feature-visual">
          <div style={{ width: '100%', maxWidth: 500 }}>
            <div className="timeline">
              {phases.map((p) => (
                <div className="tl-phase" key={p.num}>
                  <div className="tl-num">{p.num}</div>
                  <div className="tl-title">{p.title}</div>
                  <div className="tl-desc">{p.desc}</div>
                </div>
              ))}
            </div>
            <div style={{
              background: '#f0ece4',
              borderRadius: 12,
              border: '1px solid rgba(0,0,0,0.06)',
              padding: '0.875rem',
              marginTop: '1rem',
            }}>
              <div style={{ fontSize: '0.5625rem', color: '#888', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.625rem' }}>Quick entry form</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.375rem', marginBottom: '0.5rem' }}>
                <div style={{ background: '#fff', borderRadius: '0.25rem', padding: '0.3rem 0.5rem', fontSize: '0.6875rem', color: '#555' }}>EURUSD</div>
                <div style={{ background: '#fff', borderRadius: '0.25rem', padding: '0.3rem 0.5rem', fontSize: '0.6875rem', color: '#555' }}>Long</div>
                <div style={{ background: '#fff', borderRadius: '0.25rem', padding: '0.3rem 0.5rem', fontSize: '0.6875rem', color: '#555' }}>1.0850 entry</div>
                <div style={{ background: '#fff', borderRadius: '0.25rem', padding: '0.3rem 0.5rem', fontSize: '0.6875rem', color: '#555' }}>0.5% risk</div>
              </div>
              <div style={{ display: 'flex', gap: '0.25rem' }}>
                <span style={{ background: '#4a5c1e', color: '#fff', borderRadius: 100, padding: '0.25rem 0.625rem', fontSize: '0.82rem', fontWeight: 600 }}>+ Add Trade</span>
              </div>
            </div>
          </div>
        </div>
        <div className="feature-text">
          <div className="section-label">Trade entry</div>
          <h2 className="section-h">3-phase <em>structured</em> logging.</h2>
          <p className="section-desc">
            Plan before you enter. Log at execution. Review after exit. 
            Every phase captures the data that matters — not just the P&L.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Auto-calculates P&L and R multiples in real time</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Strategy-specific checklists ensure you don't skip steps</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Custom fields render inline in the matching phase</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Pre and post-trade emotion tracking builds self-awareness</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">High-risk & position size alerts fire during entry before you confirm the trade</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Trading plan generation from logged data — see what to trade and what to avoid</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
