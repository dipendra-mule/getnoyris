import { useMemo } from 'react'
import { Circle } from 'lucide-react'

const sessions = ['Asia', 'London', 'NY AM', 'Pacific']
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

function buildGrid(): Record<string, { value: number; count: number }> {
  const grid: Record<string, { value: number; count: number }> = {}
  const data: [number, number][] = [
    [120, 8], [340, 12], [-80, 5], [560, 15], [-200, 7],
    [-150, 6], [890, 22], [430, 14], [-60, 3], [720, 18],
    [450, 13], [-120, 6], [210, 9], [-340, 10], [980, 25],
    [310, 11], [-500, 14], [150, 8], [-40, 4], [670, 17],
  ]
  let i = 0
  for (const s of sessions) {
    for (const d of days) {
      grid[`${s}:${d}`] = { value: data[i][0], count: data[i][1] }
      i++
    }
  }
  return grid
}

function cellBg(value: number, maxAbs: number): string {
  const intensity = maxAbs > 0 ? Math.abs(value) / maxAbs : 0
  const opacity = 0.1 + intensity * 0.7
  if (value >= 0) return `rgba(126,201,90,${opacity})`
  return `rgba(224,90,90,${opacity})`
}

function fmt(v: number): string {
  const a = Math.abs(v)
  if (a >= 1000) return `${v >= 0 ? '+' : '-'}$${(a / 1000).toFixed(1)}k`
  return `${v >= 0 ? '+' : '-'}$${a.toFixed(0)}`
}

export function SessionDayHeatmapChart({ compact = false, height }: { compact?: boolean; height?: number }) {
  const grid = useMemo(() => buildGrid(), [])

  const maxAbs = useMemo(() => {
    let m = 0
    for (const k of Object.keys(grid)) {
      const a = Math.abs(grid[k].value)
      if (a > m) m = a
    }
    return m
  }, [grid])

  const compactMode = compact || (height != null && height < 180)
  const fs = (big: number, small: number) => (compactMode ? small : big)
  const rows = sessions.length
  const gap = 3
  const outerPad = 16
  const headerH = 16
  const legendH = 16
  const cellH = height
    ? Math.max(16, Math.floor((height - outerPad - headerH - legendH - (rows - 1) * gap) / rows))
    : compactMode ? 20 : 32
  const rad = '8px'
  const mg = '#888'
  const profit = '#7ec95a'
  const loss = '#e05a5a'

  return (
    <div style={{ padding: '8px 0', height: height ?? 'auto', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `80px repeat(${days.length}, 1fr)`, gap }}>
        <div />
        {days.map(d => (
          <div key={d} style={{ textAlign: 'center', fontSize: fs(10, 8), fontWeight: 700, color: mg, fontFamily: 'monospace', padding: '2px 0' }}>{d}</div>
        ))}
        {sessions.map(sess => (
          <div key={sess} style={{ display: 'contents' }}>
            <div style={{ fontSize: fs(10, 8), fontWeight: 600, color: mg, display: 'flex', alignItems: 'center', fontFamily: 'monospace' }}>{sess}</div>
            {days.map(day => {
              const cell = grid[`${sess}:${day}`]
              const value = cell.value
              const bg = cellBg(value, maxAbs)

              return (
                <div
                  key={day}
                  title={`${sess} · ${day}: ${value >= 0 ? '+' : ''}${fmt(value).replace(/^[+-]/, '')} · ${cell.count} trades`}
                  style={{
                    background: bg,
                    borderRadius: rad,
                    height: cellH,
                    minHeight: cellH,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'default',
                    transition: 'filter 0.12s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.filter = 'brightness(1.3)' }}
                  onMouseLeave={e => { e.currentTarget.style.filter = 'brightness(1)' }}
                >
                  {cell.count > 0 ? (
                    <>
                      <span style={{ fontSize: fs(10, 8), fontWeight: 700, fontFamily: 'monospace', color: value >= 0 ? profit : loss, lineHeight: 1.1 }}>
                        {value >= 0 ? '+' : ''}{Math.abs(value) >= 10 ? value.toFixed(1) : value.toFixed(2)}
                      </span>
                      <span style={{ fontSize: fs(8, 6), color: mg, marginTop: 1 }}>{cell.count}t</span>
                    </>
                  ) : (
                    <span style={{ fontSize: fs(9, 7), color: 'rgba(136,136,136,0.3)' }}>—</span>
                  )}
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 6, display: 'flex', gap: 12, fontSize: fs(9, 7), color: mg, fontFamily: 'monospace', justifyContent: 'flex-end' }}>
        <span style={{ color: loss, display: 'inline-flex', alignItems: 'center', gap: 4 }}><Circle size={8} fill="currentColor" /> Loss</span>
        <span style={{ color: profit, display: 'inline-flex', alignItems: 'center', gap: 4 }}><Circle size={8} fill="currentColor" /> Profit</span>
        <span>intensity = magnitude</span>
      </div>
    </div>
  )
}

export default SessionDayHeatmapChart
