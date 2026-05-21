'use client'

import { Membro, MembroEspecialidade } from '@/lib/types'

export function InstrutoresTable({ membros, especialidades }: { membros: Membro[]; especialidades: MembroEspecialidade[] }) {
  const instrutores = membros.filter(m => m.cargo === 'instrutor' && m.status === 'ativo')

  const rows = instrutores.map(inst => {
    const esp = especialidades
      .filter(e => e.membroId === inst.id && e.status === 'concluida')
      .map(e => e.especialidadeNome)
    return { instrutor: inst, especialidades: esp }
  })

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-slate-700">
            {['Instrutor', 'Unidade', 'Especialidades Habilitadas'].map(h => (
              <th key={h} className="text-left py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ instrutor, especialidades: esps }) => (
            <tr key={instrutor.id} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50">
              <td className="py-2 px-2 text-gray-800 dark:text-slate-200 font-medium">{instrutor.nome}</td>
              <td className="py-2 px-2 text-gray-500 dark:text-slate-400">{instrutor.unidade}</td>
              <td className="py-2 px-2">
                <div className="flex flex-wrap gap-1">
                  {esps.length > 0
                    ? esps.map(e => (
                        <span key={e} className="inline-flex px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          {e}
                        </span>
                      ))
                    : <span className="text-gray-400 dark:text-slate-500">—</span>}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
