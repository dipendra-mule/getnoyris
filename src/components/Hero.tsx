import { Check, X, Diamond, ArrowRight } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { SessionDayHeatmapChart, EquityCurveChart, DistributionChart, StrategyComparisonChart } from './charts'
import { useThemeColors } from '../theme'

const winners = [
  { combo: 'London · Tue · Trend F.', wr: 78, r: '2.1R', trades: 84 },
  { combo: 'Asia · Thu · Breakout', wr: 74, r: '1.7R', trades: 52 },
  { combo: 'NY AM · Wed · Swing', wr: 71, r: '1.4R', trades: 38 },
]

export default function Hero() {
  const ref = useScrollAnimation()
  const C = useThemeColors()

  return (
    <div className="hero fade-in" id="hero" ref={ref} role="region" aria-label="Hero" style={{position:'relative',overflow:'hidden'}}>
      <div style={{
        position:'absolute', top:'50%', left:-100, width:900, height:900, borderRadius:'50%', transform:'translateY(-50%)',
        background:'radial-gradient(circle, rgba(212,167,44,0.12) 0%, transparent 65%)',
        pointerEvents:'none', zIndex:0,
      }} />
      <div className="hero-decorations">
        {/* 1 — Best Edge */}
        <div className="h-card hero-float-card card-1" style={{ width: '350px', top: '300px', left: 'calc(50% - 670px)', rotate: '0deg' }}>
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

        {/* 2 — Worst Drag */}
        <div className="h-card hero-float-card card-2" style={{ height: '140px',top: '-90px', left: 'calc(50% + 400px)', rotate: '0deg' }}>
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

        {/* 3 — Session×Day Heatmap */}
        <div className="h-card hero-float-card card-3" style={{height: '180px', width: '400px', top: '-260px', left: 'calc(50% - 800px)', rotate: '0deg' }}>
          <div className="hc-heatmap" style={{ background: '#243018', padding: '4px' }}>
            <div className="hm-label">SESSION x DAY - P&L HEATMAP</div>
            <SessionDayHeatmapChart height={110} mgColor="#6a8a5a" />
          </div>
        </div>

        {/* 4 — Pattern Discovery */}
        <div className="h-card hero-float-card card-4" style={{ width: '350px', height: '160px', top: '-180px', left : 'calc(50% + 330px)', rotate: '0deg' }}>
          <div className="hc-topbar">
            <div className="hc-dot" style={{ background: '#e05a5a' }} />
            <div className="hc-dot" style={{ background: '#d4a72c' }} />
            <div className="hc-dot" style={{ background: '#7ec95a' }} />
            <span className="hc-label">Pattern Discovery</span>
          </div>
          <div className="mt-card-head-inline">
            <span className="mt-card-icon win">▲</span>
            <span className="mt-card-ttl">Winning Combinations</span>
            <span className="mt-card-badge win">PROVEN</span>
          </div>
          <div className="mt-card-rows">
            {winners.map(w => (
              <div className="mt-card-row" key={w.combo}>
                <div className="mt-row-left">
                  <span className="mt-row-combo">{w.combo}</span>
                  <div className="mt-row-track">
                    <div className="mt-row-fill win" style={{ width: `${w.wr}%` }} />
                  </div>
                </div>
                <div className="mt-row-right">
                  <span className="mt-row-wr win">{w.wr}%</span>
                  <span className="mt-row-r">{w.r}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5 — Risk Governor */}
        <div className="h-card hero-float-card card-5" style={{ width:'350px', height:'180px', top: '-120px', left : 'calc(50% + 370px)', rotate: '0deg' }}>
          <div className="hc-topbar" style={{ marginBottom: 0 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', display: 'inline-block', background: C.LOSS }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', display: 'inline-block', background: C.WARN }} />
            <span style={{ width: 6, height: 6, borderRadius: '50%', display: 'inline-block', background: C.PROFIT }} />
            <span style={{ fontSize: '0.65rem', color: C.DARK_MUTED, marginLeft: '0.15rem', fontWeight: 500 }}>Risk Governor</span>
          </div>
          <div style={{ background: C.DARK_CARD, borderRadius: 8, padding: '0.6rem', borderLeft: `3px solid ${C.LOSS}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.LOSS} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
              <span style={{ fontSize: '0.65rem', fontWeight: 700, color: C.LOSS }}>Trade Blocked by Governor</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginBottom: 6 }}>
              <span style={{ background: `${C.LOSS}20`, color: C.LOSS, padding: '1px 6px', borderRadius: 4, fontSize: '0.6rem', fontWeight: 700 }}>GBPJPY</span>
              <span style={{ background: `${C.LOSS}20`, color: C.LOSS, padding: '1px 6px', borderRadius: 4, fontSize: '0.6rem', fontWeight: 700 }}>Short</span>
              <span style={{ background: `${C.LOSS}20`, color: C.LOSS, padding: '1px 6px', borderRadius: 4, fontSize: '0.6rem', fontWeight: 700 }}>NY AM</span>
              <span style={{ background: `${C.LOSS}20`, color: C.LOSS, padding: '1px 6px', borderRadius: 4, fontSize: '0.6rem', fontWeight: 700 }}>Scalp</span>
            </div>
            <div style={{ fontSize: '0.6rem', color: C.DARK_STAT, lineHeight: 1.4, marginBottom: 6 }}>
              This setup matches a known losing pattern. It has cost you <strong style={{ color: C.LOSS }}>$2,340</strong> over 23 trades.
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <div style={{ flex: 1, padding: '0.25rem 0.4rem', borderRadius: 4, border: `1px solid ${C.DARK_MUTED}33`, fontSize: '0.6rem', color: C.DARK_MUTED, textAlign: 'center', cursor: 'pointer' }}>Go Back</div>
              <div style={{ flex: 1, padding: '0.25rem 0.4rem', borderRadius: 4, background: C.WARN, fontSize: '0.6rem', color: '#1c2714', fontWeight: 700, textAlign: 'center', cursor: 'pointer' }}>Override</div>
            </div>
          </div>
        </div>

        {/* 6 — What NOYRIS Found */}
        <div className="h-card hero-float-card card-6" style={{ width: '400px', height: '155px', top: '-280px', left: 'calc(50% - 740px)', rotate: '0deg' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            <Diamond size={12} color="#9cc06a" />
            <div>
              <div className="ec-ttl" style={{ fontSize: '8px' }}>WHAT NOYRIS FOUND</div>
              <div className="ec-sub" style={{ fontSize: '7px' }}>Insights from your spreadsheet data</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ background: 'rgba(224,90,90,0.12)', borderRadius: 6, padding: '6px 8px', borderLeft: '2px solid #e05a5a' }}>
              <div style={{ fontSize: '0.6rem', color: '#b8d888', lineHeight: 1.4 }}>
                Your <strong style={{ color: '#e05a5a' }}>GBPJPY scalps</strong> during <strong style={{ color: '#e05a5a' }}>NY AM</strong> session have cost you <strong style={{ color: '#e05a5a' }}>$2,340</strong> over 23 trades.
              </div>
            </div>
            <div style={{ background: 'rgba(126,201,90,0.12)', borderRadius: 6, padding: '6px 8px', borderLeft: '2px solid #9cc06a' }}>
              <div style={{ fontSize: '0.6rem', color: '#b8d888', lineHeight: 1.4 }}>
                Your <strong style={{ color: '#9cc06a' }}>London Tuesday trend trades</strong> made you <strong style={{ color: '#9cc06a' }}>$4,890</strong> over 31 trades.
              </div>
            </div>
          </div>
        </div>

        {/* 7 — Strategy Comparison Chart */}
        {/* <div className="h-card hero-float-card card-7" style={{ padding: '0.6rem 0.6rem 0.4rem', height: '140px', width: '350px', top: '-1070px', left : 'calc(50% - 620px)', rotate: '0deg' }}>
          <div className="cc-label">Strategy Comparison</div>
          <StrategyComparisonChart height={80} />
        </div> */}

        {/* 8 — Equity Curve Chart */}
        {/* <div className="h-card hero-float-card card-8" style={{ padding: '0.6rem 0.6rem 0.4rem', height: '140px', width: '300px', top: '-1190px', left : 'calc(50% + 210px)', rotate: '0deg' }}>
          <div className="cc-label">Equity Curve</div>
          <EquityCurveChart height={80} />
        </div> */}

        {/* Trade Tickers */}
        <div className="h-trade trade-1" style={{top: '50px', left : 'calc(50% - 200px)', rotate: '-3deg' }}><span className="hc-pair">EURUSD</span><span className="hc-pnl win">+$320</span></div>
        <div className="h-trade trade-4" style={{top: '30px', left : 'calc(50% - 0px)', rotate: '-3deg' }}><span className="hc-pair">GBPUSD</span><span className="hc-pnl loss">-$405</span></div>

        <div className="h-trade trade-2" style={{top: '260px', left : 'calc(50% - 670px)', rotate: '-3deg' }}><span className="hc-pair">GBPJPY</span><span className="hc-pnl win">+$280</span></div>
        <div className="h-trade trade-2" style={{top: '500px', left : 'calc(50% - 670px)', rotate: '-3deg' }}><span className="hc-pair">NQ FUT</span><span className="hc-pnl win">+$114</span></div>

        <div className="h-trade trade-2" style={{top: '240px', left : 'calc(50% + 510px)', rotate: '-3deg' }}><span className="hc-pair">XAUUSD</span><span className="hc-pnl win">+$201</span></div>
        <div className="h-trade trade-2" style={{top: '490px', left : 'calc(50% + 510px)', rotate: '-3deg' }}><span className="hc-pair">EURJPY</span><span className="hc-pnl win">+$50</span></div>

        <div className="h-trade trade-2" style={{top: '660px', left : 'calc(50% + 50px)', rotate: '-3deg' }}><span className="hc-pair">XAUUSD</span><span className="hc-pnl win">+$201</span></div>
        <div className="h-trade trade-2" style={{top: '680px', left : 'calc(50% - 180px)', rotate: '-3deg' }}><span className="hc-pair">EURJPY</span><span className="hc-pnl win">+$50</span></div>
      </div>

      <div className="hero-center">
        <div className="hero-tag">Prop Firm Challenge &amp; Analytics App</div>
        <h1 className="hero-title">
          Pass Your Prop Firm <em>Challenge</em>.
        </h1>
        <p className="hero-desc">
          Track compliance, find your edge, pass evaluations. Built for FTMO, 5ers, Apex, Topstep &amp; more.
        </p>
        <div className="hero-benefits">
          <div className="hero-benefit"><Check size={14} /> Track daily loss &amp; drawdown <strong>compliance</strong> in real-time</div>
          <div className="hero-benefit"><Check size={14} /> Learn which setups <strong>pass challenges</strong> faster</div>
          <div className="hero-benefit"><Check size={14} /> Monitor profit targets &amp; <strong>consistency scores</strong></div>
          <div className="hero-benefit"><Check size={14} /> Track payouts &amp; <strong>scaling tiers</strong> across firms</div>
        </div>
        <p className="hero-tagline">No spreadsheets. No coding. No cloud subscriptions.</p>
        <p className="hero-tagline" style={{ fontWeight: 600, color: C.ACCENT }}>The command center for prop firm traders.</p>
        <div className="hero-cta-area" style={{ marginTop: '1.5rem' }}>
          <button className="cta-big solid" onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Get NOYRIS for $249">
            Get NOYRIS — $249
          </button>
          <button className="cta-big" onClick={() => document.getElementById('features-dashboard')?.scrollIntoView({ behavior: 'smooth' })} aria-label="Explore features">
            Explore features <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  )
}
