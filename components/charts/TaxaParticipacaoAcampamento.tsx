'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { Evento, Membro } from '@/lib/types'

export function TaxaParticipacaoAcampamento({ eventos, membros }: { eventos: Evento[]; membros: Membro[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const total = membros.filter(m => m.status === 'ativo').length
  const acampamentos = eventos.filter(e => e.tipo === 'acampamento')

  const attendanceMap: Record<string, number> = {
    'ev02': 24, 'ev08': 27, 'ev13': 30,
  }

  const data = acampamentos.map(ev => ({
    nome: ev.nome.replace('Acampamento de ', '').replace(' Regional', ' Reg.'),
    taxa: total > 0 ? Math.round(((attendanceMap[ev.id] ?? 20) / total) * 100) : 0,
  }))

  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="nome" tick={{ fill: text, fontSize: 11 }} />
        <YAxis tick={{ fill: text, fontSize: 11 }} unit="%" domain={[0, 100]} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [`${v}%`, 'Taxa de participação']}
        />
        <ReferenceLine y={70} stroke="#d97706" strokeDasharray="4 4" label={{ value: 'Meta 70%', fill: '#d97706', fontSize: 11 }} />
        <Line type="monotone" dataKey="taxa" stroke="#16a34a" strokeWidth={2} dot={{ fill: '#16a34a', r: 5 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
