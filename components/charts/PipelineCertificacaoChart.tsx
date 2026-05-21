'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { MembroCertificacao } from '@/lib/types'
import { CERT_COLORS } from '@/lib/colors'

export function PipelineCertificacaoChart({ certs }: { certs: MembroCertificacao[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const lideres = [...new Set(certs.map(c => c.membroNome))]
  const data = lideres.map(nome => {
    const mCerts = certs.filter(c => c.membroNome === nome)
    return {
      nome: nome.split(' ')[0],
      'Cartão de Líder': mCerts.some(c => c.nivel === 1 && !c.emAndamento) ? 1 : 0,
      'Líder Master': mCerts.some(c => c.nivel === 2 && !c.emAndamento) ? 1 : 0,
      'Líder Master Avançado': mCerts.some(c => c.nivel === 3 && !c.emAndamento) ? 1 : 0,
    }
  })

  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={grid} />
        <XAxis dataKey="nome" tick={{ fill: text, fontSize: 11 }} />
        <YAxis tick={{ fill: text, fontSize: 10 }} allowDecimals={false} domain={[0, 3]} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [v ? 'Concluído' : '—', '']}
        />
        <Legend wrapperStyle={{ fontSize: 10, color: text }} />
        <Bar dataKey="Cartão de Líder" fill={CERT_COLORS[0]} stackId="a" radius={[0, 0, 0, 0]} />
        <Bar dataKey="Líder Master" fill={CERT_COLORS[1]} stackId="a" />
        <Bar dataKey="Líder Master Avançado" fill={CERT_COLORS[2]} stackId="a" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
