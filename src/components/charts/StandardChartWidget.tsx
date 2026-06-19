import { useMemo } from 'react'
import {
  BarChart, Bar, Area, Line, PieChart, Pie, ScatterChart, Scatter,
  XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  Cell, ReferenceLine, Legend, ComposedChart,
} from 'recharts'

const COLORS = [
  '#3b82f6', '#22c55e', '#f59e0b', '#ec4899',
  '#8b5cf6', '#14b8a6', '#f97316', '#ef4444', '#06b6d4', '#84cc16',
]

const GRID = 'rgba(0,0,0,0.1)'
const TICK = { fontSize: 9, fill: '#888', fontFamily: 'monospace' } as const
const MAX_LABEL = 12

function renderLabelTick(props: any) {
  const { x, y, payload } = props
  const label = payload.value
  const display = label && label.length > MAX_LABEL ? label.slice(0, MAX_LABEL) + '…' : label
  return (
    <text x={x} y={y} dy={12} textAnchor="middle" fill="#888" fontSize={9} fontFamily="monospace">
      {display}
    </text>
  )
}

export function StandardChartWidget({
  data: _data,
  type = 'bar',
  color = '#7ec95a',
  height = 200,
  horizontal,
}: {
  data?: { label: string; value: number; n?: number }[]
  type?: 'bar' | 'line' | 'area' | 'pie' | 'scatter'
  color?: string
  height?: number
  horizontal?: boolean
}) {
  const data = useMemo(() => {
    if (_data && _data.length) return _data
    return Array.from({ length: 8 }, (_, i) => ({
      label: `Item ${i + 1}`,
      value: Math.round((Math.random() * 200 - 50) * 100) / 100,
      n: Math.floor(Math.random() * 20) + 1,
    }))
  }, [_data])

  if (!data.length) {
    return (
      <div style={{ padding: 20, textAlign: 'center', fontSize: 12, color: '#888' }}>
        No data
      </div>
    )
  }

  const tipFmt = (v: number) => {
    if (v >= 0) return `+${v.toFixed(2)}`
    return `${v.toFixed(2)}`
  }

  const darkTip = {
    contentStyle: {
      background: '#f0ece4',
      border: '1px solid rgba(0,0,0,0.1)',
      borderRadius: 8,
      fontSize: 12,
      fontFamily: 'monospace',
      color: '#1a1a18',
    },
    formatter: (v: any, name?: any) => [tipFmt(Number(v)), name],
  }

  const barTip = {
    contentStyle: {
      background: '#f0ece4',
      border: '1px solid rgba(0,0,0,0.1)',
      borderRadius: 8,
      fontSize: 12,
      fontFamily: 'monospace',
      color: '#1a1a18',
    },
    formatter: (v: any) => [tipFmt(Number(v)), 'Value'],
  }

  if (type === 'pie') {
    const pos = data.filter(d => d.value > 0)
    if (!pos.length) {
      return <div style={{ padding: 20, textAlign: 'center', fontSize: 12, color: '#888' }}>No positive data for pie chart</div>
    }
    return (
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={pos} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={72} innerRadius={36}>
            {pos.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip {...darkTip} />
          <Legend wrapperStyle={{ fontSize: 10, fontFamily: 'monospace' }} />
        </PieChart>
      </ResponsiveContainer>
    )
  }

  if (type === 'scatter') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <ScatterChart margin={{ top: 4, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid stroke={GRID} strokeDasharray="3 3" strokeOpacity={0.4} />
          <XAxis dataKey="n" name="Count" tick={TICK} tickLine={false} />
          <YAxis dataKey="value" tick={TICK} tickLine={false} width={64}
            tickFormatter={(v: number) => `${v.toFixed(1)}`} />
          <Tooltip {...darkTip} />
          <Scatter data={data} fill={color} fillOpacity={0.8} />
        </ScatterChart>
      </ResponsiveContainer>
    )
  }

  if (type === 'bar' && horizontal) {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid stroke={GRID} strokeDasharray="3 3" horizontal={false} strokeOpacity={0.4} />
          <XAxis type="number" tick={TICK} tickLine={false} width={64}
            tickFormatter={(v: number) => `${v.toFixed(1)}`} />
          <YAxis type="category" dataKey="label" tick={renderLabelTick} tickLine={false} interval={0} width={80} />
          <Tooltip {...barTip} />
          <Bar dataKey="value" radius={[0, 3, 3, 0]} isAnimationActive={false}>
            {data.map((d, i) => (
              <Cell key={i} fill={d.value >= 0 ? color : '#e05a5a'} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    )
  }

  const isLine = type === 'line', isArea = type === 'area'
  if (isLine || isArea) {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <ComposedChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 8 }}>
          <defs>
            <linearGradient id={`cg-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} strokeOpacity={0.4} />
          <XAxis dataKey="label" tick={renderLabelTick} tickLine={false} interval={0} height={30} />
          <YAxis tick={TICK} tickLine={false} width={64}
            tickFormatter={(v: number) => `${v.toFixed(1)}`} />
          <ReferenceLine y={0} stroke={GRID} strokeDasharray="3 3" />
          <Tooltip {...darkTip} />
          {isArea
            ? <Area type="monotone" dataKey="value" stroke={color} fill={`url(#cg-${color.replace('#', '')})`} strokeWidth={2} dot={false} />
            : <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
          }
        </ComposedChart>
      </ResponsiveContainer>
    )
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 8 }}>
        <CartesianGrid stroke={GRID} strokeDasharray="3 3" vertical={false} strokeOpacity={0.4} />
        <XAxis dataKey="label" tick={renderLabelTick} tickLine={false} interval={0} height={30} />
        <YAxis tick={TICK} tickLine={false} width={64}
          tickFormatter={(v: number) => `${v.toFixed(1)}`} />
        <ReferenceLine y={0} stroke={GRID} />
        <Tooltip {...barTip} />
        <Bar dataKey="value" radius={[3, 3, 0, 0]} isAnimationActive={false}>
          {data.map((d, i) => (
            <Cell key={i} fill={d.value >= 0 ? color : '#e05a5a'} fillOpacity={0.85} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
