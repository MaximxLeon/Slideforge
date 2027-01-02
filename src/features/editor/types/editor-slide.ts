import type { EditorElement } from './editor-element'

export interface EditorSlide {
  id: string
  name: string

  width: number
  height: number

  background: string

  elements: EditorElement[]
}
