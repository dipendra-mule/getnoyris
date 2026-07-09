import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useThemeColors } from '../theme'
import SEO from '../seo/SEO'
import { ArrowRight, ShieldCheck, Check, X, Sparkles, Zap, ChevronDown } from 'lucide-react'

const freeFeatures = [
  'Dashboard with P&L, win rate & profit factor',
  'Equity curve & performance charts',
  'Prop firm limits tracker (drawdown, daily loss)',
  'Session × Day heatmap',
  'Trade history with three-phase logging',
  'Edge Discovery — basic patterns (limited detail)',
  'CSV import with auto broker detection',
  'Up to 12 trades total',
  '1 journal / challenge only',
]

const paidFeatures = [
  'Full desktop app — Windows, Mac, Linux',
  'Unlimited trades across unlimited journals',
  'Full Edge Discovery + Data Lab with formulas',
  '14 chart types + custom chart builder',
  '85 visual themes, all customizable',
  'Custom fields (Number, Text, Boolean, Select)',
  'Insights & alerts (risk/size)',
  'Smart CSV import (MT4/5, IBKR, TOS, NinjaTrader)',
  'Funded account rules (FTMO, Topstep, Apex, 5ers)',
  'Risk Governor with circuit breakers',
  'All future updates included',
]

const comparisonRows = [
  { feature: 'Dashboard & P&L overview', free: true, paid: true },
  { feature: 'Equity curve & charts', free: 'Basic', paid: '14 types + custom builder' },
  { feature: 'Prop firm limits tracker', free: true, paid: true },
  { feature: 'Session × Day heatmap', free: true, paid: true },
  { feature: 'Three-phase trade logging', free: true, paid: true },
  { feature: 'Edge Discovery', free: 'Limited', paid: 'Full' },
  { feature: 'CSV import & broker detection', free: true, paid: true },
  { feature: 'Trade limit', free: '12 max', paid: 'Unlimited' },
  { feature: 'Journals / challenges', free: '1 only', paid: 'Unlimited' },
  { feature: 'Full desktop application', free: false, paid: true },
  { feature: '85+ visual themes', free: false, paid: true },
  { feature: 'Custom fields', free: false, paid: true },
  { feature: 'Data Lab with formula engine', free: false, paid: true },
  { feature: 'Insights & alerts', free: false, paid: true },
  { feature: 'Funded account rule presets', free: false, paid: true },
  { feature: 'Risk Governor & circuit breakers', free: false, paid: true },
  { feature: 'All future updates', free: false, paid: true },
]

const pricingFaqs = [
  { q: 'Is the free tier really free?', a: 'Yes. The Edge Discovery engine and all 10 trading calculators are completely free to use. No account, no credit card, no limits on the calculators. The Edge Discovery has a soft limit of 3 analyses per day.' },
  { q: 'Why is it $249 instead of a subscription?', a: 'We believe you should own your trading tools, not rent them. One payment, lifetime access, all future updates included. No monthly fees, no price hikes.' },
  { q: 'What payment methods do you accept?', a: 'Payments are processed through Gumroad, which accepts credit/debit cards, PayPal, and Apple Pay depending on your region.' },
  { q: 'Can I try the desktop app before buying?', a: 'The Edge Discovery engine on our website uses the same statistical engine as the desktop app. Try it for free to see the quality of analysis. The desktop app adds unlimited journals, 14 chart types, Risk Governor, and more.' },
]

const thStyle: React.CSSProperties = {
  padding: '0.6rem 0.8rem', borderBottom: '2px solid #4a5c1e',
  fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.06em',
  whiteSpace: 'nowrap',
}

const tdStyle: React.CSSProperties = {
  padding: '0.55rem 0.8rem', borderBottom: '1px solid rgba(0,0,0,0.06)',
  whiteSpace: 'nowrap',
}

function PricingFAQItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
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

