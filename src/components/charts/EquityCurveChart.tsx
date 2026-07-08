import React, { useId, useMemo, useRef, useState, useCallback } from 'react'
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

interface EquityCurveDataPoint {
  i: number
  date: string
  value: number
  rawR: number
  dd: number
  tradeR: number
  pair: string
  strategy: string
  direction: string
  netChangePercent?: number
}

function formatCurrency(val: number): string {
  const sign = val < 0 ? '-' : ''
  const abs = Math.abs(val)
  if (abs >= 1000) {
    return sign + '$' + (abs / 1000).toFixed(1) + 'k'
  }
  return sign + '$' + abs.toFixed(2)
}

function formatDate(d: Date): string {
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${yyyy}-${mm}-${dd}`
}

interface EquityCurveChartProps {
  height?: number
  showDD?: boolean
  showMA?: boolean
  gridColor?: string
  tickColor?: string
  tooltipBg?: string
  tooltipBorder?: string
  activeDotStroke?: string
}

export const EquityCurveChart = React.memo(function EquityCurveChart({ height = 200, showDD = false, showMA = false, gridColor = 'rgba(0,0,0,0.1)', tickColor = '#888', tooltipBg = '#f0ece4', tooltipBorder = 'rgba(0,0,0,0.06)', activeDotStroke = '#f0ece4' }: EquityCurveChartProps) {
  const uid = useId()
  const gradientId = `eqFill-${uid}`
  const ddGradientId = `ddFill-${uid}`
  const containerRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState<{ data: EquityCurveDataPoint; x: number } | null>(null)

  const data = useMemo(() => {
    const points: EquityCurveDataPoint[] = []
    const pairs = ['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'USDCAD']
    const strategies = ['Trend', 'Reversal', 'Breakout', 'Scalp']
    const directions = ['long', 'short']
    let cum = 0
    let peak = 0
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - 180)
    points.push({
      i: 0,
      date: formatDate(startDate),
      value: 0,
      rawR: 0,
      dd: 0,
      tradeR: 0,
      pair: pairs[0],
      strategy: strategies[0],
      direction: directions[0],
      netChangePercent: 0,
    })
    let prevDate = new Date(startDate)
    for (let i = 1; i <= 180; i++) {
      const tradeDate = new Date(prevDate)
      tradeDate.setDate(tradeDate.getDate() + 1)
      prevDate = tradeDate
      const pnl = (Math.random() - 0.48) * 400
      cum += pnl
      if (cum > peak) peak = cum
      const dd = Math.min(0, cum - peak)
      points.push({
        i,
        date: formatDate(tradeDate),
        value: cum,
        rawR: cum / 100,
        dd,
        tradeR: pnl,
        pair: pairs[i % pairs.length],
        strategy: strategies[i % strategies.length],
        direction: directions[i % 2],
        netChangePercent: (cum / 10000) * 100,
      })
    }
    return points
  }, [])

  const last = data[data.length - 1]?.value ?? 0
  const color = last >= 0 ? "#7ec95a" : "#e05a5a"

  const firstDate = data[0]?.date || ''
  const tickValues = useMemo(() => {
    const vals: string[] = []
    if (data.length > 1) {
      const interval = Math.max(1, Math.floor(data.length / 8))
      for (let i = 1; i < data.length; i += interval) {
        if (data[i].date !== firstDate) {
          vals.push(data[i].date)
        }
      }
      if (vals[vals.length - 1] !== data[data.length - 1].date) {
        vals.push(data[data.length - 1].date)
      }
    }
    return vals
  }, [data, firstDate])

  const withMA = useMemo(() => data.map((d, i) => ({
    ...d,
    ma: (showMA && i >= 19)
      ? data.slice(i - 19, i + 1).reduce((s, x) => s + x.value, 0) / 20
      : null,
  })), [data, showMA])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current || data.length === 0) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = x / rect.width
    const index = Math.round(pct * (data.length - 1))
    const clamped = Math.max(0, Math.min(data.length - 1, index))
    setHovered({ data: data[clamped], x })
  }, [data])

  const handleMouseLeave = useCallback(() => {
    setHovered(null)
  }, [])

  if (data.length === 0) {
    return (
      <div style={{ padding: 40, textAlign: 'center', color: '#888' }}>
        No trades to display
      </div>
    )
  }

  return (
    <div ref={containerRef} style={{ position: 'relative' }} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={withMA} margin={{ top: 10, right: 16, bottom: 0, left: 8 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.28} />
              <stop offset="95%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id={ddGradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#e05a5a" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#e05a5a" stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 4" vertical={false} strokeOpacity={0.4} />
          <XAxis
            dataKey="date"
            ticks={tickValues}
            tick={(props: any) => {
              const { x, y, payload } = props
              const dateStr = payload?.value || ''
              if (dateStr === firstDate) {
                return <text x={x} y={y} fontSize="0" />
              }
              return <text x={x} y={y} dy={6} textAnchor="middle" fill={tickColor} fontSize={9} fontFamily="monospace">{dateStr}</text>
            }}
            tickLine={false}
            axisLine={{ stroke: gridColor }}
          />
          <YAxis
            yAxisId="eq"
            tick={{ fontSize: 9, fill: tickColor, fontFamily: 'monospace' }}
            tickLine={false}
            axisLine={{ stroke: gridColor }}
            tickFormatter={(v: number) => formatCurrency(v)}
            width={60}
          />
          {showDD && (
            <YAxis
              yAxisId="dd"
              orientation="right"
              tick={{ fontSize: 9, fill: "rgba(224,90,90,0.7)", fontFamily: 'monospace' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => formatCurrency(v)}
              width={56}
            />
          )}
          <ReferenceLine yAxisId="eq" y={0} stroke={gridColor} strokeDasharray="5 4" />
          {showDD && (
            <Area
              yAxisId="dd"
              type="monotone"
              dataKey="dd"
              name="Drawdown"
              stroke="none"
              fill={`url(#${ddGradientId})`}
              dot={false}
              activeDot={false}
            />
          )}
          <Area
            yAxisId="eq"
            type="monotone"
            dataKey="value"
            name="Equity"
            stroke={color}
            strokeWidth={2.5}
            fill={`url(#${gradientId})`}
            dot={false}
            activeDot={{ r: 5, fill: color, stroke: activeDotStroke, strokeWidth: 2 }}
          />
          {showMA && (
            <Line
              yAxisId="eq"
              type="monotone"
              dataKey="ma"
              name="20-MA"
              stroke="#d4a72c"
              strokeWidth={1.5}
              strokeDasharray="5 3"
              dot={false}
              connectNulls={false}
              activeDot={false}
            />
          )}
        </ComposedChart>
      </ResponsiveContainer>
      {hovered && (
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 10,
        }}>
          <div style={{
            position: 'absolute',
            left: Math.min(hovered.x, containerRef.current ? containerRef.current.offsetWidth - 160 : 200),
            top: 8,
            background: tooltipBg,
            border: `1px solid ${tooltipBorder}`,
            borderRadius: '8px',
            padding: '10px 14px',
            fontSize: 12,
            fontFamily: 'monospace',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
            minWidth: 140,
          }}>
            <div style={{ fontWeight: 700, marginBottom: 8, color: '#4a5c1e', fontFamily: 'monospace' }}>
              {hovered.data.date}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 4, alignItems: 'center' }}>
              <span style={{ color: '#666', display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: color, display: 'inline-block' }} />
                Equity
              </span>
              <span style={{ fontFamily: 'monospace', fontWeight: 700, color: hovered.data.value < 0 ? '#e05a5a' : '#7ec95a' }}>
                {formatCurrency(hovered.data.value)}
              </span>
            </div>
            <div style={{ marginTop: 8, paddingTop: 8, borderTop: `1px solid ${tooltipBorder}`, display: 'flex', justifyContent: 'space-between', gap: 16 }}>
              <span style={{ color: tickColor, fontSize: 11 }}>Change %</span>
              <span style={{ fontFamily: 'monospace', fontWeight: 700, color: '#4a5c1e', fontSize: 11 }}>
                {(hovered.data.netChangePercent ?? 0) >= 0 ? '+' : ''}{hovered.data.netChangePercent?.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
})
