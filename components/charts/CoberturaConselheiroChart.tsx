'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { Membro, Unidade } from '@/lib/types'

export function CoberturaConselheiroChart({ membros, unidades }: { membros: Membro[]; unidades: Unidade[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'

  const data = unidades.map(u => {
    const temConselheiro = membros.some(m => m.unidade === u.nome && m.cargo === 'conselheiro' && m.status === 'ativo')
    const desbr = membros.filter(m => m.unidade === u.nome && m.cargo === 'desbravador' && m.status === 'ativo').length
    return { unidade: u.nome, desbravadores: desbr, temConselheiro }
  })

  return (
    <div className="space-y-3">
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={grid} />
          <XAxis dataKey="unidade" tick={{ fill: text, fontSize: 11 }} />
          <YAxis tick={{ fill: text, fontSize: 11 }} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
            formatter={(v) => [v, 'Desbravadores']}
          />
          <Bar dataKey="desbravadores" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.temConselheiro ? '#16a34a' : '#dc2626'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex gap-4 text-xs text-gray-500 dark:text-slate-400">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-green-600 inline-block" /> Com conselheiro</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-sm bg-red-600 inline-block" /> Sem conselheiro</span>
      </div>
    </div>
  )
}
