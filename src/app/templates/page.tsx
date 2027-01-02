import { LayoutGrid, Library, Plus, Sparkles } from 'lucide-react'
import Link from 'next/link'

import { TemplateCard } from '@/components/templates'
import { mockTemplates } from '@/mock/mock-templates'

export default function TemplatesPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-6 lg:p-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Мои шаблоны</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Создавайте и управляйте оформлением своих презентаций.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/templates/library"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-accent"
          >
            <Library className="size-4" />
            Библиотека
          </Link>

          <Link
            href="/templates/new"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Plus className="size-4" />
            Создать шаблон
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <LayoutGrid className="size-4" />
            Всего шаблонов
          </div>
          <p className="mt-2 text-2xl font-semibold">{mockTemplates.length}</p>
        </div>

        <div className="rounded-xl border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Sparkles className="size-4" />
            Избранное
          </div>
          <p className="mt-2 text-2xl font-semibold">
            {mockTemplates.filter(t => t.isFavorite).length}
          </p>
        </div>

        <div className="rounded-xl border bg-card p-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Library className="size-4" />
            Общая библиотека
          </div>
          <p className="mt-2 text-2xl font-semibold">120+</p>
        </div>
      </div>

      {/* Templates */}
      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Все шаблоны</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Ваши сохранённые варианты оформления
            </p>
          </div>

          <span className="text-sm text-muted-foreground">
            {mockTemplates.length} шаблонов
          </span>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {mockTemplates.map(template => (
            <TemplateCard
              key={template.id}
              template={template}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
