import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import SEO from '../seo/SEO'

interface DocSubsection {
  heading: string
  body: string
  bullets?: string[]
  visual?: React.ReactNode
}

interface DocSection {
  id: string
  title: string
  icon: React.ReactNode
  subsections: DocSubsection[]
}

interface FAQItem {
  q: string
  a: string
}

interface FAQSection {
  id: string
  title: string
  icon: React.ReactNode
  faq: true
  items: FAQItem[]
}

type Section = DocSection | FAQSection

const S = {
  flowArrow: <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M8 16h14M18 10l6 6-6 6" stroke="#4a5c1e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  stepBox: (num: number, label: string, desc: string, color: string) => (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6, textAlign:'center', flex:1, minWidth:0 }}>
      <div style={{ width:40, height:40, borderRadius:10, background:color, color:'#f5f2eb', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, fontWeight:700, flexShrink:0 }}>{num}</div>
      <div style={{ fontSize:'0.75rem', fontWeight:600, color:'#1a1a18', lineHeight:1.3 }}>{label}</div>
      <div style={{ fontSize:'0.65rem', color:'#666', lineHeight:1.3 }}>{desc}</div>
    </div>
  ),
  kellyFormula: (
    <svg viewBox="0 0 600 120" style={{ width:'100%', maxWidth:580, height:'auto', display:'block' }}>
      <defs><linearGradient id="kellyGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#4a5c1e"/><stop offset="100%" stopColor="#6a8c2e"/></linearGradient></defs>
      <rect x="20" y="8" width="560" height="50" rx="10" fill="#f0ece4" stroke="#4a5c1e" strokeWidth="1.5"/>
      <text x="300" y="42" textAnchor="middle" fontFamily="'Times New Roman',serif" fontSize="22" fill="#1a1a18" fontStyle="italic">f*</text>
      <text x="340" y="42" textAnchor="middle" fontFamily="'Times New Roman',serif" fontSize="18" fill="#1a1a18">=</text>
      <text x="390" y="42" textAnchor="middle" fontFamily="'Times New Roman',serif" fontSize="20" fill="#1a1a18">(</text>
      <text x="408" y="36" fontFamily="'Times New Roman',serif" fontSize="16" fill="#c0392b" fontStyle="italic">b</text>
      <text x="422" y="42" fontFamily="'Times New Roman',serif" fontSize="16" fill="#1a1a18">×</text>
      <text x="442" y="36" fontFamily="'Times New Roman',serif" fontSize="16" fill="#2980b9" fontStyle="italic">p</text>
      <text x="456" y="42" fontFamily="'Times New Roman',serif" fontSize="16" fill="#1a1a18">−</text>
      <text x="472" y="36" fontFamily="'Times New Roman',serif" fontSize="16" fill="#7f8c8d" fontStyle="italic">q</text>
      <text x="490" y="42" textAnchor="middle" fontFamily="'Times New Roman',serif" fontSize="20" fill="#1a1a18">)</text>
      <text x="510" y="42" textAnchor="middle" fontFamily="'Times New Roman',serif" fontSize="18" fill="#1a1a18">/</text>
      <line x1="496" y1="46" x2="544" y2="46" stroke="#1a1a18" strokeWidth="1"/>
      <text x="520" y="38" fontFamily="'Times New Roman',serif" fontSize="14" fill="#c0392b" fontStyle="italic">b</text>
      <g transform="translate(30,72)">
        <rect x="0" y="0" width="60" height="14" rx="4" fill="#c0392b" opacity="0.15"/><text x="4" y="11" fontSize="10" fill="#c0392b" fontFamily="monospace" fontWeight={700}>b</text><text x="16" y="11" fontSize="9" fill="#555">= net odds (avg win / avg loss)</text>
      </g>
      <g transform="translate(250,72)">
        <rect x="0" y="0" width="60" height="14" rx="4" fill="#2980b9" opacity="0.15"/><text x="4" y="11" fontSize="10" fill="#2980b9" fontFamily="monospace" fontWeight={700}>p</text><text x="16" y="11" fontSize="9" fill="#555">= win probability (win rate / 100)</text>
      </g>
      <g transform="translate(30,90)">
        <rect x="0" y="0" width="60" height="14" rx="4" fill="#7f8c8d" opacity="0.15"/><text x="4" y="11" fontSize="10" fill="#7f8c8d" fontFamily="monospace" fontWeight={700}>q</text><text x="16" y="11" fontSize="9" fill="#555">= loss probability (1 − p)</text>
      </g>
      <g transform="translate(250,90)">
        <rect x="0" y="0" width="80" height="14" rx="4" fill="#4a5c1e" opacity="0.15"/><text x="4" y="11" fontSize="10" fill="#4a5c1e" fontFamily="monospace" fontWeight={700}>f*</text><text x="22" y="11" fontSize="9" fill="#555">= fraction of account to risk</text>
      </g>
    </svg>
  ),
  sizingBars: (bars: {label:string; pct:number; color:string}[]) => (
    <div style={{ display:'flex', flexDirection:'column', gap:8, padding:'8px 0' }}>
      {bars.map(b => (
        <div key={b.label} style={{ display:'flex', alignItems:'center', gap:10 }}>
          <span style={{ width:110, fontSize:'0.72rem', fontWeight:600, color:'#555', textAlign:'right', flexShrink:0 }}>{b.label}</span>
          <div style={{ flex:1, height:28, background:'#e8e2d6', borderRadius:6, position:'relative', overflow:'hidden' }}>
            <div style={{ height:'100%', width:`${Math.min(100, (b.pct / 10) * 100)}%`, background:b.color, borderRadius:6, display:'flex', alignItems:'center', paddingLeft:8, transition:'width 0.5s', minWidth:40 }}>
              <span style={{ fontSize:'0.72rem', fontWeight:700, color:'#fff' }}>{b.pct.toFixed(1)}%</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
  streakTable: (
    <div style={{ overflowX:'auto', margin:'8px 0' }}>
      <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'0.75rem' }}>
        <thead><tr style={{ background:'#4a5c1e', color:'#f5f2eb' }}>
          <th style={{ padding:'8px 12px', textAlign:'left', fontWeight:600 }}>Consecutive Losses</th>
          <th style={{ padding:'8px 12px', textAlign:'left', fontWeight:600 }}>Severity</th>
          <th style={{ padding:'8px 12px', textAlign:'left', fontWeight:600 }}>Action</th>
          <th style={{ padding:'8px 12px', textAlign:'left', fontWeight:600 }}>Risk Multiplier</th>
        </tr></thead>
        <tbody>
          {[
            { n:'2', sev:'Mild', act:'Reduce 25%', mult:'0.75×', c:'#e67e22' },
            { n:'3–4', sev:'Moderate', act:'Reduce 50%', mult:'0.50×', c:'#d35400' },
            { n:'5–6', sev:'Severe', act:'Reduce 75%', mult:'0.25×', c:'#c0392b' },
            { n:'7+', sev:'Critical', act:'Cooldown', mult:'— Halted —', c:'#8e44ad' },
          ].map((r,i) => (
            <tr key={i} style={{ borderBottom:'1px solid #e0d8c8', background:i%2===0?'#faf8f4':'#f5f2eb' }}>
              <td style={{ padding:'8px 12px', fontWeight:700, color:'#1a1a18' }}>{r.n}</td>
              <td style={{ padding:'8px 12px', fontWeight:600, color:r.c }}>{r.sev}</td>
              <td style={{ padding:'8px 12px' }}>{r.act}</td>
              <td style={{ padding:'8px 12px', fontWeight:700, color:r.c }}>{r.mult}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
  circuitBreakerFlow: (
    <div style={{ display:'flex', flexDirection:'column', gap:6, padding:'8px 12px', background:'#f0ece4', borderRadius:8, fontSize:'0.72rem' }}>
      <div style={{ textAlign:'center', background:'#4a5c1e', color:'#f5f2eb', padding:'6px 10px', borderRadius:6, fontWeight:700 }}>Trade Entry Attempt</div>
      <div style={{ textAlign:'center' }}>↓</div>
      <div style={{ background:'#e8e2d6', padding:'6px 10px', borderRadius:6, fontWeight:600, textAlign:'center' }}>Governor Check</div>
      <div style={{ textAlign:'center' }}>↓</div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:4 }}>
        <div style={{ display:'flex', flexDirection:'column', gap:3 }}>
          <div style={{ background:'#e74c3c15', border:'1px solid #e74c3c33', padding:'5px 8px', borderRadius:5, color:'#c0392b', fontWeight:600, fontSize:'0.65rem' }}>✗ Daily Loss Limit</div>
          <div style={{ background:'#e74c3c15', border:'1px solid #e74c3c33', padding:'5px 8px', borderRadius:5, color:'#c0392b', fontWeight:600, fontSize:'0.65rem' }}>✗ Max Drawdown</div>
          <div style={{ background:'#e67e2215', border:'1px solid #e67e2233', padding:'5px 8px', borderRadius:5, color:'#d35400', fontWeight:600, fontSize:'0.65rem' }}>⚠ Consecutive Losses</div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:3 }}>
          <div style={{ background:'#e74c3c15', border:'1px solid #e74c3c33', padding:'5px 8px', borderRadius:5, color:'#c0392b', fontWeight:600, fontSize:'0.65rem' }}>✗ Monthly Loss Limit</div>
          <div style={{ background:'#e74c3c15', border:'1px solid #e74c3c33', padding:'5px 8px', borderRadius:5, color:'#c0392b', fontWeight:600, fontSize:'0.65rem' }}>✗ Trade Limit</div>
          <div style={{ background:'#27ae6015', border:'1px solid #27ae6033', padding:'5px 8px', borderRadius:5, color:'#27ae60', fontWeight:600, fontSize:'0.65rem' }}>✓ All Clear → Trade</div>
        </div>
      </div>
      <div style={{ textAlign:'center', background:'#e74c3c', color:'#fff', padding:'5px 10px', borderRadius:6, fontWeight:700, fontSize:'0.68rem' }}>ANY tripped → Trade Blocked</div>
    </div>
  ),
  governorMockup: (
    <div style={{ background:'#1a1a18', borderRadius:12, padding:'12px', maxWidth:380, width:'100%', margin:'8px auto' }}>
      <div style={{ display:'flex', gap:4, marginBottom:8 }}>
        <span style={{ width:6, height:6, borderRadius:'50%', display:'inline-block', background:'#e74c3c' }} />
        <span style={{ width:6, height:6, borderRadius:'50%', display:'inline-block', background:'#f39c12' }} />
        <span style={{ width:6, height:6, borderRadius:'50%', display:'inline-block', background:'#27ae60' }} />
        <span style={{ fontSize:'0.4rem', color:'#666', marginLeft:4, fontWeight:500 }}>Risk Governor · Active</span>
      </div>
      <div style={{ background:'#222', borderRadius:8, padding:'10px', marginBottom:8, borderLeft:'3px solid #e74c3c' }}>
        <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#e74c3c" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span style={{ fontSize:'0.65rem', fontWeight:700, color:'#e74c3c' }}>Trade Blocked</span>
        </div>
        <div style={{ display:'flex', flexWrap:'wrap', gap:4, marginBottom:6 }}>
          <span style={{ background:'#e74c3c20', color:'#e74c3c', padding:'2px 8px', borderRadius:4, fontSize:'0.6rem', fontWeight:700 }}>GBPJPY</span>
          <span style={{ background:'#e74c3c20', color:'#e74c3c', padding:'2px 8px', borderRadius:4, fontSize:'0.6rem', fontWeight:700 }}>Short</span>
          <span style={{ background:'#e74c3c20', color:'#e74c3c', padding:'2px 8px', borderRadius:4, fontSize:'0.6rem', fontWeight:700 }}>Scalp</span>
        </div>
        <div style={{ fontSize:'0.55rem', color:'#999', lineHeight:1.5, marginBottom:6 }}>
          Matches losing pattern — cost you <strong style={{ color:'#e74c3c' }}>$2,340</strong> over 23 trades.
        </div>
        <div style={{ display:'flex', gap:6 }}>
          <div style={{ flex:1, padding:'5px 8px', borderRadius:5, border:'1px solid #333', fontSize:'0.5rem', color:'#666', textAlign:'center' }}>Go Back</div>
          <div style={{ flex:1, padding:'5px 8px', borderRadius:5, background:'#f39c12', fontSize:'0.5rem', color:'#1c2714', fontWeight:700, textAlign:'center' }}>Override</div>
        </div>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:4 }}>
        {[
          { l:'Losing Streak', v:'3', s:'-25% risk', c:'#f39c12' },
          { l:'Drawdown', v:'-4.2%', s:'-$420', c:'#f39c12' },
          { l:'Today', v:'+$186', s:'4t · 75% WR', c:'#27ae60' },
          { l:'Circuit Breakers', v:'0 Tripped', s:'All clear', c:'#27ae60' },
        ].map(item => (
          <div key={item.l} style={{ background:'#222', borderRadius:5, padding:'5px' }}>
            <div style={{ fontSize:'0.35rem', color:'#666', letterSpacing:'0.06em', marginBottom:1, fontWeight:600, textTransform:'uppercase' }}>{item.l}</div>
            <div style={{ fontSize:'0.58rem', fontWeight:700, color:item.c }}>{item.v}</div>
            <div style={{ fontSize:'0.35rem', color:'#555' }}>{item.s}</div>
          </div>
        ))}
      </div>
    </div>
  ),
  customFieldFlow: (
    <div style={{ display:'flex', alignItems:'center', gap:4, padding:'12px 0', flexWrap:'wrap', justifyContent:'center' }}>
      {[
        { n:'1', l:'Data Lab', c:'#4a5c1e', d:'Open from sidebar' },
        { n:'2', l:'Create Field', c:'#5a7c2e', d:'Name + type' },
        { n:'3', l:'Configure', c:'#6a8c3e', d:'Options/phase' },
        { n:'4', l:'Use in Trades', c:'#7aac4e', d:'Appears inline' },
      ].map((s, i) => (
        <React.Fragment key={s.n}>
          <div style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:4, textAlign:'center', flex:1, minWidth:80 }}>
            <div style={{ width:36, height:36, borderRadius:8, background:s.c, color:'#f5f2eb', display:'flex', alignItems:'center', justifyContent:'center', fontSize:14, fontWeight:700, flexShrink:0 }}>{s.n}</div>
            <div style={{ fontSize:'0.72rem', fontWeight:600, color:'#1a1a18' }}>{s.l}</div>
            <div style={{ fontSize:'0.6rem', color:'#666' }}>{s.d}</div>
          </div>
          {i < 3 && <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{ flexShrink:0 }}><path d="M6 14h14M16 8l6 6-6 6" stroke="#4a5c1e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/></svg>}
        </React.Fragment>
      ))}
    </div>
  ),
  fieldIntegration: (
    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, padding:'8px 0' }}>
      {[
        { l:'Trade Entry Form', c:'#2980b9', d:'Inline fields in Setup/Entry/Review phases' },
        { l:'Charts & Dashboard', c:'#27ae60', d:'Group-by, metrics, filters' },
        { l:'Edge Discovery', c:'#8e44ad', d:'Auto-scanned as dimensions' },
        { l:'Formula Engine', c:'#d35400', d:'Reference by name in expressions' },
      ].map(c => (
        <div key={c.l} style={{ background:'#f0ece4', borderRadius:8, padding:'10px 12px', border:'1px solid rgba(0,0,0,0.05)' }}>
          <div style={{ fontSize:'0.75rem', fontWeight:700, color:c.c, marginBottom:3 }}>{c.l}</div>
          <div style={{ fontSize:'0.65rem', color:'#666', lineHeight:1.4 }}>{c.d}</div>
        </div>
      ))}
    </div>
  ),
}

