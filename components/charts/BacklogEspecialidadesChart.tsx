'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { MembroEspecialidade } from '@/lib/types'

export function BacklogEspecialidadesChart({ itens }: { itens: MembroEspecialidade[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const map: Record<string, { concluidas: number; andamento: number }> = {}
  itens.forEach(i => {
    if (!map[i.membroNome]) map[i.membroNome] = { concluidas: 0, andamento: 0 }
    if (i.status === 'concluida') map[i.membroNome].concluidas++
    else map[i.membroNome].andamento++
  })

  const data = Object.entries(map)
    .map(([nome, v]) => ({ nome: nome.split(' ')[0], ...v }))
    .sort((a, b) => b.concluidas - a.concluidas)

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 40 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="nome" tick={{ fill: text, fontSize: 10 }} angle={-35} textAnchor="end" />
        <YAxis tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
        />
        <Legend wrapperStyle={{ fontSize: 11, color: text }} />
        <Bar dataKey="concluidas" name="Concluídas" fill="#16a34a" radius={[4, 4, 0, 0]} stackId="a" />
        <Bar dataKey="andamento" name="Em andamento" fill="#d97706" radius={[4, 4, 0, 0]} stackId="a" />
      </BarChart>
    </ResponsiveContainer>
  )
}
