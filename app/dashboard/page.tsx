'use client'

import { useMemo } from 'react'
import { Users, Star, Calendar, TrendingUp } from 'lucide-react'
import { StatCard } from '@/components/StatCard'
import { ChartCard } from '@/components/ChartCard'
import { IndicesSaudeChart } from '@/components/charts/IndicesSaudeChart'
import { ComparativoAnualChart } from '@/components/charts/ComparativoAnualChart'
import { RankingUnidadesTable } from '@/components/charts/RankingUnidadesTable'
import { CalendarioEventosCard } from '@/components/charts/CalendarioEventosCard'
import { AniversariantesCard } from '@/components/charts/AniversariantesCard'
import { MEMBROS, PRESENCAS, MEMBROS_ESPECIALIDADES, QUIZ_RESULTADOS, EVENTOS, UNIDADES, CLUBE } from '@/lib/mock-data'

export default function DashboardPage() {
  const ativos = MEMBROS.filter(m => m.status === 'ativo')
  const desbravadores = ativos.filter(m => m.cargo === 'desbravador')
  const totalEventos = [...new Set(PRESENCAS.map(p => p.eventoId))].length

  const frequenciaMedia = useMemo(() => {
    if (!desbravadores.length || !totalEventos) return 0
    const presentes = PRESENCAS.filter(p => p.presente && desbravadores.some(m => m.id === p.membroId)).length
    return Math.round((presentes / (desbravadores.length * totalEventos)) * 100)
  }, [])

  const espConcluidas = MEMBROS_ESPECIALIDADES.filter(e => e.status === 'concluida').length
  const espPct = Math.round((espConcluidas / (MEMBROS_ESPECIALIDADES.length || 1)) * 100)

  const classesBiblicaMedia = useMemo(() => {
    const dbv = MEMBROS.filter(m => m.cargo === 'desbravador' && m.classeBiblicaPct !== undefined)
    return dbv.length ? Math.round(dbv.reduce((s, m) => s + (m.classeBiblicaPct ?? 0), 0) / dbv.length) : 0
  }, [])

  const liderancaPct = useMemo(() => {
    const lideres = MEMBROS.filter(m => ['conselheiro', 'instrutor', 'aspirante', 'diretor'].includes(m.cargo) && m.status === 'ativo')
    return lideres.length > 0 ? Math.round((lideres.length / Math.max(ativos.length, 1)) * 100) : 0
  }, [])

  const quizMedia = useMemo(() => {
    if (!QUIZ_RESULTADOS.length) return 0
    return Math.round(QUIZ_RESULTADOS.reduce((s, q) => s + q.pontuacao, 0) / QUIZ_RESULTADOS.length)
  }, [])

  const proximoEvento = EVENTOS.filter(e => new Date(e.data) >= new Date()).sort((a, b) => a.data.localeCompare(b.data))[0]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Visão Geral</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-0.5">{CLUBE.nome} · {CLUBE.regiao}</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Membros ativos" value={ativos.length} icon={Users} sub={`${desbravadores.length} desbravadores`} />
        <StatCard label="Frequência média" value={`${frequenciaMedia}%`} icon={TrendingUp} color="text-blue-600 dark:text-blue-400" sub="nas reuniões" />
        <StatCard label="Especialidades" value={espConcluidas} icon={Star} color="text-amber-600 dark:text-amber-400" sub={`${espPct}% do total`} />
        <StatCard label="Próximo evento" value={proximoEvento ? proximoEvento.nome.split(' ').slice(0, 2).join(' ') : '—'} icon={Calendar} color="text-purple-600 dark:text-purple-400" sub={proximoEvento?.data ?? ''} />
      </div>

      {/* Saúde + Comparativo */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Índice de Saúde do Clube" subtitle="Nota composta ponderada por 5 dimensões">
          <IndicesSaudeChart
            frequencia={frequenciaMedia}
            especialidades={espPct}
            classes={classesBiblicaMedia}
            lideranca={Math.min(liderancaPct * 3, 100)}
            quizMedia={quizMedia}
          />
        </ChartCard>
        <ChartCard title="Comparativo Anual" subtitle="2025 vs 2026">
          <ComparativoAnualChart />
        </ChartCard>
      </div>

      {/* Ranking + Próximos eventos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <ChartCard title="Ranking de Unidades" subtitle="Por frequência, especialidades e quiz">
            <RankingUnidadesTable
              membros={MEMBROS}
              presencas={PRESENCAS}
              especialidades={MEMBROS_ESPECIALIDADES}
              quizzes={QUIZ_RESULTADOS}
            />
          </ChartCard>
        </div>
        <div className="space-y-4">
          <ChartCard title="Próximos Eventos" subtitle="Próximos 90 dias">
            <CalendarioEventosCard eventos={EVENTOS} limit={5} />
          </ChartCard>
          <ChartCard title="Aniversariantes do Mês">
            <AniversariantesCard membros={MEMBROS} />
          </ChartCard>
        </div>
      </div>
    </div>
  )
}