const sections: Section[] = [
  {
    id: 'installation',
    title: 'Installation & Setup',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>,
    subsections: [
      {
        heading: 'Download & Install',
        body: 'NOYRIS is available for Windows 10/11 and macOS 12+. The app is distributed as a signed installer from the pricing page after purchase.',
        bullets: [
          'Windows: Run the .exe installer. No admin rights required — installs to your user directory.',
          'macOS: Open the .dmg, drag NOYRIS to Applications. Gatekeeper may ask to confirm; right-click → Open if needed.',
          'System requirements: 4GB RAM, 500MB disk space, 1440×900 or higher display.',
        ],
      },
      {
        heading: 'First Launch',
        body: 'When you launch NOYRIS for the first time, it opens with a demo trade set pre-loaded so you can explore every feature immediately.',
        bullets: [
          'Set your account size and preferred currency in Settings → Account.',
          'Choose a theme from the Themes panel — 71 options across dark, light, dim, and special groups.',
          'Your journal is ready. No account creation, no email, no internet required.',
        ],
      },
      {
        heading: 'Data Location & Backup',
        body: 'All trade data is stored locally in a SQLite database. No data is ever sent to external servers.',
        bullets: [
          'Database location: ~/Documents/NOYRIS/data/ (configurable in Settings).',
          'To back up, copy the entire NOYRIS folder to an external drive or cloud folder.',
          'Use Export → JSON Snapshot for a portable backup you can restore from inside the app.',
        ],
      },
    ],
  },
  {
    id: 'trade-entry',
    title: 'Trade Entry',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15 9 22 9 16 14 18 22 12 18 6 22 8 14 2 9 9 9"/></svg>,
    subsections: [
      {
        heading: 'Phase 1 — Setup Plan',
        body: 'The pre-trade phase captures your plan before you enter. This builds the habit of intentional trading.',
        bullets: [
          'Select strategy from your saved list or type a new one.',
          'Choose market, direction (Long/Short), and pair/symbol (free-text).',
          'Set Stop Loss and Take Profit levels. The R multiple auto-calculates.',
          'Rate setup quality: A+, A, B, C, or No Setup. Track which grades predict success.',
          'Complete the pre-trade checklist — configurable per strategy in Settings.',
        ],
      },
      {
        heading: 'Phase 2 — Entry Log',
        body: 'At execution, log the entry details. This phase is designed to be quick so you can get back to trading.',
        bullets: [
          'Entry price and position size. P&L auto-calculates when you add the exit.',
          'Pre-trade emotion: Calm, Anxious, Confident, Eager, Hesitant. Track emotions vs. outcomes.',
          'Tags: comma-separated keywords for later filtering (e.g., "news-trade", "earnings").',
          'Custom fields configured in Data Lab render inline here.',
        ],
      },
      {
        heading: 'Phase 3 — Post Review',
        body: 'After the trade closes, complete the review phase. This is where the learning happens.',
        bullets: [
          'Exit price, actual P&L, and realized R multiple. NOYRIS calculates these automatically if you set SL/TP.',
          'Discipline score: rate 1-5 how well you followed your plan. Track discipline vs. P&L correlation.',
          'Mistake tags: FOMO, revenge, overtrading, premature exit, no plan, skipped SL.',
          'Attach a screenshot of the chart — stored locally, displayed in trade history.',
        ],
      },
      {
        heading: 'Quick Entry Mode',
        body: 'For high-volume traders, Quick Entry collapses all three phases into a single form with sensible defaults.',
        bullets: [
          'Toggle Quick Entry in Settings → Trade Entry.',
          'Defaults: current date/time, last-used strategy, default risk %, no checklist.',
          'All three phases save at once when you hit Save. Review fields are optional.',
        ],
      },
    ],
  },
  {
    id: 'dashboard',
    title: 'Dashboard & Charts',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>,
    subsections: [
      {
        heading: 'KPI Cards',
        body: 'The top row of your dashboard shows key performance indicators at a glance. These update automatically as you add trades.',
        bullets: [
          'Total Trades: count across the selected date range.',
          'Win Rate: percentage of profitable trades.',
          'Profit Factor: gross profit / gross loss. Above 1.0 is profitable.',
          'Discipline Score: average of your post-review self-ratings (1-5).',
        ],
      },
      {
        heading: 'Dashboard Sections',
        body: 'The dashboard is organized into sections you can reorder and toggle via "Edit Layout". Each section shows different analytics.',
        bullets: [
          'Quant Section: displays key metrics like total P&L, win rate, profit factor, expectancy, and Sharpe ratio with trend indicators.',
          'Strategies: performance breakdown by strategy — P&L, win rate, trade count, and R multiples per strategy.',
          'Equity Curve: your cumulative P&L plotted over time. The most important chart in trading.',
          'R Distribution: histogram of R multiples showing if your edge is consistent.',
          'Session & Day Charts: win rate and P&L breakdown by trading session and day of week.',
          'PnL Calendar: daily profit/loss on a calendar grid. Green days = profit, red = loss.',
          'Heatmap Grid: win rate or P&L across two dimensions (e.g., Strategy × Session).',
          'Custom Charts: widgets you build with the Chart Builder (see below).',
        ],
      },
      {
        heading: 'Step-by-Step: Creating a Custom Chart',
        body: 'The Chart Builder lets you build custom visualizations from any combination of metrics, group-by dimensions, and filters. Charts appear as widgets on your dashboard and persist across sessions.',
        bullets: [
          'Navigate to Dashboard from the sidebar.',
          'Click the "+ Custom Chart" button in the top-right area of the dashboard (next to "Edit Layout").',
          'The Chart Builder modal opens. It has two panels: the left shows a live preview of your chart; the right has all configuration options.',
          'Pick a Chart Type from 11 options organized in 3 groups: Standard (Bar, Line, Area, Pie, Scatter, CDF Plot), Heatmap (Heatmap Grid), and Multi-Dimension (Bubble, Radar, Treemap, Waterfall).',
          'Select a Metric to visualize. 15 metrics across 3 groups: P&L (P&L in R, Total P&L in $, Cumulative P&L, Drawdown, Avg P&L, Largest Win, Largest Loss), Quality (Win Rate %, Profit Factor, Expectancy, Sharpe approx., Calmar approx.), and Activity (Trade Count, Avg Risk %, Avg Hold Time).',
          'Choose a Group By dimension to split your data: Strategy, Session, Pair, Day of Week, Month, Direction, Emotion, Tag, Risk Bucket, Setup Type, Market, Week, or any custom field.',
          'Optionally apply filters by Strategy, Session, Direction, or Date range. Click the filter toggle to expand filter options.',
          'The preview updates in real-time as you change settings. Adjust the chart title if needed.',
          'When satisfied, click "Add Chart". The chart appears as a widget in the "Custom Charts" section of your dashboard.',
          'Widgets persist automatically in your browser. Remove a widget by clicking the × in its header.',
          'Use the "Edit Layout" button to reorder dashboard sections or hide/show sections.',
        ],
      },
    ],
  },
  {
    id: 'edge-discovery',
    title: 'Edge Discovery',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 22 12 12 22 2 12"/></svg>,
    subsections: [
      {
        heading: 'How It Works',
        body: 'Edge Discovery automatically analyzes every trade across every dimension to find statistically significant patterns.',
        bullets: [
          'Dimensions scanned: strategy, pair, session, direction, day of week, setup quality, entry hour, and all your custom fields.',
          'Every unique combination of values is scored. Example: Trend Follow × London × Tuesday × Long is one combination.',
          'Edge Score = win rate × average R × log(sample size) × consistency factor.',
        ],
      },
      {
        heading: 'Reading Results',
        body: 'Results are grouped into three categories with clear visual signals.',
        bullets: [
          'Proven Edges (green): high confidence, positive expectancy. These are the setups you should prioritize.',
          'Dragging Combos (red): statistically significant losing combinations. These are draining your P&L.',
          'Low Confidence (amber): promising signals with small sample sizes. Trade carefully and add more data.',
        ],
      },
      {
        heading: 'Cross Analysis',
        body: 'Compare any two dimensions side by side to find where your edge lives.',
        bullets: [
          'Select any two dimensions (e.g., Strategy × Session) and NOYRIS builds a comparison table.',
          'Each row shows: win rate, R multiple, trade count, and a proven/avoid signal.',
          'Available views: Strategy×Session, Direction×Day, Setup Quality×Market, and any two custom fields.',
          'Use this to answer questions like "Does Strategy A work better in London or New York?"',
        ],
      },
      {
        heading: 'Trading Plan Generation',
        body: 'Based on your edge discovery results, NOYRIS can generate a personalized trading plan.',
        bullets: [
          'Automatically extracts your top 3 proven edges and bottom 3 draining combos.',
          'Generates a plan with rules: "Trade these setups. Avoid these conditions."',
          'Export the plan as a printable PDF or save it as a reference within the app.',
        ],
      },
    ],
  },
  {
    id: 'cross-analysis',
    title: 'Cross Analysis',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m16 3 5 5-5 5"/><path d="M4 8h17"/><path d="m8 21-5-5 5-5"/><path d="M20 16H3"/></svg>,
    subsections: [
      {
        heading: 'Dimension Pairs',
        body: 'Cross Analysis lets you pick any two dimensions and instantly see how they interact. Each tab is a different pair.',
        bullets: [
          'Strategy × Session: which strategies perform best in London, NY, Asia, or Pacific?',
          'Direction × Day: are longs better on Tuesday and shorts better on Friday?',
          'Setup Quality × Market: does A+ setups work better in NQ than EURUSD?',
          'Additional pairs are created automatically from your custom fields.',
        ],
      },
      {
        heading: 'Reading the Table',
        body: 'Each row in the table represents a combination of values from both dimensions.',
        bullets: [
          'Combination: the specific pair of values (e.g., "Trend Follow × London").',
          'WR: win rate as a percentage. Green if ≥60%, red if <50%.',
          'R: average R multiple. Positive means the combination is profitable on average.',
          '#: number of trades in this combination. Higher = more reliable signal.',
          'Signal: green checkmark for proven edges, red X for combinations to avoid.',
        ],
      },
    ],
  },
  {
    id: 'data-lab',
    title: 'Data Lab & Custom Fields',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 22 22 2 22"/></svg>,
    subsections: [
      {
        heading: 'Field Types',
        body: 'Create custom fields of any type. Each type behaves differently in forms, charts, and edge discovery.',
        bullets: [
          'Number: accepts numeric values. Usable in formulas and as chart metrics.',
          'Text: free-text input. Usable as a group-by dimension in charts and edge discovery.',
          'Boolean: true/false toggle. Usable as a filter (e.g., "only trades where News Present = true").',
          'Select: predefined options (e.g., "Trending / Ranging / Volatile"). Usable as a dimension.',
          'Formula: auto-calculated from other fields using Math.js expressions.',
        ],
      },
      {
        heading: 'Step-by-Step: Creating a Custom Field',
        body: 'Custom fields let you track any data point alongside every trade. Here is the exact process:',
        visual: S.customFieldFlow,
        bullets: [
          'Open Data Lab from the sidebar. Navigate to the Field Manager tab.',
          'Click "Create Field" — a modal opens. Enter a name (no spaces, e.g., "MarketRegime", "EmotionScore").',
          'Choose the field type: Number, Text, Boolean (Yes/No), Select (dropdown), or Formula.',
          'If Select, enter comma-separated options (e.g., "Trending, Ranging, Volatile, Choppy").',
          'Assign it to a trade phase: Setup (Phase 1), Entry (Phase 2), or Review (Phase 3). This controls where the field appears in the Add Trade form.',
          'Click "Create Field". The field appears instantly in the trade form. Existing trades show empty values until filled.',
        ],
      },
      {
        heading: 'Using Custom Fields Across the App',
        body: 'Once created, custom fields integrate into every part of NOYRIS automatically:',
        visual: S.fieldIntegration,
        bullets: [
          'Trade Entry: fields render inline in the assigned phase. Select fields show a dropdown, Boolean shows a toggle, Number shows an input.',
          'Charts & Dashboard: use any custom field as a group-by dimension (e.g., "Win Rate by Market Regime") or as a chart metric (e.g., "Average Commission Paid").',
          'Edge Discovery: every custom field is automatically scanned as a dimension. NOYRIS will find patterns like "Trending × Long × London has 68% win rate".',
          'Formula Engine: reference custom field values by name in formulas. E.g., if you have a "Commission" number field, use it in: pnl - Commission.',
          'Filters: use Boolean and Select fields as filter criteria in Trade History, charts, and exports.',
        ],
      },
      {
        heading: 'Best Practices & Tips',
        body: 'Follow these guidelines to get the most out of custom fields:',
        bullets: [
          'Name consistently: use CamelCase (e.g., "MarketRegime") — no spaces makes formula reference easier.',
          'Choose the right type: use Select instead of Text when you have a fixed set of values — it enables better analytics.',
          'Formula fields work best for derived metrics: commission as % of P&L, risk-adjusted scores, custom R multiples.',
          'Don\'t over-create: each field adds a small overhead. Start with 5-10 fields that directly impact your trading decisions.',
          'Use phases intentionally: Setup-phase fields appear pre-trade (helps planning). Review-phase fields appear post-trade (helps analysis).',
          'Review periodically: disable fields you no longer use from Field Manager. They stay in your data but stop appearing in forms.',
        ],
      },
    ],
  },
  {
    id: 'formula-engine',
    title: 'Formula Engine',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>,
    subsections: [
      {
        heading: 'Syntax & Operators',
        body: 'Formulas use standard math notation powered by Math.js. No programming knowledge required.',
        bullets: [
          'Basic operators: +, -, *, /, parentheses ().',
          'Comparison: >, <, >=, <=, ==, != (returns 1 for true, 0 for false).',
          'Functions: abs(), round(), ceil(), floor(), min(), max(), sqrt(), log().',
        ],
      },
      {
        heading: 'Per-Trade Variables',
        body: 'These variables are available in per-trade formulas — they evaluate to the value of the current trade.',
        bullets: [
          'entry, exit — entry and exit prices.',
          'stopLoss, takeProfit — stop loss and take profit prices.',
          'positionSize — position size in lots.',
          'pnl — realized profit/loss in account currency.',
          'resultR — realized R multiple (P&L / risk amount).',
          'riskPercent — risk percentage set in the trade setup.',
          'riskAmount — risk amount in currency.',
          'holdMinutes, holdHours — trade duration in minutes or hours.',
          'win — 1 if winning trade (pnl > 0), 0 otherwise.',
          'loss — 1 if losing trade (pnl < 0), 0 otherwise.',
        ],
      },
      {
        heading: 'Per-Journal Variables',
        body: 'These aggregate variables are available in per-journal formulas — they evaluate across your entire journal.',
        bullets: [
          'totalTrades, totalWins, totalLosses, totalBreakeven — trade counts.',
          'winRate, lossRate, profitFactor — win rate %, loss rate %, gross wins / gross losses.',
          'expectancy, sharpeRatio, calmarRatio — key performance ratios.',
          'totalPnL, totalR, avgR — cumulative P&L, total R, and average R per trade.',
          'avgWin, avgLoss, largestWin, largestLoss — average and extreme trade values.',
          'maxDrawdown, maxDrawdownPct — maximum drawdown in currency and %.',
          'avgRiskPercent, avgRiskAmount — average risk across all trades.',
          'avgHoldMinutes — average hold time in minutes.',
          'tradingDays, pairsCount, strategiesCount — activity metrics.',
        ],
      },
      {
        heading: 'Example Formulas',
        body: 'Common formulas traders build in NOYRIS using real variable names.',
        bullets: [
          'Risk-adjusted return: pnl / (riskPercent / 100 * riskAmount)',
          'Net P&L after costs: pnl - commission (reference a custom Commission field)',
          'R:R ratio check: abs(exit - entry) / abs(stopLoss - entry)',
          'Win bonus: win * 1.5 (adds 1.5× weight to winning trades in custom metrics)',
          'Hold time penalty: pnl / max(holdHours, 0.01) (P&L per hour)',
        ],
      },
    ],
  },
  {
    id: 'csv-import',
    title: 'CSV Import',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="2 2 22 2 12 22"/></svg>,
    subsections: [
      {
        heading: 'Supported Brokers',
        body: 'NOYRIS auto-detects your broker from column headers and date formats. Manual override is available.',
        bullets: [
          'MetaTrader 4/5 (.csv, .hst) — auto-detects date format, direction (Buy/Sell).',
          'ThinkorSwim (.csv) — auto-detects date, symbol, side, quantity.',
          'Interactive Brokers (.csv, .xml) — supports flex queries and trade confirmations.',
          'NinjaTrader (.csv, .txt) — auto-detects date/time format and instrument.',
          'TradeStation (.csv) — supports both export formats.',
          'Darwinex (.csv) — maps Darwin metrics to standard fields.',
          'Generic CSV/TSV — manual column mapping with saveable templates.',
        ],
      },
      {
        heading: 'Import Flow',
        body: 'The import wizard walks you through four steps. Everything happens locally.',
        bullets: [
          'Drop: drag your CSV/TSV file onto the drop zone, or click to browse.',
          'Detect: broker is auto-detected. Confirm or override manually.',
          'Map: columns are auto-mapped to trade fields. Review and adjust if needed.',
          'Preview: see the first 10 rows with all mappings applied. Import when ready.',
        ],
      },
      {
        heading: 'Transform Rules',
        body: 'When auto-detection isn\'t enough, apply transform rules to clean your data.',
        bullets: [
          'Date format: specify input format (e.g., MM/dd/yyyy → yyyy-MM-dd).',
          'Multiplier: multiply a column by a value (e.g., P&L × 100,000 for contracts).',
          'Regex extraction: extract a substring from a column (e.g., symbol from "BTC/USDT").',
          'Templates: save your transform configuration for future imports from the same broker.',
        ],
      },
    ],
  },
  {
    id: 'multi-journal',
    title: 'Multi-Journal System',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg>,
    subsections: [
      {
        heading: 'Creating Journals',
        body: 'Journals are fully isolated trading accounts. Create as many as you need.',
        bullets: [
          'Recommended: one journal per live account, one for demo, one per funded challenge.',
          'Each journal has its own trade history, dashboard, charts, and edge discovery.',
          'Account size and currency are set per journal. P&L is calculated in the journal\'s currency.',
        ],
      },
      {
        heading: 'Switching & Management',
        body: 'Switch between journals instantly from the sidebar. No loading, no data loss.',
        bullets: [
          'Journal list appears in the sidebar above the navigation.',
          'Rename or delete journals from Settings → Journals.',
          'Export an entire journal as a JSON snapshot for archival or transfer.',
        ],
      },
    ],
  },
  {
    id: 'themes',
    title: 'Themes & Customization',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/></svg>,
    subsections: [
      {
        heading: 'Theme Categories',
        body: '71 handcrafted themes organized into four visual groups.',
        bullets: [
          'Dark (27 themes): NOYRIS Dark, serika dark, dracula, catppuccin, nord, gruvbox dark, everforest, tokyo night, one dark, material, chrome, night owl, monokai, ayu dark, cobalt, palenight, discord, github dark, charcoal, midnight purple, blood moon, red samurai, striker, graphite, abyss, swamp, suisei.',
          'Light (24 themes): NOYRIS Light, serika, paper, 9009, rose pine dawn, gruvbox light, solarized light, catppuccin latte, iceberg light, miami, cherry blossom, honey, lavender, menthol, mint, strawberry, blueberry light, froyo, botanical, cafe, leather, witch girl, peaches, dino.',
          'Dim (10 themes): blue twilight, ember glow, forest shade, jade shadow, nightfall, ocean mist, purple dusk, rose dusk, stone gray, amber haze — low contrast for eye comfort.',
          'Special (10 themes): matrix, cyberpunk, outrun, future funk, laser, neon city, vaporwave, superuser, evil eye, ocean deep — high visual impact.',
        ],
      },
      {
        heading: 'Card Styles',
        body: 'Beyond colors, customize the visual style of every card and panel.',
        bullets: [
          '8 presets: Glass, Neumorphic, Minimalist, Cyberpunk, Brutalist, Soft, Material, Flat.',
          'Adjust shadow intensity, hover effects, and border visibility in Settings.',
          'Font scale: 80%-120% in 5% increments. Border radius: 0-20px.',
          'Animation toggles: disable transitions for maximum performance.',
        ],
      },
      {
        heading: 'Creating Custom Themes',
        body: 'Fine-tune every color in the theme system.',
        bullets: [
          'Override background, surface, text, sub-text, accent, profit, and loss colors independently.',
          'Changes preview instantly on the sample chart and card mockup.',
          'Share themes by exporting the JSON configuration.',
        ],
      },
    ],
  },
  {
    id: 'export',
    title: 'Export & Reporting',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14"/><path d="m19 12-7 7-7-7"/></svg>,
    subsections: [
      {
        heading: 'Export Formats',
        body: 'Get your data out in the formats that are currently integrated.',
        bullets: [
          'CSV: all trades with custom field values and formula results resolved. Ready for Excel or Google Sheets. Supports date range, strategy, and tag filters.',
          'JSON: complete journal snapshot including settings, themes, and custom fields. Use for backup or transfer. Restore from Settings → Data Management.',
          'Edge Discovery results: export pattern analysis as CSV for external analysis.',
        ],
      },
      {
        heading: 'PDF Export (Technical Preview)',
        body: 'NOYRIS includes a PDF ExportCenter component that generates professional performance reports with summary stats, equity curves, and key charts. This component is built but not yet wired into the main navigation. If you are a developer or advanced user, you can access it from the component library. Full PDF export integration is planned for a future release.',
      },
    ],
  },
  {
    id: 'shortcuts',
    title: 'Keyboard Shortcuts',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h8"/></svg>,
    subsections: [
      {
        heading: 'Available Shortcuts',
        body: 'NOYRIS keeps the interface clean by relying on mouse-driven navigation. These minimal keyboard shortcuts are available:',
        bullets: [
          'Escape: Close any open modal, dialog, or dropdown. Also exits fullscreen chart view.',
          'Enter: Submit the active form or confirm an action (e.g., saving a trade, confirming a delete).',
          'Arrow keys (Up/Down): Navigate autocomplete suggestions in the trade entry form and screenshot gallery viewer.',
          'Tab / Shift+Tab: Move focus between form fields in the trade entry and settings panels.',
        ],
      },
    ],
  },
  {
    id: 'settings',
    title: 'Settings & Configuration',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    subsections: [
      {
        heading: 'Account Settings',
        body: 'Configure your trading parameters.',
        bullets: [
          'Account size: your base capital. Used for R-multiple calculation and risk metrics.',
          'Currency: display symbol for all monetary values ($, €, £, ¥, or custom).',
          'Default risk %: pre-fills the risk field in new trade setup.',
          'Default stop distance: optional pre-fill for stop loss distance.',
        ],
      },
      {
        heading: 'Display Settings',
        body: 'Control how NOYRIS looks and behaves.',
        bullets: [
          'Theme: pick from 71 themes or create your own.',
          'Card style: 8 visual presets for cards and panels.',
          'Font scale: 80-120% in 5% increments.',
          'Animations: enable or disable UI transitions.',
          'Border radius: 0-20px for all card corners.',
        ],
      },
      {
        heading: 'Data Management',
        body: 'Backup, reset, and manage your data.',
        bullets: [
          'Database location: view and change the data directory.',
          'Backup: create a timestamped backup of the current journal.',
          'Restore: import a JSON snapshot or SQLite backup.',
          'Reset journal: clears all trades and custom fields. Preserves settings and themes.',
          'Reset all: factory reset — clears everything including settings.',
        ],
      },
    ],
  },
  {
    id: 'governor',
    title: 'Risk Governor & Position Sizing',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    subsections: [
      {
        heading: 'What is the Risk Governor?',
        body: 'The Risk Governor is a real-time risk management system that enforces your trading rules automatically. It blocks losing patterns, sizes every position using proven methods, and stops you from breaching your risk limits. Think of it as a copilot that keeps you within your rules.',
        visual: S.governorMockup,
        bullets: [
          'Strict Mode: blocks trades matching your proven losing patterns before you enter. Requires an override code to bypass.',
          'Position Sizing: calculates the optimal position size using Fixed Fractional, Kelly Criterion, or Safe Kelly methods.',
          'Circuit Breakers: automatically halts trading when daily/weekly/monthly loss limits or drawdown limits are breached.',
          'Losing Streak Management: progressively reduces risk as consecutive losses mount, with an automatic cooldown at the critical threshold.',
          'Funded Account Integration: built-in presets for FTMO, Topstep, 5ers, and Apex — automatically enforces their challenge rules.',
        ],
      },
      {
        heading: 'Step-by-Step: Setting Up the Governor',
        body: 'Configure the Governor to match your trading rules and risk tolerance:',
        bullets: [
          'Open Settings → Risk Governor from the sidebar.',
          'Enable Strict Mode: toggle it on. Configure which rules to enforce: block on avoid patterns, warn on non-focus setups, enforce pre-trade checklist.',
          'Set your Position Sizing method: choose from Fixed Fractional, Full Kelly, Half Kelly, or Safe Kelly (see below for explanations).',
          'Configure Risk Limits: set max loss per trade (%), max daily loss ($ or %), max drawdown (%), max consecutive losses, and daily trade limit.',
          'Set Losing Streak thresholds: define how many consecutive losses trigger each severity level (default: 2/4/6/8).',
          'Optionally configure Funded Account rules if you are trading a prop firm challenge (see Funded Account Integration below).',
          'The Governor is now active. Every trade entry will be checked against your rules before execution.',
          'Governor status cards appear live on the Edge Discovery page, showing current losing streak, drawdown, today\'s P&L, and circuit breaker status at a glance.',
        ],
      },
      {
        heading: 'Position Sizing Methods Explained',
        body: 'NOYRIS supports four position sizing methods, each with different risk profiles. The method determines what % of your account is risked per trade. The default method is Safe Kelly, which balances capital preservation with growth.',
        visual: (
          <>
            <div style={{ marginBottom:8 }}>
              <div style={{ fontSize:'0.85rem', fontWeight:600, color:'#1a1a18', marginBottom:8 }}>Kelly Criterion Formula</div>
              {S.kellyFormula}
            </div>
            <div style={{ fontSize:'0.75rem', fontWeight:600, color:'#1a1a18', marginBottom:6 }}>Comparison: Recommended Risk % per Trade</div>
            {S.sizingBars([
              { label:'Fixed Fractional', pct:1.0, color:'#2980b9' },
              { label:'Safe Kelly (1/3)', pct:2.0, color:'#27ae60' },
              { label:'Half Kelly', pct:4.1, color:'#f39c12' },
              { label:'Full Kelly', pct:8.2, color:'#e74c3c' },
            ])}
          </>
        ),
        bullets: [
          'Fixed Fractional: risk a fixed % of your account on every trade (e.g., 1%). Simple, predictable, and the most conservative option. Best for beginners and high-frequency traders.',
          'Full Kelly: f* = (bp − q) / b where b = avg win / avg loss, p = win rate, q = 1 − p. Theoretically maximizes growth but causes extreme drawdowns (50%+). Not recommended for real trading.',
          'Half Kelly: 50% of the Full Kelly value. Significantly reduces volatility while preserving most of the growth. The most common choice among professional traders who use Kelly.',
          'Safe Kelly: min(Full Kelly / 3, 2%). Ultra-conservative. Caps risk at 2% maximum. Excellent for funded account challenges where drawdown limits are tight.',
          'Edge Confidence Scaling: when Edge Discovery data is available, the Governor automatically scales position size based on confidence level: High (100%), Medium (75%), Low (50%), Insufficient (25%).',
          'Streak & Drawdown Adjustments: position sizes are further reduced during losing streaks and drawdown periods. These adjustments apply on top of the chosen method.',
        ],
      },
      {
        heading: 'Losing Streak Management',
        body: 'As consecutive losses mount, the Governor progressively reduces your risk. This prevents "revenge trading" and preserves capital during drawdowns. When the critical threshold is reached, trading is halted entirely for a cooldown period.',
        visual: S.streakTable,
        bullets: [
          'Mild (2 losses): risk reduced by 25% (multiply position by 0.75). A gentle reminder to refocus.',
          'Moderate (3-4 losses): risk reduced by 50% (multiply by 0.50). The Governor is actively protecting your account.',
          'Severe (5-6 losses): risk reduced by 75% (multiply by 0.25). Only minimal position sizes are allowed.',
          'Critical (7+ losses): trading cooldown activated. No new trades allowed for the configured cooldown period (default: 1 day).',
          'Thresholds are configurable in Settings → Risk Governor. Adjust them based on your trading style and average win rate.',
          'The cooldown duration is also configurable. Longer cooldowns (2-3 days) are recommended after severe streaks to reset mentally.',
        ],
      },
      {
        heading: 'Circuit Breakers',
        body: 'Circuit breakers automatically halt trading when predefined risk limits are breached. Unlike losing streak management which is progressive, circuit breakers are hard stops — either you are within limits or you are blocked.',
        visual: S.circuitBreakerFlow,
        bullets: [
          'Daily Loss Limit: if your P&L for the day falls below the configured threshold, trading is halted until the next day.',
          'Max Drawdown: if your account drawdown exceeds the configured %, all trading is blocked. Recovery requires the drawdown to improve.',
          'Monthly Loss Limit: a hard stop on monthly losses. Useful for maintaining consistent monthly performance.',
          'Consecutive Loss Limit: separate from the streak management — a hard limit on consecutive losses before trading is blocked entirely.',
          'Daily Trade Limit: caps the number of trades per day. Useful for preventing overtrading and enforcing quality over quantity.',
          'Funded Account Override: when funded account rules are configured, their daily loss and drawdown limits take precedence over your personal settings.',
        ],
      },
      {
        heading: 'Funded Account Integration',
        body: 'NOYRIS includes built-in rule presets for major prop trading firms. When enabled, the Governor automatically enforces the firm\'s challenge rules — no manual tracking needed.',
        bullets: [
          'Supported firms: FTMO, TopstepTrader, 5ers, MyForexFunds, Apex. Select your firm and phase (Evaluation or Funded).',
          'Daily loss limit: automatically calculated from your starting balance and the firm\'s max daily loss %. Breaching this halts trading.',
          'Max drawdown: tracked from peak account value. The Governor monitors both trailing drawdown and starting-balance-based drawdown depending on the firm\'s rules.',
          'Profit target: the Governor tracks progress toward the profit target and notifies you when you are close. Hitting the target triggers a success state.',
          'Minimum trading days: the Governor tracks how many unique days you have traded. Useful for Evaluation phase requirements.',
          'Custom rules: select "Custom" to enter any firm\'s rules manually. This covers prop firms not in the preset list.',
        ],
      },
    ],
  },
  {
    id: 'challenges',
    title: 'Challenges — Prop Firm Tracking',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 6 9 6 9"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 18 9 18 9"/><path d="M4 22h16"/><path d="M10 22V2h4v20"/></svg>,
    subsections: [
      {
        heading: 'What Are Challenges?',
        body: 'The Challenges feature lets you track prop firm evaluation and funded account progress directly inside NOYRIS. Whether you are trading FTMO, Topstep, 5ers, Apex, or a custom challenge, the system monitors your compliance in real time — daily loss limits, max drawdown, profit targets, and minimum trading days — all calculated from your actual trade data.',
      },
      {
        heading: 'Creating a Challenge',
        body: 'Each challenge is linked to a dedicated journal, so trades are fully isolated per challenge.',
        bullets: [
          'Navigate to Challenges from the sidebar. Click the "+" button to open the Create Challenge wizard.',
          'Select a firm from the preset list: FTMO, TopstepTrader, 5ers, MyForexFunds, Apex, or Custom.',
          'Choose the phase: Phase 1 (Evaluation), Phase 2 (Verification), or Funded.',
          'Enter the account size and select which journal will hold the challenge trades. You can create a new journal or use an existing one.',
          'The system auto-configures daily loss limits, max drawdown, profit targets, and minimum trading days based on the firm preset. Custom challenges let you set each rule manually.',
          'The challenge appears on the Challenges list with live compliance gauges.',
        ],
      },
      {
        heading: 'Compliance Gauges',
        body: 'The challenge detail page shows four compliance gauges that update automatically as you log trades.',
        bullets: [
          'Daily Loss: tracks today\'s P&L against the firm\'s max daily loss. Turns red if breached.',
          'Max Drawdown: monitored from peak account value. Supports both trailing drawdown and starting-balance-based drawdown depending on the firm\'s rules.',
          'Profit Target: shows progress toward the profit target as a percentage. Hitting the target triggers a success state.',
          'Consistency Score: measures position size variance. A high score (80+) means you are trading consistently — required by many firms.',
        ],
      },
      {
        heading: 'Payouts & Scaling',
        body: 'For funded accounts, track payout requests and scaling progress.',
        bullets: [
          'Payouts tab: log payout requests with amounts and profit split percentages. Track status through pending → approved → paid → rejected.',
          'Scaling tab: view scaling tiers. Each tier shows the increased account size, profit split, and whether you have qualified.',
          'Each payout and scaling record is stored with the challenge and persists across sessions.',
        ],
      },
    ],
  },
  {
    id: 'faq',
    title: 'FAQ',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>,
    faq: true,
    items: [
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
        q: 'Is there a limit on how many trades I can log?',
        a: 'No. NOYRIS uses a local SQLite database with no artificial limits. Performance remains smooth even with tens of thousands of trades. The dashboard and charts use efficient aggregation queries.',
      },
      {
        q: 'Does NOYRIS support crypto trading?',
        a: 'Absolutely. The pair/symbol field is free-text, so BTC/USDT, ETH/BTC, and any other pair works without configuration. Edge Discovery and charts treat all pairs equally.',
      },
      {
        q: 'Can I use NOYRIS with multiple monitors?',
        a: 'Yes. NOYRIS supports multi-monitor setups. You can drag the window to any display, and the sidebar, dashboard, and charts all adapt to the available resolution.',
      },
      {
        q: 'How do I update the app?',
        a: 'NOYRIS checks for updates on launch. When a new version is available, a notification appears in the bottom bar. Click to download and install. All updates are free after purchase.',
      },
      {
        q: 'What happens when I reset my journal data?',
        a: 'Resetting clears all trades and custom fields but preserves your theme, settings, and account configuration. A confirmation dialog with a text input ("type RESET to confirm") prevents accidental resets.',
      },
      {
        q: 'Can I share my journal with a mentor or coach?',
        a: 'You can export individual journal reports as PDF or the full journal as JSON. A collaborative sharing feature is on the roadmap but not yet available. For now, share exports manually.',
      },
      {
        q: 'How often is NOYRIS updated?',
        a: 'Updates are released approximately every 4-6 weeks. The app checks for updates on launch and notifies you when a new version is available. All updates are free after purchase — no subscription, no upgrade fees.',
      },
      {
        q: 'Can I recover deleted trades?',
        a: 'If you have a backup (manual or JSON snapshot), you can restore it from Settings → Data Management. There is no undo for individual trade deletion, so regular backups are recommended.',
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>,
    subsections: [
      {
        heading: 'Import Errors',
        body: 'Most import issues are caused by date format mismatches or unexpected column layouts.',
        bullets: [
          'Wrong date format: use Transform Rules to specify the input format (e.g., MM/dd/yyyy → yyyy-MM-dd).',
          'Missing columns: ensure your CSV includes at minimum: date, symbol, direction, entry, exit. Other fields are optional.',
          'Locale issues: if numbers use commas as decimal separators (e.g., "1,07450"), set locale in import settings.',
          'Duplicate trades: NOYRIS checks for duplicate trade IDs. Disable this check in import settings if re-importing history.',
        ],
      },
      {
        heading: 'App Performance',
        body: 'NOYRIS is designed to handle large datasets, but some configurations can slow down.',
        bullets: [
          'Large journals (50,000+ trades): enable "Lazy Chart Rendering" in Settings → Performance.',
          'Many custom fields: formulas on every field can slow import. Disable auto-calc for fields you don\'t use in formulas.',
          'Memory usage: restart the app periodically if left open for weeks. Data is persisted and reloads on restart.',
        ],
      },
      {
        heading: 'Crash Recovery',
        body: 'If the app crashes, your data is not lost. NOYRIS writes to the database synchronously.',
        bullets: [
          'Restart the app. It will reopen to your last-used journal.',
          'If the app fails to start, delete the settings file at ~/Documents/NOYRIS/settings.json to reset to defaults.',
          'Log files are located at ~/Documents/NOYRIS/logs/. Attach these when reporting issues.',
        ],
      },
    ],
  },
]

const DOC_SLUGS: Record<string, string> = {
  'installation-setup': 'installation',
  'trade-entry': 'trade-entry',
  'dashboard-charts': 'dashboard',
  'edge-discovery': 'edge-discovery',
  'cross-analysis': 'cross-analysis',
  'data-lab-custom-fields': 'data-lab',
  'formula-engine': 'formula-engine',
  'csv-import': 'csv-import',
  'multi-journal': 'multi-journal',
  'themes-customization': 'themes',
  'export-reporting': 'export',
  'keyboard-shortcuts': 'shortcuts',
  'settings-configuration': 'settings',
  'risk-governor-position-sizing': 'governor',
  'challenges-prop-firm-tracking': 'challenges',
  'faq': 'faq',
  'troubleshooting': 'troubleshooting',
}

const REVERSE_DOC_SLUGS: Record<string, string> = {}
for (const [slug, id] of Object.entries(DOC_SLUGS)) {
  REVERSE_DOC_SLUGS[id] = slug
}

const DOC_META: Record<string, { title: string; description: string; keywords: string }> = {
  installation: {
    title: 'Installation & Setup Guide',
    description: 'How to download and install NOYRIS on Windows and macOS. First launch setup, data location, and backup instructions.',
    keywords: 'install noyris, noyris setup, noyris system requirements, download trading journal, noyris installation guide',
  },
  'trade-entry': {
    title: 'Trade Entry Guide — 3-Phase System',
    description: 'Learn how to log trades using the 3-phase system: pre-trade setup plan, entry execution, and post-trade review. Quick entry mode for high-volume traders.',
    keywords: 'how to log trades, trade entry guide, trading journal entry, pre trade plan, post trade review, trading checklist',
  },
  dashboard: {
    title: 'Dashboard & Charts — 14 Chart Types',
    description: 'Explore 14 trading chart types including equity curve, Monte Carlo simulation, session heatmap, bubble chart, and the custom chart builder. All charts explained.',
    keywords: 'trading charts explained, equity curve chart, monte carlo trading simulation, session heatmap, custom chart builder, trading dashboard guide',
  },
  'edge-discovery': {
    title: 'Edge Discovery — Find Your Trading Edge',
    description: 'Automatically discover winning and losing trading patterns. Learn how edge scoring works, how to read results, and generate a personalized trading plan.',
    keywords: 'how edge discovery works, find trading patterns, trading edge score, statistical edge detection, trading plan generator',
  },
  'cross-analysis': {
    title: 'Cross Analysis — Compare Trading Dimensions',
    description: 'Compare any two trading dimensions side by side. Strategy × Session, Direction × Day, Setup Quality × Market — find where your edge lives.',
    keywords: 'how to compare trading dimensions, strategy session analysis, trading dimension comparison, cross analysis guide',
  },
  'data-lab': {
    title: 'Data Lab & Custom Fields',
    description: 'Create custom trading fields of any type: number, text, boolean, select, or formula. Use in trade forms, charts, and edge discovery.',
    keywords: 'custom trading fields, data lab guide, trading field types, formula fields, custom fields trading journal',
  },
  'formula-engine': {
    title: 'Formula Engine — Custom Trading Formulas',
    description: 'Create custom trading formulas with Math.js. Syntax guide, available variables, and example formulas for risk analysis and performance metrics.',
    keywords: 'trading formula examples, math js trading, custom formula guide, risk adjusted return formula, trading metrics formula',
  },
  'csv-import': {
    title: 'CSV Import — Import Trades from Any Broker',
    description: 'Import trades from MetaTrader, ThinkorSwim, Interactive Brokers, NinjaTrader, TradeStation, and more. Auto-detection, column mapping, and transform rules.',
    keywords: 'import csv to trading journal, broker csv import, metatrader import guide, thinkorswim import, column mapping trading',
  },
  'multi-journal': {
    title: 'Multi-Journal System',
    description: 'Manage multiple trading journals for different accounts: live, demo, funded challenges. Fully isolated with independent dashboards and analytics.',
    keywords: 'multiple trading accounts journal, multi journal system, separate trading journals, trading account management',
  },
  themes: {
    title: 'Themes & Customization — 71 Themes',
    description: 'Customize NOYRIS with 71 handcrafted themes. Dark, light, dim, and special groups. 8 card styles, adjustable fonts, and custom theme creator.',
    keywords: 'customize trading app theme, noyris themes, dark theme trading journal, card styles, theme customization guide',
  },
  export: {
    title: 'Export & Reporting',
    description: 'Export trading data as CSV, PDF performance reports, chart images (PNG/SVG), or full journal JSON backup. Export filtered trade groups.',
    keywords: 'export trading data pdf, trading report export, noyris export guide, backup trading journal, export chart images',
  },
  shortcuts: {
    title: 'Keyboard Shortcuts',
    description: 'Complete list of NOYRIS keyboard shortcuts: global shortcuts, navigation, trade entry. Speed up your workflow with keyboard-driven operation.',
    keywords: 'trading app keyboard shortcuts, noyris shortcuts, keyboard shortcuts trading, quick trade entry shortcuts',
  },
  settings: {
    title: 'Settings & Configuration',
    description: 'Configure account settings, display preferences, data management, and backup/restore for your NOYRIS trading journal.',
    keywords: 'noyris settings guide, configure trading journal, account settings trading, data management trading, backup restore trading journal',
  },
  governor: {
    title: 'Risk Governor & Position Sizing Guide',
    description: 'Learn how to use the Risk Governor: strict mode, position sizing with Kelly Criterion, circuit breakers, losing streak management, and funded account integration for FTMO, Topstep, and more.',
    keywords: 'risk governor trading, kelly criterion explained, half kelly, fixed fractional position sizing, circuit breakers trading, losing streak management, funded account rules, ftmo rules, position size calculator',
  },
  challenges: {
    title: 'Challenges — Prop Firm Tracking Guide',
    description: 'Track prop firm evaluation and funded account challenges. FTMO, Topstep, 5ers, Apex support with live compliance gauges, daily loss tracking, max drawdown monitoring, profit targets, payouts, and scaling tiers.',
    keywords: 'prop firm challenge tracking, ftmo rules, topstep tracker, 5ers challenge, funded account tracker, challenge compliance gauges, trading challenge journal, payout tracking trading',
  },
  faq: {
    title: 'FAQ — Frequently Asked Questions',
    description: 'Answers to common questions about NOYRIS: operating systems, mobile support, data backup, broker import, trade limits, crypto trading, updates, and more.',
    keywords: 'trading journal faq, noyris faq, trading software questions, trading journal help, common trading questions',
  },
  troubleshooting: {
    title: 'Troubleshooting',
    description: 'Fix common issues with NOYRIS: import errors, app performance, crash recovery. Log file locations and reset instructions.',
    keywords: 'fix trading journal issues, noyris troubleshooting, import errors trading, crash recovery trading app, trading journal performance',
  },
}

export default function Docs() {
  const { docSlug } = useParams<{ docSlug: string }>()
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('installation')

  const sectionId = docSlug ? (DOC_SLUGS[docSlug] || null) : null
  const isDetail = !!sectionId
  const docMeta = sectionId ? DOC_META[sectionId] : null
  const currentSection = sectionId ? sections.find(s => s.id === sectionId) : null

  useEffect(() => {
    if (docSlug && !DOC_SLUGS[docSlug]) {
      navigate('/docs', { replace: true })
    }
  }, [docSlug, navigate])

  useEffect(() => {
    if (isDetail || !docSlug) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-100px 0px -65% 0px' },
    )

    const ids = sections.map((s) => s.id)
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [isDetail, docSlug])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isFAQ = (s: Section): s is FAQSection => 'faq' in s && s.faq === true

  const faqSection = sections.find(s => s.id === 'faq') as FAQSection | undefined
  const jsonLd = {
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://noyris.app/docs',
        name: 'NOYRIS Documentation',
        description: 'Complete documentation for the NOYRIS trading journal desktop application.',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://noyris.app/docs/#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
          { '@type': 'ListItem', position: 2, name: 'Docs', item: 'https://noyris.app/docs' },
        ],
      },
      ...(faqSection
        ? [{
            '@type': 'FAQPage' as const,
            '@id': 'https://noyris.app/docs/#faq',
            mainEntity: faqSection.items.map((item, i) => ({
              '@type': 'Question' as const,
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer' as const,
                text: item.a,
              },
            })),
          }]
        : []),
    ],
  }

  const activeSlug = sectionId ? REVERSE_DOC_SLUGS[sectionId] : undefined

  const renderSectionContent = (section: Section) => (
    <section
      key={section.id}
      id={section.id}
      style={{ scrollMarginTop: 100, marginBottom: '3.5rem' }}
    >
      <div style={{
        display: 'flex', alignItems: 'center', gap: '12px',
        marginBottom: '1.5rem', paddingBottom: '0.75rem',
        borderBottom: '1px solid rgba(0,0,0,0.08)',
      }}>
        <span style={{
          width: 36, height: 36, borderRadius: 10,
          background: '#4a5c1e', color: '#f5f2eb',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          {section.icon}
        </span>
        <h2 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.5rem', fontWeight: 700,
          color: '#1a1a18', margin: 0,
        }}>
          {section.title}
        </h2>
      </div>

      {isFAQ(section) ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {section.items.map((item, i) => (
            <div key={i} className="docs-subsection" style={{
              background: '#f0ece4', borderRadius: 12,
              padding: '1.25rem 1.5rem',
              border: '1px solid rgba(0,0,0,0.06)',
            }}>
              <div style={{
                fontSize: '0.88rem', fontWeight: 600,
                color: '#1a1a18', marginBottom: '0.5rem',
              }}>
                {item.q}
              </div>
              <div style={{
                fontSize: '0.82rem', color: '#555', lineHeight: 1.7,
              }}>
                {item.a}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {section.subsections.map((sub, i) => (
            <div key={i} className="docs-subsection" style={{
              background: '#f0ece4', borderRadius: 12,
              padding: '1.25rem 1.5rem',
              border: '1px solid rgba(0,0,0,0.06)',
            }}>
              <h3 style={{
                fontSize: '1rem', fontWeight: 600,
                color: '#1a1a18', margin: '0 0 0.6rem 0',
              }}>
                {sub.heading}
              </h3>
              <p style={{
                fontSize: '0.85rem', color: '#555', lineHeight: 1.7,
                margin: '0 0 0.8rem 0',
              }}>
                {sub.body}
              </p>
              {sub.visual && (
                <div style={{ margin: '0.75rem 0' }}>
                  {sub.visual}
                </div>
              )}
              {sub.bullets && (
                <ul style={{
                  listStyle: 'none', padding: 0, margin: 0,
                }}>
                  {sub.bullets.map((b, j) => (
                    <li key={j} style={{
                      fontSize: '0.82rem', color: '#555',
                      lineHeight: 1.7, marginBottom: '0.4rem',
                      paddingLeft: '1.2rem', position: 'relative',
                    }}>
                      <span style={{
                        position: 'absolute', left: 0, top: 0,
                        color: '#4a5c1e',
                      }}>—</span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  )

  if (isDetail && currentSection && docMeta) {
    return (
      <div className="page">
        <SEO
          title={docMeta.title}
          description={docMeta.description}
          canonical={`https://noyris.app/docs/${activeSlug}`}
          keywords={docMeta.keywords}
          jsonLd={{
            '@type': 'WebPage',
            name: `${docMeta.title} — NOYRIS`,
            description: docMeta.description,
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
                { '@type': 'ListItem', position: 2, name: 'Docs', item: 'https://noyris.app/docs' },
                { '@type': 'ListItem', position: 3, name: docMeta.title, item: `https://noyris.app/docs/${activeSlug}` },
              ],
            },
          }}
        />
        <style>{`
          @media(max-width:900px){
            .docs-layout{flex-direction:column!important;padding:1.5rem!important;}
          }
          @media(max-width:480px){
            .docs-layout{padding:1rem!important;}
            .docs-layout>main>section>div:first-child{gap:8px!important;margin-bottom:1rem!important;}
            .docs-layout>main li{font-size:0.78rem!important;margin-bottom:0.5rem!important;padding-left:1rem!important;}
            .docs-layout>main p{font-size:0.8rem!important;}
            .docs-subsection{padding:1rem!important;margin-bottom:1rem!important;}
          }
        `}</style>
        <div className="docs-layout" style={{
          display: 'flex', maxWidth: 1200, margin: '0 auto', padding: '2rem 3rem 4rem',
          gap: '2.5rem', minHeight: '80vh',
        }}>
          <aside style={{
            width: 220, flexShrink: 0, alignSelf: 'flex-start',
            position: 'sticky', top: 90,
            background: '#f0ece4', borderRadius: 12,
            border: '1px solid rgba(0,0,0,0.06)',
            padding: '1.25rem 0', overflow: 'hidden',
          }}>
            <div style={{
              padding: '0 1.25rem 0.75rem',
              fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase',
              color: '#999', fontWeight: 600,
            }}>
              Contents
            </div>
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  const slug = REVERSE_DOC_SLUGS[s.id]
                  navigate(slug ? `/docs/${slug}` : `/docs#${s.id}`)
                }}
                style={{
                  display: 'block', width: '100%', textAlign: 'left', border: 'none',
                  background: s.id === sectionId ? '#e0d8c8' : 'transparent',
                  color: s.id === sectionId ? '#1a1a18' : '#666',
                  fontWeight: s.id === sectionId ? 600 : 400,
                  padding: '0.5rem 1.25rem', fontSize: '0.82rem',
                  cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                  transition: 'all 0.15s',
                  borderLeft: s.id === sectionId ? '3px solid #4a5c1e' : '3px solid transparent',
                }}
              >
                {s.title}
              </button>
            ))}
          </aside>

          <main style={{ flex: 1, minWidth: 0 }}>
            {renderSectionContent(currentSection)}
          </main>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <SEO
        title="Docs"
        description="Complete documentation for NOYRIS trading journal: installation, trade entry, dashboard & charts, edge discovery, CSV import, 71 themes, FAQ & troubleshooting."
        canonical="https://noyris.app/docs"
        keywords="noyris documentation, trading journal guide, how to use trading journal, trading software help, trade logging tutorial"
        jsonLd={jsonLd as unknown as Record<string, unknown>}
      />
      <style>{`
        @media(max-width:900px){
          .docs-layout{flex-direction:column!important;padding:1.5rem!important;}
          .docs-layout>aside{width:100%!important;position:static!important;}
        }
        @media(max-width:480px){
          .docs-layout{padding:1rem!important;}
          .docs-layout>aside{padding:0.8rem 0!important;}
          .docs-layout>aside>div{padding:0 0.8rem 0.5rem!important;font-size:0.55rem!important;}
          .docs-layout>aside>button{padding:0.4rem 0.8rem!important;font-size:0.72rem!important;}
          .docs-layout>main>section{margin-bottom:2rem!important;}
          .docs-layout>main>section>div:first-child{gap:8px!important;margin-bottom:1rem!important;}
          .docs-layout>main>section>div:first-child>span{width:28px!important;height:28px!important;font-size:0.75rem!important;}
          .docs-layout>main>section>div:first-child>h2{font-size:1.2rem!important;}
          .docs-layout>main li{font-size:0.78rem!important;margin-bottom:0.5rem!important;padding-left:1rem!important;}
          .docs-layout>main p{font-size:0.8rem!important;}
          .docs-layout>main h3{font-size:0.95rem!important;}
          .docs-subsection{padding:1rem!important;margin-bottom:1rem!important;}
        }
      `}</style>
      <div className="docs-layout" style={{
        display: 'flex', maxWidth: 1200, margin: '0 auto', padding: '2rem 3rem 4rem',
        gap: '2.5rem', minHeight: '80vh',
      }}>
        <aside style={{
          width: 220, flexShrink: 0, alignSelf: 'flex-start',
          position: 'sticky', top: 90,
          background: '#f0ece4', borderRadius: 12,
          border: '1px solid rgba(0,0,0,0.06)',
          padding: '1.25rem 0', overflow: 'hidden',
        }}>
          <div style={{
            padding: '0 1.25rem 0.75rem',
            fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase',
            color: '#999', fontWeight: 600,
          }}>
            Contents
          </div>
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                const slug = REVERSE_DOC_SLUGS[s.id]
                navigate(slug ? `/docs/${slug}` : `/docs#${s.id}`)
              }}
              style={{
                display: 'block', width: '100%', textAlign: 'left', border: 'none',
                background: activeSection === s.id ? '#e0d8c8' : 'transparent',
                color: activeSection === s.id ? '#1a1a18' : '#666',
                fontWeight: activeSection === s.id ? 600 : 400,
                padding: '0.5rem 1.25rem', fontSize: '0.82rem',
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                transition: 'all 0.15s',
                borderLeft: activeSection === s.id ? '3px solid #4a5c1e' : '3px solid transparent',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== s.id) e.currentTarget.style.background = '#e8e2d6'
              }}
              onMouseLeave={(e) => {
                if (activeSection !== s.id) e.currentTarget.style.background = 'transparent'
              }}
            >
              {s.title}
            </button>
          ))}
        </aside>

        <main style={{ flex: 1, minWidth: 0 }}>
          {sections.map((section) => renderSectionContent(section))}
        </main>
      </div>
    </div>
  )
}
