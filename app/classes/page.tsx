'use client'

import { BookOpen, BookMarked, HelpCircle, Clock } from 'lucide-react'
import { StatCard } from '@/components/StatCard'
import { ChartCard } from '@/components/ChartCard'
import { FunilClassesChart } from '@/components/charts/FunilClassesChart'
import { ClasseBiblicaTable } from '@/components/charts/ClasseBiblicaTable'
import { FrequenciaMomentosChart } from '@/components/charts/FrequenciaMomentosChart'
import { QuizChart } from '@/components/charts/QuizChart'
import { ClassesAtrasadasTable } from '@/components/charts/ClassesAtrasadasTable'
import { PROGRESSO_CLASSES, QUIZ_RESULTADOS, EVENTOS, MEMBROS, PRESENCAS } from '@/lib/mock-data'

export default function ClassesPage() {
  const biblica = PROGRESSO_CLASSES.filter(p => p.classeBiblicaPct > 0)
  const biblicaMedia = biblica.length > 0
    ? Math.round(biblica.reduce((s, p) => s + p.classeBiblicaPct, 0) / biblica.length)
    : 0
  const biblicaCompleta = PROGRESSO_CLASSES.filter(p => p.classeBiblicaPct >= 100).length
  const quizMedia = QUIZ_RESULTADOS.length > 0
    ? Math.round(QUIZ_RESULTADOS.reduce((s, q) => s + q.pontuacao, 0) / QUIZ_RESULTADOS.length)
    : 0

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Classes e Progressão</h1>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Membros com classe" value={PROGRESSO_CLASSES.length} icon={BookOpen} />
        <StatCard label="Bíblia média" value={`${biblicaMedia}%`} icon={BookMarked} color="text-blue-600 dark:text-blue-400" />
        <StatCard label="Bíblia completa (100%)" value={biblicaCompleta} icon={BookMarked} color="text-green-600 dark:text-green-400" />
        <StatCard label="Média quiz" value={`${quizMedia}%`} icon={HelpCircle} color="text-amber-600 dark:text-amber-400" sub="Bíblia + Livro do Ano" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Distribuição por Classe" subtitle="Amigo → Companheiro → Pesquisador → Pioneiro → Excursionista → Guia">
          <FunilClassesChart progressos={PROGRESSO_CLASSES} />
        </ChartCard>
        <ChartCard title="Frequência no Momento das Classes" subtitle="Presença por unidade em cada encontro">
          <FrequenciaMomentosChart membros={MEMBROS} presencas={PRESENCAS} eventos={EVENTOS} />
        </ChartCard>
      </div>

      <ChartCard title="Progresso na Classe Bíblica" subtitle="Percentual de conclusão por membro — ordem crescente">
        <ClasseBiblicaTable progressos={PROGRESSO_CLASSES} />
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Quiz da Bíblia por Unidade" subtitle="Pontuação obtida">
          <QuizChart resultados={QUIZ_RESULTADOS} tipo="biblia" />
        </ChartCard>
        <ChartCard title="Quiz do Livro do Ano por Unidade" subtitle="Pontuação obtida">
          <QuizChart resultados={QUIZ_RESULTADOS} tipo="livro_ano" />
        </ChartCard>
      </div>

      <ChartCard title="Membros com Classes em Atraso" subtitle="Mais de 12 meses na mesma classe com Bíblia abaixo de 80%">
        <ClassesAtrasadasTable progressos={PROGRESSO_CLASSES} />
      </ChartCard>
    </div>
  )
}
