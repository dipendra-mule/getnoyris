import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  BarChart3, Lightbulb, Calculator, RefreshCw,
  Scale, ArrowRightLeft, Target, Activity, TrendingUp, Trophy, TrendingDown,
} from "lucide-react";

import SEO from '../seo/SEO'
import {
  TXT, MUTED, MUTED2, CARD,
  BORDER, ACCENT, BG,
} from '../theme'
import {
  PositionSizeCalc, RiskRewardCalc, KellyCalc, ExpectancyCalc,
  BreakEvenCalc, CompoundingCalc, FundedAccountCalc,
  StrategySurvivalSim, DrawdownForecasterSim, TradeFrequencySim,
} from '../components/calculators/calculators'

const SECTIONS = [
  { id: "calculators", label: "Calculators" },
  { id: "simulators", label: "Simulators" },
] as const;
type SectionId = typeof SECTIONS[number]["id"];

const CALC_TABS = [
  { id: "position", icon: Scale, label: "Position" },
  { id: "rr", icon: ArrowRightLeft, label: "Risk-Reward" },
  { id: "kelly", icon: Target, label: "Kelly" },
  { id: "expectancy", icon: BarChart3, label: "Expectancy" },
  { id: "breakeven", icon: Activity, label: "Break-Even" },
  { id: "compound", icon: TrendingUp, label: "Growth" },
  { id: "funded", icon: Trophy, label: "Funded" },
] as const;
type CalcTabId = typeof CALC_TABS[number]["id"];

const SIM_TABS = [
  { id: "survival", icon: Target, label: "Survival" },
  { id: "drawdown", icon: TrendingDown, label: "Forecaster" },
  { id: "frequency", icon: BarChart3, label: "Frequency" },
] as const;
type SimTabId = typeof SIM_TABS[number]["id"];

type ToolId = CalcTabId | SimTabId;

const ALL_TOOLS: { id: ToolId; section: SectionId }[] = [
  ...CALC_TABS.map(t => ({ id: t.id as ToolId, section: "calculators" as SectionId })),
  ...SIM_TABS.map(t => ({ id: t.id as ToolId, section: "simulators" as SectionId })),
];

const TOOL_SECTION_MAP: Record<string, SectionId> = {};
for (const t of ALL_TOOLS) TOOL_SECTION_MAP[t.id] = t.section;

const SLUG_TO_TOOL_ID: Record<string, string> = {
  'position-size-calculator': 'position',
  'risk-reward-calculator': 'rr',
  'kelly-criterion-calculator': 'kelly',
  'expectancy-calculator': 'expectancy',
  'break-even-calculator': 'breakeven',
  'compounding-calculator': 'compound',
  'funded-account-calculator': 'funded',
  'strategy-survival-simulator': 'survival',
  'drawdown-forecaster': 'drawdown',
  'trade-frequency-simulator': 'frequency',
};

const TOOL_ID_TO_SLUG: Record<string, string> = {};
for (const [slug, id] of Object.entries(SLUG_TO_TOOL_ID)) {
  TOOL_ID_TO_SLUG[id] = slug;
}

