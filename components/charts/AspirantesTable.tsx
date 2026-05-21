'use client'

import { Membro, MembroCertificacao } from '@/lib/types'

export function AspirantesTable({ membros, certs }: { membros: Membro[]; certs: MembroCertificacao[] }) {
  const aspirantes = membros.filter(m => m.cargo === 'aspirante' && m.status === 'ativo')

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-slate-700">
            {['Aspirante', 'Unidade', 'Certificação em Andamento'].map(h => (
              <th key={h} className="text-left py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {aspirantes.length === 0 ? (
            <tr><td colSpan={3} className="py-4 text-center text-gray-400 dark:text-slate-500 text-sm">Nenhum aspirante cadastrado.</td></tr>
          ) : (
            aspirantes.map(m => {
              const cert = certs.find(c => c.membroId === m.id && c.emAndamento)
              return (
                <tr key={m.id} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50">
                  <td className="py-2 px-2 text-gray-800 dark:text-slate-200 font-medium">{m.nome}</td>
                  <td className="py-2 px-2 text-gray-500 dark:text-slate-400">{m.unidade}</td>
                  <td className="py-2 px-2">
                    {cert ? (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                        {cert.certificacaoNome}
                      </span>
                    ) : (
                      <span className="text-gray-400 dark:text-slate-500">—</span>
                    )}
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>
    </div>
  )
}
