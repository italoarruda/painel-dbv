'use client'

import { useMemo } from 'react'
import { Users, UserCheck, UserX, UserCog } from 'lucide-react'
import { StatCard } from '@/components/StatCard'
import { ChartCard } from '@/components/ChartCard'
import { FaixaEtariaChart } from '@/components/charts/FaixaEtariaChart'
import { CrescimentoChart } from '@/components/charts/CrescimentoChart'
import { GeneroChart } from '@/components/charts/GeneroChart'
import { FrequenciaMembroChart } from '@/components/charts/FrequenciaMembroChart'
import { RiscoEvasaoTable } from '@/components/charts/RiscoEvasaoTable'
import { MEMBROS, PRESENCAS } from '@/lib/mock-data'

export default function MembrosPage() {
  const ativos = MEMBROS.filter(m => m.status === 'ativo')
  const inativos = MEMBROS.filter(m => m.status !== 'ativo')
  const desbravadores = ativos.filter(m => m.cargo === 'desbravador')
  const lideranca = ativos.filter(m => m.cargo !== 'desbravador')

  const totalEventos = useMemo(() => [...new Set(PRESENCAS.map(p => p.eventoId))].length, [])
  const frequenciaMedia = useMemo(() => {
    if (!desbravadores.length || !totalEventos) return 0
    const pres = PRESENCAS.filter(p => p.presente && desbravadores.some(m => m.id === p.membroId)).length
    return Math.round((pres / (desbravadores.length * totalEventos)) * 100)
  }, [totalEventos])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Membros</h1>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total de membros" value={MEMBROS.length} icon={Users} />
        <StatCard label="Ativos" value={ativos.length} icon={UserCheck} color="text-green-600 dark:text-green-400" />
        <StatCard label="Inativos / Transferidos" value={inativos.length} icon={UserX} color="text-red-500 dark:text-red-400" />
        <StatCard label="Liderança" value={lideranca.length} icon={UserCog} color="text-blue-600 dark:text-blue-400" sub="conselheiros + instrutores" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Faixa Etária" subtitle="Desbravadores ativos por idade">
          <FaixaEtariaChart membros={MEMBROS} />
        </ChartCard>
        <ChartCard title="Distribuição por Gênero" subtitle="Desbravadores ativos">
          <GeneroChart membros={MEMBROS} />
        </ChartCard>
      </div>

      <ChartCard title="Crescimento de Membros" subtitle="Total acumulado desde o início">
        <CrescimentoChart membros={MEMBROS} />
      </ChartCard>

      <ChartCard title="Frequência por Membro" subtitle={`Verde ≥ 75% · Amarelo ≥ 50% · Vermelho < 50% · ${totalEventos} reuniões registradas`}>
        <FrequenciaMembroChart membros={MEMBROS} presencas={PRESENCAS} />
      </ChartCard>

      <ChartCard title="Membros em Risco de Evasão" subtitle="2 ou mais faltas registradas">
        <RiscoEvasaoTable membros={MEMBROS} presencas={PRESENCAS} />
      </ChartCard>
    </div>
  )
}
