'use client'

import Moveable from 'react-moveable'

import type { EditorElement } from '../types/editor-element'

interface ElementTransformerProps {
  target: HTMLElement | null
  zoom: number
  element: EditorElement | null
  onUpdateElement: (id: string, updates: Partial<EditorElement>) => void
}

export function ElementTransformer({
  target,
  zoom,
  element,
  onUpdateElement
}: ElementTransformerProps) {
  if (!target || !element || element.locked) {
    return null
  }

  return (
    <Moveable
      target={target}
      draggable
      resizable
      rotatable
      keepRatio={false}
      origin={false}
      zoom={zoom / 100}
      onDrag={({ target, left, top }) => {
        target.style.left = `${left}px`
        target.style.top = `${top}px`
      }}
      onDragEnd={({ target }) => {
        onUpdateElement(element.id, {
          x: Number.parseFloat(target.style.left) || 0,
          y: Number.parseFloat(target.style.top) || 0
        })
      }}
      onResize={({ target, width, height, drag }) => {
        target.style.width = `${width}px`
        target.style.height = `${height}px`
        target.style.left = `${drag.left}px`
        target.style.top = `${drag.top}px`
      }}
      onResizeEnd={({ target }) => {
        onUpdateElement(element.id, {
          x: Number.parseFloat(target.style.left) || 0,
          y: Number.parseFloat(target.style.top) || 0,
          width: Number.parseFloat(target.style.width) || 0,
          height: Number.parseFloat(target.style.height) || 0
        })
      }}
      onRotate={({ target, transform }) => {
        target.style.transform = transform
      }}
      onRotateEnd={({ lastEvent }) => {
        if (!lastEvent) return

        onUpdateElement(element.id, {
          rotation: lastEvent.rotate
        })
      }}
    />
  )
}
