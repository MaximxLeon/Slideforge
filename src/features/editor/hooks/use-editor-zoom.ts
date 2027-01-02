'use client'

import type { RefObject } from 'react'
import { useCallback, useEffect, useState } from 'react'

import { useEditorStore } from '../store/editor-store'
import type { EditorSlide } from '../types/editor-slide'

export function useEditorZoom(
  workspaceRef: RefObject<HTMLDivElement | null>,
  activeSlide: EditorSlide | undefined
) {
  const setZoom = useEditorStore(state => state.setZoom)
  const zoom = useEditorStore(state => state.zoom)

  const [isAutoFit, setIsAutoFit] = useState(true)

  const calculateFitZoom = useCallback(() => {
    const workspace = workspaceRef.current

    if (!workspace || !activeSlide) return

    const availableWidth = workspace.clientWidth - 80
    const availableHeight = workspace.clientHeight - 80

    if (availableWidth <= 0 || availableHeight <= 0) return

    const scaleX = availableWidth / activeSlide.width
    const scaleY = availableHeight / activeSlide.height

    const scale = Math.min(scaleX, scaleY, 1)

    setZoom(Math.max(10, Math.floor(scale * 100)))
  }, [workspaceRef, activeSlide, setZoom])

  useEffect(() => {
    if (!isAutoFit) return

    const workspace = workspaceRef.current

    if (!workspace) return

    const observer = new ResizeObserver(calculateFitZoom)

    observer.observe(workspace)
    calculateFitZoom()

    return () => observer.disconnect()
  }, [calculateFitZoom, isAutoFit, workspaceRef])

  const handleZoom = (value: number) => {
    setIsAutoFit(false)
    setZoom(Math.min(200, Math.max(10, value)))
  }

  const handleFit = () => {
    setIsAutoFit(true)
    calculateFitZoom()
  }

  return {
    zoom,
    isAutoFit,
    handleZoom,
    handleFit
  }
}
