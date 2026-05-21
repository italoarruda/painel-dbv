'use client'

import { ProgressoClasse } from '@/lib/types'
import { CLASSE_LABELS } from '@/lib/types'
import { Clock } from 'lucide-react'

export function ClassesAtrasadasTable({ progressos }: { progressos: ProgressoClasse[] }) {
  const hoje = new Date()

  const atrasados = progressos
    .filter(p => {
      if (!p.iniciadaEm) return false
      const inicio = new Date(p.iniciadaEm)
      const meses = (hoje.getFullYear() - inicio.getFullYear()) * 12 + (hoje.getMonth() - inicio.getMonth())
      return meses > 12 && p.classeBiblicaPct < 80
    })
    .map(p => {
      const inicio = new Date(p.iniciadaEm!)
      const meses = (hoje.getFullYear() - inicio.getFullYear()) * 12 + (hoje.getMonth() - inicio.getMonth())
      return { ...p, mesesNaClasse: meses }
    })
    .sort((a, b) => b.mesesNaClasse - a.mesesNaClasse)

  if (atrasados.length === 0) {
    return <p className="text-sm text-gray-400 dark:text-slate-500 text-center py-6">Nenhum membro com classe em atraso. ✓</p>
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-slate-700">
            {['Membro', 'Classe Atual', 'Bíblia', 'Tempo na Classe'].map(h => (
              <th key={h} className="text-left py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {atrasados.map(p => (
            <tr key={p.membroId} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50">
              <td className="py-2 px-2 text-gray-800 dark:text-slate-200 font-medium">{p.membroNome}</td>
              <td className="py-2 px-2 text-gray-600 dark:text-slate-300">{CLASSE_LABELS[p.classe]}</td>
              <td className="py-2 px-2">
                <span className={p.classeBiblicaPct >= 60 ? 'text-amber-600' : 'text-red-600'}>{p.classeBiblicaPct}%</span>
              </td>
              <td className="py-2 px-2">
                <span className="flex items-center gap-1 text-amber-600">
                  <Clock size={13} /> {p.mesesNaClasse} meses
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
