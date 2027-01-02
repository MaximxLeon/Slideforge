'use client'

import {
  ArrowDownToLine,
  ArrowUpToLine,
  Circle,
  Image as ImageIcon,
  Layers3,
  Lock,
  Square,
  Type
} from 'lucide-react'

import type { EditorElement } from '../types/editor-element'

interface EditorLayersPanelProps {
  elements: EditorElement[]
  selectedElementIds: string[]
  onSelect: (id: string) => void
  onBringToFront: (id: string) => void
  onSendToBack: (id: string) => void
}

function getElementName(element: EditorElement) {
  if (element.type === 'text') {
    return element.content.trim().split('\n')[0] || 'Пустой текст'
  }

  if (element.type === 'image') {
    return element.alt || 'Изображение'
  }

  if (element.shape === 'rectangle') return 'Прямоугольник'
  if (element.shape === 'circle') return 'Круг'

  return 'Линия'
}

function ElementIcon({ element }: { element: EditorElement }) {
  if (element.type === 'text') {
    return <Type size={15} />
  }

  if (element.type === 'image') {
    return <ImageIcon size={15} />
  }

  if (element.shape === 'circle') {
    return <Circle size={15} />
  }

  return <Square size={15} />
}

export function EditorLayersPanel({
  elements,
  selectedElementIds,
  onSelect,
  onBringToFront,
  onSendToBack
}: EditorLayersPanelProps) {
  const selectedId = selectedElementIds[0]

  return (
    <aside className="flex h-full min-h-0 w-60 shrink-0 flex-col overflow-hidden border-r border-border bg-surface">
      {/* Заголовок */}
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-4">
        <Layers3
          size={16}
          className="text-muted"
        />

        <h2 className="text-sm font-medium">Слои</h2>

        <span className="ml-auto text-xs text-muted">{elements.length}</span>
      </div>

      {/* Список объектов */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-2">
        {elements.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-muted">
            <Layers3 size={24} />

            <p className="text-xs">Нет объектов</p>
          </div>
        ) : (
          <div className="space-y-1">
            {[...elements].reverse().map(element => {
              const selected = selectedId === element.id

              return (
                <button
                  key={element.id}
                  type="button"
                  onClick={() => onSelect(element.id)}
                  className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left transition ${
                    selected
                      ? 'bg-brand/15 text-brand'
                      : 'text-foreground hover:bg-surface-hover'
                  }`}
                >
                  <span className="shrink-0">
                    <ElementIcon element={element} />
                  </span>

                  <span className="min-w-0 flex-1 truncate text-xs">
                    {getElementName(element)}
                  </span>

                  {element.locked && (
                    <Lock
                      size={13}
                      className="shrink-0 text-muted"
                    />
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Управление порядком */}
      <div className="shrink-0 border-t border-border p-3">
        <p className="mb-2 text-xs font-medium text-muted">Порядок слоёв</p>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            disabled={!selectedId}
            onClick={() => selectedId && onBringToFront(selectedId)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-2 py-2 text-xs transition hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUpToLine size={14} />
            Вперёд
          </button>

          <button
            type="button"
            disabled={!selectedId}
            onClick={() => selectedId && onSendToBack(selectedId)}
            className="flex items-center justify-center gap-1.5 rounded-lg border border-border px-2 py-2 text-xs transition hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowDownToLine size={14} />
            Назад
          </button>
        </div>
      </div>
    </aside>
  )
}
