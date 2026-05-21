'use client'

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { Membro } from '@/lib/types'

export function GeneroChart({ membros }: { membros: Membro[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const desbr = membros.filter(m => m.cargo === 'desbravador' && m.status === 'ativo')
  const masc = desbr.filter(m => m.genero === 'M').length
  const fem = desbr.filter(m => m.genero === 'F').length
  const data = [
    { name: 'Masculino', value: masc },
    { name: 'Feminino', value: fem },
  ]

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
          <Cell fill="#2563eb" />
          <Cell fill="#db2777" />
        </Pie>
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
        />
        <Legend wrapperStyle={{ fontSize: 12, color: theme === 'dark' ? '#94a3b8' : '#6b7280' }} />
      </PieChart>
    </ResponsiveContainer>
  )
}