export default function PricingPage() {
  const ref = useScrollAnimation()
  const navigate = useNavigate()
  const C = useThemeColors()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="pricing-page" style={{ background: C.BG, minHeight: '100vh' }}>
      <SEO
        title="Pricing"
        description="Simple, transparent pricing for NOYRIS. Start free with Edge Discovery, or get the full desktop app for $249 one-time."
        canonical="https://noyris.app/pricing"
        jsonLd={{
          '@type': 'WebPage',
          '@id': 'https://noyris.app/pricing',
          name: 'Pricing — NOYRIS',
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
              { '@type': 'ListItem', position: 2, name: 'Pricing', item: 'https://noyris.app/pricing' },
            ],
          },
        }}
      />

      {/* Header */}
      <div className="pricing-page-header" style={{ textAlign: 'center', padding: '4rem 2rem 1.5rem', maxWidth: 640, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: C.INP_BG, border: `1px solid ${C.BORDER2}`, borderRadius: 100, padding: '0.35rem 1rem', fontSize: 12, fontWeight: 600, color: C.ACCENT, marginBottom: 20, letterSpacing: '0.04em' }}>
          PRICING
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(28px, 5vw, 42px)', fontWeight: 700, color: C.TXT, marginBottom: 12, lineHeight: 1.15 }}>
          Start free.<br /><em style={{ fontStyle: 'italic', color: C.ACCENT }}>Upgrade when you're ready.</em>
        </h1>
        <p style={{ fontSize: 16, color: C.MUTED2, lineHeight: 1.7 }}>
          Try Edge Discovery and our trading tools for free — no account required.
          When you're ready for the full desktop app, pay once and own it forever.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="pricing-cards" ref={ref} style={{ maxWidth: 900, margin: '0 auto', padding: '0 2rem 4rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
        {/* Free Tier */}
        <div className="pricing-card" style={{
          background: C.CARD, borderRadius: 20, padding: '2rem',
          border: `1px solid ${C.BORDER2}`, position: 'relative',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: C.INP_BG, border: `1px solid ${C.BORDER2}`,
            }}>
              <Sparkles size={18} color={C.ACCENT} />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.TXT }}>Free</div>
              <div style={{ fontSize: 12, color: C.MUTED }}>No account required</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 4 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 900, color: C.TXT, lineHeight: 1 }}>$0</span>
            <span style={{ fontSize: 14, color: C.MUTED2 }}>/ forever</span>
          </div>
          <p style={{ fontSize: 13, color: C.MUTED2, marginBottom: 20, lineHeight: 1.6 }}>
            A taste of the real desktop app — dashboard, charts, logging, and edge discovery. Limited to 12 trades.
          </p>

          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            {freeFeatures.map((f) => (
              <li key={f} style={{ fontSize: 13, color: C.TXT, display: 'flex', gap: 10, alignItems: 'flex-start', lineHeight: 1.5 }}>
                <Check size={14} color={C.ACCENT} style={{ flexShrink: 0, marginTop: 3 }} />
                {f}
              </li>
            ))}
          </ul>

          <button
            onClick={() => navigate('/edge')}
            style={{
              width: '100%', fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700,
              color: C.ACCENT, background: 'transparent', border: `2px solid ${C.ACCENT}`,
              padding: '0.85rem', borderRadius: 100, cursor: 'pointer',
              letterSpacing: '0.02em', transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = C.ACCENT; e.currentTarget.style.color = '#fff' }}
            onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = C.ACCENT }}
          >
            Try Edge Discovery <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 6 }} />
          </button>
        </div>

        {/* Paid Tier */}
        <div className="pricing-card pricing-card--featured" style={{
          background: `linear-gradient(135deg, ${C.DARK_BG}, #243018)`,
          borderRadius: 20, padding: '2rem',
          border: '2px solid #5a7a3a', position: 'relative',
          boxShadow: '0 8px 40px rgba(28,39,20,0.25)',
        }}>
          {/* Badge */}
          <div style={{
            position: 'absolute', top: -12, right: 20,
            background: 'linear-gradient(135deg, #9cc06a, #b8d888)',
            color: '#1c2714', fontSize: 11, fontWeight: 700,
            padding: '0.3rem 0.9rem', borderRadius: 100, letterSpacing: '0.1em',
          }}>
            FOUNDING PRICE
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(156,192,106,0.15)', border: '1px solid rgba(156,192,106,0.3)',
            }}>
              <Zap size={18} color="#9cc06a" />
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#e8f0d8' }}>NOYRIS Desktop</div>
              <div style={{ fontSize: 12, color: '#7a9c5a' }}>One-time purchase</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700, color: '#9cc06a', verticalAlign: 'super' }}>$</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 42, fontWeight: 900, color: '#e8f0d8', lineHeight: 1 }}>249</span>
            </div>
            <span style={{ fontSize: 18, color: '#6a8a5a', textDecoration: 'line-through', fontWeight: 500 }}>$599</span>
          </div>
          <p style={{ fontSize: 12, color: '#7a9c5a', marginBottom: 20, letterSpacing: '0.02em' }}>
            One-time · Lifetime license · All platforms
          </p>

          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            {paidFeatures.map((f) => (
              <li key={f} style={{ fontSize: 13, color: '#b8cca0', display: 'flex', gap: 10, alignItems: 'flex-start', lineHeight: 1.5 }}>
                <Check size={14} color="#9cc06a" style={{ flexShrink: 0, marginTop: 3 }} />
                {f}
              </li>
            ))}
          </ul>

          <button
            onClick={() => window.open('https://noyris.app', '_blank')}
            style={{
              width: '100%', fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700,
              color: '#1c2714', background: 'linear-gradient(135deg, #9cc06a, #b8d888)',
              border: 'none', padding: '0.85rem', borderRadius: 100, cursor: 'pointer',
              letterSpacing: '0.02em', transition: 'all 0.25s',
              boxShadow: '0 4px 20px rgba(156,192,106,0.25)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(156,192,106,0.4)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(156,192,106,0.25)' }}
          >
            Get NOYRIS for $249 <ArrowRight size={14} style={{ display: 'inline', verticalAlign: 'middle', marginLeft: 6 }} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 12 }}>
            <ShieldCheck size={14} color="#9cc06a" />
            <span style={{ fontSize: 12, color: '#7a9c5a', letterSpacing: '0.02em' }}>7-day money-back guarantee</span>
          </div>
        </div>
      </div>

      {/* Comparison Table — matching home page CompetitorComparison style */}
      <section className="feature-section" style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '0.5rem' }}>
          <div className="section-label">Compare plans</div>
          <h2 className="section-h">Free vs. <em>Desktop</em></h2>
          <p className="section-desc" style={{ margin: '0.5rem auto 0', maxWidth: 500 }}>
            The free tier gives you a taste. The desktop app gives you everything.
          </p>
        </div>
        <div style={{ overflowX: 'auto', marginTop: '0.5rem' }}>
          <table className="comp-table" style={{
            width: '100%', borderCollapse: 'collapse', fontSize: '0.78rem', textAlign: 'left',
          }}>
            <thead>
              <tr>
                <th style={thStyle}>Feature</th>
                <th style={{ ...thStyle, color: C.ACCENT, fontWeight: 700 }}>Free</th>
                <th style={{ ...thStyle, color: '#7ec95a', fontWeight: 700 }}>$249</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr key={row.feature} style={{ background: i % 2 === 0 ? 'rgba(0,0,0,0.02)' : 'transparent' }}>
                  <td style={tdStyle}>{row.feature}</td>
                  <td style={{
                    ...tdStyle,
                    color: row.free === true ? C.ACCENT : row.free === false ? '#e05a5a' : C.TXT,
                    fontWeight: 600,
                  }}>
                    {row.free === true ? <Check size={12} style={{ display: 'inline' }} /> : row.free === false ? <X size={12} style={{ display: 'inline' }} /> : String(row.free)}
                  </td>
                  <td style={{ ...tdStyle, color: '#7ec95a', fontWeight: 600 }}>
                    {row.paid === true ? <Check size={12} style={{ display: 'inline' }} /> : row.paid === false ? <X size={12} style={{ display: 'inline' }} /> : String(row.paid)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Guarantee Section */}
      <div className="pricing-guarantee" style={{
        maxWidth: 700, margin: '0 auto', padding: '4rem 2rem',
      }}>
        <div style={{
          background: `linear-gradient(135deg, ${C.DARK_BG}, #243018)`,
          borderRadius: 16, padding: '2rem', display: 'flex', alignItems: 'center', gap: 20,
        }}>
          <ShieldCheck size={40} color="#9cc06a" style={{ flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, fontWeight: 700, color: '#e8f0d8', marginBottom: 6 }}>
              7-Day Money-Back Guarantee
            </div>
            <p style={{ fontSize: 13, color: '#9abf88', lineHeight: 1.7, margin: 0 }}>
              Not satisfied? Email us within 7 days of purchase for a full refund.
              No questions asked. Your local data stays on your machine — we never had access to it.
            </p>
            <button
              onClick={() => navigate('/refund-policy')}
              style={{
                marginTop: 12, fontSize: 13, fontWeight: 600, color: '#9cc06a',
                background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                textDecoration: 'underline', textUnderlineOffset: 3,
              }}
            >
              Read the full refund policy
            </button>
          </div>
        </div>
      </div>

      {/* FAQ — matching home page accordion style */}
      <section className="section-wide" style={{ maxWidth: 900, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div className="section-label">FAQ</div>
          <h2 className="section-h">Pricing <em>questions</em>.</h2>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem',
        }}>
          <div style={{
            background: 'var(--card)', borderRadius: 16, padding: '0 1.25rem',
            border: '1px solid var(--border)',
          }}>
            {pricingFaqs.slice(0, 2).map((faq, i) => (
              <PricingFAQItem
                key={i}
                q={faq.q}
                a={faq.a}
                open={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
              />
            ))}
          </div>
          <div style={{
            background: 'var(--card)', borderRadius: 16, padding: '0 1.25rem',
            border: '1px solid var(--border)',
          }}>
            {pricingFaqs.slice(2).map((faq, i) => (
              <PricingFAQItem
                key={2 + i}
                q={faq.q}
                a={faq.a}
                open={openFaq === 2 + i}
                onToggle={() => setOpenFaq(openFaq === 2 + i ? null : 2 + i)}
              />
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.85rem', color: 'var(--muted2)' }}>
          Still have questions?{' '}
          <a href="https://noyris.app/docs" style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'underline' }}>Visit our docs</a>.
        </div>
      </section>
    </div>
  )
}
