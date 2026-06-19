import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts";
import type { CDFDataPoint } from "../../types/charts";

const GRID = "rgba(0,0,0,0.1)";
const TICK = { fontSize: 9, fill: "#888", fontFamily: "monospace" } as const;
const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ec4899", "#8b5cf6", "#14b8a6"];

export function CDFChart({ data }: { data: CDFDataPoint[] }) {
  if (!data.length) {
    return <div style={{ padding: 20, textAlign: "center", fontSize: 12, color: "#888" }}>No data</div>;
  }

  const uniqueGroups = [...new Set(data.map(d => d.group).filter(Boolean))];

  if (uniqueGroups.length > 1) {
    const series = uniqueGroups.map((g, i) => ({
      group: g,
      data: data.filter(d => d.group === g).sort((a, b) => a.percentile - b.percentile),
      color: COLORS[i % COLORS.length],
    }));

    return (
      <ResponsiveContainer width="100%" height="100%">
        <LineChart margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid stroke={GRID} strokeDasharray="3 3" strokeOpacity={0.4} />
          <XAxis
            type="number"
            dataKey="percentile"
            tick={TICK}
            tickLine={false}
            domain={[0, 100]}
            label={{ value: "Percentile", position: "insideBottom", offset: -5, style: { fontSize: 9, fill: "#888", fontFamily: "monospace" } }}
          />
          <YAxis tick={TICK} tickLine={false} width={56} />
          <ReferenceLine x={50} stroke={GRID} strokeDasharray="3 3" />
          <Tooltip
            contentStyle={{
              background: "#f0ece4",
              border: "1px solid rgba(0,0,0,0.1)",
              borderRadius: "8px",
              fontSize: 12,
              color: "#1a1a18",
            }}
            formatter={(v: any) => [Number(v).toFixed(2), "R"]}
          />
          {series.map(s => (
            <Line key={s.group} data={s.data} type="monotone" dataKey="value" stroke={s.color} strokeWidth={1.5} dot={false} name={s.group} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    );
  }

  const sorted = [...data].sort((a, b) => a.percentile - b.percentile);
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={sorted} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
        <CartesianGrid stroke={GRID} strokeDasharray="3 3" strokeOpacity={0.4} />
        <XAxis
          type="number"
          dataKey="percentile"
          tick={TICK}
          tickLine={false}
          domain={[0, 100]}
          label={{ value: "Percentile", position: "insideBottom", offset: -5, style: { fontSize: 9, fill: "#888", fontFamily: "monospace" } }}
        />
        <YAxis tick={TICK} tickLine={false} width={56} />
        <ReferenceLine x={50} stroke={GRID} strokeDasharray="3 3" />
        <Tooltip
          contentStyle={{
            background: "#f0ece4",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: "8px",
            fontSize: 12,
            color: "#1a1a18",
          }}
          formatter={(v: any) => [Number(v).toFixed(2), "R"]}
        />
        <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  );
}
