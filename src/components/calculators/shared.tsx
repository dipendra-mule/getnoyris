import React from 'react'
import { TXT, MUTED, MUTED2, CARD, ACCENT, PROFIT, LOSS, WARN, BLUE, BORDER, BORDER2, BG, INP_BG } from '../../theme'

export const fmt$ = (v: number) => {
  const a = Math.abs(v);
  return `${v < 0 ? "-" : ""}$${a.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
export const fmt$Full = (v: number) => {
  const a = Math.abs(v);
  return `${v < 0 ? "-" : ""}$${a.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 20 })}`;
};

export const GRID = BORDER;
export const TICK = { fontSize: 9, fill: MUTED, fontFamily: "monospace" } as const;
export const TIP = { background: BG, border: `1px solid ${BORDER2}`, borderRadius: 8, fontSize: 11, fontFamily: "monospace" };

export function Divider() {
  return <div style={{ height: 1, background: BORDER, margin: "1.5rem 0" }} />;
}

export function SectionHeader({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: `${ACCENT}1a`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: ACCENT, border: `1px solid ${ACCENT}33` }}>
        <Icon style={{ width: 20, height: 20 }} />
      </div>
      <div>
        <h2 style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", color: TXT, margin: 0 }}>{title}</h2>
        <p style={{ fontSize: 12, color: MUTED, lineHeight: 1.5, maxWidth: 480, margin: "4px 0 0" }}>{desc}</p>
      </div>
    </div>
  );
}

export function ResultCard({ label, value, sub, accent = ACCENT }: { label: string; value: string; sub?: string; accent?: string }) {
  const borderColor = accent === PROFIT ? PROFIT : accent === LOSS ? LOSS : accent === WARN ? WARN : accent === BLUE ? BLUE : ACCENT;
  const textColor = accent === PROFIT ? PROFIT : accent === LOSS ? LOSS : accent === WARN ? WARN : accent === BLUE ? BLUE : TXT;
  return (
    <div style={{ background: CARD, borderRadius: 10, padding: 16, border: `1px solid ${BORDER}`, borderLeft: `4px solid ${borderColor}`, transition: "all 0.2s" }}>
      <div style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 600, lineHeight: 1, letterSpacing: "-0.01em", color: textColor }}>{value}</div>
      <div style={{ fontSize: 10, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 6 }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: MUTED2, fontWeight: 500, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

export function ResultGrid({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12, marginTop: 24 }}>{children}</div>;
}

export function NumInput({ label, value, onChange, min, max, step = 0.01, prefix, suffix }: {
  label: string; value: number; onChange: (v: number) => void;
  min?: number; max?: number; step?: number; prefix?: string; suffix?: string;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 10, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
      <div style={{ position: "relative" }}>
        {prefix && <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: MUTED, fontFamily: "monospace", fontSize: 11, pointerEvents: "none" }}>{prefix} </span>}
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={e => onChange(Number(e.target.value))}
          style={{
            width: "100%", padding: "8px 10px", paddingLeft: prefix ? 36 : 10, paddingRight: suffix ? 44 : 10,
            background: INP_BG, border: `1px solid ${BORDER2}`, color: TXT, fontSize: 12, fontFamily: "monospace", outline: "none", borderRadius: 8, boxSizing: "border-box",
          }}
        />
        {suffix && <span style={{ position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)", color: `${MUTED}aa`, fontFamily: "monospace", fontSize: 10, fontWeight: 700, pointerEvents: "none" }}>/ {suffix}</span>}
      </div>
    </div>
  );
}

export function SliderInput({ label, min, max, step, value, onChange, fmt, suffix }: {
  label: string; min: number; max: number; step: number;
  value: number; onChange: (v: number) => void; fmt?: (v: number) => string; suffix?: string;
}) {
  const display = fmt ? fmt(value) : String(value);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <label style={{ fontSize: 10, fontWeight: 600, color: MUTED, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
        <span style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 600, color: ACCENT, background: `${ACCENT}1a`, padding: "2px 8px", borderRadius: 6 }}>{display}{suffix || ""}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: "100%", height: 4, background: `${ACCENT}1a`, borderRadius: 4, appearance: "none", cursor: "pointer", accentColor: ACCENT }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: `${MUTED}66`, fontFamily: "monospace", fontWeight: 600 }}>
        <span>{fmt ? fmt(min) : min}{suffix || ""}</span>
        <span>{fmt ? fmt(max) : max}{suffix || ""}</span>
      </div>
    </div>
  );
}
