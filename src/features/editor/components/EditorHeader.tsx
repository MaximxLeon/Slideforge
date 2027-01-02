'use client'

import { ArrowLeft, ChevronDown, Download, Eye, Save } from 'lucide-react'
import Link from 'next/link'

interface EditorHeaderProps {
  templateName: string
}

export function EditorHeader({ templateName }: EditorHeaderProps) {
  return (
    <header className="z-20 flex h-14 shrink-0 items-center justify-between border-b border-border bg-surface px-4">
      <div className="flex min-w-0 items-center gap-4">
        <Link
          href="/templates"
          className="flex shrink-0 items-center gap-2 text-sm text-muted transition hover:text-foreground"
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">Шаблоны</span>
        </Link>

        <div className="h-6 w-px bg-border" />

        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{templateName}</div>

          <div className="text-[11px] text-muted-foreground">
            Все изменения сохранены локально
          </div>
        </div>

        <button
          className="ml-1 rounded-md p-1.5 text-muted transition hover:bg-surface-hover hover:text-foreground"
          aria-label="Дополнительные действия"
        >
          <ChevronDown size={15} />
        </button>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button className="hidden items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs text-muted transition hover:bg-surface-hover hover:text-foreground sm:flex">
          <Eye size={14} />
          Предпросмотр
        </button>

        <button className="flex items-center gap-2 rounded-lg bg-brand px-3 py-2 text-xs font-medium text-white transition hover:bg-brand-hover">
          <Save size={14} />
          Сохранить
        </button>

        <button className="hidden items-center gap-2 rounded-lg bg-surface-secondary px-3 py-2 text-xs text-foreground transition hover:bg-surface-hover md:flex">
          <Download size={14} />
          Экспорт
        </button>
      </div>
    </header>
  )
}
