const STORAGE_KEY = 'noyris_edge_analyses'
const MAX_ANALYSES = 3
const WINDOW_MS = 24 * 60 * 60 * 1000

interface RateLimitEntry {
  count: number
  windowStart: number
}

function getEntry(): RateLimitEntry | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as RateLimitEntry
  } catch {
    return null
  }
}

function saveEntry(entry: RateLimitEntry) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entry))
  } catch {
    // localStorage full or unavailable — fail open
  }
}

function currentWindowStart(): number {
  return Math.floor(Date.now() / WINDOW_MS) * WINDOW_MS
}

export function getEdgeAnalysisCount(): number {
  const entry = getEntry()
  if (!entry || entry.windowStart !== currentWindowStart()) return 0
  return entry.count
}

export function canRunEdgeAnalysis(): boolean {
  return getEdgeAnalysisCount() < MAX_ANALYSES
}

export function recordEdgeAnalysis(): void {
  const now = Date.now()
  const windowStart = currentWindowStart()
  const entry = getEntry()
  if (!entry || entry.windowStart !== windowStart) {
    saveEntry({ count: 1, windowStart })
  } else {
    saveEntry({ count: entry.count + 1, windowStart })
  }
}

export function getRemainingAnalyses(): number {
  return Math.max(0, MAX_ANALYSES - getEdgeAnalysisCount())
}

export function getResetTime(): Date | null {
  const entry = getEntry()
  if (!entry || entry.windowStart !== currentWindowStart()) return null
  if (entry.count < MAX_ANALYSES) return null
  return new Date(entry.windowStart + WINDOW_MS)
}

export { MAX_ANALYSES }
