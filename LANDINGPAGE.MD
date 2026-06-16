# NOYRIS Landing Page — Full Codebase Review

## Overview

A single-page marketing site + 3 sub-pages for **NOYRIS**, a desktop trading journal & analytics application. Built with React 18 + TypeScript + Vite. Styling is a hybrid of vanilla CSS (index.css) and extensive inline styles.

**Live URL:** https://noyris.app  
**Repository:** https://github.com/dipendra-mule/NOYRIS  
**Tagline:** *Find Your Trading edge.*

---

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | React 18 (no meta-framework) |
| Language | TypeScript 5 |
| Bundler | Vite 5 |
| Charts | Recharts 3.x |
| Icons | Lucide React |
| Animations | IntersectionObserver (custom hook) + CSS keyframes |
| Routing | State-based `useState<'home'|'docs'|'tools'|'edge'>` (no React Router) |
| CSS | Single `index.css` (878 lines) + inline styles |
| Fonts | Google Fonts: Playfair Display (headings) + Inter (body) |
| Package size | ~593 KB vendor (recharts), ~171 KB app |

---

## Directory Structure

```
src/
├── App.tsx                   # Root: Navbar + conditional page rendering + Footer
├── main.tsx                  # ReactDOM entry
├── index.css                 # ALL global CSS (878 lines, 5 responsive breakpoints)
├── vite-env.d.ts
├── components/
│   ├── Navbar.tsx            # Sticky top nav with 4 links + pricing CTA
│   ├── Hero.tsx              # Hero section with "Edge Cards" and heatmap
│   ├── Footer.tsx            # Simple footer with links + copyright
│   ├── MostTrackSection.tsx  # "Most Tracked" winning/losing combos
│   ├── DashboardSection.tsx  # Dashboard KPI preview
│   ├── TradeLoggingSection.tsx # 3-phase trade logging UI
│   ├── EdgeDiscoverySection.tsx # Edge Discovery heatmap + insight cards
│   ├── CrossAnalyzeSection.tsx  # Multi-dimensional cross-analysis
│   ├── DataLabSection.tsx    # Formula engine / derived fields
│   ├── CsvImportSection.tsx  # CSV import flow with broker detection
│   ├── ThemeSettingsSection.tsx # Theme color swatches
│   ├── ChartsCollage.tsx     # Horizontal scrolling chart carousel
│   ├── WhyDesktop.tsx        # "Why Desktop?" 3-card section
│   ├── TrustBar.tsx          # Trust metrics bar
│   ├── PricingSection.tsx    # Pricing card ($249 one-time)
│   ├── Testimonials.tsx      # Testimonial grid
│   ├── WhoIsForSection.tsx   # Target audience section
│   ├── HundredTradesCtaSection.tsx # CTA section
│   ├── FinalCTA.tsx          # Final call-to-action
│   ├── HowItWorks.tsx        # How it works 3-step
│   ├── DiscoverEdgeSection.tsx # **ORPHANED** — not imported anywhere
│   └── charts/               # 11 reusable chart widgets
│       ├── index.ts          # Re-exports all charts
│       ├── EquityCurveChart.tsx       # Area + line equity curve (185 lines)
│       ├── SessionDayHeatmapChart.tsx # Session × Day P&L heatmap (123 lines)
│       ├── StrategyComparisonChart.tsx # Multi-strategy line overlay (84 lines)
│       ├── DistributionChart.tsx       # R-multiple distribution bar (79 lines)
│       ├── HeatmapGridChart.tsx        # Generic heatmap grid (150 lines)
│       ├── BubbleChartWidget.tsx       # Bubble chart (68 lines)
│       ├── RadarChartWidget.tsx        # Strategy radar (61 lines)
│       ├── WaterfallChart.tsx          # P&L waterfall (56 lines)
│       ├── CDFChart.tsx                # Cumulative distribution (82 lines)
│       ├── TreemapChart.tsx            # Pair exposure treemap (185 lines)
│       └── StandardChartWidget.tsx     # Generic bar/line wrapper (158 lines)
├── pages/
│   ├── Docs.tsx              # Documentation/FAQ page (318 lines)
│   ├── Tools.tsx             # Free trading calculators (1106 lines — LARGEST FILE)
│   └── EdgePage.tsx          # Edge Discovery Engine (942 lines)
├── hooks/
│   └── useScrollAnimation.ts # IntersectionObserver fade-in hook
├── data/
│   ├── chartData.ts          # Seeded pseudo-random chart data generators (279 lines)
│   └── testimonials.ts       # Testimonial content array
├── types/
│   └── charts.ts             # Shared chart data type interfaces
└── lib/
    ├── csvParser.ts          # CSV/JSON parsing + field mapping (213 lines)
    ├── brokerDetect.ts       # Broker auto-detection logic (357 lines)
    └── edgeEngine.ts         # Statistical edge analysis engine (553 lines)
```

