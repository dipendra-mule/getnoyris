// ── Data structures for chart types ──────────────────────────────────────

export interface HeatmapGridData {
  rows: string[];
  cols: string[];
  cells: { row: string; col: string; value: number; count: number; winRate: number; totalR: number }[];
  maxAbs: number;
}

export interface CDFDataPoint {
  percentile: number;
  value: number;
  group?: string;
}

export interface WaterfallDataPoint {
  label: string;
  value: number;
  isTotal: boolean;
}

export interface BubbleDataPoint {
  label: string;
  value: number;
  n: number;
}

export interface RadarDataPoint {
  subject: string;
  [key: string]: number | string;
}

export interface TreemapDataPoint {
  name: string;
  value: number;
  children?: TreemapDataPoint[];
  color?: string;
}

export interface StandardChartData {
  label: string;
  value: number;
  n?: number;
}
