'use client'

import { Membro, Presenca } from '@/lib/types'
import { AlertTriangle, AlertCircle } from 'lucide-react'

export function RiscoEvasaoTable({ membros, presencas }: { membros: Membro[]; presencas: Presenca[] }) {
  const desbr = membros.filter(m => m.cargo === 'desbravador' && m.status === 'ativo')
  const eventosOrdenados = [...new Set(presencas.map(p => p.eventoId))]
  const totalEventos = eventosOrdenados.length

  const risks = desbr.map(m => {
    const ausencias = presencas.filter(p => p.membroId === m.id && !p.presente).length
    const pct = totalEventos > 0 ? Math.round(((totalEventos - ausencias) / totalEventos) * 100) : 100
    return { membro: m, ausencias, pct }
  }).filter(r => r.ausencias >= 2).sort((a, b) => b.ausencias - a.ausencias)

  if (risks.length === 0) {
    return (
      <p className="text-sm text-gray-400 dark:text-slate-500 text-center py-6">
        Nenhum membro em risco de evasão. ✓
      </p>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-slate-700">
            <th className="text-left py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">Membro</th>
            <th className="text-left py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">Unidade</th>
            <th className="text-center py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">Faltas</th>
            <th className="text-center py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">Freq.</th>
            <th className="text-center py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">Risco</th>
          </tr>
        </thead>
        <tbody>
          {risks.map(({ membro, ausencias, pct }) => (
            <tr key={membro.id} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50">
              <td className="py-2 px-2 text-gray-800 dark:text-slate-200 font-medium">{membro.nome}</td>
              <td className="py-2 px-2 text-gray-500 dark:text-slate-400">{membro.unidade}</td>
              <td className="py-2 px-2 text-center text-gray-700 dark:text-slate-300">{ausencias}</td>
              <td className="py-2 px-2 text-center">
                <span className={pct >= 75 ? 'text-green-600' : pct >= 50 ? 'text-amber-600' : 'text-red-600'}>{pct}%</span>
              </td>
              <td className="py-2 px-2 text-center">
                {ausencias >= 4
                  ? <AlertCircle size={16} className="text-red-500 mx-auto" />
                  : <AlertTriangle size={16} className="text-amber-500 mx-auto" />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