---

## Color Palette

### Brand Colors
```
Accent Green:  #4a5c1e   (primary green — buttons, highlights, em text)
Dark Card BG:  #1c2714   (hero cards, dashboards, pricing, footer)
Light BG:      #f5f2eb   (page background, warm off-white)
Card BG:       #f0ece4   (section cards, hover states)
Card Hover:    #e8e2d6   (darker card variant)
Text Primary:  #1a1a18   (near-black)
Text Muted:    #888/#666 (#999 for footer links)
```

### Semantic Colors (in-components, constants `TXT`/`MUTED`/`PROFIT`/`LOSS`/`WARN`/`ACCENT`/`BLUE`)
```
Profit Green:  #7ec95a   (win rates, positive P&L)
Loss Red:      #e05a5a   (loss rates, negative P&L)
Warning Amber: #d4a72c   (caution signals)
Accent Green:  #4a5c1e   (consistent with brand)
Blue:          #3b82f6   (rare use)
```

---

## App.tsx — Routing & Layout

**Navigation is state-based** (no React Router). `useState<'home'|'docs'|'tools'|'edge'>` controls which page renders.

```
App
├── <Navbar currentPage={page} onNavigate={setPage} />   ← ALWAYS visible
├── {page === 'home' && <div className="page">           ← Home sections
│     Hero, MostTrack, EdgeDiscovery, CrossAnalyze,
│     Dashboard, CsvImport, HundredTradesCta, Pricing,
│     TradeLogging, ChartsCollage, Testimonials, TrustBar,
│     WhyDesktop, DataLab, ThemeSettings, FinalCTA
│   </div>}
├── {page === 'docs' && <Docs onNavigate={setPage} />}
├── {page === 'tools' && <Tools onNavigate={setPage} />}
├── {page === 'edge' && <EdgePage onNavigate={setPage} />}
└── <Footer />                                            ← ALWAYS visible
```

