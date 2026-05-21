'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { Presenca, Evento, Membro } from '@/lib/types'
import { CHART_COLORS } from '@/lib/colors'

export function FrequenciaMomentosChart({
  membros, presencas, eventos,
}: { membros: Membro[]; presencas: Presenca[]; eventos: Evento[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const momentos = eventos.filter(e => e.tipo === 'momento_classes')
  const unidades = [...new Set(membros.filter(m => m.cargo === 'desbravador').map(m => m.unidade))]

  const data = momentos.map(ev => {
    const entry: Record<string, unknown> = { evento: ev.nome.replace('Momento das Classes — ', '') }
    unidades.forEach(u => {
      const membrosU = membros.filter(m => m.unidade === u && m.cargo === 'desbravador')
      const presentes = presencas.filter(p => p.eventoId === ev.id && membrosU.some(m => m.id === p.membroId) && p.presente).length
      entry[u] = membrosU.length > 0 ? Math.round((presentes / membrosU.length) * 100) : 0
    })
    return entry
  })

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="evento" tick={{ fill: text, fontSize: 11 }} />
        <YAxis tick={{ fill: text, fontSize: 11 }} unit="%" domain={[0, 100]} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [`${v}%`, '']}
        />
        <Legend wrapperStyle={{ fontSize: 11, color: text }} />
        {unidades.map((u, i) => (
          <Bar key={u} dataKey={u} fill={CHART_COLORS[i % CHART_COLORS.length]} radius={[4, 4, 0, 0]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}
