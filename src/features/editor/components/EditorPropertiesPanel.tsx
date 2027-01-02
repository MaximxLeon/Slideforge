'use client'

import { useState } from 'react'

import { Code2, Settings2 } from 'lucide-react'

import { CodeEditorPanel } from '../code-editor/CodeEditorPanel'
import type { EditorElement } from '../types/editor-element'
import { EditorProperties } from './EditorProperties'

type EditorPanelTab = 'properties' | 'code'

interface EditorPropertiesPanelProps {
  element: EditorElement | null
  onUpdate: (id: string, updates: Partial<EditorElement>) => void
}

export function EditorPropertiesPanel({
  element,
  onUpdate
}: EditorPropertiesPanelProps) {
  const [activeTab, setActiveTab] = useState<EditorPanelTab>('properties')

  return (
    <aside className="hidden h-full max-h-full min-h-0 w-80 shrink-0 flex-col overflow-hidden border-l border-border bg-surface lg:flex">
      {/* Переключатель вкладок */}
      <div className="flex h-12 shrink-0 items-center border-b border-border px-2">
        <button
          type="button"
          onClick={() => setActiveTab('properties')}
          className={`flex h-9 flex-1 items-center justify-center gap-2 rounded-md text-xs font-medium transition ${
            activeTab === 'properties'
              ? 'bg-surface-hover text-foreground'
              : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground'
          }`}
        >
          <Settings2 size={15} />
          Свойства
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('code')}
          className={`flex h-9 flex-1 items-center justify-center gap-2 rounded-md text-xs font-medium transition ${
            activeTab === 'code'
              ? 'bg-surface-hover text-foreground'
              : 'text-muted-foreground hover:bg-surface-hover hover:text-foreground'
          }`}
        >
          <Code2 size={15} />
          CSS-код
        </button>
      </div>

      {/* Содержимое вкладок */}
      <div className="min-h-0 min-w-0 flex-1 overflow-hidden">
        {activeTab === 'properties' ? (
          <div className="h-full overflow-x-hidden overflow-y-auto overscroll-contain">
            <EditorProperties
              element={element}
              onUpdate={onUpdate}
            />
          </div>
        ) : (
          <CodeEditorPanel
            element={element}
            onUpdate={onUpdate}
          />
        )}
      </div>
    </aside>
  )
}
