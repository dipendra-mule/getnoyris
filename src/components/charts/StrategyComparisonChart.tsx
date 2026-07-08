import React, { useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

const STRATEGIES = ['Trend F.', 'Reversal', 'Breakout', 'Scalping', 'Swing']
const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316', '#ef4444']

function formatCurrency(v: number) {
  return (v >= 0 ? '+' : '') + '$' + v.toFixed(0)
}

const tickFormatter = (v: number) => formatCurrency(v)
const MARGIN = { top: 8, right: 16, bottom: 0, left: 8 } as const
const ACTIVE_DOT = { r: 4 } as const

function buildDummyData() {
  const data: Array<{ date: string } & Record<string, number>> = []
  const start = new Date(2024, 0, 1)
  const equity: Record<string, number> = {}
  for (const s of STRATEGIES) {
    equity[s] = 0
  }
  for (let i = 0; i < 60; i++) {
    const d = new Date(start)
    d.setDate(d.getDate() + i * 3)
    const pt: Record<string, any> = { date: `${d.getMonth() + 1}/${d.getDate()}` }
    for (const s of STRATEGIES) {
      const change = (Math.random() - 0.48) * 600
      equity[s] += change
      pt[s] = equity[s]
    }
    data.push(pt as any)
  }
  return { data, strategies: STRATEGIES }
}

interface StrategyComparisonChartProps {
  height?: number
  gridColor?: string
  tickColor?: string
}

export const StrategyComparisonChart = React.memo(function StrategyComparisonChart({ height = 200, gridColor = 'rgba(0,0,0,0.1)', tickColor = '#888' }: StrategyComparisonChartProps) {
  const { data, strategies } = useMemo(() => buildDummyData(), [])

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={MARGIN}>
        <CartesianGrid stroke={gridColor} strokeDasharray="3 4" strokeOpacity={0.4} vertical={false} />
        <XAxis dataKey="date" tick={{ fontSize: 9, fill: tickColor, fontFamily: 'monospace' }} tickLine={false} interval="preserveStartEnd" />
        <YAxis tick={{ fontSize: 9, fill: tickColor, fontFamily: 'monospace' }} tickLine={false} width={56} tickFormatter={tickFormatter} />
        <ReferenceLine y={0} stroke={gridColor} strokeDasharray="4 4" />
        {strategies.map((strat, i) => (
          <Line
            key={strat}
            type="monotone"
            dataKey={strat}
            stroke={COLORS[i % COLORS.length]}
            strokeWidth={2}
            dot={false}
            activeDot={ACTIVE_DOT}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
})
