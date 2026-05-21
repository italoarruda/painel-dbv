'use client'

import { ProgressoClasse } from '@/lib/types'
import { CLASSE_LABELS } from '@/lib/types'

export function ClasseBiblicaTable({ progressos }: { progressos: ProgressoClasse[] }) {
  const sorted = [...progressos].sort((a, b) => a.classeBiblicaPct - b.classeBiblicaPct)

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-slate-700">
            {['Membro', 'Unidade', 'Classe', 'Classe Bíblica'].map(h => (
              <th key={h} className="text-left py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map(p => (
            <tr key={p.membroId} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50">
              <td className="py-2 px-2 text-gray-800 dark:text-slate-200 font-medium whitespace-nowrap">{p.membroNome}</td>
              <td className="py-2 px-2 text-gray-500 dark:text-slate-400">{p.unidade}</td>
              <td className="py-2 px-2 text-gray-600 dark:text-slate-300">{CLASSE_LABELS[p.classe]}</td>
              <td className="py-2 px-2 min-w-[140px]">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${p.classeBiblicaPct}%`,
                        background: p.classeBiblicaPct >= 75 ? '#16a34a' : p.classeBiblicaPct >= 40 ? '#d97706' : '#dc2626',
                      }}
                    />
                  </div>
                  <span className="text-xs text-gray-500 dark:text-slate-400 w-9 text-right">{p.classeBiblicaPct}%</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
