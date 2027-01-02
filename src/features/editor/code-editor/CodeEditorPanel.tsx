'use client'

import { useState } from 'react'

import { Check, Code2, RotateCcw } from 'lucide-react'

import type { EditorElement } from '../types/editor-element'
import { CodeEditor } from './CodeEditor'
import { parseElementCss } from './css-parser'

interface CodeEditorPanelProps {
  element: EditorElement | null
  onUpdate: (id: string, updates: Partial<EditorElement>) => void
}

function toKebabCase(property: string) {
  return property.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)
}

function stylesToCss(styles?: Record<string, string | number>) {
  if (!styles || Object.keys(styles).length === 0) {
    return ''
  }

  return Object.entries(styles)
    .map(([property, value]) => `${toKebabCase(property)}: ${value};`)
    .join('\n')
}

export function CodeEditorPanel({ element, onUpdate }: CodeEditorPanelProps) {
  if (!element) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
        <Code2
          size={32}
          className="text-muted-foreground"
        />

        <p className="text-sm font-medium">CSS-редактор</p>

        <p className="max-w-52 text-xs text-muted-foreground">
          Выбери объект на слайде, чтобы редактировать его стили.
        </p>
      </div>
    )
  }

  const editorKey = `${element.id}-${JSON.stringify(element.customStyles ?? {})}`

  return (
    <CodeEditorPanelContent
      key={editorKey}
      element={element}
      onUpdate={onUpdate}
    />
  )
}

interface CodeEditorPanelContentProps {
  element: EditorElement
  onUpdate: (id: string, updates: Partial<EditorElement>) => void
}

function CodeEditorPanelContent({
  element,
  onUpdate
}: CodeEditorPanelContentProps) {
  const [code, setCode] = useState(() => stylesToCss(element.customStyles))

  const [errors, setErrors] = useState<string[]>([])
  const [success, setSuccess] = useState(false)

  const handleApply = () => {
    const result = parseElementCss(code)

    setErrors(result.errors)
    setSuccess(false)

    if (result.errors.length > 0) return

    onUpdate(element.id, {
      customStyles: result.styles
    })

    setSuccess(true)
  }

  const handleReset = () => {
    setCode('')
    setErrors([])
    setSuccess(false)
  }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Code2
            size={16}
            className="text-muted-foreground"
          />
          <span className="text-sm font-medium">CSS-редактор</span>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition hover:bg-surface-hover hover:text-foreground"
        >
          <RotateCcw size={13} />
          Очистить
        </button>
      </div>

      <div className="shrink-0 border-b border-border px-4 py-3">
        <p className="text-xs text-muted-foreground">
          Объект:{' '}
          <span className="font-medium text-foreground">{element.type}</span>
        </p>

        <p className="mt-1 text-[11px] text-muted-foreground">
          Указывай CSS-свойства без селектора. Например: border-radius: 24px;
        </p>
      </div>

      <div className="relative min-h-75 min-w-0 flex-1 overflow-visible p-3">
        <CodeEditor
          value={code}
          onChange={value => {
            setCode(value)
            setErrors([])
            setSuccess(false)
          }}
        />
      </div>

      <div className="shrink-0 space-y-3 border-t border-border p-3">
        {errors.length > 0 && (
          <div className="space-y-1 rounded-md border border-destructive/30 bg-destructive/10 p-3">
            {errors.map((error, index) => (
              <p
                key={index}
                className="text-xs text-destructive"
              >
                {error}
              </p>
            ))}
          </div>
        )}

        {success && (
          <p className="flex items-center gap-2 text-xs text-success">
            <Check size={14} />
            CSS успешно применён
          </p>
        )}

        <button
          type="button"
          onClick={handleApply}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-hover"
        >
          <Check size={16} />
          Применить CSS
        </button>
      </div>
    </div>
  )
}
