export interface BrokerColumnMap {
  date?: string
  pair?: string
  direction?: string
  entry?: string
  exit?: string
  stopLoss?: string
  takeProfit?: string
  positionSize?: string
  riskPercent?: string
  resultR?: string
  resultMoney?: string
  strategy?: string
  session?: string
  notes?: string
  commission?: string
  swap?: string
  openTime?: string
  closeTime?: string
  magic?: string
  ticket?: string
}

export interface BrokerDetectResult {
  broker: string
  confidence: number
  map: BrokerColumnMap
  dateFormat?: string
  directionMap?: Record<string, 'Long' | 'Short'>
  notes?: string
}

interface BrokerFingerprint {
  name: string
  requiredHeaders: string[]
  allOf?: string[]
  map: BrokerColumnMap
  dateFormat?: string
  directionMap?: Record<string, 'Long' | 'Short'>
  notes?: string
}

function norm(s: string): string {
  return s.toLowerCase().replace(/[\s_\-\.]/g, '')
}

const FINGERPRINTS: BrokerFingerprint[] = [
  {
    name: 'MetaTrader 4 / MT5',
    requiredHeaders: ['Ticket', 'Type', 'Symbol', 'Open Price', 'Close Price', 'Open Time', 'Close Time', 'S / L', 'T / P', 'Profit'],
    map: {
      date: 'Open Time', pair: 'Symbol', direction: 'Type',
      entry: 'Open Price', exit: 'Close Price',
      stopLoss: 'S / L', takeProfit: 'T / P',
      positionSize: 'Volume', resultMoney: 'Profit',
      openTime: 'Open Time', closeTime: 'Close Time', ticket: 'Ticket',
      swap: 'Swap', commission: 'Commission',
    },
    dateFormat: 'YYYY.MM.DD HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short', 'buy limit': 'Long', 'sell limit': 'Short', 'buy stop': 'Long', 'sell stop': 'Short' },
  },
  {
    name: 'cTrader',
    requiredHeaders: ['Position ID', 'Symbol', 'Trade Side', 'Entry Price', 'Close Price', 'Open Time', 'Close Time', 'Net Profit'],
    map: {
      date: 'Open Time', pair: 'Symbol', direction: 'Trade Side',
      entry: 'Entry Price', exit: 'Close Price',
      stopLoss: 'Stop Loss', takeProfit: 'Take Profit',
      positionSize: 'Volume', resultMoney: 'Net Profit',
    },
    dateFormat: 'MM/DD/YYYY HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short' },
  },
  {
    name: 'ThinkorSwim',
    requiredHeaders: ['Symbol', 'Qty', 'Open Price', 'Close Price', 'P/L Open', 'P/L Day', 'P/L Year', 'Mark'],
    map: {
      date: 'Date', pair: 'Symbol', direction: 'Side',
      entry: 'Open Price', exit: 'Close Price',
      positionSize: 'Qty', resultMoney: 'P/L Open',
    },
    dateFormat: 'MM/DD/YYYY',
    directionMap: { long: 'Long', short: 'Short', buy: 'Long', sell: 'Short' },
  },
  {
    name: 'Tradovate',
    requiredHeaders: ['orderId', 'contractId', 'tradePrice', 'qty', 'action'],
    map: {
      date: 'timestamp', pair: 'contractId', direction: 'action',
      entry: 'tradePrice', positionSize: 'qty', resultMoney: 'pnl',
    },
    dateFormat: 'YYYY-MM-DDTHH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short' },
  },
  {
    name: 'Bybit',
    requiredHeaders: ['Contract', 'Side', 'Avg Entry Price', 'Avg Exit Price', 'Closed P&L', 'Open Time'],
    map: {
      date: 'Open Time', pair: 'Contract', direction: 'Side',
      entry: 'Avg Entry Price', exit: 'Avg Exit Price',
      positionSize: 'Qty', resultMoney: 'Closed P&L',
    },
    dateFormat: 'YYYY-MM-DD HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short' },
  },
  {
    name: 'Binance Futures',
    requiredHeaders: ['Symbol', 'Side', 'Realized Profit', 'Entry Price', 'Exit Price', 'Open Time', 'Close Time'],
    map: {
      date: 'Open Time', pair: 'Symbol', direction: 'Side',
      entry: 'Entry Price', exit: 'Exit Price',
      positionSize: 'Size', resultMoney: 'Realized Profit',
    },
    dateFormat: 'YYYY-MM-DD HH:mm:ss',
    directionMap: { buy: 'Long', long: 'Long', sell: 'Short', short: 'Short' },
  },
  {
    name: 'Interactive Brokers',
    requiredHeaders: ['Symbol', 'TradeDate', 'Buy/Sell', 'TradePrice', 'Quantity', 'FifoPnlRealized'],
    map: {
      date: 'TradeDate', pair: 'Symbol', direction: 'Buy/Sell',
      entry: 'TradePrice', positionSize: 'Quantity',
      resultMoney: 'FifoPnlRealized', commission: 'IBCommission',
    },
    dateFormat: 'YYYYMMDD',
    directionMap: { buy: 'Long', sell: 'Short', bo: 'Long', so: 'Short' },
  },
  {
    name: 'NinjaTrader 8',
    requiredHeaders: ['Instrument', 'Market pos.', 'Avg. entry price', 'Avg. exit price', 'Profit', 'Trade #'],
    map: {
      date: 'Entry time', pair: 'Instrument', direction: 'Market pos.',
      entry: 'Avg. entry price', exit: 'Avg. exit price',
      positionSize: 'Qty', resultMoney: 'Profit', commission: 'Commission',
    },
    dateFormat: 'M/D/YYYY HH:mm:ss',
    directionMap: { long: 'Long', short: 'Short' },
  },
  {
    name: 'TradeStation',
    requiredHeaders: ['Symbol', 'Buy/Sell', 'Quantity', 'Price', 'Exec Time', 'Commission'],
    map: {
      date: 'Exec Time', pair: 'Symbol', direction: 'Buy/Sell',
      entry: 'Price', positionSize: 'Quantity', commission: 'Commission',
    },
    dateFormat: 'MM/DD/YYYY HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short' },
  },
  {
    name: 'Tastytrade',
    requiredHeaders: ['Symbol', 'Action', 'Open Price', 'Close Price', 'P/L', 'Open Date', 'Close Date'],
    map: {
      date: 'Open Date', pair: 'Symbol', direction: 'Action',
      entry: 'Open Price', exit: 'Close Price', resultMoney: 'P/L',
      positionSize: 'Quantity',
    },
    dateFormat: 'MM/DD/YYYY',
    directionMap: { 'buy to open': 'Long', 'sell to open': 'Short', long: 'Long', short: 'Short' },
  },
  {
    name: 'Webull',
    requiredHeaders: ['Symbol', 'Side', 'Filled Qty', 'Avg Price', 'Filled Time'],
    map: {
      date: 'Filled Time', pair: 'Symbol', direction: 'Side',
      entry: 'Avg Price', positionSize: 'Filled Qty',
    },
    dateFormat: 'YYYY-MM-DD HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short' },
  },
  {
    name: 'E*Trade',
    requiredHeaders: ['Symbol', 'Quantity', 'Price', 'Commission', 'Transaction Type', 'Transaction Date'],
    map: {
      date: 'Transaction Date', pair: 'Symbol', direction: 'Transaction Type',
      entry: 'Price', positionSize: 'Quantity', commission: 'Commission',
    },
    dateFormat: 'MM/DD/YYYY',
    directionMap: { bought: 'Long', sold: 'Short', buy: 'Long', sell: 'Short' },
  },
  {
    name: 'FTMO / Match Trader',
    requiredHeaders: ['Ticket', 'Open time', 'Type', 'Size', 'Item', 'Open price', 'S/L', 'T/P', 'Close price', 'Profit'],
    map: {
      date: 'Open time', pair: 'Item', direction: 'Type',
      entry: 'Open price', exit: 'Close price',
      stopLoss: 'S/L', takeProfit: 'T/P',
      positionSize: 'Size', resultMoney: 'Profit',
      commission: 'Commission', swap: 'Swap',
    },
    dateFormat: 'YYYY.MM.DD HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short' },
  },
  {
    name: 'Oanda',
    requiredHeaders: ['Trade ID', 'Open Date', 'Units', 'Instrument', 'Side', 'Open Rate', 'Close Rate', 'Profit/Loss'],
    map: {
      date: 'Open Date', pair: 'Instrument', direction: 'Side',
      entry: 'Open Rate', exit: 'Close Rate',
      positionSize: 'Units', resultMoney: 'Profit/Loss',
    },
    dateFormat: 'MM/DD/YYYY HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short', long: 'Long', short: 'Short' },
  },
  {
    name: 'Sierra Chart',
    requiredHeaders: ['Symbol', 'Buy/Sell', 'Entry Price', 'Exit Price', 'Profit/Loss', 'Entry DateTime'],
    map: {
      date: 'Entry DateTime', pair: 'Symbol', direction: 'Buy/Sell',
      entry: 'Entry Price', exit: 'Exit Price',
      positionSize: 'Quantity', resultMoney: 'Profit/Loss',
    },
    dateFormat: 'MM/DD/YYYY HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short' },
  },
  {
    name: 'Forex Tester',
    requiredHeaders: ['Currency', 'Order type', 'Open price', 'Open time', 'Close price', 'Close time', 'Profit'],
    map: {
      date: 'Open time', pair: 'Currency', direction: 'Order type',
      entry: 'Open price', exit: 'Close price',
      stopLoss: 'Stop loss', takeProfit: 'Take profit',
      positionSize: 'Lots', resultMoney: 'Profit',
    },
    dateFormat: 'YYYY.MM.DD HH:mm:ss',
    directionMap: { 'buy': 'Long', 'sell': 'Short' },
  },
  {
    name: 'DAS Trader',
    requiredHeaders: ['Symbol', 'Side', 'Qty', 'Price', 'Exec Time', 'ECNFee'],
    map: {
      date: 'Exec Time', pair: 'Symbol', direction: 'Side',
      entry: 'Price', positionSize: 'Qty', commission: 'ECNFee',
    },
    dateFormat: 'HH:mm:ss',
    directionMap: { b: 'Long', s: 'Short', buy: 'Long', sell: 'Short' },
  },
  {
    name: 'TradingView Paper',
    requiredHeaders: ['Symbol', 'Type', 'Side', 'Qty', 'Price', 'Date/Time', 'P&L'],
    map: {
      date: 'Date/Time', pair: 'Symbol', direction: 'Side',
      entry: 'Price', positionSize: 'Qty', resultMoney: 'P&L',
    },
    dateFormat: 'YYYY-MM-DD HH:mm:ss',
    directionMap: { buy: 'Long', sell: 'Short', long: 'Long', short: 'Short' },
  },
]

