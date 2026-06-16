import { useScrollAnimation } from '../hooks/useScrollAnimation'

const steps = [
  {
    num: '01',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
      </svg>
    ),
    title: 'Log your trades',
    desc: 'Structured 3-phase entry: plan your setup, log the execution, review the outcome. Every detail captured, nothing left to guesswork.',
  },
  {
    num: '02',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    title: 'Analyze everything',
    desc: '14 chart types, 20+ metrics, and a configurable dashboard. See your equity curve, R distribution, session heatmaps, and more.',
  },
  {
    num: '03',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
      </svg>
    ),
    title: 'Discover your edge',
    desc: 'The Edge Discovery engine automatically surfaces what works and what doesn\'t — by pair, strategy, session, and more. Statistical proof, not opinions.',
  },
]

export default function HowItWorks() {
  const ref = useScrollAnimation()

  return (
    <section className="section fade-in" id="how-it-works" ref={ref}>
      <div className="section-label">How NOYRIS works</div>
      <h2 className="section-h">Three steps to trading <em>clarity</em>.</h2>
      <div className="how-grid">
        {steps.map((s) => (
          <div className="how-step" key={s.num}>
            <div className="how-icon">{s.icon}</div>
            <div className="how-step-num">{s.num}</div>
            <div className="how-step-title">{s.title}</div>
            <div className="how-step-desc">{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