const TAB_INFO: Record<string, { title: string; desc: string; howTo: string }> = {
  position: {
    title: "Position Sizing",
    desc: "The most important rule in trading is risk management. Position sizing ensures you never lose more than a predetermined percentage of your account on a single trade.",
    howTo: "Enter your account balance, risk percentage, and stop loss distance. The calculator will provide the exact lot size or units for your instrument."
  },
  rr: {
    title: "Risk-Reward & Expectancy",
    desc: "Strategy profitability isn't just about win rate; it's about the ratio of your average win to your average loss. Positive expectancy is the foundation of a trading edge.",
    howTo: "Adjust your Win Rate and R:R ratio to see your mathematical edge. An edge exists if your expectancy is greater than zero."
  },
  kelly: {
    title: "Kelly Criterion",
    desc: "The Kelly Criterion is a formula used to determine the optimal size of a series of bets to maximize long-term wealth. It balances risk and reward.",
    howTo: "Input your win rate, average win (R), and average loss (R). The calculator will suggest optimal position sizes for different risk profiles."
  },
  expectancy: {
    title: "Expectancy Calculator",
    desc: "Understand the true expected value of your edge per trade and over a full sample. A positive expectancy means your strategy is profitable over time.",
    howTo: "Enter your win rate, average win (R), and average loss (R) to calculate your expectancy. Adjust account size and risk to see projected P&L."
  },
  breakeven: {
    title: "Break-Even Win Rate",
    desc: "What's the minimum win rate you need to be profitable at a given R:R ratio? This helps you understand the baseline performance required for your strategy.",
    howTo: "Adjust the Risk-Reward Ratio slider to see the corresponding break-even win rate. The table shows common R:R ratios and their break-even points."
  },
  compound: {
    title: "Compounding & Growth",
    desc: "Compounding is the 'eighth wonder of the world'. This calculator helps you visualize the exponential growth of your capital when gains are reinvested over time.",
    howTo: "Set your starting balance, monthly return, and duration. Toggle 'Reinvest gains' to see the difference between simple and compound growth."
  },
  funded: {
    title: "Funded Account Simulator",
    desc: "Simulate your probability of passing a prop firm challenge given your trading stats. Understand how daily and maximum drawdown limits impact your success.",
    howTo: "Input your account size, daily/max drawdown limits, profit target, and your trading stats (win rate, risk, R:R). The simulator will estimate your pass probability."
  },
  survival: {
    title: "Strategy Survival",
    desc: "Calculates the mathematical probability of avoiding a specific ruin level. Essential for determining if your risk per trade is too high for your edge.",
    howTo: "Set your target ruin level (e.g., -20%) and risk per trade. A survival confidence above 80% is generally considered safe."
  },
  drawdown: {
    title: "Drawdown Forecaster",
    desc: "Predicts the expected depth and duration of losing streaks. Knowing your 'Realistic High' drawdown helps you stay calm when it actually happens.",
    howTo: "Review the distribution chart to see how often different drawdown depths occur. Focus on the 90th percentile as your worst-case scenario."
  },
  frequency: {
    title: "Trade Frequency Impact",
    desc: "Analyzes how scaling your trade volume affects your P&L curve. More trades increase growth but also compound drawdown variance.",
    howTo: "Compare the three lines representing different weekly volumes. Ensure your expectancy remains positive at higher volumes before scaling."
  },
};

const TOOL_KEYWORDS: Record<string, string> = {
  position: "position sizing calculator, risk management, lot size calculator, stop loss distance, trading risk calculator",
  rr: "risk reward ratio calculator, trading expectancy, reward to risk, strategy profitability calculator",
  kelly: "kelly criterion calculator, optimal position size, bet sizing formula, kelly formula trading",
  expectancy: "expectancy calculator, trading edge calculator, expected value trading, average win loss ratio",
  breakeven: "break even win rate, minimum win rate calculator, breakeven trading, RRR breakeven point",
  compound: "compounding calculator, trading growth calculator, reinvestment calculator, compound returns trading",
  funded: "prop firm challenge simulator, funded account calculator, drawdown limit calculator, trading challenge",
  survival: "strategy survival calculator, risk of ruin, trading survival probability, drawdown risk",
  drawdown: "drawdown forecaster, losing streak calculator, trading drawdown prediction, worst case drawdown",
  frequency: "trade frequency impact, trade volume calculator, scaling trading, trade frequency analysis",
};

