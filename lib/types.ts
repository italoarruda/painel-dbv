export type Cargo = 'desbravador' | 'conselheiro' | 'instrutor' | 'aspirante' | 'diretor'
export type StatusMembro = 'ativo' | 'inativo' | 'transferido'
export type ClasseNivel = 'amigo' | 'companheiro' | 'pesquisador' | 'pioneiro' | 'excursionista' | 'guia'
export type StatusEspecialidade = 'em_andamento' | 'concluida'
export type TipoEvento = 'reuniao' | 'acampamento' | 'momento_classes' | 'quiz_biblia' | 'quiz_livro_ano' | 'outro'
export type TipoQuiz = 'biblia' | 'livro_ano'

export interface Membro {
  id: string
  nome: string
  nascimento: string
  genero: 'M' | 'F'
  cargo: Cargo
  status: StatusMembro
  unidade: string
  classeAtual?: ClasseNivel
  dataEntrada: string
  classeBiblicaPct?: number
}

export interface Unidade {
  id: string
  nome: string
  conselheiro?: string
}

export interface Especialidade {
  id: string
  nome: string
  categoria: string
}

export interface MembroEspecialidade {
  membroId: string
  membroNome: string
  especialidadeId: string
  especialidadeNome: string
  categoria: string
  status: StatusEspecialidade
  concluidaEm?: string
}

export interface Certificacao {
  id: number
  nome: string
  nivel: 1 | 2 | 3
}

export interface MembroCertificacao {
  membroId: string
  membroNome: string
  cargo: Cargo
  certificacaoId: number
  certificacaoNome: string
  nivel: 1 | 2 | 3
  emAndamento: boolean
  concluidaEm?: string
}

export interface Evento {
  id: string
  nome: string
  tipo: TipoEvento
  data: string
  local?: string
}

export interface Presenca {
  eventoId: string
  eventoNome: string
  eventoData: string
  membroId: string
  membroNome: string
  presente: boolean
}

export interface QuizResultado {
  unidade: string
  tipo: TipoQuiz
  pontuacao: number
  maxPontos: number
  data: string
}

export interface ProgressoClasse {
  membroId: string
  membroNome: string
  unidade: string
  classe: ClasseNivel
  classeBiblicaPct: number
  concluidaEm?: string
  iniciadaEm?: string
}

export const CLASSE_LABELS: Record<ClasseNivel, string> = {
  amigo: 'Amigo',
  companheiro: 'Companheiro',
  pesquisador: 'Pesquisador',
  pioneiro: 'Pioneiro',
  excursionista: 'Excursionista',
  guia: 'Guia',
}

export const CARGO_LABELS: Record<Cargo, string> = {
  desbravador: 'Desbravador',
  conselheiro: 'Conselheiro',
  instrutor: 'Instrutor',
  aspirante: 'Aspirante',
  diretor: 'Diretor',
}

export const TIPO_EVENTO_LABELS: Record<TipoEvento, string> = {
  reuniao: 'Reunião',
  acampamento: 'Acampamento',
  momento_classes: 'Momento das Classes',
  quiz_biblia: 'Quiz Bíblia',
  quiz_livro_ano: 'Quiz Livro do Ano',
  outro: 'Outro',
}
