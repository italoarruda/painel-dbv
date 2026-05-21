'use client'

import { Award, Users, ShieldCheck, TrendingUp } from 'lucide-react'
import { StatCard } from '@/components/StatCard'
import { ChartCard } from '@/components/ChartCard'
import { PipelineCertificacaoChart } from '@/components/charts/PipelineCertificacaoChart'
import { TaxaCertificacaoChart } from '@/components/charts/TaxaCertificacaoChart'
import { AspirantesTable } from '@/components/charts/AspirantesTable'
import { CoberturaConselheiroChart } from '@/components/charts/CoberturaConselheiroChart'
import { InstrutoresTable } from '@/components/charts/InstrutoresTable'
import { MEMBROS, MEMBROS_CERTIFICACOES, MEMBROS_ESPECIALIDADES, UNIDADES } from '@/lib/mock-data'

export default function LiderancaPage() {
  const lideres = MEMBROS.filter(m => ['conselheiro', 'instrutor', 'aspirante', 'diretor'].includes(m.cargo) && m.status === 'ativo')
  const conselheiros = MEMBROS.filter(m => m.cargo === 'conselheiro' && m.status === 'ativo')
  const instrutores = MEMBROS.filter(m => m.cargo === 'instrutor' && m.status === 'ativo')
  const aspirantes = MEMBROS.filter(m => m.cargo === 'aspirante' && m.status === 'ativo')

  const cartoesLider = [...new Set(
    MEMBROS_CERTIFICACOES.filter(c => c.nivel === 1 && !c.emAndamento).map(c => c.membroId)
  )].length

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Liderança</h1>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total liderança" value={lideres.length} icon={Users} />
        <StatCard label="Conselheiros" value={conselheiros.length} icon={ShieldCheck} color="text-blue-600 dark:text-blue-400" sub={`${UNIDADES.length} unidades`} />
        <StatCard label="Instrutores" value={instrutores.length} icon={Award} color="text-amber-600 dark:text-amber-400" />
        <StatCard label="Com Cartão de Líder" value={cartoesLider} icon={TrendingUp} color="text-green-600 dark:text-green-400" sub={`de ${lideres.length} elegíveis`} />
      </div>

      <ChartCard title="Taxa de Certificação" subtitle="Percentual de líderes com cada nível concluído">
        <TaxaCertificacaoChart certs={MEMBROS_CERTIFICACOES} />
      </ChartCard>

      <ChartCard title="Pipeline de Certificações por Líder" subtitle="Níveis concluídos empilhados por pessoa">
        <PipelineCertificacaoChart certs={MEMBROS_CERTIFICACOES} />
      </ChartCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard title="Cobertura de Conselheiros por Unidade" subtitle="Verde = com conselheiro · Vermelho = sem conselheiro">
          <CoberturaConselheiroChart membros={MEMBROS} unidades={UNIDADES} />
        </ChartCard>
        <ChartCard title="Aspirantes em Formação" subtitle="Líderes em desenvolvimento">
          <AspirantesTable membros={MEMBROS} certs={MEMBROS_CERTIFICACOES} />
        </ChartCard>
      </div>

      <ChartCard title="Instrutores e Especialidades Habilitadas" subtitle="Especialidades que cada instrutor pode ensinar">
        <InstrutoresTable membros={MEMBROS} especialidades={MEMBROS_ESPECIALIDADES} />
      </ChartCard>
    </div>
  )
}
