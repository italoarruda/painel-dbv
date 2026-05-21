import type {
  Membro, Unidade, Especialidade, MembroEspecialidade,
  MembroCertificacao, Evento, Presenca, QuizResultado, ProgressoClasse,
} from './types'

export const CLUBE = { nome: 'Clube de Desbravadores Esperança', regiao: 'ACSC — São Paulo' }

export const UNIDADES: Unidade[] = [
  { id: 'u1', nome: 'Águias', conselheiro: 'Marcos Oliveira' },
  { id: 'u2', nome: 'Leões', conselheiro: 'Fernanda Costa' },
  { id: 'u3', nome: 'Falcões', conselheiro: 'Paulo Ribeiro' },
  { id: 'u4', nome: 'Condores', conselheiro: 'Juliana Moraes' },
]

export const MEMBROS: Membro[] = [
  // Desbravadores — Águias
  { id: 'm01', nome: 'Ana Beatriz Silva', nascimento: '2012-03-15', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Águias', classeAtual: 'pioneiro', dataEntrada: '2022-02-01', classeBiblicaPct: 75 },
  { id: 'm02', nome: 'Lucas Fernandes', nascimento: '2013-07-22', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Águias', classeAtual: 'pesquisador', dataEntrada: '2022-02-01', classeBiblicaPct: 50 },
  { id: 'm03', nome: 'Isabela Carvalho', nascimento: '2011-11-08', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Águias', classeAtual: 'excursionista', dataEntrada: '2021-03-01', classeBiblicaPct: 90 },
  { id: 'm04', nome: 'Pedro Alves', nascimento: '2014-05-30', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Águias', classeAtual: 'amigo', dataEntrada: '2024-02-01', classeBiblicaPct: 20 },
  { id: 'm05', nome: 'Sofia Rodrigues', nascimento: '2013-01-19', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Águias', classeAtual: 'companheiro', dataEntrada: '2023-02-01', classeBiblicaPct: 40 },
  { id: 'm06', nome: 'Gabriel Santos', nascimento: '2012-09-12', genero: 'M', cargo: 'desbravador', status: 'inativo', unidade: 'Águias', classeAtual: 'pioneiro', dataEntrada: '2022-02-01', classeBiblicaPct: 60 },
  // Desbravadores — Leões
  { id: 'm07', nome: 'Maria Clara Lima', nascimento: '2011-04-25', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Leões', classeAtual: 'guia', dataEntrada: '2020-03-01', classeBiblicaPct: 100 },
  { id: 'm08', nome: 'Rafael Costa', nascimento: '2012-08-14', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Leões', classeAtual: 'excursionista', dataEntrada: '2021-02-01', classeBiblicaPct: 85 },
  { id: 'm09', nome: 'Camila Souza', nascimento: '2013-12-03', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Leões', classeAtual: 'pioneiro', dataEntrada: '2022-02-01', classeBiblicaPct: 70 },
  { id: 'm10', nome: 'Felipe Martins', nascimento: '2014-02-17', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Leões', classeAtual: 'companheiro', dataEntrada: '2023-03-01', classeBiblicaPct: 35 },
  { id: 'm11', nome: 'Larissa Pereira', nascimento: '2015-06-28', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Leões', classeAtual: 'amigo', dataEntrada: '2024-02-01', classeBiblicaPct: 15 },
  // Desbravadores — Falcões
  { id: 'm12', nome: 'Thiago Melo', nascimento: '2012-10-05', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Falcões', classeAtual: 'pioneiro', dataEntrada: '2022-02-01', classeBiblicaPct: 65 },
  { id: 'm13', nome: 'Beatriz Rocha', nascimento: '2013-03-21', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Falcões', classeAtual: 'pesquisador', dataEntrada: '2023-02-01', classeBiblicaPct: 55 },
  { id: 'm14', nome: 'Caio Ferreira', nascimento: '2014-08-09', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Falcões', classeAtual: 'amigo', dataEntrada: '2024-03-01', classeBiblicaPct: 10 },
  { id: 'm15', nome: 'Nathalia Gomes', nascimento: '2011-12-16', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Falcões', classeAtual: 'pesquisador', dataEntrada: '2022-02-01', classeBiblicaPct: 45 },
  { id: 'm16', nome: 'Vitor Hugo Dias', nascimento: '2013-05-11', genero: 'M', cargo: 'desbravador', status: 'inativo', unidade: 'Falcões', classeAtual: 'companheiro', dataEntrada: '2023-02-01', classeBiblicaPct: 30 },
  // Desbravadores — Condores
  { id: 'm17', nome: 'Letícia Barros', nascimento: '2012-02-14', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Condores', classeAtual: 'pioneiro', dataEntrada: '2022-02-01', classeBiblicaPct: 80 },
  { id: 'm18', nome: 'Mateus Correia', nascimento: '2013-09-30', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Condores', classeAtual: 'companheiro', dataEntrada: '2023-02-01', classeBiblicaPct: 25 },
  { id: 'm19', nome: 'Júlia Mendes', nascimento: '2014-04-07', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Condores', classeAtual: 'amigo', dataEntrada: '2024-02-01', classeBiblicaPct: 5 },
  { id: 'm20', nome: 'Henrique Teixeira', nascimento: '2011-07-18', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Condores', classeAtual: 'excursionista', dataEntrada: '2020-03-01', classeBiblicaPct: 95 },
  { id: 'm21', nome: 'Alice Monteiro', nascimento: '2012-11-23', genero: 'F', cargo: 'desbravador', status: 'ativo', unidade: 'Condores', classeAtual: 'pesquisador', dataEntrada: '2022-02-01', classeBiblicaPct: 60 },
  { id: 'm22', nome: 'Rodrigo Faria', nascimento: '2013-06-04', genero: 'M', cargo: 'desbravador', status: 'ativo', unidade: 'Condores', classeAtual: 'companheiro', dataEntrada: '2023-03-01', classeBiblicaPct: 38 },
  // Liderança
  { id: 'l01', nome: 'Marcos Oliveira', nascimento: '1992-04-10', genero: 'M', cargo: 'conselheiro', status: 'ativo', unidade: 'Águias', dataEntrada: '2018-01-01' },
  { id: 'l02', nome: 'Fernanda Costa', nascimento: '1995-08-22', genero: 'F', cargo: 'conselheiro', status: 'ativo', unidade: 'Leões', dataEntrada: '2019-01-01' },
  { id: 'l03', nome: 'Paulo Ribeiro', nascimento: '1988-12-05', genero: 'M', cargo: 'conselheiro', status: 'ativo', unidade: 'Falcões', dataEntrada: '2017-01-01' },
  { id: 'l04', nome: 'Juliana Moraes', nascimento: '1993-03-17', genero: 'F', cargo: 'conselheiro', status: 'ativo', unidade: 'Condores', dataEntrada: '2020-01-01' },
  { id: 'l05', nome: 'Eduardo Lima', nascimento: '1985-09-28', genero: 'M', cargo: 'instrutor', status: 'ativo', unidade: 'Águias', dataEntrada: '2015-01-01' },
  { id: 'l06', nome: 'Patrícia Nunes', nascimento: '1990-01-14', genero: 'F', cargo: 'instrutor', status: 'ativo', unidade: 'Leões', dataEntrada: '2016-01-01' },
  { id: 'l07', nome: 'André Vieira', nascimento: '1998-07-03', genero: 'M', cargo: 'aspirante', status: 'ativo', unidade: 'Falcões', dataEntrada: '2024-01-01' },
  { id: 'l08', nome: 'Carla Duarte', nascimento: '1980-05-20', genero: 'F', cargo: 'diretor', status: 'ativo', unidade: 'Águias', dataEntrada: '2012-01-01' },
]

export const ESPECIALIDADES: Especialidade[] = [
  { id: 'e01', nome: 'Desenho', categoria: 'Artes' },
  { id: 'e02', nome: 'Fotografia', categoria: 'Artes' },
  { id: 'e03', nome: 'Música', categoria: 'Artes' },
  { id: 'e04', nome: 'Astronomia', categoria: 'Natureza' },
  { id: 'e05', nome: 'Pássaros', categoria: 'Natureza' },
  { id: 'e06', nome: 'Flores Silvestres', categoria: 'Natureza' },
  { id: 'e07', nome: 'Evangelismo', categoria: 'Missão' },
  { id: 'e08', nome: 'Literatura Missionária', categoria: 'Missão' },
  { id: 'e09', nome: 'Primeiros Socorros', categoria: 'Saúde' },
  { id: 'e10', nome: 'Nutrição', categoria: 'Saúde' },
  { id: 'e11', nome: 'Camping', categoria: 'Atividades' },
  { id: 'e12', nome: 'Atletismo', categoria: 'Atividades' },
  { id: 'e13', nome: 'Culinária', categoria: 'Domésticas' },
  { id: 'e14', nome: 'Jardinagem', categoria: 'Agrícola' },
  { id: 'e15', nome: 'Computadores', categoria: 'Profissional' },
]

export const MEMBROS_ESPECIALIDADES: MembroEspecialidade[] = [
  { membroId: 'm01', membroNome: 'Ana Beatriz Silva', especialidadeId: 'e01', especialidadeNome: 'Desenho', categoria: 'Artes', status: 'concluida', concluidaEm: '2024-04-10' },
  { membroId: 'm01', membroNome: 'Ana Beatriz Silva', especialidadeId: 'e09', especialidadeNome: 'Primeiros Socorros', categoria: 'Saúde', status: 'concluida', concluidaEm: '2024-06-15' },
  { membroId: 'm01', membroNome: 'Ana Beatriz Silva', especialidadeId: 'e11', especialidadeNome: 'Camping', categoria: 'Atividades', status: 'concluida', concluidaEm: '2025-03-20' },
  { membroId: 'm01', membroNome: 'Ana Beatriz Silva', especialidadeId: 'e07', especialidadeNome: 'Evangelismo', categoria: 'Missão', status: 'em_andamento' },
  { membroId: 'm02', membroNome: 'Lucas Fernandes', especialidadeId: 'e04', especialidadeNome: 'Astronomia', categoria: 'Natureza', status: 'concluida', concluidaEm: '2024-08-01' },
  { membroId: 'm02', membroNome: 'Lucas Fernandes', especialidadeId: 'e11', especialidadeNome: 'Camping', categoria: 'Atividades', status: 'concluida', concluidaEm: '2025-01-10' },
  { membroId: 'm03', membroNome: 'Isabela Carvalho', especialidadeId: 'e01', especialidadeNome: 'Desenho', categoria: 'Artes', status: 'concluida', concluidaEm: '2023-05-12' },
  { membroId: 'm03', membroNome: 'Isabela Carvalho', especialidadeId: 'e02', especialidadeNome: 'Fotografia', categoria: 'Artes', status: 'concluida', concluidaEm: '2023-09-20' },
  { membroId: 'm03', membroNome: 'Isabela Carvalho', especialidadeId: 'e09', especialidadeNome: 'Primeiros Socorros', categoria: 'Saúde', status: 'concluida', concluidaEm: '2024-03-05' },
  { membroId: 'm03', membroNome: 'Isabela Carvalho', especialidadeId: 'e07', especialidadeNome: 'Evangelismo', categoria: 'Missão', status: 'concluida', concluidaEm: '2024-07-18' },
  { membroId: 'm03', membroNome: 'Isabela Carvalho', especialidadeId: 'e13', especialidadeNome: 'Culinária', categoria: 'Domésticas', status: 'concluida', concluidaEm: '2025-02-14' },
  { membroId: 'm07', membroNome: 'Maria Clara Lima', especialidadeId: 'e01', especialidadeNome: 'Desenho', categoria: 'Artes', status: 'concluida', concluidaEm: '2022-06-10' },
  { membroId: 'm07', membroNome: 'Maria Clara Lima', especialidadeId: 'e03', especialidadeNome: 'Música', categoria: 'Artes', status: 'concluida', concluidaEm: '2022-11-30' },
  { membroId: 'm07', membroNome: 'Maria Clara Lima', especialidadeId: 'e09', especialidadeNome: 'Primeiros Socorros', categoria: 'Saúde', status: 'concluida', concluidaEm: '2023-04-22' },
  { membroId: 'm07', membroNome: 'Maria Clara Lima', especialidadeId: 'e11', especialidadeNome: 'Camping', categoria: 'Atividades', status: 'concluida', concluidaEm: '2023-08-15' },
  { membroId: 'm07', membroNome: 'Maria Clara Lima', especialidadeId: 'e07', especialidadeNome: 'Evangelismo', categoria: 'Missão', status: 'concluida', concluidaEm: '2024-01-20' },
  { membroId: 'm07', membroNome: 'Maria Clara Lima', especialidadeId: 'e15', especialidadeNome: 'Computadores', categoria: 'Profissional', status: 'concluida', concluidaEm: '2024-05-08' },
  { membroId: 'm08', membroNome: 'Rafael Costa', especialidadeId: 'e11', especialidadeNome: 'Camping', categoria: 'Atividades', status: 'concluida', concluidaEm: '2023-03-12' },
  { membroId: 'm08', membroNome: 'Rafael Costa', especialidadeId: 'e12', especialidadeNome: 'Atletismo', categoria: 'Atividades', status: 'concluida', concluidaEm: '2023-10-05' },
  { membroId: 'm08', membroNome: 'Rafael Costa', especialidadeId: 'e04', especialidadeNome: 'Astronomia', categoria: 'Natureza', status: 'concluida', concluidaEm: '2024-02-28' },
  { membroId: 'm09', membroNome: 'Camila Souza', especialidadeId: 'e13', especialidadeNome: 'Culinária', categoria: 'Domésticas', status: 'concluida', concluidaEm: '2024-04-18' },
  { membroId: 'm09', membroNome: 'Camila Souza', especialidadeId: 'e09', especialidadeNome: 'Primeiros Socorros', categoria: 'Saúde', status: 'em_andamento' },
  { membroId: 'm12', membroNome: 'Thiago Melo', especialidadeId: 'e11', especialidadeNome: 'Camping', categoria: 'Atividades', status: 'concluida', concluidaEm: '2023-09-01' },
  { membroId: 'm12', membroNome: 'Thiago Melo', especialidadeId: 'e05', especialidadeNome: 'Pássaros', categoria: 'Natureza', status: 'em_andamento' },
  { membroId: 'm15', membroNome: 'Nathalia Gomes', especialidadeId: 'e01', especialidadeNome: 'Desenho', categoria: 'Artes', status: 'concluida', concluidaEm: '2024-03-14' },
  { membroId: 'm15', membroNome: 'Nathalia Gomes', especialidadeId: 'e10', especialidadeNome: 'Nutrição', categoria: 'Saúde', status: 'em_andamento' },
  { membroId: 'm17', membroNome: 'Letícia Barros', especialidadeId: 'e07', especialidadeNome: 'Evangelismo', categoria: 'Missão', status: 'concluida', concluidaEm: '2024-07-04' },
  { membroId: 'm17', membroNome: 'Letícia Barros', especialidadeId: 'e09', especialidadeNome: 'Primeiros Socorros', categoria: 'Saúde', status: 'concluida', concluidaEm: '2025-01-22' },
  { membroId: 'm20', membroNome: 'Henrique Teixeira', especialidadeId: 'e04', especialidadeNome: 'Astronomia', categoria: 'Natureza', status: 'concluida', concluidaEm: '2022-08-10' },
  { membroId: 'm20', membroNome: 'Henrique Teixeira', especialidadeId: 'e12', especialidadeNome: 'Atletismo', categoria: 'Atividades', status: 'concluida', concluidaEm: '2023-05-30' },
  { membroId: 'm20', membroNome: 'Henrique Teixeira', especialidadeId: 'e14', especialidadeNome: 'Jardinagem', categoria: 'Agrícola', status: 'concluida', concluidaEm: '2024-04-15' },
  { membroId: 'm20', membroNome: 'Henrique Teixeira', especialidadeId: 'e08', especialidadeNome: 'Literatura Missionária', categoria: 'Missão', status: 'concluida', concluidaEm: '2025-02-01' },
]

export const MEMBROS_CERTIFICACOES: MembroCertificacao[] = [
  { membroId: 'l01', membroNome: 'Marcos Oliveira', cargo: 'conselheiro', certificacaoId: 1, certificacaoNome: 'Cartão de Líder', nivel: 1, emAndamento: false, concluidaEm: '2020-06-15' },
  { membroId: 'l01', membroNome: 'Marcos Oliveira', cargo: 'conselheiro', certificacaoId: 2, certificacaoNome: 'Líder Master', nivel: 2, emAndamento: true },
  { membroId: 'l02', membroNome: 'Fernanda Costa', cargo: 'conselheiro', certificacaoId: 1, certificacaoNome: 'Cartão de Líder', nivel: 1, emAndamento: false, concluidaEm: '2021-07-20' },
  { membroId: 'l02', membroNome: 'Fernanda Costa', cargo: 'conselheiro', certificacaoId: 2, certificacaoNome: 'Líder Master', nivel: 2, emAndamento: false, concluidaEm: '2023-11-10' },
  { membroId: 'l03', membroNome: 'Paulo Ribeiro', cargo: 'conselheiro', certificacaoId: 1, certificacaoNome: 'Cartão de Líder', nivel: 1, emAndamento: false, concluidaEm: '2019-05-08' },
  { membroId: 'l03', membroNome: 'Paulo Ribeiro', cargo: 'conselheiro', certificacaoId: 2, certificacaoNome: 'Líder Master', nivel: 2, emAndamento: false, concluidaEm: '2021-09-30' },
  { membroId: 'l03', membroNome: 'Paulo Ribeiro', cargo: 'conselheiro', certificacaoId: 3, certificacaoNome: 'Líder Master Avançado', nivel: 3, emAndamento: true },
  { membroId: 'l04', membroNome: 'Juliana Moraes', cargo: 'conselheiro', certificacaoId: 1, certificacaoNome: 'Cartão de Líder', nivel: 1, emAndamento: false, concluidaEm: '2022-03-14' },
  { membroId: 'l05', membroNome: 'Eduardo Lima', cargo: 'instrutor', certificacaoId: 1, certificacaoNome: 'Cartão de Líder', nivel: 1, emAndamento: false, concluidaEm: '2017-08-01' },
  { membroId: 'l05', membroNome: 'Eduardo Lima', cargo: 'instrutor', certificacaoId: 2, certificacaoNome: 'Líder Master', nivel: 2, emAndamento: false, concluidaEm: '2019-12-20' },
  { membroId: 'l05', membroNome: 'Eduardo Lima', cargo: 'instrutor', certificacaoId: 3, certificacaoNome: 'Líder Master Avançado', nivel: 3, emAndamento: false, concluidaEm: '2022-06-18' },
  { membroId: 'l06', membroNome: 'Patrícia Nunes', cargo: 'instrutor', certificacaoId: 1, certificacaoNome: 'Cartão de Líder', nivel: 1, emAndamento: false, concluidaEm: '2018-04-25' },
  { membroId: 'l06', membroNome: 'Patrícia Nunes', cargo: 'instrutor', certificacaoId: 2, certificacaoNome: 'Líder Master', nivel: 2, emAndamento: true },
  { membroId: 'l07', membroNome: 'André Vieira', cargo: 'aspirante', certificacaoId: 1, certificacaoNome: 'Cartão de Líder', nivel: 1, emAndamento: true },
  { membroId: 'l08', membroNome: 'Carla Duarte', cargo: 'diretor', certificacaoId: 1, certificacaoNome: 'Cartão de Líder', nivel: 1, emAndamento: false, concluidaEm: '2014-05-10' },
  { membroId: 'l08', membroNome: 'Carla Duarte', cargo: 'diretor', certificacaoId: 2, certificacaoNome: 'Líder Master', nivel: 2, emAndamento: false, concluidaEm: '2016-08-22' },
  { membroId: 'l08', membroNome: 'Carla Duarte', cargo: 'diretor', certificacaoId: 3, certificacaoNome: 'Líder Master Avançado', nivel: 3, emAndamento: false, concluidaEm: '2019-03-15' },
]

export const EVENTOS: Evento[] = [
  { id: 'ev01', nome: 'Reunião Janeiro', tipo: 'reuniao', data: '2026-01-11', local: 'Igreja Central' },
  { id: 'ev02', nome: 'Acampamento de Verão', tipo: 'acampamento', data: '2026-01-24', local: 'Sítio Monte Verde' },
  { id: 'ev03', nome: 'Reunião Fevereiro', tipo: 'reuniao', data: '2026-02-08', local: 'Igreja Central' },
  { id: 'ev04', nome: 'Momento das Classes — Fev', tipo: 'momento_classes', data: '2026-02-22', local: 'Salão Comunitário' },
  { id: 'ev05', nome: 'Reunião Março', tipo: 'reuniao', data: '2026-03-08', local: 'Igreja Central' },
  { id: 'ev06', nome: 'Quiz da Bíblia — Unidades', tipo: 'quiz_biblia', data: '2026-03-22', local: 'Igreja Central' },
  { id: 'ev07', nome: 'Reunião Abril', tipo: 'reuniao', data: '2026-04-05', local: 'Igreja Central' },
  { id: 'ev08', nome: 'Acampamento de Outono', tipo: 'acampamento', data: '2026-04-18', local: 'Parque Nacional' },
  { id: 'ev09', nome: 'Momento das Classes — Abr', tipo: 'momento_classes', data: '2026-04-26', local: 'Salão Comunitário' },
  { id: 'ev10', nome: 'Reunião Maio', tipo: 'reuniao', data: '2026-05-10', local: 'Igreja Central' },
  { id: 'ev11', nome: 'Quiz Livro do Ano — Unidades', tipo: 'quiz_livro_ano', data: '2026-05-24', local: 'Igreja Central' },
  { id: 'ev12', nome: 'Reunião Junho', tipo: 'reuniao', data: '2026-06-07', local: 'Igreja Central' },
  { id: 'ev13', nome: 'Campori Regional', tipo: 'acampamento', data: '2026-07-10', local: 'Centro de Convenções ACSC' },
  { id: 'ev14', nome: 'Momento das Classes — Ago', tipo: 'momento_classes', data: '2026-08-16', local: 'Salão Comunitário' },
]

// Attendance data: simulate realistic presence rates per event
const desbravadoresIds = MEMBROS.filter(m => m.cargo === 'desbravador').map(m => m.id)
const reuniaoIds = ['ev01', 'ev03', 'ev05', 'ev07', 'ev10', 'ev12']
const presencaMap: Record<string, boolean> = {
  'm01ev01': true,  'm01ev03': true,  'm01ev05': true,  'm01ev07': true,  'm01ev10': true,  'm01ev12': true,
  'm02ev01': true,  'm02ev03': false, 'm02ev05': true,  'm02ev07': true,  'm02ev10': true,  'm02ev12': false,
  'm03ev01': true,  'm03ev03': true,  'm03ev05': true,  'm03ev07': true,  'm03ev10': true,  'm03ev12': true,
  'm04ev01': true,  'm04ev03': true,  'm04ev05': false, 'm04ev07': false, 'm04ev10': false, 'm04ev12': true,
  'm05ev01': false, 'm05ev03': true,  'm05ev05': true,  'm05ev07': false, 'm05ev10': true,  'm05ev12': true,
  'm06ev01': false, 'm06ev03': false, 'm06ev05': false, 'm06ev07': true,  'm06ev10': false, 'm06ev12': false,
  'm07ev01': true,  'm07ev03': true,  'm07ev05': true,  'm07ev07': true,  'm07ev10': true,  'm07ev12': true,
  'm08ev01': true,  'm08ev03': true,  'm08ev05': false, 'm08ev07': true,  'm08ev10': true,  'm08ev12': true,
  'm09ev01': true,  'm09ev03': false, 'm09ev05': true,  'm09ev07': true,  'm09ev10': false, 'm09ev12': true,
  'm10ev01': false, 'm10ev03': true,  'm10ev05': true,  'm10ev07': false, 'm10ev10': true,  'm10ev12': false,
  'm11ev01': true,  'm11ev03': true,  'm11ev05': true,  'm11ev07': true,  'm11ev10': true,  'm11ev12': false,
  'm12ev01': true,  'm12ev03': true,  'm12ev05': true,  'm12ev07': false, 'm12ev10': true,  'm12ev12': true,
  'm13ev01': false, 'm13ev03': false, 'm13ev05': false, 'm13ev07': false, 'm13ev10': true,  'm13ev12': true,
  'm14ev01': true,  'm14ev03': false, 'm14ev05': true,  'm14ev07': true,  'm14ev10': false, 'm14ev12': false,
  'm15ev01': true,  'm15ev03': true,  'm15ev05': false, 'm15ev07': true,  'm15ev10': true,  'm15ev12': true,
  'm16ev01': false, 'm16ev03': false, 'm16ev05': false, 'm16ev07': false, 'm16ev10': false, 'm16ev12': false,
  'm17ev01': true,  'm17ev03': true,  'm17ev05': true,  'm17ev07': true,  'm17ev10': true,  'm17ev12': true,
  'm18ev01': true,  'm18ev03': false, 'm18ev05': true,  'm18ev07': true,  'm18ev10': false, 'm18ev12': true,
  'm19ev01': false, 'm19ev03': true,  'm19ev05': false, 'm19ev07': true,  'm19ev10': true,  'm19ev12': false,
  'm20ev01': true,  'm20ev03': true,  'm20ev05': true,  'm20ev07': true,  'm20ev10': true,  'm20ev12': true,
  'm21ev01': true,  'm21ev03': true,  'm21ev05': false, 'm21ev07': true,  'm21ev10': true,  'm21ev12': false,
  'm22ev01': false, 'm22ev03': true,  'm22ev05': true,  'm22ev07': false, 'm22ev10': true,  'm22ev12': true,
}

export const PRESENCAS: Presenca[] = []
for (const evId of reuniaoIds) {
  const evento = EVENTOS.find(e => e.id === evId)!
  for (const mId of desbravadoresIds) {
    const key = `${mId}${evId}`
    PRESENCAS.push({
      eventoId: evId,
      eventoNome: evento.nome,
      eventoData: evento.data,
      membroId: mId,
      membroNome: MEMBROS.find(m => m.id === mId)!.nome,
      presente: presencaMap[key] ?? true,
    })
  }
}

export const QUIZ_RESULTADOS: QuizResultado[] = [
  { unidade: 'Águias', tipo: 'biblia', pontuacao: 82, maxPontos: 100, data: '2026-03-22' },
  { unidade: 'Leões', tipo: 'biblia', pontuacao: 91, maxPontos: 100, data: '2026-03-22' },
  { unidade: 'Falcões', tipo: 'biblia', pontuacao: 78, maxPontos: 100, data: '2026-03-22' },
  { unidade: 'Condores', tipo: 'biblia', pontuacao: 85, maxPontos: 100, data: '2026-03-22' },
  { unidade: 'Águias', tipo: 'livro_ano', pontuacao: 75, maxPontos: 100, data: '2026-05-24' },
  { unidade: 'Leões', tipo: 'livro_ano', pontuacao: 88, maxPontos: 100, data: '2026-05-24' },
  { unidade: 'Falcões', tipo: 'livro_ano', pontuacao: 69, maxPontos: 100, data: '2026-05-24' },
  { unidade: 'Condores', tipo: 'livro_ano', pontuacao: 79, maxPontos: 100, data: '2026-05-24' },
]

export const PROGRESSO_CLASSES: ProgressoClasse[] = MEMBROS
  .filter(m => m.cargo === 'desbravador' && m.classeAtual)
  .map(m => ({
    membroId: m.id,
    membroNome: m.nome,
    unidade: m.unidade,
    classe: m.classeAtual!,
    classeBiblicaPct: m.classeBiblicaPct ?? 0,
    iniciadaEm: m.dataEntrada,
  }))
