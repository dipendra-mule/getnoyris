import React, { useEffect, useState } from 'react'

interface DocSection {
  id: string
  title: string
  icon: React.ReactNode
  subsections: { heading: string; body: string; bullets?: string[] }[]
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
          'Choose a theme from the Themes panel — 18 options across dark, light, dim, and special groups.',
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
        body: 'The top row of your dashboard shows four key performance indicators at a glance.',
        bullets: [
          'Total Trades: count across the selected date range.',
          'Win Rate: percentage of profitable trades.',
          'Profit Factor: gross profit / gross loss. Above 1.0 is profitable.',
          'Discipline Score: average of your post-review self-ratings (1-5).',
        ],
      },
      {
        heading: 'Chart Types (14)',
        body: 'NOYRIS includes 14 chart types, each showing a different angle of your trading data.',
        bullets: [
          'Equity Curve — your P&L over time. The most important chart in trading.',
          'R Distribution — histogram of R multiples. Shows if your edge is consistent.',
          'Session Heatmap — win rate by session × day of week.',
          'P&L Calendar — daily profit/loss on a calendar grid.',
          'Bubble Chart — each trade as a bubble: size = P&L, position = entry date.',
          'Radar Chart — compare strategies across 5 metrics (win rate, avg R, PF, consistency, frequency).',
          'Waterfall — sequential P&L breakdown by trade.',
          'CDF (Cumulative Distribution) — probability curve of your R multiples.',
          'Treemap — hierarchical P&L by strategy → pair → direction.',
          'Funnel — trade count from setup → entry → SL hit → TP hit.',
          'Strategy Comparison — side-by-side metrics for up to 5 strategies.',
          'Monte Carlo — 1000 simulations of your trade sequence to estimate drawdown risk.',
          'Duration Scatter — trade duration vs. P&L. Spot if longer trades outperform.',
          'Rolling Expectancy — average expectancy over a rolling window of 20 trades.',
        ],
      },
      {
        heading: 'Chart Builder',
        body: 'Build custom charts from any combination of metrics and group-by dimensions.',
        bullets: [
          'Pick a metric: Win Rate, Avg R, Profit Factor, Trade Count, Total P&L, Avg P&L, R Multiple.',
          'Group by: Strategy, Pair, Direction, Session, Day, Month, Setup Quality, or any custom field.',
          'Filter by date range, strategy, or tags. Charts update in real time.',
          'Save custom charts as widgets on your dashboard.',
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
        heading: 'Creating & Managing Fields',
        body: 'Fields are created through the Data Lab panel. They appear inline in the matching trade phase.',
        bullets: [
          'Open Data Lab from the sidebar. Click "Create Field".',
          'Choose the field type, give it a name, and assign it to a phase (Setup/Entry/Review).',
          'Select fields get their options list. Formula fields get the expression editor.',
          'Fields appear in the trade form instantly. Existing trades show empty values until filled.',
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
        heading: 'Available Variables',
        body: 'Every trade exposes these variables for use in formulas.',
        bullets: [
          'entryPrice, exitPrice — entry and exit prices.',
          'positionSize — position size in units.',
          'pnl — realized profit/loss in account currency.',
          'resultR — realized R multiple (P&L / risk amount).',
          'riskPct — risk percentage set in the trade setup.',
          'account — account size at time of trade.',
          'commission — commission entered (or 0 if not set).',
          'slippage — slippage entered (or 0).',
          'duration — trade duration in minutes.',
          'direction — 1 for Long, -1 for Short.',
          'setupQuality — numeric value: A+=5, A=4, B=3, C=2, No Setup=1.',
        ],
      },
      {
        heading: 'Example Formulas',
        body: 'Common formulas traders build in NOYRIS.',
        bullets: [
          'Risk-adjusted return: pnl / (riskPct / 100 * account)',
          'Slippage cost: abs(entryPrice - exitPrice) * positionSize * 0.001',
          'Expectancy: avgWin * winRate - avgLoss * lossRate (use with aggregation in charts)',
          'Net P&L after commission: pnl - commission',
          'R:R ratio check: abs(exitPrice - entryPrice) / abs(stopPrice - entryPrice)',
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
        body: '85+ handcrafted themes organized into four visual groups.',
        bullets: [
          'Dark (22 themes): NOYRIS Dark, serika dark, dracula, catppuccin, nord, gruvbox dark, tokyo night, one dark, monokai, ayu dark, and more.',
          'Light (5 themes): serika, catppuccin latte, gruvbox light, rose pine dawn, paper.',
          'Dim (3 themes): blue twilight, forest shade, rose dusk — low contrast for eye comfort.',
          'Special (1 theme): cyberpunk — neon-on-dark for high visual impact.',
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
        body: 'Get your data out in the format you need.',
        bullets: [
          'CSV: all trades with custom field values and formula results resolved. Ready for Excel or Google Sheets.',
          'PDF: professional performance report with summary stats, equity curve, and key charts. Great for mentor reviews.',
          'PNG/SVG: export any chart as an image. Use for presentations, social media, or journal screenshots.',
          'JSON: complete journal snapshot including settings, themes, and custom fields. Use for backup or transfer.',
        ],
      },
      {
        heading: 'Exporting Trade Groups',
        body: 'Export specific subsets of your data, not just everything.',
        bullets: [
          'Export trades from a specific date range, strategy, or tag filter.',
          'Export the current chart view as an image with one click.',
          'Export edge discovery results as a CSV for external analysis.',
        ],
      },
    ],
  },
  {
    id: 'shortcuts',
    title: 'Keyboard Shortcuts',
    icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M8 16h8"/></svg>,
    subsections: [
      {
        heading: 'Global Shortcuts',
        body: 'Available from anywhere in the application.',
        bullets: [
          'Ctrl/Cmd + K: Quick search — search trades, strategies, and settings.',
          'Ctrl/Cmd + N: New trade — opens the Add Trade form.',
          'Ctrl/Cmd + ,: Open Settings.',
          'Ctrl/Cmd + B: Toggle sidebar.',
        ],
      },
      {
        heading: 'Navigation',
        body: 'Move between sections without reaching for the mouse.',
        bullets: [
          'Ctrl/Cmd + 1: Dashboard',
          'Ctrl/Cmd + 2: Trade History',
          'Ctrl/Cmd + 3: Edge Discovery',
          'Ctrl/Cmd + 4: Data Lab',
          'Ctrl/Cmd + 5: Charts',
          'Alt + Left/Right: Switch journals.',
        ],
      },
      {
        heading: 'Trade Entry',
        body: 'Speed up logging with keyboard-driven entry.',
        bullets: [
          'Tab/Shift+Tab: Move between fields.',
          'Ctrl/Cmd + S: Save current trade phase.',
          'Ctrl/Cmd + Enter: Save and advance to next phase.',
          'Escape: Close current form or modal.',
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
          'Theme: pick from 85+ themes or create your own.',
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

export default function Docs() {
  const [activeSection, setActiveSection] = useState('installation')

  useEffect(() => {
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
  }, [])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isFAQ = (s: Section): s is FAQSection => 'faq' in s && s.faq === true

  return (
    <div className="page">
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
              onClick={() => scrollToSection(s.id)}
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
          {sections.map((section) => (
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
          ))}
        </main>
      </div>
    </div>
  )
}
