import { Check, X, Diamond, ArrowRight } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { SessionDayHeatmapChart } from './charts'
import { ACCENT } from '../theme'

export default function Hero() {
  const ref = useScrollAnimation()

  return (
    <div className="hero max-w-2xl fade-in" id="hero" ref={ref} role="region" aria-label="Hero">
      <div className="hero-noise" />
      <div className="hero-left">
        <div className="hero-tag">Edge Discovery and Analytics App</div>
        <h1 className="hero-title">
          Find Your Trading <em>edge</em>.
        </h1>
        <p className="hero-desc">
          Your trades contain the answer. NOYRIS finds it.
        </p>
        <div className="hero-benefits">
          <div className="hero-benefit"><Check size={14} /> What setups make you <strong>money</strong></div>
          <div className="hero-benefit"><Check size={14} /> What conditions <strong>destroy</strong> your performance</div>
          <div className="hero-benefit"><Check size={14} /> Which strategies deserve <strong>more capital</strong></div>
          <div className="hero-benefit"><Check size={14} /> Which habits are silently <strong>costing you profits</strong></div>
        </div>
        <p className="hero-tagline">No spreadsheets. No coding. No cloud subscriptions.</p>
        <p className="hero-tagline" style={{ fontWeight: 600, color: ACCENT }}>Just data-driven answers from your own trades.</p>
        <div className="hero-cta-area" style={{ marginTop: '1.5rem' }}>
          <button className="cta-big solid" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Get NOYRIS for $249">
            Get NOYRIS — $249
          </button>
          <button className="cta-big" onClick={() => document.getElementById('features-dashboard')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Explore features">
            Explore features <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-card-stack">
          <div className="h-card h-card-1">
            <div className="ec-header">
              <span className="ec-icon profit"><Diamond size={14} /></span>
              <div>
                <div className="ec-ttl">YOUR BEST EDGE</div>
                <div className="ec-sub">The combination making you the most money</div>
              </div>
            </div>
            <div className="ec-tags">
              <span className="ec-tag">USDJPY</span>
              <span className="ec-tag">ICT SILVER BULLET</span>
              <span className="ec-tag">LONDON</span>
              <span className="ec-tag">raided?=asiahigh</span>
            </div>
            <div className="ec-stats">
              <div className="ec-stat">
                <div className="ec-stat-lbl">WIN RATE</div>
                <div className="ec-stat-val profit">78%</div>
              </div>
              <div className="ec-stat">
                <div className="ec-stat-lbl">PROFIT FACTOR</div>
                <div className="ec-stat-val profit">2.8</div>
              </div>
              <div className="ec-stat">
                <div className="ec-stat-lbl">EXPECTANCY</div>
                <div className="ec-stat-val profit">+1.8R</div>
              </div>
              <div className="ec-stat">
                <div className="ec-stat-lbl">TRADES</div>
                <div className="ec-stat-val">42</div>
              </div>
            </div>
          </div>

          <div className="h-card h-card-2">
            <div className="ec-header">
              <span className="ec-icon loss"><X size={14} /></span>
              <div>
                <div className="ec-ttl loss">YOUR WORST DRAG</div>
                <div className="ec-sub">The setup costing you the most</div>
              </div>
            </div>
            <div className="ec-tags">
              <span className="ec-tag loss">GBPJPY</span>
              <span className="ec-tag loss">SCALP</span>
              <span className="ec-tag loss">NY AM</span>
              <span className="ec-tag loss">BREAKOUT</span>
            </div>
            <div className="ec-stats">
              <div className="ec-stat">
                <div className="ec-stat-lbl">WIN RATE</div>
                <div className="ec-stat-val loss">32%</div>
              </div>
              <div className="ec-stat">
                <div className="ec-stat-lbl">PROFIT FACTOR</div>
                <div className="ec-stat-val loss">0.6</div>
              </div>
              <div className="ec-stat">
                <div className="ec-stat-lbl">EXPECTANCY</div>
                <div className="ec-stat-val loss">-1.2R</div>
              </div>
              <div className="ec-stat">
                <div className="ec-stat-lbl">LOSS</div>
                <div className="ec-stat-val loss">-$2,340</div>
              </div>
            </div>
          </div>

          <div className="h-card h-card-3">
            <div className="hc-heatmap">
              <div className="hm-label">SESSION × DAY — P&L HEATMAP</div>
              <SessionDayHeatmapChart />
            </div>
          </div>

          <div className="h-trade h-trade-1"><span className="hc-pair">EURUSD</span><span className="hc-pnl win">+$320</span></div>
          <div className="h-trade h-trade-2"><span className="hc-pair">NQ FUT</span><span className="hc-pnl win">+$580</span></div>
          <div className="h-trade h-trade-3"><span className="hc-pair">BTCUSD</span><span className="hc-pnl loss">−$145</span></div>
          <div className="h-trade h-trade-4"><span className="hc-pair">USDJPY</span><span className="hc-pnl loss">−$105</span></div>
        </div>
      </div>
    </div>
  )
}
