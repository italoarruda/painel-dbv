'use client'

import { Star, CheckCircle, Clock, BarChart2 } from 'lucide-react'
import { StatCard } from '@/components/StatCard'
import { ChartCard } from '@/components/ChartCard'
import { EspecialidadesCategoriaChart } from '@/components/charts/EspecialidadesCategoriaChart'
import { TopEspecialidadesChart } from '@/components/charts/TopEspecialidadesChart'
import { BacklogEspecialidadesChart } from '@/components/charts/BacklogEspecialidadesChart'
import { EvolucaoEspecialidadesChart } from '@/components/charts/EvolucaoEspecialidadesChart'
import { MEMBROS_ESPECIALIDADES, ESPECIALIDADES } from '@/lib/mock-data'

export default function EspecialidadesPage() {
  const concluidas = MEMBROS_ESPECIALIDADES.filter(e => e.status === 'concluida')
  const andamento = MEMBROS_ESPECIALIDADES.filter(e => e.status === 'em_andamento')
  const categorias = [...new Set(ESPECIALIDADES.map(e => e.categoria))].length
  const taxaConclusao = MEMBROS_ESPECIALIDADES.length > 0
    ? Math.round((concluidas.length / MEMBROS_ESPECIALIDADES.length) * 100)
    : 0

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Especialidades</h1>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Especial. concluídas" value={concluidas.length} icon={CheckCircle} color="text-green-600 dark:text-green-400" />
        <StatCard label="Em andamento" value={andamento.length} icon={Clock} color="text-amber-600 dark:text-amber-400" />
        <StatCard label="Taxa de conclusão" value={`${taxaConclusao}%`} icon={BarChart2} color="text-blue-600 dark:text-blue-400" />
        <StatCard label="Categorias" value={categorias} icon={Star} color="text-purple-600 dark:text-purple-400" sub={`${ESPECIALIDADES.length} especialidades cadastradas`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Por Categoria" subtitle="Total de especialidades concluídas por área">
          <EspecialidadesCategoriaChart itens={MEMBROS_ESPECIALIDADES} />
        </ChartCard>
        <ChartCard title="Top 10 Mais Concluídas" subtitle="Especialidades com maior número de conclusões">
          <TopEspecialidadesChart itens={MEMBROS_ESPECIALIDADES} />
        </ChartCard>
      </div>

      <ChartCard title="Backlog por Membro" subtitle="Concluídas vs em andamento">
        <BacklogEspecialidadesChart itens={MEMBROS_ESPECIALIDADES} />
      </ChartCard>

      <ChartCard title="Evolução Mensal de Conclusões" subtitle="Especialidades concluídas por mês">
        <EvolucaoEspecialidadesChart itens={MEMBROS_ESPECIALIDADES} />
      </ChartCard>
    </div>
  )
}
