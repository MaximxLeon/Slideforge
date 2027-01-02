'use client'

import { Layers3, Plus } from 'lucide-react'

interface EditorEmptyStateProps {
  onAddSlide: () => void
}

export function EditorEmptyState({ onAddSlide }: EditorEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-secondary text-muted">
        <Layers3 size={24} />
      </div>

      <p className="text-sm text-muted">Создай слайд, чтобы начать работу</p>

      <button
        onClick={onAddSlide}
        className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2 text-xs font-medium text-white transition hover:bg-brand-hover"
      >
        <Plus size={14} />
        Добавить слайд
      </button>
    </div>
  )
}
