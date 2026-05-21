'use client'

import { Membro, Presenca, MembroEspecialidade, QuizResultado } from '@/lib/types'
import { Trophy, Medal } from 'lucide-react'

export function RankingUnidadesTable({
  membros, presencas, especialidades, quizzes,
}: {
  membros: Membro[]
  presencas: Presenca[]
  especialidades: MembroEspecialidade[]
  quizzes: QuizResultado[]
}) {
  const unidades = [...new Set(membros.filter(m => m.cargo === 'desbravador').map(m => m.unidade))]
  const totalEventos = [...new Set(presencas.map(p => p.eventoId))].length

  const rankings = unidades.map(u => {
    const membrosU = membros.filter(m => m.unidade === u && m.cargo === 'desbravador' && m.status === 'ativo')
    const ids = membrosU.map(m => m.id)

    const presentes = presencas.filter(p => ids.includes(p.membroId) && p.presente).length
    const totalPoss = ids.length * (totalEventos || 1)
    const freqPct = totalPoss > 0 ? Math.round((presentes / totalPoss) * 100) : 0

    const espConcluidas = especialidades.filter(e => ids.includes(e.membroId) && e.status === 'concluida').length

    const quizU = quizzes.filter(q => q.unidade === u)
    const quizMedia = quizU.length > 0 ? Math.round(quizU.reduce((s, q) => s + q.pontuacao, 0) / quizU.length) : 0

    const score = Math.round(freqPct * 0.4 + Math.min(espConcluidas * 5, 40) * 0.35 + quizMedia * 0.25)
    return { unidade: u, freqPct, espConcluidas, quizMedia, score }
  }).sort((a, b) => b.score - a.score)

  const icons = [
    <Trophy key="1" size={16} className="text-yellow-500" />,
    <Medal key="2" size={16} className="text-gray-400" />,
    <Medal key="3" size={16} className="text-amber-700" />,
  ]

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-slate-700">
            {['#', 'Unidade', 'Frequência', 'Especialidades', 'Quiz', 'Pontuação'].map(h => (
              <th key={h} className="text-left py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rankings.map((r, i) => (
            <tr key={r.unidade} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50">
              <td className="py-2 px-2">{icons[i] ?? <span className="text-gray-400 text-xs">{i + 1}</span>}</td>
              <td className="py-2 px-2 text-gray-800 dark:text-slate-200 font-semibold">{r.unidade}</td>
              <td className="py-2 px-2 text-gray-600 dark:text-slate-300">{r.freqPct}%</td>
              <td className="py-2 px-2 text-gray-600 dark:text-slate-300">{r.espConcluidas}</td>
              <td className="py-2 px-2 text-gray-600 dark:text-slate-300">{r.quizMedia}%</td>
              <td className="py-2 px-2">
                <span className="font-bold text-green-700 dark:text-green-400">{r.score}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
