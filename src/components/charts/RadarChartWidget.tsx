import React from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface RadarDataPoint {
  subject: string;
  [key: string]: number | string;
}

const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ec4899", "#8b5cf6", "#14b8a6", "#f97316", "#ef4444"];

export function RadarChartWidget({ data }: { data: RadarDataPoint[] }) {
  if (!data.length) {
    return <div style={{ padding: 20, textAlign: "center", fontSize: 12, color: "#888" }}>No data</div>;
  }

  const groups = Object.keys(data[0]).filter(k => k !== "subject");

  const allValues = data.flatMap(d => groups.map(g => Number(d[g]) || 0));
  const maxVal = Math.max(...allValues.map(Math.abs), 0.01);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={data} margin={{ top: 8, right: 8, bottom: 4, left: 8 }}>
        <PolarGrid stroke="rgba(0,0,0,0.1)" strokeOpacity={0.5} />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fontSize: 10, fill: "#888", fontFamily: "monospace" }}
        />
        <PolarRadiusAxis
          domain={[-maxVal, maxVal]}
          tick={{ fontSize: 8, fill: "#888" }}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            background: "#f0ece4",
            border: "1px solid rgba(0,0,0,0.1)",
            borderRadius: "8px",
            fontSize: 12,
            color: "#1a1a18",
          }}
        />
        {groups.map((g, i) => (
          <Radar
            key={g}
            name={g}
            dataKey={g}
            stroke={COLORS[i % COLORS.length]}
            fill={COLORS[i % COLORS.length]}
            fillOpacity={0.08}
            strokeWidth={1.5}
          />
        ))}
        <Legend
          wrapperStyle={{ fontSize: 10, fontFamily: "monospace" }}
          iconType="circle"
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
