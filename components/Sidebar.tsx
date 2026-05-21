'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Users, Star, BookOpen, Award, Tent, Download, Anchor,
} from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import { CLUBE } from '@/lib/mock-data'

const NAV = [
  { href: '/dashboard', label: 'Visão Geral', icon: LayoutDashboard },
  { href: '/membros', label: 'Membros', icon: Users },
  { href: '/especialidades', label: 'Especialidades', icon: Star },
  { href: '/classes', label: 'Classes', icon: BookOpen },
  { href: '/lideranca', label: 'Liderança', icon: Award },
  { href: '/acampamentos', label: 'Acampamentos', icon: Tent },
  { href: '/downloads', label: 'Downloads', icon: Download },
]

export function Sidebar() {
  const pathname = usePathname()
  return (
    <aside className="w-60 h-screen flex flex-col bg-white dark:bg-slate-800 border-r border-gray-200 dark:border-slate-700 shrink-0">
      <div className="px-4 py-5 border-b border-gray-100 dark:border-slate-700">
        <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
          <Anchor size={20} />
          <span className="font-bold text-sm leading-tight">Painel DBV</span>
        </div>
        <p className="text-xs text-gray-400 dark:text-slate-500 mt-1 leading-tight">{CLUBE.nome}</p>
      </div>

      <nav className="flex-1 px-2 py-3 overflow-y-auto">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm mb-0.5 transition-colors ${
                active
                  ? 'bg-green-50 text-green-700 font-semibold dark:bg-green-900/20 dark:text-green-400'
                  : 'text-gray-600 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-700'
              }`}
            >
              <Icon size={17} />
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="px-4 py-3 border-t border-gray-100 dark:border-slate-700 flex items-center justify-between">
        <span className="text-xs text-gray-400 dark:text-slate-500">{CLUBE.regiao}</span>
        <ThemeToggle />
      </div>
    </aside>
  )
}
