import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { DARK_TXT, DARK_ACCENT2, DARK_STAT } from '../theme'

const leaks = [
  {
    icon: '💸',
    title: 'The Commission Drain',
    stat: '47% of your trades are on <40% WR setups',
    desc: "You're paying $34 per trade to lose money on setups you shouldn't be trading.",
  },
  {
    icon: '🕳️',
    title: 'The Session Blindspot',
    stat: 'NY breakouts: 41% WR · London trend: 78% WR',
    desc: 'You trade your worst setup 3x more often than your best one. And you never noticed.',
  },
  {
    icon: '📉',
    title: 'The Exit Leak',
    stat: 'Avg winner: +0.8R · Avg loser: -1.2R',
    desc: "You cut winners short 60% of the time. That's 2.1R of potential profit lost per trade.",
  },
]

export default function HiddenMoneyLeaks() {
  const ref = useScrollAnimation()

  return (
    <section className="leaks-section fade-in" id="money-leaks" ref={ref} aria-label="Hidden Money Leaks">
      <div className="leaks-inner">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="section-label" style={{ color: DARK_ACCENT2 }}>Hidden Money Leaks</div>
          <h2 className="section-h" style={{ color: DARK_TXT }}>
            Your biggest losses aren't the ones you <em>see</em>.
          </h2>
          <p className="section-desc" style={{ color: DARK_STAT, margin: '0.5rem auto 0', maxWidth: 500 }}>
            Spreadsheets don't expose blind spots. NOYRIS does. These are the silent 
            drains hiding in every trader's data.
          </p>
        </div>
        <div className="leaks-grid">
          {leaks.map((l) => (
            <div className="leak-card" key={l.title}>
              <div className="leak-icon">{l.icon}</div>
              <div className="leak-title">{l.title}</div>
              <div className="leak-stat">{l.stat}</div>
              <div className="leak-desc">{l.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
