import React from "react";
import { Circle } from "lucide-react";

interface CellData {
  row: string;
  col: string;
  value: number;
  count: number;
  winRate: number;
  totalR: number;
}

interface HeatmapGridData {
  rows: string[];
  cols: string[];
  cells: CellData[];
  maxAbs: number;
}

const PROFIT = "#7ec95a";
const LOSS = "#e05a5a";
const MUTED = "#888";
const BORDER = "rgba(0,0,0,0.1)";
const RADIUS = "8px";

function cellBg(value: number, maxAbs: number): string {
  if (maxAbs === 0) return "rgba(0,0,0,0.04)";
  if (value >= 0) {
    return `rgba(126,201,90,${0.1 + (value / maxAbs) * 0.7})`;
  }
  return `rgba(224,90,90,${0.1 + (Math.abs(value) / maxAbs) * 0.7})`;
}

export function HeatmapGridChart({ data, valueLabel = "P&L", fullscreen = false }: { data: HeatmapGridData; valueLabel?: string; fullscreen?: boolean }) {
  if (!data.rows.length || !data.cols.length) {
    return <div style={{ padding: 20, textAlign: "center", fontSize: 12, color: MUTED }}>No data</div>;
  }

  const fs = fullscreen ? 1.5 : 1;
  const cellMinH = fullscreen ? 56 : 38;

  return (
    <div style={{ padding: "8px 0", minHeight: 0, flex: 1, display: "flex", flexDirection: "column", position: "relative" }}>
      <div style={{ overflowX: "auto", overflowY: "auto", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `80px repeat(${data.cols.length}, 1fr)`,
            gap: 3,
            minWidth: data.cols.length * 70,
            flex: fullscreen ? 1 : undefined,
            gridAutoRows: fullscreen ? "1fr" : undefined,
          }}
        >
          <div />
          {data.cols.map(c => (
            <div
              key={c}
              style={{
                textAlign: "center",
                fontSize: 10 * fs,
                fontWeight: 700,
                color: MUTED,
                fontFamily: "monospace",
                padding: "4px 2px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {c}
            </div>
          ))}
          {data.rows.map(r => (
            <React.Fragment key={r}>
              <div
                style={{
                  fontSize: 10 * fs,
                  fontWeight: 600,
                  color: MUTED,
                  display: "flex",
                  alignItems: "center",
                  fontFamily: "monospace",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {r}
              </div>
              {data.cols.map(col => {
                const cell = data.cells.find(c => c.row === r && c.col === col);
                const val = cell?.value || 0;
                const bg = cellBg(val, data.maxAbs);
                return (
                  <div
                    key={col}
                    title={
                      cell
                        ? `${r} × ${col}\n${valueLabel}: ${val >= 0 ? "+" : ""}${val.toFixed(2)}\nTrades: ${cell.count}\nWin Rate: ${cell.winRate.toFixed(1)}%\nTotal R: ${cell.totalR.toFixed(2)}R`
                        : ""
                    }
                    style={{
                      background: bg,
                      borderRadius: RADIUS,
                      minHeight: cellMinH,
                      flex: fullscreen ? 1 : undefined,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "default",
                      transition: "filter 0.12s",
                      padding: "4px 2px",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.filter = "brightness(1.25)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.filter = "brightness(1)"; }}
                  >
                    {cell && cell.count > 0 ? (
                      <>
                        <div
                          style={{
                            fontSize: 11 * fs,
                            fontWeight: 700,
                            fontFamily: "monospace",
                            color: val >= 0 ? PROFIT : LOSS,
                            lineHeight: 1.2,
                          }}
                        >
                          {val >= 0 ? "+" : ""}{Math.abs(val) >= 10 ? val.toFixed(1) : val.toFixed(2)}
                        </div>
                        <div style={{ fontSize: 8 * fs, color: MUTED, marginTop: 1 }}>{cell.count}t</div>
                      </>
                    ) : (
                      <div style={{ fontSize: 9 * fs, color: `${MUTED}50` }}>—</div>
                    )}
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{ marginTop: 6, display: "flex", gap: 12, fontSize: 9 * fs, color: MUTED, fontFamily: "monospace", justifyContent: "flex-end" }}>
        <span style={{ color: LOSS, display: "inline-flex", alignItems: "center", gap: 4 }}><Circle size={8} fill="currentColor" /> Loss</span>
        <span style={{ color: PROFIT, display: "inline-flex", alignItems: "center", gap: 4 }}><Circle size={8} fill="currentColor" /> Profit</span>
        <span>intensity = magnitude</span>
      </div>
    </div>
  );
}
