import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Cell, ReferenceLine } from "recharts";
import type { WaterfallDataPoint } from "../../types/charts";

const GRID = "rgba(0,0,0,0.1)";
const TICK = { fontSize: 9, fill: "#888", fontFamily: "monospace" } as const;
const PROFIT = "#7ec95a";
const LOSS = "#e05a5a";

export function WaterfallChart({ data }: { data: WaterfallDataPoint[] }) {
  if (!data.length) {
    return <div style={{ padding: 20, textAlign: "center", fontSize: 12, color: "#888" }}>No data</div>;
  }

  let cum = 0;
  const chartData = data.map(d => {
    if (d.isTotal) return { ...d, base: 0, displayValue: d.value };
    const base = cum;
    cum += d.value;
    return { ...d, base: d.value >= 0 ? base : base + d.value, displayValue: d.value };
  });

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
        <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} strokeOpacity={0.4} />
        <XAxis dataKey="label" tick={TICK} tickLine={false} interval={0} angle={-20} textAnchor="end" height={50} />
        <YAxis tick={TICK} tickLine={false} width={56} />
        <ReferenceLine y={0} stroke={GRID} />
        <Tooltip
          contentStyle={{
            background: "#f0ece4",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: "8px",
            fontSize: 12,
            color: "#1a1a18",
          }}
          formatter={(v: any, _name: any, props: any) => {
            const val = props.payload.isTotal ? props.payload.value : props.payload.displayValue;
            return [`${val >= 0 ? "+" : ""}${Number(val).toFixed(2)}`, props.payload.isTotal ? "Total" : "Contribution"];
          }}
        />
        <Bar dataKey="base" stackId="a" fill="transparent" />
        <Bar dataKey="displayValue" stackId="a" radius={[3, 3, 0, 0]}>
          {chartData.map((d, i) => (
            <Cell
              key={i}
              fill={d.isTotal ? "#8b5cf6" : d.value >= 0 ? PROFIT : LOSS}
              fillOpacity={d.isTotal ? 0.9 : 0.8}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
