export type EditorElementType = 'text' | 'shape' | 'image'

// Пользовательские CSS-свойства элемента.
// Например: borderRadius, boxShadow, filter, clipPath.
export type EditorCustomStyles = Record<string, string | number>

export interface BaseElement {
  id: string
  type: EditorElementType

  x: number
  y: number
  width: number
  height: number

  rotation: number
  opacity: number

  locked: boolean
  visible: boolean

  // Дополнительные CSS-стили пользователя
  customStyles?: EditorCustomStyles
}

export interface TextElement extends BaseElement {
  type: 'text'

  content: string

  fontSize: number
  fontFamily: string
  fontWeight: number

  color: string
  textAlign: 'left' | 'center' | 'right'

  lineHeight: number
  letterSpacing: number

  fontStyle: 'normal' | 'italic'
  textDecoration: 'none' | 'underline' | 'line-through'
}

export interface ShapeElement extends BaseElement {
  type: 'shape'

  shape: 'rectangle' | 'circle' | 'line'

  fill: string
  stroke: string
  strokeWidth: number
}

export interface ImageElement extends BaseElement {
  type: 'image'

  src: string
  alt: string

  objectFit: 'cover' | 'contain'
}

export type EditorElement = TextElement | ShapeElement | ImageElement
