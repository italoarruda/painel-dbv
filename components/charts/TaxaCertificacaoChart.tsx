'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { MembroCertificacao } from '@/lib/types'
import { CERT_COLORS } from '@/lib/colors'

const CERTS = [
  { id: 1, nome: 'Cartão de Líder' },
  { id: 2, nome: 'Líder Master' },
  { id: 3, nome: 'Líder Master Avançado' },
]

export function TaxaCertificacaoChart({ certs }: { certs: MembroCertificacao[] }) {
  const { theme } = useTheme()
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'
  const eligible = [...new Set(certs.map(c => c.membroId))].length

  return (
    <div className="grid grid-cols-3 gap-3">
      {CERTS.map((cert, i) => {
        const concluidos = [...new Set(certs.filter(c => c.nivel === cert.id && !c.emAndamento).map(c => c.membroId))].length
        const pct = eligible > 0 ? Math.round((concluidos / eligible) * 100) : 0
        const data = [{ value: pct }, { value: 100 - pct }]

        return (
          <div key={cert.id} className="flex flex-col items-center gap-1">
            <div className="relative w-20 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={data} cx="50%" cy="50%" innerRadius={26} outerRadius={36} startAngle={90} endAngle={-270} dataKey="value" strokeWidth={0}>
                    <Cell fill={CERT_COLORS[i]} />
                    <Cell fill={theme === 'dark' ? '#334155' : '#e5e7eb'} />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-gray-800 dark:text-slate-200">{pct}%</span>
              </div>
            </div>
            <p className="text-xs text-center text-gray-500 dark:text-slate-400 leading-tight">{cert.nome}</p>
            <p className="text-xs text-gray-400 dark:text-slate-500">{concluidos}/{eligible}</p>
          </div>
        )
      })}
    </div>
  )
}
