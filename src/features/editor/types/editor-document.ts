import type { EditorSlide } from './editor-slide'

export interface EditorDocument {
  id: string
  name: string

  width: number
  height: number

  slides: EditorSlide[]

  createdAt: string
  updatedAt: string
}
