import { useState, useEffect, useRef } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { DistributionChart } from "./charts/DistributionChart";
import { Square, Play } from "lucide-react";

interface ThemeDef {
  name: string;
  class: string;
  group: "dark" | "light" | "special" | "dim";
  preview: { bg: string; surface: string; text: string; sub: string; accent: string; profit: string; loss: string };
}

const THEMES: ThemeDef[] = [
  {
    name: "NOYRIS Dark", class: "NOYRIS-dark", group: "dark",
    preview: { bg: "#1c2714", surface: "#243018", text: "#e8f0d8", sub: "#6a8a5a", accent: "#7ec95a", profit: "#7ec95a", loss: "#e05a5a" },
  },
  {
    name: "serika dark", class: "serika-dark", group: "dark",
    preview: { bg: "#323437", surface: "#2c2e31", text: "#d1d0c5", sub: "#646669", accent: "#e2b714", profit: "#4ade80", loss: "#f87171" },
  },
  {
    name: "dracula", class: "dracula", group: "dark",
    preview: { bg: "#282a36", surface: "#343746", text: "#f8f8f2", sub: "#6272a4", accent: "#ff79c6", profit: "#50fa7b", loss: "#ff5555" },
  },
  {
    name: "catppuccin", class: "catppuccin-mocha", group: "dark",
    preview: { bg: "#1e1e2e", surface: "#313244", text: "#cdd6f4", sub: "#7f849c", accent: "#cba6f7", profit: "#a6e3a1", loss: "#f38ba8" },
  },
  {
    name: "nord", class: "nord", group: "dark",
    preview: { bg: "#2e3440", surface: "#3b4252", text: "#eceff4", sub: "#7b88a1", accent: "#88c0d0", profit: "#a3be8c", loss: "#bf616a" },
  },
  {
    name: "gruvbox dark", class: "gruvbox-dark", group: "dark",
    preview: { bg: "#282828", surface: "#3c3836", text: "#ebdbb2", sub: "#928374", accent: "#fabd2f", profit: "#b8bb26", loss: "#fb4934" },
  },
  {
    name: "tokyo night", class: "tokyo-night", group: "dark",
    preview: { bg: "#1a1b2e", surface: "#24283b", text: "#c0caf5", sub: "#565f89", accent: "#7aa2f7", profit: "#9ece6a", loss: "#f7768e" },
  },
  {
    name: "one dark", class: "one-dark", group: "dark",
    preview: { bg: "#282c34", surface: "#3e4452", text: "#abb2bf", sub: "#5c6370", accent: "#e5c07b", profit: "#98c379", loss: "#e06c75" },
  },
  {
    name: "monokai", class: "monokai", group: "dark",
    preview: { bg: "#272822", surface: "#3e3d32", text: "#f8f8f2", sub: "#75715e", accent: "#a6e22e", profit: "#a6e22e", loss: "#f92672" },
  },
  {
    name: "ayu dark", class: "ayu-dark", group: "dark",
    preview: { bg: "#0d1017", surface: "#1a1f28", text: "#bfbdb6", sub: "#5c6773", accent: "#f29718", profit: "#87d96c", loss: "#ea6c73" },
  },
  { name: "cyberpunk", class: "cyberpunk", group: "special",
    preview: { bg: "#0a0018", surface: "#12002a", text: "#f0e0ff", sub: "#7744bb", accent: "#ff00ff", profit: "#00ff99", loss: "#ff3333" },
  },
  {
    name: "serika", class: "serika", group: "light",
    preview: { bg: "#e8e8e8", surface: "#d8d8d8", text: "#2c2e31", sub: "#888888", accent: "#e2b714", profit: "#16a34a", loss: "#dc2626" },
  },
  {
    name: "catppuccin latte", class: "catppuccin-latte", group: "light",
    preview: { bg: "#eff1f5", surface: "#e6e9ef", text: "#4c4f69", sub: "#8c8fa1", accent: "#8839ef", profit: "#40a02b", loss: "#d20f39" },
  },
  {
    name: "gruvbox light", class: "gruvbox-light", group: "light",
    preview: { bg: "#fbf1c7", surface: "#f2e5bc", text: "#282828", sub: "#928374", accent: "#b57614", profit: "#79740e", loss: "#9d0006" },
  },
  {
    name: "rose pine dawn", class: "rose-pine-dawn", group: "light",
    preview: { bg: "#faf4ed", surface: "#f2e9de", text: "#575279", sub: "#9893a5", accent: "#907aa9", profit: "#286983", loss: "#b4637a" },
  },
  {
    name: "blue twilight", class: "blue-twilight", group: "dim",
    preview: { bg: "#181840", surface: "#222258", text: "#d0d0f0", sub: "#7a7aba", accent: "#4a7aff", profit: "#4ade80", loss: "#f87171" },
  },
  {
    name: "forest shade", class: "forest-shade", group: "dim",
    preview: { bg: "#1a3820", surface: "#244528", text: "#c8e0c8", sub: "#688868", accent: "#3daa55", profit: "#4ade80", loss: "#f87171" },
  },
  {
    name: "rose dusk", class: "rose-dusk", group: "dim",
    preview: { bg: "#381822", surface: "#44222e", text: "#e0c8d0", sub: "#8a6a78", accent: "#e06088", profit: "#4ade80", loss: "#f87171" },
  },
];

