import { create } from 'zustand'

import {
  DEFAULT_SLIDE_BACKGROUND,
  DEFAULT_SLIDE_HEIGHT,
  DEFAULT_SLIDE_WIDTH
} from '../lib/editor-constants'
import type { EditorDocument } from '../types/editor-document'
import type { EditorElement } from '../types/editor-element'
import type { EditorSlide } from '../types/editor-slide'

export type EditorTool = 'select' | 'text' | 'shape' | 'image'

interface EditorState {
  document: EditorDocument

  activeSlideId: string
  selectedElementIds: string[]

  activeTool: EditorTool
  zoom: number

  // Slides
  setActiveSlide: (id: string) => void
  addSlide: () => void
  duplicateSlide: (id: string) => void
  deleteSlide: (id: string) => void
  renameSlide: (id: string, name: string) => void

  // Elements
  addElement: (element: EditorElement, slideId?: string) => void
  updateElement: (id: string, updates: Partial<EditorElement>) => void
  removeElement: (id: string) => void
  duplicateElement: (id: string) => void
  bringElementToFront: (id: string) => void
  sendElementToBack: (id: string) => void

  // Selection
  selectElement: (id: string | null) => void
  toggleElementSelection: (id: string) => void
  clearSelection: () => void

  // Editor settings
  setActiveTool: (tool: EditorTool) => void
  setZoom: (zoom: number) => void

  // Document
  setDocument: (document: EditorDocument) => void
}

function createId() {
  return crypto.randomUUID()
}

function createDefaultSlide(name = 'Слайд 1'): EditorSlide {
  return {
    id: createId(),
    name,
    width: DEFAULT_SLIDE_WIDTH,
    height: DEFAULT_SLIDE_HEIGHT,
    background: DEFAULT_SLIDE_BACKGROUND,
    elements: []
  }
}

function createDefaultDocument(): EditorDocument {
  const now = new Date().toISOString()
  const slide = createDefaultSlide()

  return {
    id: createId(),
    name: 'Новый шаблон',
    width: DEFAULT_SLIDE_WIDTH,
    height: DEFAULT_SLIDE_HEIGHT,
    slides: [slide],
    createdAt: now,
    updatedAt: now
  }
}

function updateDocument(
  document: EditorDocument,
  slides: EditorSlide[]
): EditorDocument {
  return {
    ...document,
    slides,
    updatedAt: new Date().toISOString()
  }
}

