'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { MembroEspecialidade } from '@/lib/types'

export function TopEspecialidadesChart({ itens }: { itens: MembroEspecialidade[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const map: Record<string, number> = {}
  itens.filter(i => i.status === 'concluida').forEach(i => {
    map[i.especialidadeNome] = (map[i.especialidadeNome] ?? 0) + 1
  })
  const data = Object.entries(map)
    .map(([nome, total]) => ({ nome, total }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 10)

  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 120, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} horizontal={false} />
        <XAxis type="number" tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
        <YAxis type="category" dataKey="nome" tick={{ fill: text, fontSize: 11 }} width={118} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [v, 'Membros concluíram']}
        />
        <Bar dataKey="total" fill="#2563eb" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
