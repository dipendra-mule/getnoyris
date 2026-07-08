import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { useThemeColors } from '../theme'
import { ArrowRight } from "lucide-react";

export default function PricingSection() {
  const ref = useScrollAnimation()
  const C = useThemeColors()

  return (
    <section className="pricing-section fade-in" id="pricing" ref={ref} aria-label="Pricing">
      <div className="pricing-inner">
        <div>
          <div className="price-label">Pricing</div>
          <h2 className="price-h">
            One payment.<br />
            <em>Yours forever.</em>
          </h2>
          <p style={{ fontSize: '0.9rem', color: C.DARK_GREEN, lineHeight: 1.7 }}>
            No subscriptions. No monthly fees. No price hikes.
            Pay once and own NOYRIS for life — including every future update.
          </p>
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.6rem', flexWrap: 'wrap' }}>
            <div className="price-amount"><sup>$</sup>249</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <span style={{ fontSize: '1.4rem', color: C.DARK_MUTED, textDecoration: 'line-through', fontWeight: 500 }}>$599</span>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: C.DARK_ACCENT, background: 'rgba(156,192,106,0.15)', padding: '0.125rem 0.625rem', borderRadius: 100, letterSpacing: '0.12em' }}>FOUNDING PRICE</span>
            </div>
          </div>
          <div className="price-note">One-time · Lifetime license · All platforms</div>
          <ul className="price-feats">
            <li>Full desktop app — Windows, Mac, Linux</li>
            <li>14 chart types + custom chart builder</li>
            <li>85 visual themes, all customizable</li>
            <li>Edge Discovery + Data Lab with formulas</li>
            <li>Smart CSV import (MT4/5, IBKR, TOS, NinjaTrader)</li>
            <li>Unlimited journals + funded account rules</li>
            <li>All future updates included</li>
          </ul>
          <button className="price-btn" onClick={() => window.open('https://noyris.app', '_blank')} aria-label="Get NOYRIS for $249">
            Get NOYRIS for $249 <ArrowRight size={14} />
          </button>
          <p style={{ fontSize: '0.75rem', color: C.DARK_MUTED, textAlign: 'center', marginTop: '0.8rem', letterSpacing: '0.02em' }}>
            30-day money-back guarantee
          </p>
        </div>
      </div>
    </section>
  )
}
