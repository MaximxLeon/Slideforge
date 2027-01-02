'use client'

import { useRef } from 'react'

import {
  useEditorElementActions,
  useEditorKeyboard,
  useEditorZoom
} from '../hooks'
import { useEditorStore } from '../store/editor-store'
import { EditorHeader } from './EditorHeader'
import { EditorLayersPanel } from './EditorLayersPanel'
import { EditorPropertiesPanel } from './EditorPropertiesPanel'
import { EditorSidebar } from './EditorSidebar'
import { EditorWorkspace } from './EditorWorkspace'

interface EditorShellProps {
  templateName?: string
}

export function EditorShell({
  templateName = 'Новый шаблон'
}: EditorShellProps) {
  // Store
  const document = useEditorStore(state => state.document)
  const activeSlideId = useEditorStore(state => state.activeSlideId)
  const selectedElementIds = useEditorStore(state => state.selectedElementIds)

  const activeTool = useEditorStore(state => state.activeTool)

  const selectElement = useEditorStore(state => state.selectElement)
  const updateElement = useEditorStore(state => state.updateElement)
  const addSlide = useEditorStore(state => state.addSlide)

  // Активный слайд
  const activeSlide = document.slides.find(slide => slide.id === activeSlideId)

  // Выбранный элемент
  const selectedElement =
    activeSlide?.elements.find(
      element => element.id === selectedElementIds[0]
    ) ?? null

  // Refs
  const workspaceRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Hooks
  const { zoom, isAutoFit, handleZoom, handleFit } = useEditorZoom(
    workspaceRef,
    activeSlide
  )

  const bringElementToFront = useEditorStore(state => state.bringElementToFront)

  const sendElementToBack = useEditorStore(state => state.sendElementToBack)

  const {
    handleCanvasClick,
    handleShapeDraw,
    handleImageDrop,
    handleToolChange,
    handleImageUpload
  } = useEditorElementActions(fileInputRef)

  useEditorKeyboard()

  return (
    <div className="flex h-full min-h-0 w-full flex-col overflow-hidden bg-background text-foreground">
      {/* Верхняя панель */}
      <EditorHeader templateName={templateName} />

      <main className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
        {/* Левая панель инструментов */}
        <EditorSidebar
          activeTool={activeTool}
          onToolChange={handleToolChange}
        />
        {/* Панель слоёв */}
        <EditorLayersPanel
          elements={activeSlide?.elements ?? []}
          selectedElementIds={selectedElementIds}
          onSelect={selectElement}
          onBringToFront={bringElementToFront}
          onSendToBack={sendElementToBack}
        />

        {/* Центральная рабочая область */}
        <div className="flex min-h-0 min-w-0 flex-1 overflow-hidden">
          <EditorWorkspace
            slide={activeSlide}
            slideCount={document.slides.length}
            zoom={zoom}
            isAutoFit={isAutoFit}
            activeTool={activeTool}
            selectedElementIds={selectedElementIds}
            workspaceRef={workspaceRef}
            onZoomChange={handleZoom}
            onFit={handleFit}
            onAddSlide={addSlide}
            onSelectElement={selectElement}
            onUpdateElement={updateElement}
            onCanvasClick={handleCanvasClick}
            onImageDrop={handleImageDrop}
            onShapeDraw={handleShapeDraw}
          />
        </div>

        {/* Правая панель свойств */}
        <EditorPropertiesPanel
          element={selectedElement}
          onUpdate={updateElement}
        />
      </main>

      {/* Загрузка изображений */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleImageUpload}
      />
    </div>
  )
}
