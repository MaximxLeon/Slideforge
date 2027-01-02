'use client'

import type { ChangeEvent, RefObject } from 'react'

import { DEFAULT_ELEMENT } from '../lib/editor-constants'
import type { EditorTool } from '../store/editor-store'
import { useEditorStore } from '../store/editor-store'
import type {
  ImageElement,
  ShapeElement,
  TextElement
} from '../types/editor-element'

export function useEditorElementActions(
  fileInputRef: RefObject<HTMLInputElement | null>
) {
  const activeTool = useEditorStore(state => state.activeTool)

  const addElement = useEditorStore(state => state.addElement)
  const selectElement = useEditorStore(state => state.selectElement)
  const clearSelection = useEditorStore(state => state.clearSelection)
  const setActiveTool = useEditorStore(state => state.setActiveTool)

  const addText = (x: number, y: number) => {
    const element: TextElement = {
      id: crypto.randomUUID(),
      type: 'text',
      x,
      y,
      width: 500,
      height: 100,
      ...DEFAULT_ELEMENT,
      content: 'Новый текст',
      fontSize: 48,
      fontFamily: 'Arial',
      fontWeight: 600,
      color: '#171717',
      textAlign: 'left',
      lineHeight: 1.2,
      letterSpacing: 0,
      fontStyle: 'normal',
      textDecoration: 'none'
    }

    addElement(element)
    selectElement(element.id)
    setActiveTool('select')
  }

  const addShape = (x: number, y: number, width: number, height: number) => {
    const element: ShapeElement = {
      id: crypto.randomUUID(),
      type: 'shape',
      x,
      y,
      width,
      height,
      ...DEFAULT_ELEMENT,
      shape: 'rectangle',
      fill: '#8b5cf6',
      stroke: '#8b5cf6',
      strokeWidth: 0
    }

    addElement(element)
    selectElement(element.id)
    setActiveTool('select')
  }

  const createImageElement = (file: File, x: number, y: number) => {
    if (!file.type.startsWith('image/')) return

    const reader = new FileReader()

    reader.onload = () => {
      if (typeof reader.result !== 'string') return

      const image = new window.Image()

      image.onload = () => {
        const maxWidth = 600
        const maxHeight = 450

        const ratio = Math.min(
          maxWidth / image.naturalWidth,
          maxHeight / image.naturalHeight,
          1
        )

        const element: ImageElement = {
          id: crypto.randomUUID(),
          type: 'image',
          x,
          y,
          width: Math.round(image.naturalWidth * ratio),
          height: Math.round(image.naturalHeight * ratio),
          ...DEFAULT_ELEMENT,
          src: reader.result as string,
          alt: file.name,
          objectFit: 'contain'
        }

        addElement(element)
        selectElement(element.id)
        setActiveTool('select')
      }

      image.onerror = () => {
        console.error('Не удалось загрузить изображение')
      }

      image.src = reader.result
    }

    reader.onerror = () => {
      console.error('Не удалось прочитать файл')
    }

    reader.readAsDataURL(file)
  }

  const handleCanvasClick = (x: number, y: number) => {
    if (activeTool === 'text') {
      addText(x, y)
      return
    }

    clearSelection()
  }

  const handleShapeDraw = (
    x: number,
    y: number,
    width: number,
    height: number
  ) => {
    addShape(x, y, width, height)
  }

  const handleImageDrop = (file: File, x: number, y: number) => {
    createImageElement(file, x, y)
  }

  const handleToolChange = (tool: EditorTool) => {
    setActiveTool(tool)

    if (tool === 'image') {
      fileInputRef.current?.click()
    }
  }

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    if (!file) return

    createImageElement(file, 250, 180)

    event.target.value = ''
  }

  return {
    handleCanvasClick,
    handleShapeDraw,
    handleImageDrop,
    handleToolChange,
    handleImageUpload
  }
}
