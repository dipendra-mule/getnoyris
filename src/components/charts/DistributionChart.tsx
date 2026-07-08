import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from 'recharts'

const DUMMY_DATA = [
  { label: '< -3R', n: 14 },
  { label: '-2R', n: 22 },
  { label: '-1R', n: 42 },
  { label: '0R', n: 75 },
  { label: '+1R', n: 55 },
  { label: '+2R', n: 30 },
  { label: '+3R', n: 17 },
  { label: '> +3R', n: 11 },
]

interface DistributionChartProps {
  height?: number
  profitColor?: string
  lossColor?: string
  horizontal?: boolean
  gridColor?: string
  tickColor?: string
}

export function DistributionChart({ height = 200, profitColor = '#7ec95a', lossColor = '#e05a5a', horizontal, gridColor = 'rgba(0,0,0,0.1)', tickColor = '#888' }: DistributionChartProps) {
  const data = useMemo(() => DUMMY_DATA, [])

  return (
    <ResponsiveContainer width="100%" height={height}>
      {horizontal ? (
        <BarChart data={data} layout="vertical" margin={{ top: 4, right: 8, bottom: 0, left: 36 }}>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 4" horizontal={false} strokeOpacity={0.4} />
          <XAxis type="number" tick={{ fontSize: 9, fill: tickColor, fontFamily: 'monospace' }} tickLine={false} />
          <YAxis type="category" dataKey="label" tick={{ fontSize: 8, fill: tickColor, fontFamily: 'monospace' }} tickLine={false} width={32} />
          <Bar dataKey="n" name="Trades" radius={[0, 3, 3, 0]}>
            {data.map((d, i) => {
              const labelStr = d.label.replace(/[<>+R\s]/g, '')
              const rVal = parseFloat(labelStr) || 0
              return (
                <Cell
                  key={i}
                  fill={rVal > 0 ? profitColor : rVal < 0 ? lossColor : 'rgba(0,0,0,0.06)'}
                  fillOpacity={rVal === 0 ? 0.5 : 0.85}
                />
              )
            })}
          </Bar>
        </BarChart>
      ) : (
        <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
          <CartesianGrid stroke={gridColor} strokeDasharray="3 4" vertical={false} strokeOpacity={0.4} />
          <XAxis dataKey="label" tick={{ fontSize: 8, fill: tickColor, fontFamily: 'monospace' }} tickLine={false} />
          <YAxis tick={{ fontSize: 9, fill: tickColor, fontFamily: 'monospace' }} tickLine={false} width={26} />
          <Bar dataKey="n" name="Trades" radius={[3, 3, 0, 0]}>
            {data.map((d, i) => {
              const labelStr = d.label.replace(/[<>+R\s]/g, '')
              const rVal = parseFloat(labelStr) || 0
              return (
                <Cell
                  key={i}
                  fill={rVal > 0 ? profitColor : rVal < 0 ? lossColor : 'rgba(0,0,0,0.06)'}
                  fillOpacity={rVal === 0 ? 0.5 : 0.85}
                />
              )
            })}
          </Bar>
        </BarChart>
      )}
    </ResponsiveContainer>
  )
}
