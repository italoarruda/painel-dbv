import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  color?: string
  sub?: string
}

export function StatCard({ label, value, icon: Icon, color = 'text-green-600 dark:text-green-400', sub }: StatCardProps) {
  return (
    <div className="card flex items-start gap-4">
      <div className={cn('p-2 rounded-lg bg-gray-100 dark:bg-slate-700', color)}>
        <Icon size={22} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-gray-500 dark:text-slate-400">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-slate-100">{value}</p>
        {sub && <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}
