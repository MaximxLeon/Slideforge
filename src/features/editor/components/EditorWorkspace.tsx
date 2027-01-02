'use client'

import type { RefObject } from 'react'

import { EditorCanvas } from '../canvas/EditorCanvas'
import type { EditorTool } from '../store/editor-store'
import type { EditorElement } from '../types/editor-element'
import type { EditorSlide } from '../types/editor-slide'
import { EditorEmptyState } from './EditorEmptyState'
import { EditorStatusBar } from './EditorStatusBar'
import { EditorWorkspaceToolbar } from './EditorWorkspaceToolbar'

interface EditorWorkspaceProps {
  slide?: EditorSlide
  slideCount: number
  zoom: number
  isAutoFit: boolean
  activeTool: EditorTool
  selectedElementIds: string[]
  workspaceRef: RefObject<HTMLDivElement | null>

  onZoomChange: (value: number) => void
  onFit: () => void
  onAddSlide: () => void
  onSelectElement: (id: string) => void
  onUpdateElement: (id: string, updates: Partial<EditorElement>) => void
  onCanvasClick: (x: number, y: number) => void
  onImageDrop: (file: File, x: number, y: number) => void
  onShapeDraw: (x: number, y: number, width: number, height: number) => void
}

export function EditorWorkspace({
  slide,
  slideCount,
  zoom,
  isAutoFit,
  activeTool,
  selectedElementIds,
  workspaceRef,
  onZoomChange,
  onFit,
  onAddSlide,
  onSelectElement,
  onUpdateElement,
  onCanvasClick,
  onImageDrop,
  onShapeDraw
}: EditorWorkspaceProps) {
  return (
    <section className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background">
      {/* Панель управления холстом */}
      <EditorWorkspaceToolbar
        slideName={slide?.name ?? 'Нет активного слайда'}
        slideWidth={slide?.width ?? 0}
        slideHeight={slide?.height ?? 0}
        zoom={zoom}
        isAutoFit={isAutoFit}
        onZoomChange={onZoomChange}
        onFit={onFit}
      />

      {/* Рабочая область с независимой прокруткой */}
      <div
        ref={workspaceRef}
        className="relative min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain bg-[#090910] p-10"
      >
        <div className="flex h-max min-h-full w-max min-w-full items-center justify-center">
          {slide ? (
            <EditorCanvas
              width={slide.width}
              height={slide.height}
              background={slide.background}
              elements={slide.elements}
              zoom={zoom}
              selectedElementIds={selectedElementIds}
              activeTool={activeTool}
              onSelectElement={onSelectElement}
              onUpdateElement={onUpdateElement}
              onCanvasClick={onCanvasClick}
              onImageDrop={onImageDrop}
              onShapeDraw={onShapeDraw}
            />
          ) : (
            <EditorEmptyState onAddSlide={onAddSlide} />
          )}
        </div>
      </div>

      {/* Нижняя строка состояния */}
      <EditorStatusBar
        slideCount={slideCount}
        slideWidth={slide?.width ?? 0}
        slideHeight={slide?.height ?? 0}
      />
    </section>
  )
}
