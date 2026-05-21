'use client'

import { Membro } from '@/lib/types'
import { Cake } from 'lucide-react'

export function AniversariantesCard({ membros }: { membros: Membro[] }) {
  const mesAtual = new Date().getMonth() + 1
  const aniv = membros
    .filter(m => {
      const mes = parseInt(m.nascimento.split('-')[1])
      return mes === mesAtual && m.status === 'ativo'
    })
    .sort((a, b) => {
      const dA = parseInt(a.nascimento.split('-')[2])
      const dB = parseInt(b.nascimento.split('-')[2])
      return dA - dB
    })

  const meses = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']

  return (
    <div>
      <p className="text-xs text-gray-400 dark:text-slate-500 mb-2">{meses[mesAtual - 1]}</p>
      {aniv.length === 0 ? (
        <p className="text-sm text-gray-400 dark:text-slate-500">Nenhum aniversariante este mês.</p>
      ) : (
        <div className="space-y-2">
          {aniv.map(m => {
            const dia = m.nascimento.split('-')[2]
            return (
              <div key={m.id} className="flex items-center gap-2 text-sm">
                <Cake size={14} className="text-pink-500 shrink-0" />
                <span className="text-gray-800 dark:text-slate-200 font-medium flex-1">{m.nome}</span>
                <span className="text-gray-400 dark:text-slate-500 text-xs">dia {parseInt(dia)}</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
