'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { ProgressoClasse, CLASSE_LABELS } from '@/lib/types'
import { CLASSE_COLORS as COLORS } from '@/lib/colors'

const ORDEM: Array<import('@/lib/types').ClasseNivel> = ['amigo', 'companheiro', 'pesquisador', 'pioneiro', 'excursionista', 'guia']

export function FunilClassesChart({ progressos }: { progressos: ProgressoClasse[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const map: Record<string, number> = {}
  ORDEM.forEach(c => (map[c] = 0))
  progressos.forEach(p => { map[p.classe] = (map[p.classe] ?? 0) + 1 })

  const data = ORDEM.map(c => ({ classe: CLASSE_LABELS[c], total: map[c], key: c }))

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="classe" tick={{ fill: text, fontSize: 11 }} />
        <YAxis tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [v, 'Membros']}
        />
        <Bar dataKey="total" radius={[4, 4, 0, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={COLORS[entry.key]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
