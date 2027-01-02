interface ShapeDrawingPreviewProps {
  startX: number
  startY: number
  currentX: number
  currentY: number
}

export function ShapeDrawingPreview({
  startX,
  startY,
  currentX,
  currentY
}: ShapeDrawingPreviewProps) {
  return (
    <div
      className="pointer-events-none absolute border-2 border-dashed border-violet-500 bg-violet-500/15"
      style={{
        left: Math.min(startX, currentX),
        top: Math.min(startY, currentY),
        width: Math.abs(currentX - startX),
        height: Math.abs(currentY - startY)
      }}
    />
  )
}
