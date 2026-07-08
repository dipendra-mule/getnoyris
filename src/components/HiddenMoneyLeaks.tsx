import { DollarSign, EyeOff, LogOut } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useThemeColors } from '../theme'

type Metric = {
  value: string
  label: string
  color: string
  barPct: number
}

const leaks: { icon: React.ReactNode; title: string; metrics: Metric[]; desc: string }[] = [
  {
    icon: <DollarSign size={20} />,
    title: 'The Commission Drain',
    metrics: [
      { value: '47%', label: 'trades on low-WR setups', color: '#e05a5a', barPct: 47 },
    ],
    desc: "You're paying $34 per trade to lose money on setups you shouldn't be trading.",
  },
  {
    icon: <EyeOff size={20} />,
    title: 'The Session Blindspot',
    metrics: [
      { value: '41%', label: 'NY breakouts WR', color: '#e05a5a', barPct: 41 },
      { value: '78%', label: 'London trend WR', color: '#7ec95a', barPct: 78 },
    ],
    desc: 'You trade your worst setup 3x more often than your best one. And you never noticed.',
  },
  {
    icon: <LogOut size={20} />,
    title: 'The Exit Leak',
    metrics: [
      { value: '+0.8R', label: 'Avg winner', color: '#7ec95a', barPct: 80 },
      { value: '-1.2R', label: 'Avg loser', color: '#e05a5a', barPct: 60 },
    ],
    desc: "You cut winners short 60% of the time. That's 2.1R of potential profit lost per trade.",
  },
]

export default function HiddenMoneyLeaks() {
  const ref = useScrollAnimation()
  const C = useThemeColors()

  return (
    <section className="leaks-section fade-in" id="money-leaks" ref={ref} aria-label="Hidden Money Leaks">
      <div className="leaks-inner">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="section-label" style={{ color: C.DARK_ACCENT2 }}>Hidden Money Leaks</div>
          <h2 className="section-h" style={{ color: C.DARK_TXT }}>
            Your biggest losses aren't the ones you <em>see</em>.
          </h2>
          <p className="section-desc" style={{ color: C.DARK_STAT, margin: '0.5rem auto 0', maxWidth: 500 }}>
            Spreadsheets don't expose blind spots. NOYRIS does. These are the silent 
            drains hiding in every trader's data.
          </p>
        </div>
        <div className="leaks-grid">
          {leaks.map((l) => (
            <div className="leak-card" key={l.title}>
              <div className="leak-icon-wrap">{l.icon}</div>
              <div className="leak-metrics">
                {l.metrics.map((m) => (
                  <div className="leak-metric" key={m.label}>
                    <span className="leak-metric-value" style={{ color: m.color }}>{m.value}</span>
                    <span className="leak-metric-label">{m.label}</span>
                    <div className="leak-bar-track">
                      <div className="leak-bar-fill" style={{ width: `${m.barPct}%`, background: m.color }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="leak-title">{l.title}</div>
              <div className="leak-desc">{l.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