function isLight(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.5;
}

function ThemeBtn({ theme, active, onClick }: { theme: ThemeDef; active: boolean; onClick: () => void }) {
  const p = theme.preview;
  const bgLight = isLight(p.bg);
  const textColor = bgLight ? "#1a1a18" : "#e8e8e8";
  return (
    <button
      onClick={onClick}
      style={{
        background: p.bg,
        border: active ? `1.5px solid ${p.accent}` : "1px solid rgba(0,0,0,0.08)",
        borderRadius: 100,
        padding: "0.2rem 0.625rem 0.2rem 0.5rem",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        gap: '0.25rem',
        fontSize: '0.625rem',
        fontFamily: "monospace",
        fontWeight: active ? 700 : 400,
        color: textColor,
        opacity: active ? 1 : 0.7,
        boxShadow: active ? `0 0 8px ${p.accent}55` : "none",
        transition: "all 0.12s",
        whiteSpace: "nowrap",
      }}
    >
      <span style={{
        display: "inline-block",
        width: '0.375rem',
        height: '0.375rem',
        borderRadius: '0.375rem',
        background: p.accent,
        flexShrink: 0,
      }} />
      {theme.name}
    </button>
  );
}

export default function ThemeSettingsSection() {
  const ref = useScrollAnimation();
  const [selected, setSelected] = useState(THEMES[0]);
  const [auto, setAuto] = useState(false);
  const autoRef = useRef(auto);
  autoRef.current = auto;
  const p = selected.preview;

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      setSelected(prev => {
        const idx = THEMES.indexOf(prev);
        return THEMES[(idx + 1) % THEMES.length];
      });
    }, 1200);
    return () => clearInterval(id);
  }, [auto]);

  return (
    <section className="feature-section fade-in" id="features-themes" ref={ref}>
      <div className="feature-inner reversed">
        <div className="feature-visual">
          <div style={{ width: "100%", maxWidth: 500, display: "flex", flexDirection: "column", gap: '1.5rem' }}>
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: '0.3rem',
              alignItems: "center",
            }}>
              {THEMES.map(t => (
                <ThemeBtn
                  key={t.class}
                  theme={t}
                  active={t.class === selected.class}
                  onClick={() => setSelected(t)}
                />
              ))}
              <button
                onClick={() => setAuto(a => !a)}
                style={{
                  background: auto ? "#4a5c1e" : "#243018",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 100,
                  padding: "0.2rem 0.625rem",
                  fontSize: '0.5625rem',
                  color: auto ? "#e8f0d8" : "#6a8a5a",
                  cursor: "pointer",
                  fontFamily: "monospace",
                  transition: "all 0.15s",
                  whiteSpace: "nowrap",
                }}
              >
                {auto ? <><Square size={14} /> Stop</> : <><Play size={14} /> Auto</>}
              </button>
            </div>

            <div style={{
              background: p.surface,
              borderRadius: 12,
              border: `1px solid ${p.accent}33`,
              padding: '0.875rem',
              boxShadow: `0 4px 20px ${p.accent}22`,
              transition: "all 0.3s",
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: '0.625rem',
              }}>
                <span style={{
                  fontSize: 9,
                  fontWeight: 700,
                  color: p.sub,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}>
                  R Distribution · {selected.name}
                </span>
                <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                  <span style={{ width: 8, height: 8, borderRadius: 8, background: p.profit, display: "inline-block" }} />
                  <span style={{ width: 8, height: 8, borderRadius: 8, background: p.loss, display: "inline-block" }} />
                  <span style={{ width: 8, height: 8, borderRadius: 8, background: p.accent, display: "inline-block" }} />
                </div>
              </div>
              <DistributionChart height={180} profitColor={p.profit} lossColor={p.loss} horizontal />
            </div>
          </div>
        </div>

        <div className="feature-text">
          <div className="section-label">Themes & customization</div>
          <h2 className="section-h">Your journal. Your <em>colors</em>.</h2>
          <p className="section-desc">
            Built with OKLCH color space for vibrant, perceptually-uniform themes.
            Every color, every card style, every chart — fully customizable.
          </p>
          <div className="feature-pts">
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">100+ handcrafted themes with dedicated profit & loss color schemes</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">OKLCH-based color system for uniform perceptual brightness</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Override any color — profit, loss, accent, background — with instant live preview</span>
            </div>
            <div className="feature-pt">
              <span className="feature-pt-icon"><svg width="6" height="6" viewBox="0 0 6 6" fill="#7ec95a"><circle cx="3" cy="3" r="3"/></svg></span>
              <span className="feature-pt-text">Full customization presets: 8 card styles, 6 chart schemes, font scale, border radius, animation toggles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
