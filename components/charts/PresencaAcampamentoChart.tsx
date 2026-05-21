'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { Evento, Membro } from '@/lib/types'

export function PresencaAcampamentoChart({ eventos, membros }: { eventos: Evento[]; membros: Membro[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const acampamentos = eventos.filter(e => e.tipo === 'acampamento')
  const totalDesbr = membros.filter(m => m.cargo === 'desbravador' && m.status === 'ativo').length
  const totalLider = membros.filter(m => ['conselheiro', 'instrutor', 'aspirante', 'diretor'].includes(m.cargo) && m.status === 'ativo').length

  // Simulated attendance for camps
  const attendanceMap: Record<string, { desbravadores: number; lideranca: number }> = {
    'ev02': { desbravadores: 18, lideranca: 6 },
    'ev08': { desbravadores: 20, lideranca: 7 },
    'ev13': { desbravadores: 22, lideranca: 8 },
  }

  const data = acampamentos.map(ev => ({
    nome: ev.nome.replace('Acampamento de ', '').replace(' Regional', ' Reg.'),
    desbravadores: attendanceMap[ev.id]?.desbravadores ?? totalDesbr,
    lideranca: attendanceMap[ev.id]?.lideranca ?? totalLider,
  }))

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="nome" tick={{ fill: text, fontSize: 11 }} />
        <YAxis tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
        />
        <Legend wrapperStyle={{ fontSize: 11, color: text }} />
        <Bar dataKey="desbravadores" name="Desbravadores" fill="#16a34a" radius={[4, 4, 0, 0]} />
        <Bar dataKey="lideranca" name="Liderança" fill="#2563eb" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
