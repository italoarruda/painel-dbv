'use client'

import { Tent, Users, TrendingUp, Calendar } from 'lucide-react'
import { StatCard } from '@/components/StatCard'
import { ChartCard } from '@/components/ChartCard'
import { PresencaAcampamentoChart } from '@/components/charts/PresencaAcampamentoChart'
import { TaxaParticipacaoAcampamento } from '@/components/charts/TaxaParticipacaoAcampamento'
import { CalendarioEventosCard } from '@/components/charts/CalendarioEventosCard'
import { EVENTOS, MEMBROS } from '@/lib/mock-data'
import { formatDate } from '@/lib/utils'

export default function AcampamentosPage() {
  const acampamentos = EVENTOS.filter(e => e.tipo === 'acampamento')
  const proximos = EVENTOS.filter(e => new Date(e.data) >= new Date())
  const totalMembros = MEMBROS.filter(m => m.status === 'ativo').length
  const mediaPresenca = Math.round(((18 + 20 + 22) / 3 / totalMembros) * 100)

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Acampamentos e Eventos</h1>

      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Acampamentos realizados" value={acampamentos.length} icon={Tent} />
        <StatCard label="Média de participantes" value="20" icon={Users} color="text-green-600 dark:text-green-400" sub="por acampamento" />
        <StatCard label="Taxa média de participação" value={`${mediaPresenca}%`} icon={TrendingUp} color="text-blue-600 dark:text-blue-400" />
        <StatCard label="Próximos eventos" value={proximos.length} icon={Calendar} color="text-purple-600 dark:text-purple-400" />
      </div>

      <ChartCard title="Presença por Acampamento" subtitle="Desbravadores e liderança presentes">
        <PresencaAcampamentoChart eventos={EVENTOS} membros={MEMBROS} />
      </ChartCard>

      <ChartCard title="Taxa de Participação" subtitle="Percentual do clube em cada acampamento · linha de meta em 70%">
        <TaxaParticipacaoAcampamento eventos={EVENTOS} membros={MEMBROS} />
      </ChartCard>

      <ChartCard title="Calendário de Eventos" subtitle="Todos os próximos eventos do clube">
        <CalendarioEventosCard eventos={EVENTOS} limit={10} />
      </ChartCard>

      {/* Tabela de acampamentos passados */}
      <div className="card">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300 mb-3">Histórico de Acampamentos</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-slate-700">
                {['Acampamento', 'Data', 'Local', 'Participantes'].map(h => (
                  <th key={h} className="text-left py-2 px-2 text-gray-500 dark:text-slate-400 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {acampamentos.map((ev, i) => {
                const pax = [24, 27, 30][i] ?? 20
                return (
                  <tr key={ev.id} className="border-b border-gray-100 dark:border-slate-800 hover:bg-gray-50 dark:hover:bg-slate-800/50">
                    <td className="py-2 px-2 font-medium text-gray-800 dark:text-slate-200">{ev.nome}</td>
                    <td className="py-2 px-2 text-gray-500 dark:text-slate-400">{formatDate(ev.data)}</td>
                    <td className="py-2 px-2 text-gray-500 dark:text-slate-400">{ev.local ?? '—'}</td>
                    <td className="py-2 px-2 text-gray-700 dark:text-slate-300">{pax}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
