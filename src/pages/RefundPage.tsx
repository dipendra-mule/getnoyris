import { useNavigate } from 'react-router-dom'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useThemeColors } from '../theme'
import SEO from '../seo/SEO'
import { ShieldCheck, Mail, Clock } from 'lucide-react'

export default function RefundPage() {
  const ref = useScrollAnimation()
  const navigate = useNavigate()
  const C = useThemeColors()

  return (
    <div className="refund-page" style={{ background: C.BG, minHeight: '100vh' }}>
      <SEO
        title="Refund Policy"
        description="NOYRIS 7-day money-back guarantee. Learn about our refund process and policy."
        canonical="https://noyris.app/refund-policy"
        jsonLd={{
          '@type': 'WebPage',
          '@id': 'https://noyris.app/refund-policy',
          name: 'Refund Policy — NOYRIS',
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
              { '@type': 'ListItem', position: 2, name: 'Refund Policy', item: 'https://noyris.app/refund-policy' },
            ],
          },
        }}
      />
      <main className="refund-main fade-in" ref={ref} style={{ maxWidth: 720, margin: '0 auto', padding: '6rem 2rem 4rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <ShieldCheck size={24} color={C.ACCENT} />
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: C.TXT, margin: 0 }}>
            Refund Policy
          </h1>
        </div>
        <p style={{ fontSize: 14, color: C.MUTED2, marginBottom: 32 }}>Last updated: July 2026</p>

        {/* Guarantee Banner */}
        <div style={{
          background: `linear-gradient(135deg, ${C.DARK_BG}, #243018)`,
          borderRadius: 16, padding: '2rem', marginBottom: 32,
          display: 'flex', alignItems: 'center', gap: 16,
        }}>
          <ShieldCheck size={36} color="#9cc06a" />
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, fontWeight: 700, color: '#e8f0d8' }}>
              7-Day Money-Back Guarantee
            </div>
            <div style={{ fontSize: 14, color: '#9abf88', marginTop: 4 }}>
              Not satisfied? Get a full refund within 7 days of purchase. No questions asked.
            </div>
          </div>
        </div>

        {/* Policy Sections */}
        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: C.TXT, marginBottom: 12 }}>
            What's Covered
          </h2>
          <p style={{ fontSize: 15, color: C.TXT, lineHeight: 1.7, marginBottom: 16 }}>
            This guarantee applies to the NOYRIS desktop application ($249 one-time purchase) sold through Gumroad.
            If you are not satisfied with the product for any reason, you may request a full refund within 7 calendar days of your purchase date.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              'Full refund of the purchase price ($249)',
              'Refund processed to your original payment method via Gumroad',
              'No questions asked — we trust your judgment',
              'Your local trade data remains on your machine (we never had access to it)',
            ].map((item) => (
              <li key={item} style={{ fontSize: 14, color: C.TXT, display: 'flex', gap: 10, alignItems: 'flex-start', lineHeight: 1.6 }}>
                <span style={{ color: C.ACCENT, flexShrink: 0, marginTop: 2 }}>—</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: C.TXT, marginBottom: 12 }}>
            How to Request a Refund
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { step: '1', icon: <Mail size={18} color="#9cc06a" />, title: 'Email us', desc: 'Send an email to support@noyris.app with the subject line "Refund Request — [Your Order ID]". Your order ID can be found in your Gumroad purchase confirmation email.' },
              { step: '2', icon: <Clock size={18} color="#9cc06a" />, title: 'We confirm receipt', desc: 'We will acknowledge your request within 24 hours and confirm your eligibility for a refund.' },
              { step: '3', icon: <ShieldCheck size={18} color="#9cc06a" />, title: 'Refund processed', desc: 'Your refund will be processed within 5–10 business days to your original payment method. Your license key will be deactivated upon refund.' },
            ].map((s) => (
              <div key={s.step} style={{
                display: 'flex', gap: 16, alignItems: 'flex-start',
                background: C.CARD, borderRadius: 12, padding: '1.25rem',
                border: `1px solid ${C.BORDER}`,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: C.INP_BG, border: `1px solid ${C.BORDER2}`,
                }}>
                  {s.icon}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: C.TXT, marginBottom: 4 }}>{s.title}</div>
                  <div style={{ fontSize: 13, color: C.MUTED2, lineHeight: 1.6 }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: C.TXT, marginBottom: 12 }}>
            After 7 Days
          </h2>
          <p style={{ fontSize: 15, color: C.TXT, lineHeight: 1.7, marginBottom: 12 }}>
            Refund requests made after the 7-day window will not be eligible for a refund.
            After 7 days, we provide full support — bug fixes, troubleshooting, and guidance — but no refunds.
          </p>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              "No refunds are issued after 7 calendar days from the purchase date.",
              "After 7 days, our team will help resolve any technical issues you encounter — just email support@noyris.app.",
              "If you accidentally purchased twice, email us immediately and we will refund the duplicate.",
            ].map((item) => (
              <li key={item} style={{ fontSize: 14, color: C.TXT, display: 'flex', gap: 10, alignItems: 'flex-start', lineHeight: 1.6 }}>
                <span style={{ color: C.ACCENT, flexShrink: 0, marginTop: 2 }}>—</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section style={{ marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 700, color: C.TXT, marginBottom: 12 }}>
            What Happens After a Refund
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              'Your license key is deactivated and will no longer unlock the app.',
              'Your local trade data (stored on your machine) remains untouched — we never had access to it.',
              'You are welcome to purchase again at any time at the current listed price.',
            ].map((item) => (
              <li key={item} style={{ fontSize: 14, color: C.TXT, display: 'flex', gap: 10, alignItems: 'flex-start', lineHeight: 1.6 }}>
                <span style={{ color: C.ACCENT, flexShrink: 0, marginTop: 2 }}>—</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Contact CTA */}
        <div style={{
          background: C.CARD, borderRadius: 16, padding: '2rem', textAlign: 'center',
          border: `1px solid ${C.BORDER}`,
        }}>
          <p style={{ fontSize: 15, color: C.TXT, marginBottom: 12, fontWeight: 600 }}>
            Questions about a refund?
          </p>
          <p style={{ fontSize: 13, color: C.MUTED2, marginBottom: 16, lineHeight: 1.6 }}>
            Email us at <a href="mailto:support@noyris.app" style={{ color: C.ACCENT, textDecoration: 'underline' }}>support@noyris.app</a> and we'll respond within 24 hours.
          </p>
          <button
            onClick={() => navigate('/pricing')}
            style={{
              fontFamily: "'Playfair Display', serif", fontSize: 14, fontWeight: 700,
              color: '#fff', background: C.ACCENT, border: 'none',
              padding: '0.75rem 2rem', borderRadius: 100, cursor: 'pointer',
              letterSpacing: '0.02em',
            }}
          >
            View Pricing
          </button>
        </div>
      </main>
    </div>
  )
}
