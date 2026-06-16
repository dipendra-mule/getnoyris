import React from "react";

export interface BubbleDataPoint {
  label: string;
  value: number;
  n: number;
}

const MUTED = "#888";
const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ec4899", "#8b5cf6", "#14b8a6", "#f97316", "#ef4444"];

export function BubbleChartWidget({ data, valueLabel = "Value", height }: { data: BubbleDataPoint[]; valueLabel?: string; height?: number }) {
  if (!data.length) {
    return <div style={{ padding: 20, textAlign: "center", fontSize: 12, color: MUTED }}>No data</div>;
  }

  const maxN = Math.max(...data.map(d => d.n), 1);
  const minR = Math.min(...data.map(d => d.value), 0);
  const maxR = Math.max(...data.map(d => d.value), 0);
  const absMax = Math.max(Math.abs(minR), Math.abs(maxR), 1);
  const maxDiameter = height ? Math.min(120, height * 0.5) : 160;

  return (
    <div style={{ padding: "8px 0", height: height ?? "auto", flex: 1, display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: 6, alignContent: "center", justifyContent: "center", overflow: "hidden", minHeight: 0 }}>
        {data.map((d, i) => {
          const diameter = Math.min(40 + (d.n / maxN) * (maxDiameter - 40), maxDiameter);
          const pct = d.value / absMax;
          const isPos = d.value >= 0;
          const bg = isPos
            ? `rgba(34,197,94,${0.1 + Math.abs(pct) * 0.6})`
            : `rgba(239,68,68,${0.1 + Math.abs(pct) * 0.6})`;
          const borderColor = COLORS[i % COLORS.length];

          return (
            <div
              key={d.label}
              title={`${d.label}\n${valueLabel}: ${d.value >= 0 ? "+" : ""}${d.value.toFixed(2)}\nTrades: ${d.n}`}
              style={{
                width: diameter,
                height: diameter,
                borderRadius: "50%",
                background: bg,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                cursor: "default",
                transition: "transform 0.12s",
                position: "relative",
                flexShrink: 0,
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.08)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
            >
              <div style={{ fontSize: Math.min(11, diameter * 0.14), fontWeight: 700, lineHeight: 1.2, textAlign: "center", color: "#1a1a18", padding: "0 4px" }}>
                {d.label}
              </div>
              <div style={{ fontSize: Math.min(9, diameter * 0.11), fontFamily: "monospace", color: isPos ? "#7ec95a" : "#e05a5a", lineHeight: 1.2 }}>
                {d.value >= 0 ? "+" : ""}{d.value.toFixed(1)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
