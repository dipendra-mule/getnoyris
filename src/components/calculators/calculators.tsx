import React, { useState, useMemo } from 'react'
import {
  LineChart, Line, AreaChart, Area, BarChart, ComposedChart,
  Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell, Legend,
} from 'recharts'
import {
  Scale, ArrowRightLeft, Target, Activity, Percent, TrendingUp, Trophy,
  TrendingDown, BarChart3, Zap, AlertTriangle, Lightbulb, Calculator,
  RefreshCw, Ruler,
} from 'lucide-react'
import { useThemeColors, TXT, CARD, INP_BG, PROFIT, LOSS, WARN, BLUE, ACCENT, BG } from '../../theme'
import { fmt$, fmt$Full, Divider, SectionHeader, ResultCard, ResultGrid, NumInput, SliderInput } from './shared'

export function PositionSizeCalc() {
  const C = useThemeColors()
  const [account, setAccount] = useState(10000);
  const [riskPct, setRiskPct] = useState(1);
  const [entry, setEntry] = useState(1.1000);
  const [stop, setStop] = useState(1.0950);
  const [instrument, setInstrument] = useState("forex");
  const [lotSize, setLotSize] = useState(100000);
  const [pipVal, setPipVal] = useState(10);

  const riskAmt = (account * riskPct) / 100;
  const priceDist = Math.abs(entry - stop);
  const pipDist = instrument === "forex" ? priceDist * 10000 : priceDist;
  const positionUnits = priceDist > 0 ? riskAmt / priceDist : 0;
  const positionLots = instrument === "forex" ? positionUnits / lotSize : positionUnits;

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={Scale} title="Position Size Calculator" desc="Calculate your exact position size based on risk tolerance and stop distance." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 8 }}>
        <NumInput label="Account Size" value={account} onChange={setAccount} min={100} step={100} prefix="$" />
        <NumInput label="Risk %" value={riskPct} onChange={setRiskPct} min={0.1} max={10} step={0.1} suffix="%" />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <label style={{ fontSize: 10, fontWeight: 600, color: C.MUTED, textTransform: "uppercase", letterSpacing: "0.06em" }}>Instrument</label>
          <select
            value={instrument}
            onChange={e => setInstrument(e.target.value)}
            style={{ width: "100%", padding: "8px 10px", background: INP_BG, border: `1px solid ${C.BORDER2}`, color: TXT, fontSize: 12, fontFamily: "monospace", outline: "none", borderRadius: 8, boxSizing: "border-box", cursor: "pointer", appearance: "none" }}
          >
            <option value="forex">Forex (pairs)</option>
            <option value="index">Index / CFD</option>
            <option value="crypto">Crypto</option>
            <option value="stock">Stock</option>
          </select>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        <NumInput label="Entry Price" value={entry} onChange={setEntry} step={0.0001} />
        <NumInput label="Stop Loss" value={stop} onChange={setStop} step={0.0001} />
      </div>
      {instrument === "forex" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginTop: 16 }}>
          <NumInput label="Lot Size (units)" value={lotSize} onChange={setLotSize} min={1000} step={1000} />
          <NumInput label={`Pip Value ($/lot)`} value={pipVal} onChange={setPipVal} min={0.01} step={0.01} />
        </div>
      )}
      <Divider />
      <ResultGrid>
        <ResultCard label="Risk Amount" value={fmt$(riskAmt)} accent={LOSS} />
        <ResultCard label="Stop Distance" value={instrument === "forex" ? `${pipDist.toFixed(1)} pips` : priceDist.toFixed(4)} accent={WARN} />
        <ResultCard label="Position Size" value={instrument === "forex" ? `${positionLots.toFixed(2)} lots` : positionUnits.toFixed(4)} accent={PROFIT} />
        <ResultCard label="Units" value={positionUnits.toFixed(0)} accent={BLUE} />
      </ResultGrid>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, marginTop: 12, background: INP_BG, border: `1px solid ${C.BORDER}`, borderRadius: 8 }}>
        <Zap style={{ width: 16, height: 16, color: `${ACCENT}99` }} />
        <span style={{ fontSize: 11, color: C.MUTED2, fontFamily: "monospace", fontStyle: "italic" }}>{riskPct}% risk &middot; ${account.toLocaleString()} account &rarr; risk ${riskAmt.toFixed(2)} per trade</span>
      </div>
    </div>
  );
}

