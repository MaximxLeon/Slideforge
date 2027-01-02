'use client'

import { Maximize, ZoomIn, ZoomOut } from 'lucide-react'

interface EditorWorkspaceToolbarProps {
  slideName: string
  slideWidth: number
  slideHeight: number
  zoom: number
  isAutoFit: boolean
  onZoomChange: (value: number) => void
  onFit: () => void
}

export function EditorWorkspaceToolbar({
  slideName,
  slideWidth,
  slideHeight,
  zoom,
  isAutoFit,
  onZoomChange,
  onFit
}: EditorWorkspaceToolbarProps) {
  return (
    <div className="z-10 flex h-12 shrink-0 items-center justify-between border-b border-border bg-surface px-4">
      <div className="flex min-w-0 items-center gap-2">
        <span className="truncate text-xs font-medium">{slideName}</span>

        <span className="rounded bg-surface-secondary px-2 py-1 text-[10px] text-muted-foreground">
          {slideWidth} × {slideHeight}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1">
        <button
          onClick={() => onZoomChange(zoom - 10)}
          className="rounded-md p-2 text-muted transition hover:bg-surface-hover hover:text-foreground"
          title="Уменьшить"
        >
          <ZoomOut size={15} />
        </button>

        <button
          onClick={() => onZoomChange(zoom + 10)}
          className="min-w-12 rounded-md px-2 py-1.5 text-xs font-medium transition hover:bg-surface-hover"
          title="Увеличить"
        >
          {zoom}%
        </button>

        <button
          onClick={() => onZoomChange(zoom + 10)}
          className="rounded-md p-2 text-muted transition hover:bg-surface-hover hover:text-foreground"
          title="Увеличить"
        >
          <ZoomIn size={15} />
        </button>

        <div className="mx-2 h-5 w-px bg-border" />

        <button
          onClick={onFit}
          className={`rounded-md p-2 transition hover:bg-surface-hover ${
            isAutoFit ? 'text-brand-light' : 'text-muted'
          }`}
          title="Вписать слайд в рабочую область"
        >
          <Maximize size={15} />
        </button>
      </div>
    </div>
  )
}
