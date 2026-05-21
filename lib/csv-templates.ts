function buildCSV(headers: string[], rows: string[][]): string {
  const escape = (v: string) => (v.includes(',') || v.includes('"') ? `"${v.replace(/"/g, '""')}"` : v)
  const lines = [headers.join(','), ...rows.map(r => r.map(escape).join(','))]
  return lines.join('\n')
}

function downloadCSV(filename: string, csv: string) {
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

// ── Template 1: Cadastro Inicial ─────────────────────────────────────────────

export function downloadCadastroMembros() {
  const headers = ['nome_completo', 'data_nascimento', 'genero', 'cargo', 'unidade', 'status', 'data_entrada', 'classe_atual']
  const rows = [
    ['Ana Beatriz Silva', '15/03/2012', 'F', 'desbravador', 'Águias', 'ativo', '01/02/2022', 'pioneiro'],
    ['Lucas Fernandes', '22/07/2013', 'M', 'desbravador', 'Leões', 'ativo', '01/02/2022', 'pesquisador'],
    ['Marcos Oliveira', '10/04/1992', 'M', 'conselheiro', 'Águias', 'ativo', '01/01/2018', ''],
    ['— preencha seus membros abaixo desta linha —', '', '', '', '', '', '', ''],
  ]
  downloadCSV('template_cadastro_membros.csv', buildCSV(headers, rows))
}

export function downloadCadastroUnidades() {
  const headers = ['nome_unidade', 'conselheiro_responsavel']
  const rows = [
    ['Águias', 'Marcos Oliveira'],
    ['Leões', 'Fernanda Costa'],
    ['— preencha suas unidades abaixo desta linha —', ''],
  ]
  downloadCSV('template_cadastro_unidades.csv', buildCSV(headers, rows))
}

export function downloadCadastroEspecialidades() {
  const headers = ['nome_membro', 'especialidade', 'categoria', 'status', 'data_conclusao']
  const rows = [
    ['Ana Beatriz Silva', 'Desenho', 'Artes', 'concluida', '10/04/2024'],
    ['Lucas Fernandes', 'Astronomia', 'Natureza', 'em_andamento', ''],
    ['— use "concluida" ou "em_andamento" no campo status —', '', '', '', ''],
  ]
  downloadCSV('template_cadastro_especialidades.csv', buildCSV(headers, rows))
}

export function downloadCadastroClasses() {
  const headers = ['nome_membro', 'classe_atual', 'classe_biblica_pct', 'concluida_em']
  const rows = [
    ['Ana Beatriz Silva', 'pioneiro', '75', ''],
    ['Isabela Carvalho', 'excursionista', '90', ''],
    ['Maria Clara Lima', 'guia', '100', '01/12/2025'],
    ['— classes: amigo, companheiro, pesquisador, pioneiro, excursionista, guia —', '', '', ''],
  ]
  downloadCSV('template_cadastro_classes.csv', buildCSV(headers, rows))
}

export function downloadCadastroCertificacoes() {
  const headers = ['nome_membro', 'cargo', 'certificacao', 'em_andamento', 'data_conclusao']
  const rows = [
    ['Marcos Oliveira', 'conselheiro', 'Cartão de Líder', 'N', '15/06/2020'],
    ['Fernanda Costa', 'conselheiro', 'Líder Master', 'S', ''],
    ['Eduardo Lima', 'instrutor', 'Líder Master Avançado', 'N', '18/06/2022'],
    ['— em_andamento: S ou N — certificacoes: Cartão de Líder, Líder Master, Líder Master Avançado —', '', '', '', ''],
  ]
  downloadCSV('template_cadastro_certificacoes.csv', buildCSV(headers, rows))
}

// ── Template 2: Alimentação Contínua ─────────────────────────────────────────

export function downloadAlimentacaoPresencas() {
  const headers = ['data', 'nome_evento', 'tipo_evento', 'nome_membro', 'presente']
  const rows = [
    ['11/01/2026', 'Reunião Janeiro', 'reuniao', 'Ana Beatriz Silva', 'S'],
    ['11/01/2026', 'Reunião Janeiro', 'reuniao', 'Lucas Fernandes', 'N'],
    ['— tipos: reuniao, acampamento, momento_classes, quiz_biblia, quiz_livro_ano, outro —', '', '', '', ''],
    ['— presente: S ou N —', '', '', '', ''],
  ]
  downloadCSV('template_alimentacao_presencas.csv', buildCSV(headers, rows))
}

export function downloadAlimentacaoQuiz() {
  const headers = ['data', 'nome_unidade', 'tipo', 'pontuacao', 'max_pontos']
  const rows = [
    ['22/03/2026', 'Águias', 'biblia', '82', '100'],
    ['22/03/2026', 'Leões', 'biblia', '91', '100'],
    ['24/05/2026', 'Águias', 'livro_ano', '75', '100'],
    ['— tipo: biblia ou livro_ano —', '', '', '', ''],
  ]
  downloadCSV('template_alimentacao_quiz.csv', buildCSV(headers, rows))
}

export function downloadAlimentacaoEspecialidades() {
  const headers = ['data', 'nome_membro', 'especialidade', 'novo_status', 'data_conclusao']
  const rows = [
    ['10/05/2026', 'Ana Beatriz Silva', 'Evangelismo', 'concluida', '10/05/2026'],
    ['— novo_status: concluida ou em_andamento —', '', '', '', ''],
  ]
  downloadCSV('template_alimentacao_especialidades.csv', buildCSV(headers, rows))
}

export function downloadAlimentacaoEventos() {
  const headers = ['nome', 'tipo', 'data', 'local']
  const rows = [
    ['Campori Regional', 'acampamento', '10/07/2026', 'Centro de Convenções ACSC'],
    ['Reunião Junho', 'reuniao', '07/06/2026', 'Igreja Central'],
    ['— tipos: reuniao, acampamento, momento_classes, quiz_biblia, quiz_livro_ano, outro —', '', '', ''],
  ]
  downloadCSV('template_alimentacao_eventos.csv', buildCSV(headers, rows))
}
