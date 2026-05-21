'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { Membro } from '@/lib/types'
import { calcIdade } from '@/lib/utils'

export function FaixaEtariaChart({ membros }: { membros: Membro[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const buckets: Record<string, number> = { '10': 0, '11': 0, '12': 0, '13': 0, '14': 0, '15+': 0 }
  membros.filter(m => m.cargo === 'desbravador' && m.status === 'ativo').forEach(m => {
    const idade = calcIdade(m.nascimento)
    const key = idade >= 15 ? '15+' : String(idade)
    if (key in buckets) buckets[key]++
  })

  const data = Object.entries(buckets).map(([idade, total]) => ({ idade: `${idade} anos`, total }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="idade" tick={{ fill: text, fontSize: 11 }} />
        <YAxis tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: theme === 'dark' ? '#f1f5f9' : '#111827' }}
        />
        <Bar dataKey="total" name="Membros" fill="#16a34a" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
