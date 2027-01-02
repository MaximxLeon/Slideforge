'use client'

import {
  type DragEvent,
  type MouseEvent,
  type PointerEvent,
  useRef,
  useState
} from 'react'

import type { EditorTool } from '../store/editor-store'
import type { EditorElement } from '../types/editor-element'
import { EditorElementView } from './EditorElementView'
import { ElementTransformer } from './ElementTransformer'
import { ShapeDrawingPreview } from './ShapeDrawingPreview'

interface EditorCanvasProps {
  width: number
  height: number
  background: string
  elements: EditorElement[]
  zoom: number
  selectedElementIds: string[]
  activeTool: EditorTool

  onSelectElement: (id: string) => void
  onUpdateElement: (id: string, updates: Partial<EditorElement>) => void
  onCanvasClick: (x: number, y: number) => void
  onImageDrop: (file: File, x: number, y: number) => void
  onShapeDraw: (x: number, y: number, width: number, height: number) => void
}

interface DrawingState {
  startX: number
  startY: number
  currentX: number
  currentY: number
}

type CanvasCoordinateEvent = {
  currentTarget: HTMLDivElement
  clientX: number
  clientY: number
}

export function EditorCanvas({
  width,
  height,
  background,
  elements,
  zoom,
  selectedElementIds,
  activeTool,
  onSelectElement,
  onUpdateElement,
  onCanvasClick,
  onImageDrop,
  onShapeDraw
}: EditorCanvasProps) {
  const scale = zoom / 100

  const [target, setTarget] = useState<HTMLElement | null>(null)
  const [editingElementId, setEditingElementId] = useState<string | null>(null)
  const [textDraft, setTextDraft] = useState('')
  const [drawing, setDrawing] = useState<DrawingState | null>(null)

  const suppressNextClick = useRef(false)

  const selectedId = selectedElementIds[0]

  const selectedElement =
    elements.find(element => element.id === selectedId) ?? null

  // Координаты относительно исходного размера слайда
  const getCanvasCoordinates = (event: CanvasCoordinateEvent) => {
    const rect = event.currentTarget.getBoundingClientRect()

    return {
      x: Math.max(0, Math.min((event.clientX - rect.left) / scale, width)),
      y: Math.max(0, Math.min((event.clientY - rect.top) / scale, height))
    }
  }

  // Клик по холсту
  const handleCanvasClick = (event: MouseEvent<HTMLDivElement>) => {
    if (suppressNextClick.current) {
      suppressNextClick.current = false
      return
    }

    // Эти инструменты не создают элементы обычным кликом.
    if (activeTool === 'shape' || activeTool === 'image') return

    const { x, y } = getCanvasCoordinates(event)

    onCanvasClick(x, y)
  }

  // Начало рисования фигуры
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (activeTool !== 'shape' || event.button !== 0) return

    event.preventDefault()

    const { x, y } = getCanvasCoordinates(event)

    event.currentTarget.setPointerCapture(event.pointerId)

    setDrawing({
      startX: x,
      startY: y,
      currentX: x,
      currentY: y
    })
  }

  // Изменение контура фигуры
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drawing) return

    const { x, y } = getCanvasCoordinates(event)

    setDrawing(current =>
      current
        ? {
            ...current,
            currentX: x,
            currentY: y
          }
        : null
    )
  }

  // Завершение рисования
  const handlePointerUp = () => {
    if (!drawing) return

    const x = Math.min(drawing.startX, drawing.currentX)
    const y = Math.min(drawing.startY, drawing.currentY)

    const shapeWidth = Math.abs(drawing.currentX - drawing.startX)
    const shapeHeight = Math.abs(drawing.currentY - drawing.startY)

    suppressNextClick.current = true

    if (shapeWidth >= 5 && shapeHeight >= 5) {
      onShapeDraw(x, y, shapeWidth, shapeHeight)
    }

    setDrawing(null)
  }

  // Отмена рисования
  const handlePointerCancel = () => {
    setDrawing(null)
  }

  // Drag & Drop изображений
  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'copy'
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()

    const imageFile = Array.from(event.dataTransfer.files).find(file =>
      file.type.startsWith('image/')
    )

    if (!imageFile) return

    const { x, y } = getCanvasCoordinates(event)

    onImageDrop(imageFile, x, y)
  }

  // Редактирование текста
  const handleTextDoubleClick = (
    event: MouseEvent<HTMLDivElement>,
    elementId: string,
    content: string
  ) => {
    event.stopPropagation()

    setEditingElementId(elementId)
    setTextDraft(content)
    onSelectElement(elementId)
  }

  // Сохранение текста
  const handleTextSave = (elementId: string) => {
    if (editingElementId !== elementId) return

    const element = elements.find(item => item.id === elementId)

    if (element?.type === 'text') {
      onUpdateElement(elementId, {
        content: textDraft
      })
    }

    setEditingElementId(null)
  }

  return (
    <div
      className="relative shrink-0 overflow-hidden"
      style={{
        width: width * scale,
        height: height * scale,
        backgroundColor: background,
        boxShadow: '0 20px 70px rgba(0,0,0,0.5)',
        touchAction: activeTool === 'shape' ? 'none' : 'auto'
      }}
      onClick={handleCanvasClick}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          width,
          height,
          transform: `scale(${scale})`
        }}
      >
        {elements
          .filter(element => element.visible)
          .map(element => (
            <EditorElementView
              key={element.id}
              element={element}
              selected={element.id === selectedId}
              isEditing={editingElementId === element.id}
              textDraft={textDraft}
              activeTool={activeTool}
              elementRef={element.id === selectedId ? setTarget : undefined}
              onSelect={onSelectElement}
              onDoubleClickText={handleTextDoubleClick}
              onTextChange={setTextDraft}
              onTextSave={handleTextSave}
              onTextCancel={() => setEditingElementId(null)}
            />
          ))}

        {drawing && (
          <ShapeDrawingPreview
            startX={drawing.startX}
            startY={drawing.startY}
            currentX={drawing.currentX}
            currentY={drawing.currentY}
          />
        )}
      </div>

      <ElementTransformer
        target={target}
        zoom={zoom}
        element={selectedElement}
        onUpdateElement={onUpdateElement}
      />
    </div>
  )
}
