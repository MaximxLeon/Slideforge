import { ArrowLeft, Sparkles } from 'lucide-react'
import Link from 'next/link'

import { TemplateCard } from '@/components/templates'
import { libraryTemplates } from '@/mock/mock-templates'

export default function TemplateLibraryPage() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 p-6 lg:p-10">
      <div className="space-y-4">
        <Link
          href="/templates"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Мои шаблоны
        </Link>

        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight">
              Библиотека шаблонов
            </h1>
            <Sparkles className="size-5 text-primary" />
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Выбирайте готовое оформление для своих презентаций.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
        {libraryTemplates.map(template => (
          <TemplateCard
            key={template.id}
            template={template}
            mode="library"
          />
        ))}
      </div>
    </div>
  )
}
