'use client'

import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'
import { QuizResultado, TipoQuiz } from '@/lib/types'

export function QuizChart({ resultados, tipo }: { resultados: QuizResultado[]; tipo: TipoQuiz }) {
  const { theme } = useTheme()
  const text = theme === 'dark' ? '#94a3b8' : '#6b7280'
  const grid = theme === 'dark' ? '#334155' : '#e5e7eb'

  const filtrados = resultados.filter(r => r.tipo === tipo)
  const data = filtrados.map(r => ({
    unidade: r.unidade,
    pontuacao: r.pontuacao,
    fullMark: 100,
  }))

  const color = tipo === 'biblia' ? '#2563eb' : '#7c3aed'
  const label = tipo === 'biblia' ? 'Quiz Bíblia' : 'Quiz Livro do Ano'

  return (
    <ResponsiveContainer width="100%" height={220}>
      <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
        <PolarGrid stroke={grid} />
        <PolarAngleAxis dataKey="unidade" tick={{ fill: text, fontSize: 11 }} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: text, fontSize: 10 }} tickCount={4} />
        <Radar name={label} dataKey="pontuacao" stroke={color} fill={color} fillOpacity={0.25} />
        <Tooltip
          contentStyle={{ background: theme === 'dark' ? '#1e293b' : '#fff', border: `1px solid ${grid}`, borderRadius: 8, fontSize: 12 }}
          formatter={(v) => [`${v} pts`, label]}
        />
        <Legend wrapperStyle={{ fontSize: 11, color: text }} />
      </RadarChart>
    </ResponsiveContainer>
  )
}