export function detectBroker(headers: string[], rows: Record<string, string>[]): BrokerDetectResult {
  const normHeaders = headers.map(norm)
  const headerSet = new Set(normHeaders)

  let bestMatch: BrokerDetectResult = {
    broker: 'Unknown',
    confidence: 0,
    map: fuzzyAutoMap(headers),
    notes: 'Could not detect broker format. Auto-mapping applied by column name similarity.',
  }

  for (const fp of FINGERPRINTS) {
    const required = fp.requiredHeaders.map(norm)
    const matchedRequired = required.filter(h => headerSet.has(h))
    const matchRatio = matchedRequired.length / required.length
    let confidence = Math.round(matchRatio * 100)

    if (fp.allOf) {
      const allNorm = fp.allOf.map(norm)
      if (allNorm.every(h => headerSet.has(h))) confidence = Math.min(100, confidence + 15)
    }

    if (confidence > bestMatch.confidence) {
      bestMatch = {
        broker: fp.name,
        confidence,
        map: fp.map,
        dateFormat: fp.dateFormat,
        directionMap: fp.directionMap,
        notes: confidence >= 70
          ? `Detected ${fp.name} format`
          : `Possible ${fp.name} format — verify column mapping`,
      }
    }
  }

  return bestMatch
}

function fuzzyAutoMap(headers: string[]): BrokerColumnMap {
  const find = (patterns: string[]) =>
    headers.find(h => patterns.some(p => norm(h).includes(p)))

  return {
    date:         find(['date', 'opentime', 'open_time', 'timestamp', 'time', 'entrytime', 'tradedate']),
    pair:         find(['symbol', 'pair', 'instrument', 'contract', 'ticker', 'currency', 'market']),
    direction:    find(['type', 'side', 'action', 'buysell', 'direction', 'tradetyp', 'ordertype']),
    entry:        find(['entry', 'openprice', 'open_price', 'entryprice', 'avgprice', 'tradeprice', 'price']),
    exit:         find(['exit', 'closeprice', 'close_price', 'exitprice', 'avgexitprice']),
    stopLoss:     find(['stoploss', 'sl', 's/l', 'stop']),
    takeProfit:   find(['takeprofit', 'tp', 't/p', 'target']),
    positionSize: find(['size', 'qty', 'quantity', 'volume', 'lots', 'units', 'amount']),
    resultMoney:  find(['profit', 'pnl', 'p&l', 'p/l', 'gain', 'realizedpnl', 'closedpnl', 'net']),
    notes:        find(['comment', 'note', 'remarks', 'description', 'memo']),
    commission:   find(['commission', 'fee', 'comm', 'brokerfee']),
    swap:         find(['swap', 'rollover', 'overnight']),
    openTime:     find(['opentime', 'open_time', 'entrytime', 'opendate']),
    closeTime:    find(['closetime', 'close_time', 'exittime', 'closedate']),
  }
}

