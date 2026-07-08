import { useState } from 'react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What operating systems are supported?',
    a: 'NOYRIS is available for Windows 10/11 and macOS 12 Monterey and later. A Linux version is not currently planned.',
  },
  {
    q: 'Is NOYRIS available on mobile?',
    a: 'NOYRIS is a desktop application. A mobile companion (view-only) is on the roadmap but not yet available. The full analytics suite requires a desktop environment.',
  },
  {
    q: 'How do I back up my trade data?',
    a: 'All data is stored locally in a SQLite database. You can back up the database file manually from the Data folder (see Installation & Setup), or use Export → JSON Snapshot for a portable backup you can restore from within the app.',
  },
  {
    q: 'Can I import trades from my broker?',
    a: 'Yes. NOYRIS supports CSV/TSV import from MetaTrader 4/5, ThinkorSwim, Interactive Brokers, NinjaTrader, TradeStation, Darwinex, and generic CSV formats. Auto-detection handles most setups automatically.',
  },
  {
    q: 'Does NOYRIS support crypto trading?',
    a: 'Absolutely. The pair/symbol field is free-text, so BTC/USDT, ETH/BTC, and any other pair works without configuration. Edge Discovery and charts treat all pairs equally.',
  },
  {
    q: 'Can I track prop firm challenges?',
    a: 'Yes. NOYRIS has built-in rule presets for FTMO, TopStep, Apex, 5ers, and more. Set your drawdown limits, daily loss caps, and profit targets — the dashboard tracks your progress in real time.',
  },
  {
    q: 'How do I update the app?',
    a: 'NOYRIS checks for updates on launch. When a new version is available, a notification appears in the bottom bar. Click to download and install. All updates are free after purchase.',
  },
  {
    q: 'Can I recover deleted trades?',
    a: 'If you have a backup (manual or JSON snapshot), you can restore it from Settings → Data Management. There is no undo for individual trade deletion, so regular backups are recommended.',
  },
  {
    q: 'Is my data stored on your servers?',
    a: 'No. NOYRIS is 100% offline. All your trade data, settings, and analytics live in a local SQLite database on your machine. Nothing is ever sent to our servers.',
  },
  {
    q: 'Can I track multiple accounts?',
    a: 'Yes. NOYRIS supports unlimited journals and accounts. You can keep separate journals for personal trading, prop firm challenges, and funded accounts — all in one app.',
  },
  {
    q: 'Is there a free trial or demo?',
    a: 'NOYRIS does not offer a free trial, but the license is lifetime with no recurring fees. You can explore screenshots and feature details on this page to see if it fits your workflow.',
  },
  {
    q: 'Can I use NOYRIS with multiple monitors?',
    a: 'Yes. NOYRIS supports multi-monitor setups. You can drag the window to any display, and the sidebar, dashboard, and charts all adapt to the available resolution.',
  },
]

const half = Math.ceil(faqs.length / 2)
const leftCol = faqs.slice(0, half)
const rightCol = faqs.slice(half)

function FAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div style={{
      borderBottom: '1px solid var(--border)',
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%', background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '1rem 0', fontFamily: 'inherit', fontSize: '0.85rem',
          fontWeight: 600, color: 'var(--text)', textAlign: 'left', gap: 10,
        }}
      >
        {q}
        <ChevronDown
          size={14}
          style={{
            flexShrink: 0,
            transition: 'transform 0.25s ease',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            color: 'var(--muted2)',
          }}
        />
      </button>
      <div style={{
        overflow: 'hidden',
        transition: 'max-height 0.3s ease, opacity 0.25s ease',
        maxHeight: open ? 300 : 0,
        opacity: open ? 1 : 0,
      }}>
        <div style={{
          padding: '0 0 1rem', fontSize: '0.8rem',
          color: 'var(--muted2)', lineHeight: 1.6,
        }}>
          {a}
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const ref = useScrollAnimation()
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <section className="section-wide fade-in" ref={ref} aria-label="FAQ" style={{ maxWidth: 900, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <div className="section-label">FAQ</div>
        <h2 className="section-h">Frequently asked <em>questions</em>.</h2>
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem',
      }}>
        <div style={{
          background: 'var(--card)', borderRadius: 16, padding: '0 1.25rem',
          border: '1px solid var(--border)',
        }}>
          {leftCol.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              open={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
        <div style={{
          background: 'var(--card)', borderRadius: 16, padding: '0 1.25rem',
          border: '1px solid var(--border)',
        }}>
          {rightCol.map((faq, i) => (
            <FAQItem
              key={half + i}
              q={faq.q}
              a={faq.a}
              open={openIdx === half + i}
              onToggle={() => setOpenIdx(openIdx === half + i ? null : half + i)}
            />
          ))}
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--muted2)' }}>
        Still have questions?{' '}
        <a href="https://noyris.app/docs" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'underline' }}>Visit our docs</a>.
      </div>
    </section>
  )
}