export const useEditorStore = create<EditorState>((set, get) => {
  const initialDocument = createDefaultDocument()

  return {
    document: initialDocument,

    // Автоматически выбираем первый слайд
    activeSlideId: initialDocument.slides[0].id,
    selectedElementIds: [],

    activeTool: 'select',
    zoom: 100,

    // SLIDES

    setActiveSlide: id => {
      const slideExists = get().document.slides.some(slide => slide.id === id)

      if (!slideExists) return

      set({
        activeSlideId: id,
        selectedElementIds: [],
        activeTool: 'select'
      })
    },

    addSlide: () => {
      const { document } = get()

      const slide = createDefaultSlide(`Слайд ${document.slides.length + 1}`)

      set({
        document: updateDocument(document, [...document.slides, slide]),
        activeSlideId: slide.id,
        selectedElementIds: []
      })
    },

    duplicateSlide: id => {
      const { document } = get()

      const source = document.slides.find(slide => slide.id === id)

      if (!source) return

      const duplicated: EditorSlide = {
        ...source,
        id: createId(),
        name: `${source.name} (копия)`,
        elements: source.elements.map(element => ({
          ...element,
          id: createId()
        }))
      }

      const index = document.slides.findIndex(slide => slide.id === id)

      const slides = [...document.slides]
      slides.splice(index + 1, 0, duplicated)

      set({
        document: updateDocument(document, slides),
        activeSlideId: duplicated.id,
        selectedElementIds: []
      })
    },

    deleteSlide: id => {
      const { document, activeSlideId } = get()

      if (document.slides.length <= 1) return

      const slides = document.slides.filter(slide => slide.id !== id)

      const nextActiveId = activeSlideId === id ? slides[0].id : activeSlideId

      set({
        document: updateDocument(document, slides),
        activeSlideId: nextActiveId,
        selectedElementIds: []
      })
    },

    renameSlide: (id, name) => {
      const { document } = get()

      const slides = document.slides.map(slide =>
        slide.id === id ? { ...slide, name } : slide
      )

      set({
        document: updateDocument(document, slides)
      })
    },

    // ELEMENTS

    addElement: (element, slideId) => {
      const { document, activeSlideId } = get()
      const targetSlideId = slideId ?? activeSlideId

      const slides = document.slides.map(slide =>
        slide.id === targetSlideId
          ? {
              ...slide,
              elements: [...slide.elements, element]
            }
          : slide
      )

      set({
        document: updateDocument(document, slides),
        selectedElementIds: [element.id]
      })
    },

    updateElement: (id, updates) => {
      const { document } = get()

      const slides = document.slides.map(slide => ({
        ...slide,
        elements: slide.elements.map(element =>
          element.id === id
            ? ({ ...element, ...updates } as EditorElement)
            : element
        )
      }))

      set({
        document: updateDocument(document, slides)
      })
    },

    removeElement: id => {
      const { document, selectedElementIds } = get()

      const slides = document.slides.map(slide => ({
        ...slide,
        elements: slide.elements.filter(element => element.id !== id)
      }))

      set({
        document: updateDocument(document, slides),
        selectedElementIds: selectedElementIds.filter(
          selectedId => selectedId !== id
        )
      })
    },

    duplicateElement: id => {
      const { document, activeSlideId } = get()

      const slide = document.slides.find(item => item.id === activeSlideId)

      const source = slide?.elements.find(element => element.id === id)

      if (!source) return

      const duplicated: EditorElement = {
        ...source,
        id: createId(),
        x: source.x + 30,
        y: source.y + 30
      }

      get().addElement(duplicated, activeSlideId)
    },

    bringElementToFront: id => {
      const state = get()

      set({
        document: {
          ...state.document,
          updatedAt: new Date().toISOString(),
          slides: state.document.slides.map(slide => {
            if (slide.id !== state.activeSlideId) return slide

            const index = slide.elements.findIndex(element => element.id === id)

            if (index === -1 || index === slide.elements.length - 1) {
              return slide
            }

            const elements = [...slide.elements]
            const [element] = elements.splice(index, 1)

            elements.push(element)

            return { ...slide, elements }
          })
        }
      })
    },

    sendElementToBack: id => {
      const state = get()

      set({
        document: {
          ...state.document,
          updatedAt: new Date().toISOString(),
          slides: state.document.slides.map(slide => {
            if (slide.id !== state.activeSlideId) return slide

            const index = slide.elements.findIndex(element => element.id === id)

            if (index <= 0) return slide

            const elements = [...slide.elements]
            const [element] = elements.splice(index, 1)

            elements.unshift(element)

            return { ...slide, elements }
          })
        }
      })
    },

    // SELECTION

    selectElement: id => {
      set({
        selectedElementIds: id ? [id] : []
      })
    },

    toggleElementSelection: id => {
      const { selectedElementIds } = get()

      const isSelected = selectedElementIds.includes(id)

      set({
        selectedElementIds: isSelected
          ? selectedElementIds.filter(selectedId => selectedId !== id)
          : [...selectedElementIds, id]
      })
    },

    clearSelection: () => {
      set({ selectedElementIds: [] })
    },

    // EDITOR SETTINGS

    setActiveTool: tool => {
      set({
        activeTool: tool,
        selectedElementIds: []
      })
    },

    setZoom: zoom => {
      set({
        zoom: Math.min(200, Math.max(25, zoom))
      })
    },

    // DOCUMENT

    setDocument: document => {
      set({
        document,
        activeSlideId: document.slides[0]?.id ?? '',
        selectedElementIds: [],
        activeTool: 'select',
        zoom: 100
      })
    }
  }
})
