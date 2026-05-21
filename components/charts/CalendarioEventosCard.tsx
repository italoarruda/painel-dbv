'use client'

import { Evento } from '@/lib/types'
import { TIPO_EVENTO_LABELS } from '@/lib/types'
import { formatDate } from '@/lib/utils'
import { Calendar, Tent, BookOpen, HelpCircle, MessageCircle } from 'lucide-react'

const TIPO_ICONS: Record<string, React.ReactNode> = {
  reuniao: <Calendar size={14} />,
  acampamento: <Tent size={14} />,
  momento_classes: <BookOpen size={14} />,
  quiz_biblia: <HelpCircle size={14} />,
  quiz_livro_ano: <MessageCircle size={14} />,
}

const TIPO_COLORS: Record<string, string> = {
  reuniao: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  acampamento: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  momento_classes: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
  quiz_biblia: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400',
  quiz_livro_ano: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
  outro: 'bg-gray-100 text-gray-800 dark:bg-slate-700 dark:text-slate-300',
}

export function CalendarioEventosCard({ eventos, limit = 6 }: { eventos: Evento[]; limit?: number }) {
  const hoje = new Date()
  const proximos = eventos
    .filter(e => new Date(e.data) >= hoje)
    .sort((a, b) => a.data.localeCompare(b.data))
    .slice(0, limit)

  return (
    <div className="space-y-2">
      {proximos.length === 0 ? (
        <p className="text-sm text-gray-400 dark:text-slate-500 text-center py-4">Nenhum evento próximo.</p>
      ) : (
        proximos.map(ev => (
          <div key={ev.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-gray-50 dark:bg-slate-800/60 border border-gray-100 dark:border-slate-700">
            <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md text-xs font-medium shrink-0 ${TIPO_COLORS[ev.tipo]}`}>
              {TIPO_ICONS[ev.tipo]}
              {TIPO_EVENTO_LABELS[ev.tipo]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 dark:text-slate-200 truncate">{ev.nome}</p>
              {ev.local && <p className="text-xs text-gray-400 dark:text-slate-500 truncate">{ev.local}</p>}
            </div>
            <span className="text-xs text-gray-500 dark:text-slate-400 shrink-0">{formatDate(ev.data)}</span>
          </div>
        ))
      )}
    </div>
  )
}