export default function Tools() {
  const { toolSlug } = useParams<{ toolSlug: string }>();
  const navigate = useNavigate();
  const [rerunKey, setRerunKey] = useState(0);

  const toolId = toolSlug
    ? (SLUG_TO_TOOL_ID[toolSlug] || (TOOL_SECTION_MAP[toolSlug] ? toolSlug : undefined))
    : undefined;

  useEffect(() => {
    if (toolSlug && !toolId) {
      navigate('/tools', { replace: true });
    }
  }, [toolSlug, toolId, navigate]);

  const section: SectionId = toolId && TOOL_SECTION_MAP[toolId]
    ? TOOL_SECTION_MAP[toolId]
    : "calculators";

  const activeTab: ToolId | undefined = toolId && TOOL_SECTION_MAP[toolId]
    ? toolId as ToolId
    : undefined;

  const tabs = section === "calculators" ? CALC_TABS : SIM_TABS;
  const tabInfo = activeTab ? TAB_INFO[activeTab] : null;

  const tabBtn = (active: boolean): React.CSSProperties => ({
    padding: "7px 14px", borderRadius: 8, border: "none", cursor: "pointer",
    fontFamily: "inherit", fontSize: 12, fontWeight: active ? 700 : 400,
    background: active ? `${ACCENT}1a` : "none",
    color: active ? ACCENT : MUTED,
    transition: "all 0.15s",
  });

  const sectionBtn = (active: boolean): React.CSSProperties => ({
    padding: "8px 20px", borderRadius: 100, border: "none", cursor: "pointer",
    fontFamily: "inherit", fontSize: 13, fontWeight: active ? 600 : 400,
    background: active ? ACCENT : "transparent",
    color: active ? "#fff" : TXT,
    transition: "all 0.2s",
  });

  const toolLabel = activeTab
    ? tabs.find(t => t.id === activeTab)?.label || ""
    : "";

  return (
    <div className="tools-page" style={{ background: BG, minHeight: "100vh" }}>
      {activeTab ? (
        <SEO
          title={`${tabInfo?.title || toolLabel} — Free Trading Tool`}
          description={tabInfo?.desc || `Free ${toolLabel.toLowerCase()} calculator for traders. No sign-up required.`}
          canonical={`https://noyris.app/tools/${TOOL_ID_TO_SLUG[activeTab] || activeTab}`}
          keywords={TOOL_KEYWORDS[activeTab] || "trading calculator, free trading tools"}
          jsonLd={{
            '@type': 'WebPage',
            name: `${tabInfo?.title || toolLabel} — NOYRIS`,
            description: tabInfo?.desc || '',
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
                { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://noyris.app/tools' },
                { '@type': 'ListItem', position: 3, name: tabInfo?.title || toolLabel, item: `https://noyris.app/tools/${TOOL_ID_TO_SLUG[activeTab] || activeTab}` },
              ],
            },
          }}
        />
      ) : (
        <SEO
          title="Free Trading Tools"
          description="Professional-grade trading calculators and simulators: position sizing, Kelly criterion, expectancy, break-even, compounding, drawdown forecaster & more. Free, no sign-up."
          canonical="https://noyris.app/tools"
          keywords="trading calculator, position sizing calculator, Kelly criterion calculator, trading expectancy, drawdown calculator, trading tools free"
          jsonLd={{
            '@type': 'WebPage',
            name: 'Free Trading Tools — NOYRIS',
            description: 'Professional-grade trading calculators and simulators. All computations run locally in your browser.',
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://noyris.app/' },
                { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://noyris.app/tools' },
              ],
            },
          }}
        />
      )}
      <style>{`
        @media(max-width:900px){
          .tools-page .tools-header{padding:1.5rem 1.5rem 0!important;}
          .tools-page .tools-main{padding:0 1.5rem 1.5rem!important;}
          .tools-page .tools-tab-row{flex-wrap:wrap;gap:4px;}
          .tools-page .tools-tab-row>button{font-size:11px!important;padding:5px 10px!important;}
        }
        @media(max-width:600px){
          .tools-page .tools-header{padding:1rem 1rem 0!important;}
          .tools-page .tools-main{padding:0 1rem 1rem!important;}
          .tools-page .tools-header h1{font-size:22px!important;}
          .tools-page .tools-header>p{font-size:12px!important;}
          .tools-page .tools-section-toggle{gap:4px!important;}
          .tools-page .tools-section-toggle>button{font-size:11px!important;padding:5px 12px!important;}
          .tools-page [style*="repeat(8"]{grid-template-columns:repeat(4,1fr)!important;}
          .tools-page .tools-info-grid{grid-template-columns:1fr!important;}
        }
        @media(max-width:480px){
          .tools-page .tools-header{padding:0.8rem 0.8rem 0!important;}
          .tools-page .tools-main{padding:0 0.8rem 0.8rem!important;}
          .tools-page .tools-header h1{font-size:18px!important;}
          .tools-page .tools-header>p{font-size:11px!important;}
          .tools-page [style*="repeat(8"]{grid-template-columns:repeat(3,1fr)!important;gap:4px!important;}
          .tools-page [style*="repeat(8"]>div{padding:6px 3px!important;}
          .tools-page [style*="repeat(8"]>div>div{font-size:7px!important;}
          .tools-page [style*="repeat(8"]>div>div+div{font-size:9px!important;}
          .tools-page .tools-tab-row>button{font-size:10px!important;padding:4px 8px!important;}
          .tools-page .tools-section-toggle{gap:3px!important;padding-bottom:8px!important;}
          .tools-page .tools-section-toggle>button{font-size:10px!important;padding:4px 10px!important;}
        }
      `}</style>

      <div className="tools-header" style={{ maxWidth: 960, margin: "0 auto", padding: "2rem 3rem 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <Calculator style={{ width: 20, height: 20, color: ACCENT }} />
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, fontWeight: 700, color: TXT, margin: 0 }}>
            {tabInfo ? `${tabInfo.title} Calculator` : "Free Trading Tools"}
          </h1>
        </div>
        {tabInfo ? (
          <p style={{ fontSize: 14, color: MUTED2, lineHeight: 1.6, maxWidth: 560 }}>
            {tabInfo.desc}
          </p>
        ) : (
          <p style={{ fontSize: 14, color: MUTED2, lineHeight: 1.6, maxWidth: 560 }}>
            Professional-grade calculators and simulators to sharpen your edge &mdash; no sign-up required.
            All computations run locally in your browser.
          </p>
        )}

        <div className="tools-section-toggle" style={{ display: "flex", gap: 8, marginTop: 24, borderBottom: `1px solid ${BORDER}`, paddingBottom: 12 }}>
          {SECTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => {
                const firstId = s.id === "calculators" ? CALC_TABS[0].id : SIM_TABS[0].id;
                navigate(`/tools/${TOOL_ID_TO_SLUG[firstId] || firstId}`);
              }}
              style={sectionBtn(section === s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="tools-tab-row" style={{ display: "flex", gap: 4, marginTop: 16, paddingBottom: 10 }}>
          {tabs.map(t => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => navigate(`/tools/${TOOL_ID_TO_SLUG[t.id] || t.id}`)}
                style={tabBtn(isActive)}
              >
                {t.label}
              </button>
            );
          })}
          {section === "simulators" && (
            <div style={{ marginLeft: "auto" }}>
              <button
                onClick={() => setRerunKey(k => k + 1)}
                style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: `${ACCENT}1a`, border: `1px solid ${ACCENT}33`, borderRadius: 8, cursor: "pointer", fontFamily: "inherit", transition: "all 0.15s" }}
              >
                <RefreshCw style={{ width: 12, height: 12, color: ACCENT }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.06em" }}>Re-run</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <main key={rerunKey} className="tools-main" style={{ maxWidth: 960, margin: "0 auto", padding: "0 3rem 2rem", display: "flex", flexDirection: "column", gap: 16 }}>
        {activeTab ? (
          <>
            {activeTab === "position" && <PositionSizeCalc />}
            {activeTab === "rr" && <RiskRewardCalc />}
            {activeTab === "kelly" && <KellyCalc />}
            {activeTab === "expectancy" && <ExpectancyCalc />}
            {activeTab === "breakeven" && <BreakEvenCalc />}
            {activeTab === "compound" && <CompoundingCalc />}
            {activeTab === "funded" && <FundedAccountCalc />}
            {activeTab === "survival" && <StrategySurvivalSim />}
            {activeTab === "drawdown" && <DrawdownForecasterSim />}
            {activeTab === "frequency" && <TradeFrequencySim />}
          </>
        ) : (
          <>
            {section === "calculators" && (
              <>
                <PositionSizeCalc />
                <RiskRewardCalc />
                <KellyCalc />
                <ExpectancyCalc />
                <BreakEvenCalc />
                <CompoundingCalc />
                <FundedAccountCalc />
              </>
            )}
            {section === "simulators" && (
              <>
                <StrategySurvivalSim />
                <DrawdownForecasterSim />
                <TradeFrequencySim />
              </>
            )}
          </>
        )}

        <div className="tools-info-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, padding: 20, background: CARD, borderRadius: 12, border: `1px solid ${BORDER}` }}>
          <div>
            <h4 style={{ fontSize: 11, fontWeight: 600, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 8px" }}>{tabInfo?.title || "Data Privacy"}</h4>
            <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.5, margin: 0 }}>{tabInfo?.desc || "All calculations are performed locally in your browser. Your financial data never leaves your device."}</p>
          </div>
          <div>
            <h4 style={{ fontSize: 11, fontWeight: 600, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 8px" }}>Data Privacy</h4>
            <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.5, margin: 0 }}>All calculations are performed locally in your browser. Your financial data never leaves your device.</p>
          </div>
          <div style={{ padding: 14, background: `${ACCENT}0d`, border: `1px solid ${ACCENT}1a`, borderRadius: 8 }}>
            <h4 style={{ fontSize: 11, fontWeight: 600, color: ACCENT, textTransform: "uppercase", letterSpacing: "0.05em", margin: "0 0 8px", display: "flex", alignItems: "center", gap: 6 }}>
              <Lightbulb style={{ width: 12, height: 12 }} /> How to use
            </h4>
            <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.5, margin: 0 }}>{tabInfo?.howTo || "Select a tool above to get started."}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
