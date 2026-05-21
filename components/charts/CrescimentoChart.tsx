'use client'

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { Membro } from '@/lib/types'
import { mesAno } from '@/lib/utils'

export function CrescimentoChart({ membros }: { membros: Membro[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const map: Record<string, number> = {}
  membros.forEach(m => {
    const key = m.dataEntrada.slice(0, 7)
    map[key] = (map[key] ?? 0) + 1
  })

  const sorted = Object.entries(map).sort(([a], [b]) => a.localeCompare(b))
  let acc = 0
  const data = sorted.map(([mes, qtd]) => {
    acc += qtd
    return { mes: mesAno(mes + '-01'), total: acc }
  })

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorGrow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="mes" tick={{ fill: text, fontSize: 10 }} />
        <YAxis tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: theme === 'dark' ? '#f1f5f9' : '#111827' }}
        />
        <Area type="monotone" dataKey="total" name="Total membros" stroke="#16a34a" fill="url(#colorGrow)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
