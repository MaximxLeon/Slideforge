'use client'

import type { CSSProperties, MouseEvent, Ref } from 'react'

import Image from 'next/image'

import { useGoogleFont } from '../hooks'
import type { EditorTool } from '../store/editor-store'
import type { EditorElement } from '../types/editor-element'

interface EditorElementViewProps {
  element: EditorElement
  selected: boolean
  isEditing: boolean
  textDraft: string
  activeTool: EditorTool
  elementRef?: Ref<HTMLDivElement>

  onSelect: (id: string) => void

  onDoubleClickText: (
    event: MouseEvent<HTMLDivElement>,
    id: string,
    content: string
  ) => void

  onTextChange: (value: string) => void
  onTextSave: (id: string) => void
  onTextCancel: () => void
}

export function EditorElementView({
  element,
  selected,
  isEditing,
  textDraft,
  activeTool,
  elementRef,
  onSelect,
  onDoubleClickText,
  onTextChange,
  onTextSave,
  onTextCancel
}: EditorElementViewProps) {
  useGoogleFont(element.type === 'text' ? element.fontFamily : '')

  // Пользовательские CSS-стили
  const customStyle = (element.customStyles ?? {}) as CSSProperties

  // Основная геометрия объекта остаётся под управлением редактора.
  const style: CSSProperties = {
    position: 'absolute',
    left: element.x,
    top: element.y,
    width: element.width,
    height: element.height,
    transform: `rotate(${element.rotation}deg)`,
    opacity: element.opacity,
    cursor: element.locked ? 'default' : 'move',
    boxSizing: 'border-box',
    outline: selected ? '2px solid #8b5cf6' : 'none',
    outlineOffset: 3
  }

  const textStyle: CSSProperties =
    element.type === 'text'
      ? {
          color: element.color,
          fontSize: `${element.fontSize}px`,
          fontFamily: `"${element.fontFamily}", sans-serif`,
          fontWeight: element.fontWeight,
          fontStyle: element.fontStyle,
          textDecoration: element.textDecoration,
          textAlign: element.textAlign,
          lineHeight: element.lineHeight,
          letterSpacing: `${element.letterSpacing}px`,
          whiteSpace: 'pre-wrap',
          overflowWrap: 'break-word',
          ...customStyle
        }
      : {}

  return (
    <div
      ref={elementRef}
      style={style}
      onClick={event => {
        if (isEditing) {
          event.stopPropagation()
          return
        }

        if (activeTool === 'select') {
          event.stopPropagation()
          onSelect(element.id)
        }
      }}
    >
      {element.type === 'text' && (
        <>
          {isEditing ? (
            <textarea
              autoFocus
              value={textDraft}
              onChange={event => onTextChange(event.target.value)}
              onBlur={() => onTextSave(element.id)}
              onClick={event => event.stopPropagation()}
              onKeyDown={event => {
                if (event.key === 'Escape') {
                  event.preventDefault()
                  onTextCancel()
                }

                event.stopPropagation()
              }}
              className="h-full w-full resize-none overflow-hidden border-0 bg-transparent p-0 outline-none"
              style={{
                ...textStyle,
                height: '100%',
                width: '100%'
              }}
            />
          ) : (
            <div
              className="h-full w-full"
              onDoubleClick={event =>
                onDoubleClickText(event, element.id, element.content)
              }
              style={textStyle}
            >
              {element.content}
            </div>
          )}
        </>
      )}

      {element.type === 'shape' && (
        <div
          className="h-full w-full"
          style={{
            backgroundColor:
              element.shape === 'line' ? element.stroke : element.fill,
            border:
              element.shape === 'line'
                ? 'none'
                : `${element.strokeWidth}px solid ${element.stroke}`,
            borderRadius: element.shape === 'circle' ? '50%' : 0,
            ...customStyle
          }}
        />
      )}

      {element.type === 'image' && (
        <Image
          src={element.src}
          alt={element.alt}
          width={element.width}
          height={element.height}
          unoptimized
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: element.objectFit,
            ...customStyle
          }}
        />
      )}
    </div>
  )
}
