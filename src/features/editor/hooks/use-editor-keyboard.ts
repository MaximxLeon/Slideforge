'use client'

import { useEffect } from 'react'

import { useEditorStore } from '../store/editor-store'

export function useEditorKeyboard() {
  const selectedElementIds = useEditorStore(state => state.selectedElementIds)

  const removeElement = useEditorStore(state => state.removeElement)
  const clearSelection = useEditorStore(state => state.clearSelection)
  const setActiveTool = useEditorStore(state => state.setActiveTool)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null

      if (
        target?.isContentEditable ||
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA'
      ) {
        return
      }

      if (
        (event.key === 'Delete' || event.key === 'Backspace') &&
        selectedElementIds.length > 0
      ) {
        event.preventDefault()

        selectedElementIds.forEach(id => {
          removeElement(id)
        })

        clearSelection()
      }

      if (event.key === 'Escape') {
        setActiveTool('select')
        clearSelection()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedElementIds, removeElement, clearSelection, setActiveTool])
}
