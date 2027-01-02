'use client'

import {
  Image as ImageIcon,
  MousePointer2,
  Settings2,
  Shapes,
  Type
} from 'lucide-react'

import type { EditorTool } from '../store/editor-store'

interface EditorSidebarProps {
  activeTool: EditorTool
  onToolChange: (tool: EditorTool) => void
}

const tools = [
  {
    id: 'select',
    label: 'Выделение',
    icon: MousePointer2,
    shortcut: 'V'
  },
  {
    id: 'text',
    label: 'Текст',
    icon: Type,
    shortcut: 'T'
  },
  {
    id: 'shape',
    label: 'Фигуры',
    icon: Shapes,
    shortcut: 'S'
  },
  {
    id: 'image',
    label: 'Изображения',
    icon: ImageIcon,
    shortcut: 'I'
  }
] satisfies {
  id: EditorTool
  label: string
  icon: typeof MousePointer2
  shortcut: string
}[]

export function EditorSidebar({
  activeTool,
  onToolChange
}: EditorSidebarProps) {
  return (
    <aside className="z-10 flex w-55 shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="flex h-12 items-center border-b border-border px-4">
        <span className="text-xs font-semibold tracking-wide">ИНСТРУМЕНТЫ</span>
      </div>

      <div className="space-y-1 p-3">
        {tools.map(tool => {
          const Icon = tool.icon
          const isActive = activeTool === tool.id

          return (
            <button
              key={tool.id}
              onClick={() => onToolChange(tool.id)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition ${
                isActive
                  ? 'bg-brand/15 text-brand-light'
                  : 'text-muted hover:bg-sidebar-accent hover:text-foreground'
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon size={17} />
                {tool.label}
              </span>

              <span className="text-[10px] text-muted-foreground">
                {tool.shortcut}
              </span>
            </button>
          )
        })}
      </div>

      <div className="mx-3 my-2 border-t border-border" />

      <div className="px-4 py-2">
        <span className="text-[10px] font-semibold tracking-wider text-muted-foreground">
          ДОБАВЛЕНИЕ
        </span>
      </div>

      <div className="space-y-1 px-3">
        <button
          onClick={() => onToolChange('text')}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-sidebar-accent hover:text-foreground"
        >
          <Type size={16} />
          Добавить текст
        </button>

        <button
          onClick={() => onToolChange('shape')}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-sidebar-accent hover:text-foreground"
        >
          <Shapes size={16} />
          Добавить фигуру
        </button>

        <button
          onClick={() => onToolChange('image')}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-sidebar-accent hover:text-foreground"
        >
          <ImageIcon size={16} />
          Добавить изображение
        </button>
      </div>

      <div className="mt-auto border-t border-border p-3">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-sidebar-accent hover:text-foreground">
          <Settings2 size={16} />
          Настройки
        </button>
      </div>
    </aside>
  )
}