export function RiskRewardCalc() {
  const C = useThemeColors()
  const [entry, setEntry] = useState(100);
  const [stop, setStop] = useState(97);
  const [tp, setTp] = useState(106);
  const [posSize, setPosSize] = useState(10);
  const [direction, setDir] = useState<"long" | "short">("long");

  const isLong = direction === "long";
  const riskPts = isLong ? Math.abs(entry - stop) : Math.abs(stop - entry);
  const rwdPts = isLong ? Math.abs(tp - entry) : Math.abs(entry - tp);
  const riskAmt = riskPts * posSize;
  const rwdAmt = rwdPts * posSize;
  const rr = riskPts > 0 ? rwdPts / riskPts : 0;
  const beWR = riskPts > 0 && rr >= 0 ? (1 / (1 + rr)) * 100 : 0;
  const rMultiple = rr;
  const rrColor = rr >= 2 ? PROFIT : rr >= 1 ? WARN : LOSS;

  const btnStyle = (active: boolean): React.CSSProperties => ({
    display: "inline-flex", alignItems: "center", justifyContent: "center", whiteSpace: "nowrap",
    padding: "6px 14px", fontSize: 12, fontWeight: active ? 600 : 400, transition: "all 0.15s",
    borderRadius: 6, border: "none", cursor: "pointer", fontFamily: "inherit",
    background: active ? BG : "transparent", color: active ? TXT : C.MUTED,
    boxShadow: active ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
  });

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={ArrowRightLeft} title="Risk-Reward Planner" desc="Map your trade before entry &mdash; know your exact risk and reward in dollars and R." />
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
        <div style={{ display: "inline-flex", height: 36, alignItems: "center", background: INP_BG, padding: 3, borderRadius: 8, border: `1px solid ${C.BORDER}` }}>
          <button type="button" onClick={() => setDir("long")} style={btnStyle(isLong)}>
            <TrendingUp style={{ width: 14, height: 14, marginRight: 6 }} /> Long
          </button>
          <button type="button" onClick={() => setDir("short")} style={btnStyle(!isLong)}>
            <TrendingDown style={{ width: 14, height: 14, marginRight: 6 }} /> Short
          </button>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16 }}>
        <NumInput label="Entry" value={entry} onChange={setEntry} step={0.01} />
        <NumInput label="Stop Loss" value={stop} onChange={setStop} step={0.01} />
        <NumInput label="Take Profit" value={tp} onChange={setTp} step={0.01} />
        <NumInput label="Size (units)" value={posSize} onChange={setPosSize} min={0.01} step={0.01} />
      </div>
      <Divider />
      <ResultGrid>
        <ResultCard label="Risk Amount" value={fmt$(riskAmt)} accent={LOSS} />
        <ResultCard label="Reward Amount" value={fmt$(rwdAmt)} accent={PROFIT} />
        <ResultCard label="R:R Ratio" value={`1 : ${rr.toFixed(2)}`} accent={rrColor} sub={rr >= 2 ? "Excellent" : rr >= 1.5 ? "Good" : rr >= 1 ? "Acceptable" : "Too low"} />
        <ResultCard label="R Multiple" value={`${rMultiple.toFixed(2)}R`} accent={rrColor} />
        <ResultCard label="Break-Even WR" value={`${beWR.toFixed(1)}%`} accent={BLUE} sub="Min win rate to profit" />
        <ResultCard label="Risk Pts" value={riskPts.toFixed(4)} accent={WARN} />
      </ResultGrid>
      <div style={{ marginTop: 16, padding: 20, background: INP_BG, borderRadius: 10, border: `1px solid ${C.BORDER}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 0.02, pointerEvents: "none", backgroundImage: "radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)", backgroundSize: "16px 16px" }} />
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 12 }}>
          {[
            { label: "SL", price: stop, color: LOSS },
            { label: "Entry", price: entry, color: WARN },
            { label: "TP", price: tp, color: PROFIT },
          ].sort((a, b) => a.price - b.price).map((p, i, arr) => (
            <React.Fragment key={p.label}>
              <div style={{ textAlign: "center", zIndex: 10, background: `${BG}bb`, backdropFilter: "blur(8px)", padding: "6px 10px", borderRadius: 8, border: `1px solid ${C.BORDER}`, minWidth: 70 }}>
                <div style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.02em", color: p.color }}>{p.label}</div>
                <div style={{ fontSize: 11, fontFamily: "monospace", fontWeight: 700 }}>{p.price.toFixed(4)}</div>
              </div>
              {i < arr.length - 1 && (
                <div style={{ flex: 1, position: "relative", height: 3, minWidth: 20 }}>
                  <div style={{ position: "absolute", inset: 0, borderRadius: 4, opacity: 0.4, background: i === 0 ? (isLong ? LOSS : PROFIT) : (isLong ? PROFIT : LOSS) }} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

export function KellyCalc() {
  const C = useThemeColors()
  const [winRate, setWinRate] = useState(55);
  const [avgWin, setAvgWin] = useState(1.5);
  const [avgLoss, setAvgLoss] = useState(1.0);

  const p = winRate / 100;
  const q = 1 - p;
  const b = avgLoss > 0 ? avgWin / avgLoss : 0;
  const kelly = b > 0 ? (b * p - q) / b : 0;
  const full = Math.max(0, kelly * 100);
  const half = full / 2;
  const safe = Math.min(full / 3, 2);
  const expectancy = p * avgWin - q * avgLoss;

  const barData = [
    { label: "Full Kelly", value: full, color: LOSS, bg: LOSS },
    { label: "Half Kelly", value: half, color: WARN, bg: WARN },
    { label: "Safe Kelly", value: safe, color: PROFIT, bg: PROFIT },
  ];

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={Target} title="Kelly Criterion" desc="Find the mathematically optimal position size. Full Kelly is usually too aggressive &mdash; use Half or Safe Kelly." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 24 }}>
        <SliderInput label="Win Rate" min={10} max={90} step={1} value={winRate} onChange={setWinRate} fmt={v => `${v}%`} />
        <SliderInput label="Avg Win (R)" min={0.5} max={5} step={0.1} value={avgWin} onChange={setAvgWin} fmt={v => `${v}R`} />
        <SliderInput label="Avg Loss (R)" min={0.5} max={3} step={0.1} value={avgLoss} onChange={setAvgLoss} fmt={v => `${v}R`} />
      </div>
      <Divider />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12 }}>
        {barData.map(b => (
          <div key={b.label} style={{ background: INP_BG, borderRadius: 10, padding: 16, border: `1px solid ${C.BORDER}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span style={{ fontSize: 9, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: b.color }}>{b.label}</span>
              <span style={{ fontFamily: "monospace", fontSize: 16, fontWeight: 700, color: b.color }}>{b.value.toFixed(2)}%</span>
            </div>
            <div style={{ height: 6, background: `${C.MUTED}22`, borderRadius: 4, overflow: "hidden" }}>
              <div style={{ height: "100%", borderRadius: 4, transition: "all 0.5s", width: `${Math.min(100, b.value * 4)}%`, background: b.bg }} />
            </div>
          </div>
        ))}
      </div>
      <ResultGrid>
        <ResultCard label="Full Kelly" value={`${full.toFixed(2)}%`} accent={LOSS} sub="Max growth / Max risk" />
        <ResultCard label="Half Kelly" value={`${half.toFixed(2)}%`} accent={WARN} sub="Balanced growth" />
        <ResultCard label="Safe Kelly" value={`${safe.toFixed(2)}%`} accent={PROFIT} sub="Low volatility" />
        <ResultCard label="Expectancy" value={`${expectancy.toFixed(3)}R`} accent={expectancy > 0 ? PROFIT : LOSS} sub="Per trade value" />
      </ResultGrid>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 14, marginTop: 8, background: `${LOSS}0d`, borderRadius: 8, border: `1px solid ${LOSS}33`, fontSize: 12, color: LOSS, lineHeight: 1.6 }}>
        <AlertTriangle style={{ width: 16, height: 16, flexShrink: 0 }} />
        <span>Full Kelly maximizes log growth but can cause extreme drawdowns (50%+). Safe Kelly (Fractional) is recommended for real-world trading.</span>
      </div>
    </div>
  );
}

