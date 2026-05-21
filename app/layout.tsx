import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Sidebar } from '@/components/Sidebar'

export const metadata: Metadata = {
  title: 'Painel DBV',
  description: 'Dashboard para Diretores de Clube de Desbravadores',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className="h-full">
      <body className="flex h-full overflow-hidden bg-gray-50 dark:bg-slate-900">
        <ThemeProvider>
          <Sidebar />
          <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-slate-900 p-6">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  )
}
