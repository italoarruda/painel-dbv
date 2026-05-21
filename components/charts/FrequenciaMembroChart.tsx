'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { Membro, Presenca } from '@/lib/types'

export function FrequenciaMembroChart({ membros, presencas }: { membros: Membro[]; presencas: Presenca[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const desbr = membros.filter(m => m.cargo === 'desbravador' && m.status === 'ativo')
  const totalEventos = [...new Set(presencas.map(p => p.eventoId))].length

  const data = desbr.map(m => {
    const presentes = presencas.filter(p => p.membroId === m.id && p.presente).length
    const pct = totalEventos > 0 ? Math.round((presentes / totalEventos) * 100) : 0
    return { nome: m.nome.split(' ')[0], pct }
  }).sort((a, b) => a.pct - b.pct)

  return (
    <ResponsiveContainer width="100%" height={Math.max(240, data.length * 22)}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 60, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} horizontal={false} />
        <XAxis type="number" domain={[0, 100]} tick={{ fill: text, fontSize: 11 }} unit="%" />
        <YAxis type="category" dataKey="nome" tick={{ fill: text, fontSize: 11 }} width={58} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [`${v}%`, 'Frequência']}
        />
        <Bar dataKey="pct" radius={[0, 4, 4, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={entry.pct < 50 ? '#dc2626' : entry.pct < 75 ? '#d97706' : '#16a34a'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
