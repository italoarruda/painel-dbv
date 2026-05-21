'use client'

import { Download, FileSpreadsheet, RefreshCw, Users, Star, BookOpen, Award, Calendar, ClipboardList } from 'lucide-react'
import {
  downloadCadastroMembros, downloadCadastroUnidades, downloadCadastroEspecialidades,
  downloadCadastroClasses, downloadCadastroCertificacoes,
  downloadAlimentacaoPresencas, downloadAlimentacaoQuiz,
  downloadAlimentacaoEspecialidades, downloadAlimentacaoEventos,
} from '@/lib/csv-templates'

interface DownloadItem {
  icon: React.ReactNode
  titulo: string
  descricao: string
  colunas: string[]
  fn: () => void
}

const TEMPLATE1: DownloadItem[] = [
  {
    icon: <Users size={18} />, titulo: 'Membros', descricao: 'Cadastro de todos os desbravadores, conselheiros, instrutores, aspirantes e diretor.',
    colunas: ['nome_completo', 'data_nascimento', 'genero', 'cargo', 'unidade', 'status', 'data_entrada', 'classe_atual'],
    fn: downloadCadastroMembros,
  },
  {
    icon: <ClipboardList size={18} />, titulo: 'Unidades', descricao: 'Cadastro das unidades e seus conselheiros responsáveis.',
    colunas: ['nome_unidade', 'conselheiro_responsavel'],
    fn: downloadCadastroUnidades,
  },
  {
    icon: <Star size={18} />, titulo: 'Especialidades', descricao: 'Especialidades conquistadas ou em andamento por cada membro.',
    colunas: ['nome_membro', 'especialidade', 'categoria', 'status', 'data_conclusao'],
    fn: downloadCadastroEspecialidades,
  },
  {
    icon: <BookOpen size={18} />, titulo: 'Progresso de Classes', descricao: 'Classe atual e percentual da Classe Bíblica de cada desbravador.',
    colunas: ['nome_membro', 'classe_atual', 'classe_biblica_pct', 'concluida_em'],
    fn: downloadCadastroClasses,
  },
  {
    icon: <Award size={18} />, titulo: 'Certificações de Liderança', descricao: 'Status de Cartão de Líder, Líder Master e Líder Master Avançado.',
    colunas: ['nome_membro', 'cargo', 'certificacao', 'em_andamento', 'data_conclusao'],
    fn: downloadCadastroCertificacoes,
  },
]

const TEMPLATE2: DownloadItem[] = [
  {
    icon: <ClipboardList size={18} />, titulo: 'Presenças', descricao: 'Registro de presença por evento e por membro.',
    colunas: ['data', 'nome_evento', 'tipo_evento', 'nome_membro', 'presente'],
    fn: downloadAlimentacaoPresencas,
  },
  {
    icon: <BookOpen size={18} />, titulo: 'Resultados de Quiz', descricao: 'Pontuações do Quiz da Bíblia e do Livro do Ano por unidade.',
    colunas: ['data', 'nome_unidade', 'tipo', 'pontuacao', 'max_pontos'],
    fn: downloadAlimentacaoQuiz,
  },
  {
    icon: <Star size={18} />, titulo: 'Atualização de Especialidades', descricao: 'Atualiza o status de especialidades de membros ao longo do ano.',
    colunas: ['data', 'nome_membro', 'especialidade', 'novo_status', 'data_conclusao'],
    fn: downloadAlimentacaoEspecialidades,
  },
  {
    icon: <Calendar size={18} />, titulo: 'Eventos', descricao: 'Registro de novos eventos: reuniões, acampamentos, quizzes e outros.',
    colunas: ['nome', 'tipo', 'data', 'local'],
    fn: downloadAlimentacaoEventos,
  },
]

function DownloadCard({ item }: { item: DownloadItem }) {
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-center gap-2 text-green-700 dark:text-green-400 font-semibold text-sm">
        {item.icon}
        {item.titulo}
      </div>
      <p className="text-sm text-gray-600 dark:text-slate-400">{item.descricao}</p>
      <div className="flex flex-wrap gap-1">
        {item.colunas.map(c => (
          <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-slate-300 font-mono">
            {c}
          </span>
        ))}
      </div>
      <button
        onClick={item.fn}
        className="mt-auto flex items-center gap-2 justify-center px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white text-sm font-medium transition-colors"
      >
        <Download size={15} />
        Baixar CSV
      </button>
    </div>
  )
}

export default function DownloadsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">Downloads</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
          Planilhas modelo para preenchimento e alimentação do sistema. Abra no Excel ou Google Sheets.
        </p>
      </div>

      {/* Template 1 */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <FileSpreadsheet size={20} className="text-green-600 dark:text-green-400" />
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-slate-200">Template 1 — Cadastro Inicial</h2>
            <p className="text-sm text-gray-500 dark:text-slate-400">Use este template para inserir os dados pela primeira vez no sistema.</p>
          </div>
        </div>
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-lg px-4 py-2.5 mb-4 text-sm text-amber-800 dark:text-amber-300">
          <b>Instruções:</b> Preencha os 5 arquivos na ordem listada. Comece pelas Unidades, depois Membros, e então os demais. Não altere os cabeçalhos. Datas no formato DD/MM/AAAA.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {TEMPLATE1.map(item => <DownloadCard key={item.titulo} item={item} />)}
        </div>
      </section>

      {/* Template 2 */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <RefreshCw size={20} className="text-blue-600 dark:text-blue-400" />
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-slate-200">Template 2 — Alimentação Contínua</h2>
            <p className="text-sm text-gray-500 dark:text-slate-400">Use mensalmente para manter o painel atualizado com novos dados.</p>
          </div>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg px-4 py-2.5 mb-4 text-sm text-blue-800 dark:text-blue-300">
          <b>Instruções:</b> Preencha após cada reunião, acampamento ou quiz. Adicione novas linhas abaixo do exemplo. O campo <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">presente</code> usa S ou N.
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {TEMPLATE2.map(item => <DownloadCard key={item.titulo} item={item} />)}
        </div>
      </section>
    </div>
  )
}
