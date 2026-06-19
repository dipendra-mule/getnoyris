import { Lock, Zap, Wrench } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const reasons = [
  {
    icon: <Lock size={18} />,
    title: '100% Offline & Private',
    desc: 'All your trade data stays on your machine. No cloud, no uploads, no subscription. Your journal is yours alone.',
  },
  {
    icon: <Zap size={18} />,
    title: 'Desktop-Class Performance',
    desc: 'Native Electron app with full file system access, native CSV dialogs, keyboard shortcuts, and zero latency — even with 10,000+ trades.',
  },
  {
    icon: <Wrench size={18} />,
    title: 'Yours Forever',
    desc: 'One payment, lifetime license. No monthly fees, no price hikes, no feature gates. Every update included, forever.',
  },
]

export default function WhyDesktop() {
  const ref = useScrollAnimation()

  return (
    <section className="why-section fade-in" id="why-desktop" ref={ref}>
      <div className="why-inner">
        <div style={{ textAlign: 'center' }}>
          <div className="section-label">Why a desktop app?</div>
          <h2 className="section-h">Your data doesn&apos;t belong in the <em>cloud</em>.</h2>
          <p className="section-desc" style={{ margin: '0.5rem auto 0' }}>
            NOYRIS is a native desktop application, not a web app. That means your trade
            data never leaves your computer, and you get native performance.
          </p>
        </div>
        <div className="why-grid">
          {reasons.map((r) => (
            <div className="why-card" key={r.title}>
              <div className="why-icon">{r.icon}</div>
              <div className="why-title">{r.title}</div>
              <div className="why-desc">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