export function normaliseDirection(
  raw: string,
  directionMap?: Record<string, 'Long' | 'Short'>
): 'Long' | 'Short' | null {
  if (!raw) return null
  const lower = raw.trim().toLowerCase()

  if (directionMap) {
    const mapped = directionMap[lower]
    if (mapped) return mapped
  }

  if (['buy', 'long', 'b', 'bo', 'bought', 'buy to open', 'long entry'].includes(lower)) return 'Long'
  if (['sell', 'short', 's', 'so', 'sold', 'sell to open', 'short entry'].includes(lower)) return 'Short'
  if (lower.includes('buy')) return 'Long'
  if (lower.includes('sell')) return 'Short'
  return null
}

export function normaliseDate(raw: string, format?: string): string {
  if (!raw) return ''

  if (format) {
    const cleaned = raw.trim()
    if (format.includes('YYYY.MM.DD')) {
      const m = cleaned.match(/^(\d{4})\.(\d{2})\.(\d{2})/)
      if (m) return `${m[1]}-${m[2]}-${m[3]}`
    }
    if (format.includes('YYYY-MM-DD')) {
      const m = cleaned.match(/^(\d{4})-(\d{2})-(\d{2})/)
      if (m) return `${m[1]}-${m[2]}-${m[3]}`
    }
    if (format.includes('MM/DD/YYYY')) {
      const m = cleaned.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/)
      if (m) return `${m[3]}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`
    }
    if (format.includes('M/D/YYYY')) {
      const m = cleaned.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/)
      if (m) return `${m[3]}-${m[1].padStart(2, '0')}-${m[2].padStart(2, '0')}`
    }
    if (format === 'YYYYMMDD') {
      const m = cleaned.match(/^(\d{4})(\d{2})(\d{2})/)
      if (m) return `${m[1]}-${m[2]}-${m[3]}`
    }
    if (format.includes('DD.MM.YYYY') || format.includes('dd.mm.yyyy')) {
      const m = cleaned.match(/^(\d{2})\.(\d{2})\.(\d{4})/)
      if (m) return `${m[3]}-${m[2]}-${m[1]}`
    }
    if (format.includes('DD-MM-YYYY')) {
      const m = cleaned.match(/^(\d{1,2})-(\d{1,2})-(\d{4})/)
      if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`
    }
  }

  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.split('T')[0].split(' ')[0]
  if (/^\d{4}\.\d{2}\.\d{2}/.test(raw)) return raw.slice(0, 10).replace(/\./g, '-')
  if (/^\d{1,2}\/\d{1,2}\/\d{4}/.test(raw)) {
    const parts = raw.split('/').map(s => s.split(' ')[0])
    const [m, d, y] = parts
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
  }
  if (/^\d{8}$/.test(raw)) return `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}`
  if (/^\d{2}\.\d{2}\.\d{4}/.test(raw)) {
    const parts = raw.split('.').map(s => s.split(' ')[0])
    const [d, m, y] = parts
    return `${y}-${m}-${d}`
  }
  if (/^\d{1,2}-\d{1,2}-\d{4}/.test(raw)) {
    const parts = raw.split('-').map(s => s.split(' ')[0])
    const [d, m, y] = parts
    return `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`
  }
  try {
    const d = new Date(raw)
    if (isNaN(d.getTime())) return ''
    return d.toISOString().split('T')[0]
  } catch {
    return ''
  }
}
