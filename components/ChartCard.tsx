interface ChartCardProps {
  title: string
  subtitle?: string
  children: React.ReactNode
  className?: string
}

export function ChartCard({ title, subtitle, children, className }: ChartCardProps) {
  return (
    <div className={`card flex flex-col gap-3 ${className ?? ''}`}>
      <div>
        <h3 className="text-sm font-semibold text-gray-700 dark:text-slate-300">{title}</h3>
        {subtitle && <p className="text-xs text-gray-400 dark:text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  )
}
