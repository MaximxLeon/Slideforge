import './globals.css'

import { Suspense } from 'react'

import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'

import { MobileHeader, Sidebar } from '@/components/sidebar'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin', 'cyrillic']
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
})

export const metadata: Metadata = {
  title: 'SlideForge - AI Presentation Studio',
  description: 'Создавайте уникальные презентации с помощью ИИ или вручную.',
  icons: {
    icon: '/icon.svg'
  }
}

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ru"
      data-scroll-behavior="smooth"
      className={`${geist.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex h-full overflow-hidden bg-background font-sans text-foreground antialiased">
        <SidebarProvider className="flex h-full min-h-0 w-full overflow-hidden">
          <Suspense fallback={null}>
            <Sidebar />
          </Suspense>

          <SidebarInset className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
            {/* Мобильная шапка */}
            <div className="shrink-0">
              <MobileHeader />
            </div>

            {/* Основное содержимое */}
            <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
              {children}
            </div>
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  )
}
