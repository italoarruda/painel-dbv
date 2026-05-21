'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { MembroEspecialidade } from '@/lib/types'
import { CATEGORIA_ESP_COLORS } from '@/lib/colors'

export function EspecialidadesCategoriaChart({ itens }: { itens: MembroEspecialidade[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const map: Record<string, number> = {}
  itens.filter(i => i.status === 'concluida').forEach(i => {
    map[i.categoria] = (map[i.categoria] ?? 0) + 1
  })
  const data = Object.entries(map)
    .map(([categoria, total]) => ({ categoria, total }))
    .sort((a, b) => b.total - a.total)

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 70, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} horizontal={false} />
        <XAxis type="number" tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
        <YAxis type="category" dataKey="categoria" tick={{ fill: text, fontSize: 11 }} width={68} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [v, 'Concluídas']}
        />
        <Bar dataKey="total" radius={[0, 4, 4, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={CATEGORIA_ESP_COLORS[entry.categoria] ?? '#16a34a'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
