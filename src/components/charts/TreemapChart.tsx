import React, { useRef, useState, useEffect, useMemo } from "react";
import type { TreemapDataPoint } from "../../types/charts";

const MUTED = "#888";
const COLORS = ["#3b82f6", "#22c55e", "#f59e0b", "#ec4899", "#8b5cf6", "#14b8a6", "#f97316", "#ef4444", "#06b6d4", "#84cc16"];

interface LayoutRect {
  x: number;
  y: number;
  w: number;
  h: number;
  data: TreemapDataPoint;
  depth: number;
}

function squarify(data: TreemapDataPoint[], x: number, y: number, w: number, h: number, depth: number = 0): LayoutRect[] {
  if (!data.length) return [];
  let total = data.reduce((s, d) => s + d.value, 0);
  if (total === 0) return [];

  const rects: LayoutRect[] = [];
  const sorted = [...data].sort((a, b) => b.value - a.value);
  let row: TreemapDataPoint[] = [];
  let rowSum = 0;
  const shortestSide = Math.min(w, h);

  const worstRatio = (r: TreemapDataPoint[], sum: number): number => {
    if (!r.length) return Infinity;
    const rMax = Math.max(...r.map(d => d.value));
    const rMin = Math.min(...r.map(d => d.value));
    const s2 = sum * sum;
    return Math.max(s2 / (rMin * shortestSide * shortestSide), (rMax * shortestSide * shortestSide) / s2);
  };

  const remaining = [...sorted];
  while (remaining.length) {
    const next = remaining.shift()!;
    const newRow = [...row, next];
    const newSum = rowSum + next.value;
    const newWorst = worstRatio(newRow, newSum);
    const oldWorst = worstRatio(row, rowSum);

    if (row.length > 0 && newWorst > oldWorst) {
      const isHorizontal = w >= h;
      const rowH = isHorizontal ? h : (rowSum / total) * h;
      const rowW = isHorizontal ? (rowSum / total) * w : w;

      let cx = x, cy = y;
      let cw = isHorizontal ? w : rowW;
      let ch = isHorizontal ? rowH : h;

      row.forEach(d => {
        const area = (d.value / rowSum) * (rowW * rowH);
        const dw = isHorizontal ? area / rowH : rowW;
        const dh = isHorizontal ? rowH : area / rowW;
        rects.push({ x: cx, y: cy, w: Math.max(dw, 1), h: Math.max(dh, 1), data: d, depth });

        if (d.children && d.children.length) {
          rects.push(...squarify(d.children, cx + 2, cy + 2, Math.max(dw - 4, 1), Math.max(dh - 4, 1), depth + 1));
        }

        if (isHorizontal) {
          cx += dw;
          cw -= dw;
        } else {
          cy += dh;
          ch -= dh;
        }
      });

      if (isHorizontal) { y += rowH; h -= rowH; }
      else { x += rowW; w -= rowW; }
      total -= rowSum;

      row = [next];
      rowSum = next.value;
    } else {
      row = newRow;
      rowSum = newSum;
    }
  }

  if (row.length) {
    const isHorizontal = w >= h;
    const rowH = isHorizontal ? h : (rowSum / total) * h;
    const rowW = isHorizontal ? (rowSum / total) * w : w;
    let cx = x, cy = y;

    row.forEach(d => {
      const area = (d.value / rowSum) * (rowW * rowH);
      const dw = isHorizontal ? area / rowH : rowW;
      const dh = isHorizontal ? rowH : area / rowW;
      rects.push({ x: cx, y: cy, w: Math.max(dw, 1), h: Math.max(dh, 1), data: d, depth });

      if (d.children && d.children.length) {
        rects.push(...squarify(d.children, cx + 2, cy + 2, Math.max(dw - 4, 1), Math.max(dh - 4, 1), depth + 1));
      }

      if (isHorizontal) cx += dw;
      else cy += dh;
    });
  }

  return rects;
}

export function TreemapChartComponent({ data }: { data: TreemapDataPoint[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 600, h: 400 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(entries => {
      const { width, height } = entries[0].contentRect;
      if (width > 0 && height > 0) setSize({ w: Math.round(width), h: Math.round(height) });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!data.length) {
    return <div style={{ padding: 20, textAlign: "center", fontSize: 12, color: MUTED }}>No data</div>;
  }

  const total = useMemo(() => data.reduce((s, d) => s + Math.max(0, d.value), 0), [data]);
  const rects = useMemo(() => {
    const safeData = data.map(d => ({ ...d, value: Math.max(0, d.value) }));
    return squarify(safeData, 0, 0, size.w, size.h);
  }, [data, size.w, size.h]);

  return (
    <div ref={containerRef} style={{ padding: "4px 0", height: "100%", width: "100%" }}>
      <svg viewBox={`0 0 ${size.w} ${size.h}`} style={{ width: "100%", height: "100%" }}>
        {rects.map((r, i) => {
          const col = COLORS[(r.depth * 3 + i) % COLORS.length];
          const isSmall = r.w * r.h < 2000;
          return (
            <g key={i}>
              <rect
                x={r.x}
                y={r.y}
                width={Math.max(r.w, 1)}
                height={Math.max(r.h, 1)}
                fill={col}
                fillOpacity={0.2 + (r.depth === 0 ? 0.3 : 0.15)}
                stroke={col}
                strokeWidth={r.depth === 0 ? 1.5 : 0.5}
                strokeOpacity={0.6}
                rx={3}
              >
                <title>{r.data.name}: {((r.data.value / total) * 100).toFixed(1)}%</title>
              </rect>
              {!isSmall && (
                <>
                  <text
                    x={r.x + r.w / 2}
                    y={r.y + r.h / 2 - 4}
                    textAnchor="middle"
                    fontSize={r.w < 60 ? 8 : 10}
                    fontWeight={r.depth === 0 ? 700 : 500}
                    fill="#1a1a18"
                    style={{ pointerEvents: "none" }}
                  >
                    {r.data.name.length > 10 ? r.data.name.slice(0, 8) + "\u2026" : r.data.name}
                  </text>
                  <text
                    x={r.x + r.w / 2}
                    y={r.y + r.h / 2 + 10}
                    textAnchor="middle"
                    fontSize={8}
                    fill={MUTED}
                    style={{ pointerEvents: "none" }}
                  >
                    {((r.data.value / total) * 100).toFixed(1)}%
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
