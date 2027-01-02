'use client'

import type { EditorElement } from '../types/editor-element'
import { ElementGeneralProperties } from './properties/ElementGeneralProperties'
import { ImageProperties } from './properties/ImageProperties'
import { ShapeProperties } from './properties/ShapeProperties'
import { TextProperties } from './properties/TextProperties'

interface EditorPropertiesProps {
  element: EditorElement | null
  onUpdate: (id: string, updates: Partial<EditorElement>) => void
}

export function EditorProperties({ element, onUpdate }: EditorPropertiesProps) {
  if (!element) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-secondary text-muted">
          <span className="text-xl">↖</span>
        </div>

        <p className="text-sm font-medium">Нет выбранного элемента</p>

        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          Выбери объект на слайде, чтобы редактировать его свойства.
        </p>
      </div>
    )
  }

  const update = (updates: Partial<EditorElement>) => {
    onUpdate(element.id, updates)
  }

  return (
    <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
      {/* Тип элемента */}
      <div>
        <p className="mb-2 text-xs text-muted">Тип элемента</p>

        <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm">
          {element.type === 'text'
            ? 'Текст'
            : element.type === 'shape'
              ? 'Фигура'
              : 'Изображение'}
        </div>
      </div>

      {/* Общие настройки */}
      <ElementGeneralProperties
        element={element}
        onUpdate={update}
      />

      <div className="h-px bg-border" />

      {/* Настройки текста */}
      {element.type === 'text' && (
        <TextProperties
          element={element}
          onUpdate={updates => update(updates)}
        />
      )}

      {/* Настройки фигуры */}
      {element.type === 'shape' && (
        <ShapeProperties
          element={element}
          onUpdate={updates => update(updates)}
        />
      )}

      {/* Настройки изображения */}
      {element.type === 'image' && (
        <ImageProperties
          element={element}
          onUpdate={updates => update(updates)}
        />
      )}
    </div>
  )
}