export function ExpectancyCalc() {
  const C = useThemeColors()
  const [winRate, setWinRate] = useState(55);
  const [avgWin, setAvgWin] = useState(1.5);
  const [avgLoss, setAvgLoss] = useState(1.0);
  const [nTrades, setNTrades] = useState(100);
  const [riskPerTrade, setRisk] = useState(1);
  const [account, setAccount] = useState(10000);

  const p = winRate / 100;
  const expectancy = p * avgWin - (1 - p) * avgLoss;
  const riskAmt = (account * riskPerTrade) / 100;
  const perTradeUSD = expectancy * riskAmt;
  const totalPnL = perTradeUSD * nTrades;
  const profitFactor = avgLoss > 0 ? (p * avgWin) / ((1 - p) * avgLoss) : 0;

  const tradeData = Array.from({ length: Math.min(nTrades, 50) }, (_, i) => ({
    t: i + 1,
    exp: +(expectancy * riskAmt * (i + 1)).toFixed(2),
  }));

  const expColor = expectancy > 0 ? PROFIT : LOSS;

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={BarChart3} title="Expectancy Calculator" desc="Understand the true expected value of your edge &mdash; per trade and over a full sample." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 24 }}>
        <SliderInput label="Win Rate" min={10} max={90} step={1} value={winRate} onChange={setWinRate} fmt={v => `${v}%`} />
        <SliderInput label="Avg Win (R)" min={0.5} max={5} step={0.1} value={avgWin} onChange={setAvgWin} fmt={v => `${v}R`} />
        <SliderInput label="Avg Loss (R)" min={0.5} max={3} step={0.1} value={avgLoss} onChange={setAvgLoss} fmt={v => `${v}R`} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        <NumInput label="Account Size" value={account} onChange={setAccount} min={100} step={100} prefix="$" />
        <NumInput label="Risk Per Trade" value={riskPerTrade} onChange={setRisk} min={0.1} max={10} step={0.1} suffix="%" />
        <NumInput label="Sample (trades)" value={nTrades} onChange={setNTrades} min={10} max={1000} step={10} />
      </div>
      <Divider />
      <ResultGrid>
        <ResultCard label="Expectancy" value={`${expectancy.toFixed(4)}R`} accent={expColor} />
        <ResultCard label="Per Trade USD" value={fmt$(perTradeUSD)} accent={expColor} />
        <ResultCard label={`${nTrades} Trade P&L`} value={fmt$(totalPnL)} accent={expColor} />
        <ResultCard label="Profit Factor" value={profitFactor.toFixed(3)} accent={profitFactor >= 1.5 ? PROFIT : profitFactor >= 1 ? WARN : LOSS} />
      </ResultGrid>
      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 10, color: `${C.MUTED}99`, marginBottom: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Projected cumulative P&L over {Math.min(nTrades, 50)} trades</div>
        <div style={{ height: 200, width: "100%", background: INP_BG, borderRadius: 8, border: `1px solid ${C.BORDER}`, padding: 12 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={tradeData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={expColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={expColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.BORDER} />
              <XAxis dataKey="t" hide />
              <YAxis tick={{ fontSize: 9, fill: C.MUTED, fontFamily: "monospace" }} tickLine={false} axisLine={false} width={40} tickFormatter={(v) => `$${Math.abs(v) >= 1000 ? (v / 1000).toFixed(0) + "k" : v}`} />
              <Tooltip contentStyle={{ background: C.BG, border: `1px solid ${C.BORDER2}`, borderRadius: 8, fontSize: 11, fontFamily: "monospace" }} labelStyle={{ fontFamily: "monospace", color: C.MUTED }} />
              <Area type="monotone" dataKey="exp" stroke={expColor} fill="url(#expGrad)" strokeWidth={2.5} dot={false} animationDuration={1000} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function BreakEvenCalc() {
  const C = useThemeColors()
  const [rr, setRr] = useState(2.0);
  const beWR = rr >= 0 ? (1 / (1 + rr)) * 100 : 0;

  const tableData = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 4.0, 5.0].map(r => ({
    rr: r, be: (1 / (1 + r)) * 100, isSelected: Math.abs(r - rr) < 0.01,
  }));

  const chartData = Array.from({ length: 50 }, (_, i) => {
    const r = 0.5 + i * 0.1;
    return { rr: +r.toFixed(1), be: +((1 / (1 + r)) * 100).toFixed(2) };
  });

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={Percent} title="Break-Even Win Rate" desc="What's the minimum win rate you need to be profitable at a given R:R ratio?" />
      <div style={{ maxWidth: 400, margin: "0 auto" }}>
        <SliderInput label="Risk-Reward Ratio" min={0.5} max={5} step={0.1} value={rr} onChange={setRr} fmt={v => `1 : ${v.toFixed(1)}`} />
      </div>
      <div style={{ position: "relative", overflow: "hidden", borderRadius: 8, marginTop: 16 }}>
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${ACCENT}0d, ${PROFIT}0d)`, opacity: 0.5 }} />
        <div style={{ position: "relative", padding: 32, textAlign: "center" }}>
          <div style={{ fontSize: 10, color: C.MUTED, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Target Win Rate</div>
          <div style={{ fontSize: 60, fontWeight: 800, letterSpacing: "-0.03em", color: beWR < 50 ? PROFIT : WARN }}>
            {beWR.toFixed(1)}%
          </div>
          <p style={{ fontSize: 12, color: `${C.MUTED2}cc`, fontWeight: 500, marginTop: 8 }}>
            At 1:{rr.toFixed(1)} R:R, you must win <span style={{ color: TXT, fontWeight: 700 }}>{beWR.toFixed(1)}%</span> to stay net positive.
          </p>
        </div>
      </div>
      <Divider />
      <div style={{ fontSize: 10, color: `${C.MUTED}99`, marginBottom: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Break-even win rate curve</div>
      <div style={{ height: 200, width: "100%", background: INP_BG, borderRadius: 8, border: `1px solid ${C.BORDER}`, padding: 12, marginBottom: 16 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.BORDER} />
            <XAxis dataKey="rr" tick={{ fontSize: 9, fill: C.MUTED }} label={{ value: "R:R Ratio", position: "insideBottom", offset: -5, fontSize: 10, fill: C.MUTED }} />
            <YAxis tick={{ fontSize: 9, fill: C.MUTED }} width={36} tickFormatter={(v) => `${v}%`} />
            <ReferenceLine x={rr} stroke={ACCENT} strokeDasharray="4 4" />
            <Tooltip contentStyle={{ background: C.BG, border: `1px solid ${C.BORDER2}`, borderRadius: 8, fontSize: 11, fontFamily: "monospace" }} labelStyle={{ fontWeight: 700, color: ACCENT }} />
            <Line type="monotone" dataKey="be" stroke={PROFIT} strokeWidth={3} dot={false} activeDot={{ r: 5, strokeWidth: 0 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 8 }}>
        {tableData.map(row => (
          <div
            key={row.rr}
            style={{
              textAlign: "center", padding: "10px 4px", borderRadius: 8, cursor: "pointer", transition: "all 0.15s",
              border: `1px solid ${row.isSelected ? `${ACCENT}66` : C.BORDER}`,
              background: row.isSelected ? `${ACCENT}1a` : INP_BG,
            }}
          >
            <div style={{ fontSize: 8, fontWeight: 700, color: C.MUTED, fontFamily: "monospace", marginBottom: 2 }}>1:{row.rr}</div>
            <div style={{ fontSize: 11, fontWeight: 800, fontFamily: "monospace", color: row.be < 50 ? PROFIT : WARN }}>{row.be.toFixed(0)}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompoundingCalc() {
  const C = useThemeColors()
  const [account, setAccount] = useState(10000);
  const [monthlyR, setMonthlyR] = useState(5);
  const [months, setMonths] = useState(24);
  const [withdraw, setWithdraw] = useState(0);
  const [compounding, setCompounding] = useState(true);

  const projData = useMemo(() => {
    const data: { month: number; balance: number; withdrawn: number; simple: number }[] = [];
    let bal = account, totalW = 0;
    for (let m = 0; m <= months; m++) {
      data.push({ month: m, balance: +bal.toFixed(2), withdrawn: +totalW.toFixed(2), simple: +(account * (1 + (monthlyR / 100) * m)).toFixed(2) });
      const gain = compounding ? bal * (monthlyR / 100) : account * (monthlyR / 100);
      bal = bal + gain - withdraw;
      totalW += withdraw;
    }
    return data;
  }, [account, monthlyR, months, withdraw, compounding]);

  const finalBalance = projData[projData.length - 1]?.balance ?? account;
  const totalReturn = ((finalBalance - account) / account) * 100;
  const totalGain = finalBalance - account;
  const cagr = months > 0 ? (Math.pow(finalBalance / account, 12 / months) - 1) * 100 : 0;

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={TrendingUp} title="Compounding Projector" desc="Visualize how your account grows over time with consistent returns and optional reinvestment." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        <NumInput label="Starting Capital" value={account} onChange={setAccount} min={100} step={100} prefix="$" />
        <NumInput label="Monthly Return" value={monthlyR} onChange={setMonthlyR} min={0.1} max={50} step={0.1} suffix="%" />
        <NumInput label="Duration (months)" value={months} onChange={setMonths} min={1} max={120} step={1} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, alignItems: "end" }}>
        <NumInput label="Monthly Withdrawal ($)" value={withdraw} onChange={setWithdraw} min={0} step={10} prefix="$" />
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: 10, background: INP_BG, borderRadius: 8, border: `1px solid ${C.BORDER}`, height: 40 }}>
          <input type="checkbox" id="reinvest" checked={compounding} onChange={e => setCompounding(e.target.checked)} style={{ width: 16, height: 16, borderRadius: 4, accentColor: ACCENT, cursor: "pointer" }} />
          <label htmlFor="reinvest" style={{ fontSize: 10, fontWeight: 700, color: C.MUTED, textTransform: "uppercase", letterSpacing: "0.08em", cursor: "pointer", userSelect: "none" }}>Reinvest gains</label>
        </div>
      </div>
      <Divider />
      <ResultGrid>
        <ResultCard label="Final Balance" value={`$${finalBalance >= 1e6 ? (finalBalance / 1e6).toFixed(2) + "M" : finalBalance >= 1000 ? (finalBalance / 1000).toFixed(1) + "k" : finalBalance.toFixed(0)}`} accent={PROFIT} />
        <ResultCard label="Total Gain" value={`$${totalGain >= 1000 ? (totalGain / 1000).toFixed(1) + "k" : totalGain.toFixed(0)}`} accent={PROFIT} />
        <ResultCard label="Total Return" value={`${totalReturn.toFixed(1)}%`} accent={totalReturn >= 0 ? PROFIT : LOSS} />
        <ResultCard label="Annualized (CAGR)" value={`${cagr.toFixed(1)}%`} accent={BLUE} />
      </ResultGrid>
      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 10, color: `${C.MUTED}99`, marginBottom: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Compounding growth over {months} months</div>
        <div style={{ height: 220, width: "100%", background: INP_BG, borderRadius: 8, border: `1px solid ${C.BORDER}`, padding: 12 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={projData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
              <defs>
                <linearGradient id="compGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={PROFIT} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={PROFIT} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.BORDER} />
              <XAxis dataKey="month" tick={{ fontSize: 9, fill: C.MUTED }} label={{ value: "Months", position: "insideBottom", offset: -5, fontSize: 10, fill: C.MUTED }} />
              <YAxis tick={{ fontSize: 9, fill: C.MUTED }} width={50} tickFormatter={(v) => `$${v >= 1000 ? (v / 1000).toFixed(0) + "k" : v}`} />
              <Tooltip contentStyle={{ background: C.BG, border: `1px solid ${C.BORDER2}`, borderRadius: 8, fontSize: 11, fontFamily: "monospace" }} />
              <Area type="monotone" dataKey="balance" name="Compound" stroke={PROFIT} fill="url(#compGrad)" strokeWidth={3} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function FundedAccountCalc() {
  const C = useThemeColors()
  const [accountSize, setAccountSize] = useState(100000);
  const [dailyLimit, setDailyLimit] = useState(5);
  const [maxDD, setMaxDD] = useState(10);
  const [profitTarget, setProfitTarget] = useState(10);
  const [winRate, setWinRate] = useState(55);
  const [riskPct, setRiskPct] = useState(0.5);
  const [rr, setRr] = useState(2);

  const p = winRate / 100;
  const expectancy = p * rr - (1 - p) * 1;
  const dailyLimitAmt = accountSize * dailyLimit / 100;
  const maxDDAmt = accountSize * maxDD / 100;
  const profitTargetAmt = accountSize * profitTarget / 100;
  const tradesPerDay = 3;

  const { passProb, avgDays, failProb, avgPathData } = useMemo(() => {
    const N = 1000;
    let passes = 0, fails = 0, totalDays = 0;
    const samplePath: { day: number; bal: number }[] = [{ day: 0, bal: 0 }];

    for (let sim = 0; sim < N; sim++) {
      let balance = accountSize, peak = accountSize, passed = false, failed = false;
      let days = 0;
      const isFirst = sim === 0;

      for (let d = 0; d < 120 && !passed && !failed; d++) {
        days++;
        for (let t = 0; t < tradesPerDay; t++) {
          const win = Math.random() < p;
          const delta = win ? (accountSize * riskPct / 100) * rr : -(accountSize * riskPct / 100);
          balance += delta;
          if (balance > peak) peak = balance;
          const dd = ((peak - balance) / peak) * 100;
          const dailyLossPct = ((accountSize - balance) / accountSize * 100);
          if (dd > maxDD || dailyLossPct > dailyLimit) { failed = true; break; }
          if (((balance - accountSize) / accountSize) * 100 >= profitTarget) { passed = true; break; }
        }
        if (isFirst) samplePath.push({ day: d + 1, bal: +((balance - accountSize) / accountSize * 100).toFixed(2) });
      }
      if (passed) { passes++; totalDays += days; }
      else fails++;
    }

    return {
      passProb: (passes / N) * 100,
      failProb: (fails / N) * 100,
      avgDays: passes > 0 ? totalDays / passes : 0,
      avgPathData: samplePath.slice(0, 30),
    };
  }, [accountSize, dailyLimit, maxDD, profitTarget, p, riskPct, rr]);

  const passColor = passProb >= 70 ? PROFIT : passProb >= 40 ? WARN : LOSS;

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={Trophy} title="Funded Account Simulator" desc="Simulate your probability of passing a prop firm challenge given your trading stats." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        <NumInput label="Account Size" value={accountSize} onChange={setAccountSize} min={10000} step={10000} prefix="$" />
        <NumInput label="Daily Limit %" value={dailyLimit} onChange={setDailyLimit} min={1} max={10} step={0.5} suffix="%" />
        <NumInput label="Max Drawdown %" value={maxDD} onChange={setMaxDD} min={2} max={20} step={1} suffix="%" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 16 }}>
        <NumInput label="Target %" value={profitTarget} onChange={setProfitTarget} min={1} max={20} step={1} suffix="%" />
        <NumInput label="Win Rate %" value={winRate} onChange={setWinRate} min={20} max={80} step={1} suffix="%" />
        <NumInput label="Risk %" value={riskPct} onChange={setRiskPct} min={0.1} max={3} step={0.1} suffix="%" />
        <NumInput label="R:R" value={rr} onChange={setRr} min={0.5} max={5} step={0.1} />
      </div>
      <Divider />
      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontSize: 10, color: C.MUTED, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Estimated Pass Prob</div>
        <div style={{ fontSize: 60, fontWeight: 800, letterSpacing: "-0.03em", color: passColor }}>{passProb.toFixed(0)}%</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 20, fontSize: 12, color: C.MUTED2, marginTop: 8 }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Target style={{ width: 14, height: 14 }} /> Avg {avgDays.toFixed(0)} days</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><AlertTriangle style={{ width: 14, height: 14 }} /> {failProb.toFixed(0)}% fail rate</span>
        </div>
        <div style={{ height: 6, background: `${C.MUTED}33`, borderRadius: 4, maxWidth: 320, margin: "12px auto 0", overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 4, transition: "all 1s", width: `${passProb}%`, background: passColor }} />
        </div>
      </div>
      <ResultGrid>
        <ResultCard label="Daily Stop" value={fmt$Full(dailyLimitAmt)} accent={LOSS} />
        <ResultCard label="Max Stop" value={fmt$Full(maxDDAmt)} accent={WARN} />
        <ResultCard label="Target" value={fmt$Full(profitTargetAmt)} accent={PROFIT} />
        <ResultCard label="Expectancy" value={`${expectancy.toFixed(3)}R`} accent={expectancy > 0 ? PROFIT : LOSS} />
      </ResultGrid>
      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 10, color: `${C.MUTED}99`, marginBottom: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>Sample balance path (Challenge %)</div>
        <div style={{ height: 180, width: "100%", background: INP_BG, borderRadius: 8, border: `1px solid ${C.BORDER}`, padding: 12 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={avgPathData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
              <defs>
                <linearGradient id="pathGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={passColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={passColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.BORDER} />
              <XAxis dataKey="day" hide />
              <YAxis tick={{ fontSize: 9, fill: C.MUTED }} width={30} tickFormatter={(v) => `${v}%`} />
              <ReferenceLine y={0} stroke={C.BORDER2} />
              <ReferenceLine y={profitTarget} stroke={PROFIT} strokeDasharray="4 4" />
              <ReferenceLine y={-dailyLimit} stroke={LOSS} strokeDasharray="4 4" />
              <Area type="monotone" dataKey="bal" stroke={passColor} fill="url(#pathGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export function StrategySurvivalSim() {
  const C = useThemeColors()
  const [winRate, setWinRate] = useState(50);
  const [avgWin, setAvgWin] = useState(1.5);
  const [avgLoss, setAvgLoss] = useState(1.0);
  const [account, setAccount] = useState(10000);
  const [riskPct, setRiskPct] = useState(1);
  const [stopLevel, setStop] = useState(20);
  const [nTrades, setNTrades] = useState(500);

  const SIMS = 2000;
  const result = useMemo(() => {
    const p0 = winRate / 100, ruinLevel = account * (1 - stopLevel / 100);
    let survivors = 0, totalPeakDD = 0;
    const finalDist: number[] = [], peakDDs: number[] = [], samplePath: { trade: number; pct: number }[] = [{ trade: 0, pct: 0 }];
    for (let s = 0; s < SIMS; s++) {
      let eq = account, peak = account, survived = true;
      for (let i = 0; i < nTrades; i++) {
        const rVal = Math.random() < p0 ? avgWin : -avgLoss;
        const risk = (eq * riskPct) / 100;
        eq += rVal * risk;
        if (eq > peak) peak = eq;
        if (s === 0 && i % 5 === 0) samplePath.push({ trade: i + 1, pct: +((eq - account) / account * 100).toFixed(2) });
        if (eq <= ruinLevel) { survived = false; break; }
      }
      const finalPct = (eq - account) / account * 100;
      const peakDDpct = peak > account ? ((peak - Math.min(eq, peak)) / peak) * 100 : 0;
      peakDDs.push(peakDDpct);
      totalPeakDD += peakDDpct;
      finalDist.push(finalPct);
      if (survived) survivors++;
    }
    finalDist.sort((a, b) => a - b);
    return {
      survProb: (survivors / SIMS) * 100,
      medFinal: finalDist[Math.floor(finalDist.length / 2)],
      avgDD: totalPeakDD / SIMS, samplePath,
      medFinalUSD: account * finalDist[Math.floor(finalDist.length / 2)] / 100,
    };
  }, [winRate, avgWin, avgLoss, account, riskPct, stopLevel, nTrades]);

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={Target} title="Strategy Survival" desc="Estimate the probability of hitting a ruin level (e.g., -20%) before reaching your goal." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 24 }}>
        <SliderInput label="Win Rate" min={10} max={90} step={1} value={winRate} onChange={setWinRate} suffix="%" />
        <SliderInput label="Risk Level" min={0.1} max={5} step={0.1} value={riskPct} onChange={setRiskPct} suffix="%" />
        <SliderInput label="Ruin Level" min={5} max={50} step={5} value={stopLevel} onChange={setStop} suffix="%" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        <NumInput label="Account" value={account} onChange={setAccount} min={100} prefix="$" />
        <NumInput label="Forward Trades" value={nTrades} onChange={setNTrades} min={50} max={2000} step={50} />
      </div>
      <Divider />
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: C.MUTED, textTransform: "uppercase", letterSpacing: "0.08em" }}>Survival Confidence</div>
        <div style={{ fontSize: 60, fontWeight: 800, letterSpacing: "-0.03em", color: result.survProb >= 80 ? PROFIT : result.survProb >= 50 ? WARN : LOSS }}>
          {result.survProb.toFixed(0)}%
        </div>
        <div style={{ height: 6, background: `${C.MUTED}33`, borderRadius: 4, maxWidth: 480, margin: "12px auto 0", overflow: "hidden" }}>
          <div style={{ height: "100%", borderRadius: 4, transition: "all 1s", width: `${result.survProb}%`, background: result.survProb >= 80 ? PROFIT : result.survProb >= 50 ? WARN : LOSS }} />
        </div>
      </div>
      <ResultGrid>
        <ResultCard label="Median Return" value={`${result.medFinal >= 0 ? "+" : ""}${result.medFinal.toFixed(1)}%`} sub={`${result.medFinalUSD >= 0 ? "+" : "-"}$${Math.abs(result.medFinalUSD).toFixed(0)}`} accent={result.medFinal >= 0 ? PROFIT : LOSS} />
        <ResultCard label="Expected Max DD" value={`${result.avgDD.toFixed(1)}%`} accent={WARN} />
        <ResultCard label="Full Ruin Prob" value={`${(100 - result.survProb).toFixed(0)}%`} accent={LOSS} />
        <ResultCard label="Sample Size" value={`${SIMS}`} accent={ACCENT} />
      </ResultGrid>
      <div style={{ height: 200, width: "100%", marginTop: 16 }}>
        <ResponsiveContainer>
          <AreaChart data={result.samplePath}>
            <defs>
              <linearGradient id="svPath" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={BLUE} stopOpacity={0.2} />
                <stop offset="95%" stopColor={BLUE} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.BORDER} />
            <XAxis dataKey="trade" hide />
            <YAxis tick={{ fontSize: 9, fill: C.MUTED, fontFamily: "monospace" }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v.toFixed(0)}%`} width={36} />
            <ReferenceLine y={-stopLevel} stroke={LOSS} strokeDasharray="5 5" />
            <Area type="monotone" dataKey="pct" stroke={BLUE} strokeWidth={2} fill="url(#svPath)" dot={false} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function DrawdownForecasterSim() {
  const C = useThemeColors()
  const [winRate, setWinRate] = useState(50);
  const [riskPct, setRiskPct] = useState(1);
  const [account, setAccount] = useState(10000);
  const [nTrades, setNTrades] = useState(100);
  const [avgWin, setAvgWin] = useState(1.5);
  const [avgLoss, setAvgLoss] = useState(1.0);

  const SIMS = 3000;
  const { ddData, stats } = useMemo(() => {
    const p = winRate / 100;
    const maxDDs: number[] = [];
    for (let s = 0; s < SIMS; s++) {
      let eq = account, peak = account, maxDD = 0;
      for (let i = 0; i < nTrades; i++) {
        const rVal = Math.random() < p ? avgWin : -avgLoss;
        const risk = (eq * riskPct) / 100;
        eq += rVal * risk;
        if (eq > peak) peak = eq;
        const dd = peak > 0 ? ((peak - eq) / peak) * 100 : 0;
        if (dd > maxDD) maxDD = dd;
      }
      maxDDs.push(maxDD);
    }
    maxDDs.sort((a, b) => a - b);
    const buckets = Array.from({ length: 14 }, (_, i) => ({ lo: i * 5, hi: (i + 1) * 5, count: 0 }));
    maxDDs.forEach(dd => {
      const b = Math.min(buckets.length - 1, Math.floor(dd / 5));
      buckets[b].count++;
    });
    return {
      ddData: buckets.filter(b => b.count > 0).map(b => ({ label: `${b.lo}%`, count: b.count })),
      stats: {
        p50: maxDDs[Math.floor(maxDDs.length * 0.50)],
        p90: maxDDs[Math.floor(maxDDs.length * 0.90)],
      }
    };
  }, [winRate, riskPct, account, nTrades, avgWin, avgLoss]);

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={TrendingDown} title="Drawdown Forecaster" desc="Prepare for the inevitable. Discover the statistical likelihood of deep drawdowns over time." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 24 }}>
        <SliderInput label="Win Rate" min={10} max={90} step={1} value={winRate} onChange={setWinRate} suffix="%" />
        <SliderInput label="Risk Amount" min={0.1} max={5} step={0.1} value={riskPct} onChange={setRiskPct} suffix="%" />
        <SliderInput label="Avg Loss" min={0.5} max={3} step={0.1} value={avgLoss} onChange={setAvgLoss} suffix="R" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        <NumInput label="Account Size" value={account} onChange={setAccount} min={100} prefix="$" />
        <NumInput label="Sim Trades" value={nTrades} onChange={setNTrades} min={20} max={500} step={10} />
      </div>
      <Divider />
      <ResultGrid>
        <ResultCard label="Median Max DD" value={`${stats.p50.toFixed(1)}%`} accent={WARN} />
        <ResultCard label="Realistic High (90%)" value={`${stats.p90.toFixed(1)}%`} accent={LOSS} />
        <ResultCard label="Simulations" value={`${SIMS}`} accent={ACCENT} />
        <ResultCard label="Confidence" value="95%" accent={BLUE} />
      </ResultGrid>
      <div style={{ height: 240, width: "100%", marginTop: 16 }}>
        <ResponsiveContainer>
          <BarChart data={ddData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.BORDER} />
            <XAxis dataKey="label" tick={{ fontSize: 9, fill: C.MUTED, fontFamily: "monospace" }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 9, fill: C.MUTED, fontFamily: "monospace" }} tickLine={false} axisLine={false} width={36} />
            <Tooltip contentStyle={{ background: C.BG, border: `1px solid ${C.BORDER2}`, borderRadius: 8, fontSize: 11, fontFamily: "monospace" }} cursor={{ fill: `${C.MUTED}1a` }} />
            <Bar dataKey="count" radius={[4, 4, 0, 0]}>
              {ddData.map((d, i) => {
                const v = parseInt(d.label), c = v > 30 ? LOSS : v > 15 ? WARN : PROFIT;
                return <Cell key={i} fill={c} fillOpacity={0.7} />;
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function TradeFrequencySim() {
  const C = useThemeColors()
  const [winRate, setWinRate] = useState(50);
  const [avgWin, setAvgWin] = useState(1.5);
  const [avgLoss, setAvgLoss] = useState(1.0);
  const [riskPct, setRiskPct] = useState(1);
  const [account, setAccount] = useState(10000);

  const monthlyImpact = useMemo(() => {
    const p = winRate / 100, risk = (account * riskPct) / 100, edge = p * avgWin - (1 - p) * avgLoss;
    return Array.from({ length: 12 }, (_, i) => ({
      month: i + 1,
      "2pw": +(edge * 2 * 4.3 * (i + 1) * risk / account * 100).toFixed(2),
      "5pw": +(edge * 5 * 4.3 * (i + 1) * risk / account * 100).toFixed(2),
      "10pw": +(edge * 10 * 4.3 * (i + 1) * risk / account * 100).toFixed(2),
    }));
  }, [winRate, avgWin, avgLoss, riskPct, account]);

  const expVal = (winRate / 100 * avgWin - (1 - winRate / 100) * avgLoss);

  return (
    <div style={{ background: CARD, borderRadius: 12, padding: 20, border: `1px solid ${C.BORDER}` }}>
      <SectionHeader icon={BarChart3} title="Trade Frequency Impact" desc="Visualize how increasing or decreasing trade volume affects your long-term returns." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 24 }}>
        <SliderInput label="Win Rate" min={10} max={90} step={1} value={winRate} onChange={setWinRate} suffix="%" />
        <SliderInput label="Avg Win" min={0.5} max={5} step={0.1} value={avgWin} onChange={setAvgWin} suffix="R" />
        <SliderInput label="Risk %" min={0.1} max={5} step={0.1} value={riskPct} onChange={setRiskPct} suffix="%" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
        <NumInput label="Account" value={account} onChange={setAccount} min={100} prefix="$" />
        <div style={{ padding: 14, background: INP_BG, border: `1px solid ${C.BORDER}`, borderRadius: 8, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: C.MUTED, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Expected Value</div>
          <div style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 800, color: expVal > 0 ? PROFIT : LOSS }}>{expVal.toFixed(3)}R / trade</div>
        </div>
      </div>
      <Divider />
      <ResultGrid>
        <ResultCard label="Monthly (2/wk)" value={`+${monthlyImpact[0]["2pw"].toFixed(1)}%`} accent={BLUE} />
        <ResultCard label="Monthly (5/wk)" value={`+${monthlyImpact[0]["5pw"].toFixed(1)}%`} accent={PROFIT} />
        <ResultCard label="Monthly (10/wk)" value={`+${monthlyImpact[0]["10pw"].toFixed(1)}%`} accent={WARN} />
        <ResultCard label="Projection" value="12 Months" accent={ACCENT} />
      </ResultGrid>
      <div style={{ height: 240, width: "100%", marginTop: 16 }}>
        <ResponsiveContainer>
          <LineChart data={monthlyImpact}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={C.BORDER} />
            <XAxis dataKey="month" tick={{ fontSize: 9, fill: C.MUTED, fontFamily: "monospace" }} hide />
            <YAxis tick={{ fontSize: 9, fill: C.MUTED, fontFamily: "monospace" }} tickLine={false} axisLine={false} tickFormatter={(v) => `${v.toFixed(0)}%`} width={36} />
            <Tooltip contentStyle={{ background: C.BG, border: `1px solid ${C.BORDER2}`, borderRadius: 8, fontSize: 11, fontFamily: "monospace" }} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 10, fontFamily: "monospace", paddingTop: 10 }} />
            <Line type="monotone" dataKey="2pw" name="2 Trades/Wk" stroke={BLUE} strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="5pw" name="5 Trades/Wk" stroke={PROFIT} strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="10pw" name="10 Trades/Wk" stroke={WARN} strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