### Navbar (Navbar.tsx)
- Sticky top bar with scroll shadow
- 4 links: Features (scrolls to #features on home, navigates home otherwise), Docs, Tools, Edge
- Active page is highlighted (bold + dark color)
- "See pricing" ghost button scrolls to `#pricing`
- "Get NOYRIS — $249" solid button scrolls to `#pricing`

---

## Home Page Sections (in order from top to bottom)

1. **Hero** — Two-column layout: left has tagline + benefit list + CTAs; right has 3 stacked dark cards showing "Your Best Edge", "Your Worst Drag", and a Session×Day heatmap with floating trade tickers.

2. **Most TrackSection** — Two overlapping dark cards showing winning vs losing trade combinations with horizontal bar charts and an insight footer.

3. **EdgeDiscoverySection** — Interactive heatmap (Session×Day, Pair×Session, Strategy×Day) with selectable tabs and insight cards below.

4. **CrossAnalyzeSection** — Multi-dimensional cross-analysis with two selectors (dimension X vs dimension Y) and a results table.

5. **DashboardSection** — Desktop app dashboard preview with KPI grid and mini chart mockups.

6. **CsvImportSection** — CSV import flow mockup showing drop zone, broker detection, field mapping, progress stepper, and supported brokers strip.

7. **HundredTradesCtaSection** — CTA section.

8. **PricingSection** — Dark background pricing card: $249 one-time (was $599), list of features, "30-day money-back guarantee".

9. **TradeLoggingSection** — 3-phase trade logging UI (Pre-Trade Plan, Real-Time Execution, Post-Trade Review).

10. **ChartsCollage** — Horizontal auto-scrolling carousel showing all 11 chart types.

11. **Testimonials** — 5 testimonials in a responsive grid, each with a green top border accent.

12. **TrustBar** — Metrics bar (trustpilot score, downloads, trades analyzed, etc.) on a darker background.

13. **WhyDesktop** — 3-column "Why Desktop?" section explaining benefits.

14. **DataLabSection** — Formula engine preview showing computed field cards and a formula expression builder.

15. **ThemeSettingsSection** — 33 color swatches and 5 card preset styles.

16. **FinalCTA** — Closing call-to-action with "Get NOYRIS — $249" button.

---

## Sub-Pages

### Docs (Docs.tsx — 318 lines)
- **Layout:** Sticky sidebar navigation (6 sections) + main content
- **Sections:** Getting Started, Trade Entry, Edge Discovery, Formulas & Data Lab, Journals & Funded Accounts, FAQ
- **Content:** Static text with bullet lists and FAQ accordion cards
- **Styling:** Inline styles + `.docs-*` CSS classes

### Tools (Tools.tsx — 1106 lines) — LARGEST FILE
- **Layout:** Single column with responsive tabs
- **Tabs:** Calculators (Position Size, Risk/Reward, Pip Value, Margin, Funded Account) | Simulators (Strategy Survival, Drawdown Forecaster, Trade Frequency)
- **Calculators:** Interactive forms with Recharts visualizations and results cards
- **Simulators:** Monte Carlo-style simulations with animated charts
- **Footer area:** Info grid showing active tab description, data privacy note, and usage tips
- **Styling:** All inline styles with constants TXT/MUTED/ACCENT etc., plus responsive `<style>` tag

### EdgePage (EdgePage.tsx — 942 lines)
- **Layout:** Multi-phase wizard (Upload → Map → Results) with progress stepper
- **Upload phase:** File drag-and-drop zone, auto-broker detection, sample data button
- **Map phase:** Field mapping interface (detected fields → OUR_FIELDS)
- **Results phase:** Trading Efficiency Score gauge, locked analysis grid (Session×Day, Pair×Session, etc.), key insights, sample CTA
- **Styling:** All inline styles with constants, plus responsive `<style>` tag
- **Note:** This page no longer has an inline nav — it uses the main Navbar from App.tsx

---

## Chart Components (src/components/charts/)

All charts use **Recharts**. Located in `charts/` with a barrel `index.ts` export.

| Chart | File | Lines | Recharts Components Used |
|---|---|---|---|
| EquityCurveChart | EquityCurveChart.tsx | 185 | AreaChart, LineChart, ReferenceLine, Tooltip |
| SessionDayHeatmapChart | SessionDayHeatmapChart.tsx | 123 | Custom SVG grid |
| StrategyComparisonChart | StrategyComparisonChart.tsx | 84 | LineChart, Legend |
| DistributionChart | DistributionChart.tsx | 79 | BarChart, ReferenceLine |
| HeatmapGridChart | HeatmapGridChart.tsx | 150 | Custom SVG grid |
| BubbleChartWidget | BubbleChartWidget.tsx | 68 | ScatterChart, ZAxis |
| RadarChartWidget | RadarChartWidget.tsx | 61 | RadarChart, PolarGrid |
| WaterfallChart | WaterfallChart.tsx | 56 | BarChart, ReferenceLine |
| CDFChart | CDFChart.tsx | 82 | AreaChart |
| TreemapChart | TreemapChart.tsx | 185 | Custom SVG (not Recharts) |
| StandardChartWidget | StandardChartWidget.tsx | 158 | LineChart, BarChart, ComposedChart |

---

## Data Generation (src/data/chartData.ts)

Uses a **seeded PRNG** (`mulberry32` with seed 42) to generate realistic-looking financial data deterministically. Generators produce:

- Equity curve data (180 points)
- Monthly P&L (12 months)
- Session × Day heatmap cells (20 cells)
- Win rate heatmap (20 cells)
- R-multiple distribution (8 bins)
- Strategy radar data (5 strategies × 5 metrics)
- Strategy comparison equity curves (5 strategies × 60 points)
- Trade scatter data (100 points)
- Waterfall data (8 items)
- Treemap data (8 pairs)
- Bubble widget data (8 points)
- CDF data (100 points)
- Generic heatmap grid data (rows × cols)

---

## Library Functions (src/lib/)

### csvParser.ts (213 lines)
- `parseCSV(text: string)` — Parses raw CSV text into rows of Record<string, string>
- `parseJSON(text: string)` — Parses raw JSON text into rows
- `OUR_FIELDS` — 14 standard field definitions with display names, types, descriptions
- `convertRowsToTradesWithMapping(rows, mapping)` — Maps raw CSV columns to OUR_FIELDS

### brokerDetect.ts (357 lines)
- `detectBroker(rows, columnNames)` — Auto-detects broker from column patterns
- Detects: **MT4, MT5, Interactive Brokers, TOS, NinjaTrader, Tradovate, TradingView, Edgewonk, Tradervue, Manual**
- Returns confidence scores + column mapping suggestions

### edgeEngine.ts (553 lines)
- `runEdgeAnalysis(trades, dimensions)` — Full statistical edge analysis
- `buildGenericMatrix(trades, rowDim, colDim)` — 2D aggregation matrix
- `computeReportInsights(matrix)` — Generates insight text
- `computeTradingScore(trades)` — Composite discipline/performance score
- `computeImprovedScore(current, matrix)` — Projected improved score
- Statistical tests: t-test significance, win rate, profit factor, expectancy

---

## Styling Architecture

### CSS File (index.css — 878 lines)
Single file covers ALL styles, organized by section:
- Reset + fonts + body (lines 1-5)
- Navbar (9-27)
- Collage Cards (29-45)
- Hero + Card Stack (54-224)
- Section Shared (235-256)
- Feature Sections (258-end)
- Each home section has its own CSS block (MostTrack, Dashboard, Edge, etc.)
- Pricing, Testimonials, CTA, Footer, Docs
- 5 responsive breakpoints: 900px, 768px, 600px, 480px (with nested mobile-first adjustments)

### Inline Styles
Sub-pages (Tools, EdgePage) use **heavy inline styling** with JS constants for colors. They also inject `<style>` tags for responsive rules targeting specific class names.

### Tailwind CSS
Tailwind is configured (tailwind.config in root) but only the `content` option is set — it generates almost no utility classes. The warning "The `content` option in your Tailwind CSS configuration is missing or empty" appears at build time.

---

## Home Section Order (as of latest App.tsx)

1. `<Hero />`
2. `<MostTrackSection />`
3. `<EdgeDiscoverySection />`
4. `<CrossAnalyzeSection />`
5. `<DashboardSection />`
6. `<CsvImportSection />`
7. `<HundredTradesCtaSection />`
8. `<PricingSection />`
9. `<TradeLoggingSection />`
10. `<ChartsCollage />`
11. `<Testimonials />`
12. `<TrustBar />`
13. `<WhyDesktop />`
14. `<DataLabSection />`
15. `<ThemeSettingsSection />`
16. `<FinalCTA />`

---

## Key Observations for LLM Context

1. **No React Router** — Navigation is managed via `useState` in App.tsx. All pages share a single URL (`/`), no deep-linking.

2. **Massive inline styles** — Tools.tsx (1106 lines) and EdgePage.tsx (942 lines) contain almost all styling inline with color constants. This makes them very long.

3. **CSS is a single file** — `index.css` at 878 lines with all responsive breakpoints in one place. No CSS modules, no CSS-in-JS.

4. **DiscoverEdgeSection.tsx is orphaned** — Imported nowhere, likely a leftover.

5. **Tailwind is unused** — Installed as dependency but generates no meaningful CSS. The build shows a warning about missing content configuration.

6. **Chart data is deterministic** — Seeded PRNG (seed 42) ensures data is consistent across renders. All data generators live in `src/data/chartData.ts`.

7. **Edge engine is statistical** — `edgeEngine.ts` does real computation (t-test, win rate, profit factor, expectancy). It's not just mock data.

8. **Broker detection is rule-based** — `brokerDetect.ts` uses column name pattern matching, not ML.

9. **No backend** — Everything runs client-side. The "Get NOYRIS" buttons link to an external URL.

10. **framer-motion is installed but imported nowhere** — Listed in package.json but unused across the entire codebase.

11. **Build output is manually chunked** — `vendor-recharts` and `vendor-framer` are separate chunks (though framer is unused).

12. **Color constants are duplicated** — Tools.tsx, EdgePage.tsx, and some sections define their own `TXT`, `MUTED`, `ACCENT` etc. constants rather than importing from a shared theme file.

---

## Build & Run

```bash
npm run dev      # Start Vite dev server
npm run build    # TypeScript check + production build
npm run preview  # Preview production build
```

Build output goes to `dist/`. Chunk size warning limit set to 700 KB.
