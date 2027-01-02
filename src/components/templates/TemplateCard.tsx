import { Copy, MoreHorizontal, Presentation, Star } from 'lucide-react'
import Link from 'next/link'

import type { SlideTemplate } from '@/mock/mock-templates'

type TemplateCardProps = {
  template: SlideTemplate
  mode?: 'personal' | 'library'
}

export function TemplateCard({
  template,
  mode = 'personal'
}: TemplateCardProps) {
  return (
    <div className="group min-w-0">
      <Link
        href={`/templates/${template.id}`}
        className="block"
      >
        <div
          className={`relative aspect-video overflow-hidden rounded-xl border bg-linear-to-br ${template.gradient} p-5 transition-all duration-200 group-hover:-translate-y-1 group-hover:shadow-xl`}
        >
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-start justify-between">
              <div
                className="h-1 w-12 rounded-full"
                style={{ backgroundColor: template.accent }}
              />
              <Presentation
                className="size-5 opacity-50"
                style={{ color: template.accent }}
              />
            </div>

            <div className="space-y-2">
              <div
                className="max-w-[85%] text-xl font-bold tracking-tight sm:text-2xl"
                style={{ color: template.accent }}
              >
                {template.name}
              </div>

              <div
                className="h-1 w-16 rounded-full opacity-50"
                style={{ backgroundColor: template.accent }}
              />
              <div
                className="h-1 w-24 rounded-full opacity-30"
                style={{ backgroundColor: template.accent }}
              />
            </div>

            <div
              className="flex items-center justify-between text-[10px] font-medium uppercase tracking-widest opacity-60"
              style={{ color: template.accent }}
            >
              <span>SLIDEFORGE</span>
              <span>{template.slidesCount} SLIDES</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Link
              href={`/templates/${template.id}`}
              className="truncate text-sm font-semibold hover:text-primary"
            >
              {template.name}
            </Link>

            {template.isFavorite && (
              <Star className="size-3.5 shrink-0 fill-amber-400 text-amber-400" />
            )}
          </div>

          <p className="mt-1 truncate text-xs text-muted-foreground">
            {template.description}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            {mode === 'personal'
              ? `Изменён: ${template.updatedAt}`
              : template.category}
          </p>
        </div>

        {mode === 'library' ? (
          <Link
            href={`/templates/${template.id}?import=true`}
            title="Использовать шаблон"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors hover:bg-accent"
          >
            <Copy className="size-4" />
          </Link>
        ) : (
          <button
            type="button"
            title="Дополнительные действия"
            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground opacity-0 transition-all hover:bg-accent group-hover:opacity-100"
          >
            <MoreHorizontal className="size-4" />
          </button>
        )}
      </div>
    </div>
  )
}
