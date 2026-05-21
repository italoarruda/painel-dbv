'use client'

import { RadialBarChart, RadialBar, ResponsiveContainer } from 'recharts'
import { useTheme } from '@/components/ThemeProvider'

interface Props {
  frequencia: number
  especialidades: number
  classes: number
  lideranca: number
  quizMedia: number
}

export function IndicesSaudeChart({ frequencia, especialidades, classes, lideranca, quizMedia }: Props) {
  const { theme } = useTheme()
  const score = Math.round(frequencia * 0.30 + especialidades * 0.25 + classes * 0.20 + lideranca * 0.15 + quizMedia * 0.10)

  const color = score >= 80 ? '#16a34a' : score >= 60 ? '#d97706' : '#dc2626'
  const data = [{ value: score, fill: color }]

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-44 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart innerRadius="65%" outerRadius="90%" data={data} startAngle={180} endAngle={0}>
            <RadialBar dataKey="value" cornerRadius={8} background={{ fill: theme === 'dark' ? '#334155' : '#e5e7eb' }} />
          </RadialBarChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pb-4">
          <span className="text-4xl font-bold" style={{ color }}>{score}</span>
          <span className="text-xs text-gray-500 dark:text-slate-400">/100</span>
        </div>
      </div>
      <p className="text-sm font-semibold text-gray-700 dark:text-slate-300 mt-1">Índice de Saúde do Clube</p>
      <div className="grid grid-cols-2 gap-x-6 gap-y-1 mt-3 text-xs text-gray-500 dark:text-slate-400">
        <span>Frequência: <b className="text-gray-700 dark:text-slate-300">{frequencia}%</b></span>
        <span>Especialidades: <b className="text-gray-700 dark:text-slate-300">{especialidades}%</b></span>
        <span>Classes: <b className="text-gray-700 dark:text-slate-300">{classes}%</b></span>
        <span>Liderança: <b className="text-gray-700 dark:text-slate-300">{lideranca}%</b></span>
        <span>Quiz média: <b className="text-gray-700 dark:text-slate-300">{quizMedia}%</b></span>
      </div>
    </div>
  )
}
