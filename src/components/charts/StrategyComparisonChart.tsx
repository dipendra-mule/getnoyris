import React, { useMemo } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  Legend,
} from 'recharts'

const STRATEGIES = ['Trend F.', 'Reversal', 'Breakout', 'Scalping', 'Swing']
const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6', '#f97316', '#ef4444']
const GRID = 'rgba(0,0,0,0.1)'
const TICK = { fontSize: 9, fill: '#888', fontFamily: 'monospace' } as const
const CARD_TIP = {
  background: '#f0ece4',
  border: '1px solid rgba(0,0,0,0.1)',
  borderRadius: '8px',
  fontSize: 11,
  fontFamily: 'monospace',
}

function formatCurrency(v: number) {
  return (v >= 0 ? '+' : '') + '$' + v.toFixed(0)
}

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
}

export function StrategyComparisonChart({ height = 200 }: StrategyComparisonChartProps) {
  const { data, strategies } = useMemo(() => buildDummyData(), [])

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 16, bottom: 0, left: 8 }}>
        <CartesianGrid stroke={GRID} strokeDasharray="3 4" strokeOpacity={0.4} vertical={false} />
        <XAxis dataKey="date" tick={TICK} tickLine={false} interval="preserveStartEnd" />
        <YAxis tick={TICK} tickLine={false} width={56} tickFormatter={(v: number) => formatCurrency(v)} />
        <ReferenceLine y={0} stroke={GRID} strokeDasharray="4 4" />
        <Tooltip
          contentStyle={CARD_TIP}
          formatter={(v: any, name: any) => [`${Number(v) >= 0 ? '+' : ''}$${Number(v).toFixed(0)}`, name]}
        />
        <Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 10, fontFamily: 'monospace' }} />
        {strategies.map((strat, i) => (
          <Line
            key={strat}
            type="monotone"
            dataKey={strat}
            stroke={COLORS[i % COLORS.length]}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
