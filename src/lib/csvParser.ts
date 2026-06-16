import { detectBroker, normaliseDate, normaliseDirection } from './brokerDetect'
import type { BrokerDetectResult } from './brokerDetect'

export interface ParsedRow {
  [key: string]: string
}

export interface DemoParsedTrade {
  date: string
  pair: string
  direction: 'Long' | 'Short'
  resultR: number
  pnl: number
  strategy?: string
  session?: string
}

// ── CSV parser with quote handling ──────────────────────────────────────────────

export function parseCSV(text: string, delimiter = ','): { headers: string[]; rows: ParsedRow[] } {
  const lines = text.split(/\r?\n/).filter(Boolean)
  if (!lines.length) return { headers: [], rows: [] }

  if (delimiter === 'auto') {
    const first = lines[0]
    if (first.includes('\t')) delimiter = '\t'
    else if (first.includes(';')) delimiter = ';'
    else delimiter = ','
  }

  const parseRow = (line: string): string[] => {
    const cells: string[] = []
    let cur = '', inQ = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i], next = line[i + 1]
      if (ch === '"') {
        if (inQ && next === '"') { cur += '"'; i++ }
        else inQ = !inQ
      } else if (ch === delimiter && !inQ) {
        cells.push(cur.trim()); cur = ''
      } else cur += ch
    }
    cells.push(cur.trim())
    return cells
  }

  const headers = parseRow(lines[0]).map(h => h.replace(/^"|"$/g, '').trim())
  const rows: ParsedRow[] = []

  for (let i = 1; i < lines.length; i++) {
    const vals = parseRow(lines[i])
    if (vals.length < 2) continue
    const row: ParsedRow = {}
    headers.forEach((h, j) => { row[h] = (vals[j] || '').replace(/^"|"$/g, '').trim() })
    rows.push(row)
  }

  return { headers, rows }
}

// ── JSON parser ─────────────────────────────────────────────────────────────────

export function parseJSON(text: string): { headers: string[]; rows: ParsedRow[] } {
  try {
    const data = JSON.parse(text)
    const arr = Array.isArray(data) ? data : data.trades || data.data || data.records || Object.values(data)
    if (!Array.isArray(arr) || !arr.length) return { headers: [], rows: [] }
    const headers = [...new Set(arr.flatMap(r => Object.keys(r)))] as string[]
    const rows = arr.map(r => {
      const row: ParsedRow = {}
      headers.forEach(h => { row[h] = String(r[h] ?? '') })
      return row
    })
    return { headers, rows }
  } catch {
    return { headers: [], rows: [] }
  }
}

// ── Convert parsed rows to DemoParsedTrade[] ────────────────────────────────────

export function convertRowsToTrades(
  rows: ParsedRow[],
  detection: BrokerDetectResult,
): DemoParsedTrade[] {
  const m = detection.map
  const trades: DemoParsedTrade[] = []
  let tradeId = 0

  for (const row of rows) {
    tradeId++

    // Date
    const rawDate = m.date ? row[m.date] || '' : ''
    const date = normaliseDate(rawDate, detection.dateFormat)
    if (!date) continue

    // Pair / symbol
    const pair = (m.pair ? row[m.pair] : row.pair || '').trim()
    if (!pair) continue

    // Direction
    const rawDir = m.direction ? row[m.direction] || '' : ''
    const direction = normaliseDirection(rawDir, detection.directionMap) || 'Long'

    // P&L / ResultMoney
    const pnlRaw = m.resultMoney ? row[m.resultMoney] || '0' : '0'
    const pnl = parseFloat(pnlRaw.replace(/[^0-9.\-]/g, '')) || 0
    if (pnl === 0) continue

    // Result R (if available)
    const rRaw = m.resultR ? row[m.resultR] || '' : ''
    const resultR = parseFloat(rRaw.replace(/[^0-9.\-]/g, ''))

    // Strategy
    const strategy = m.strategy ? row[m.strategy] || undefined : undefined

    // Session
    const session = m.session ? row[m.session] || undefined : undefined

    trades.push({
      date,
      pair,
      direction,
      resultR: isNaN(resultR) ? pnl : resultR,
      pnl,
      strategy,
      session,
    })
  }

  return trades
}

// ── OUR_FIELDS constant (from main app CSVImport.tsx) ──────────────────────────

export interface OurFieldDef {
  key: string
  label: string
  required: boolean
}

export const OUR_FIELDS: OurFieldDef[] = [
  { key: 'datetime',    label: 'Date/Time',       required: true  },
  { key: 'symbol',       label: 'Symbol',         required: true  },
  { key: 'direction',    label: 'Direction',      required: false },
  { key: 'pnl',          label: 'PnL (dollars)',  required: true  },
  { key: 'resultR',      label: 'Result R',       required: false },
  { key: 'strategy',     label: 'Strategy',       required: false },
  { key: 'session',      label: 'Session',        required: false },
]

// ── Convert using column map ────────────────────────────────────────────────────

export function convertRowsToTradesWithMapping(
  rows: ParsedRow[],
  colMap: Record<string, string>,
  detection: BrokerDetectResult,
): DemoParsedTrade[] {
  const trades: DemoParsedTrade[] = []

  for (const row of rows) {
    const rawDate = colMap.datetime ? row[colMap.datetime] || '' : ''
    const date = normaliseDate(rawDate, detection.dateFormat)
    if (!date) continue

    const pair = colMap.symbol ? (row[colMap.symbol] || '').trim() : ''
    if (!pair) continue

    const rawDir = colMap.direction ? row[colMap.direction] || '' : ''
    const direction = normaliseDirection(rawDir, detection.directionMap) || 'Long'

    const pnlRaw = colMap.pnl ? row[colMap.pnl] || '0' : '0'
    const pnl = parseFloat(pnlRaw.replace(/[^0-9.\-]/g, '')) || 0
    if (pnl === 0) continue

    const rRaw = colMap.resultR ? row[colMap.resultR] || '' : ''
    const resultR = parseFloat(rRaw.replace(/[^0-9.\-]/g, ''))

    const strategy = colMap.strategy ? row[colMap.strategy] || undefined : undefined
    const session = colMap.session ? row[colMap.session] || undefined : undefined

    trades.push({
      date, pair, direction,
      resultR: isNaN(resultR) ? pnl : resultR,
      pnl, strategy, session,
    })
  }

  return trades
}

// ── High-level parse + detect + convert ─────────────────────────────────────────

export function processCSVFile(
  text: string,
  maxTrades = 500,
): { trades: DemoParsedTrade[]; detection: BrokerDetectResult; rowCount: number } {
  const { headers, rows } = parseCSV(text, 'auto')
  if (!headers.length || !rows.length) throw new Error('No data found in CSV')
  if (text.length > 5_000_000) throw new Error('File too large (max 5MB)')

  const detection = detectBroker(headers, rows.slice(0, 10))
  const allTrades = convertRowsToTrades(rows, detection)

  if (allTrades.length < 3) throw new Error('Need at least 3 trades with valid P&L data')

  return {
    trades: allTrades.slice(0, maxTrades),
    detection,
    rowCount: allTrades.length,
  }
}
