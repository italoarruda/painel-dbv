'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { MembroEspecialidade } from '@/lib/types'
import { mesAno } from '@/lib/utils'

export function EvolucaoEspecialidadesChart({ itens }: { itens: MembroEspecialidade[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const map: Record<string, number> = {}
  itens
    .filter(i => i.status === 'concluida' && i.concluidaEm)
    .forEach(i => {
      const key = i.concluidaEm!.slice(0, 7)
      map[key] = (map[key] ?? 0) + 1
    })

  const data = Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([mes, total]) => ({ mes: mesAno(mes + '-01'), total }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="mes" tick={{ fill: text, fontSize: 10 }} />
        <YAxis tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [v, 'Especialidades concluídas']}
        />
        <Line type="monotone" dataKey="total" stroke="#7c3aed" strokeWidth={2} dot={{ fill: '#7c3aed', r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
