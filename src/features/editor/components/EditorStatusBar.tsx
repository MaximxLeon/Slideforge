interface EditorStatusBarProps {
  slideCount: number
  slideWidth: number
  slideHeight: number
}

export function EditorStatusBar({
  slideCount,
  slideWidth,
  slideHeight
}: EditorStatusBarProps) {
  return (
    <div className="flex h-9 shrink-0 items-center justify-between border-t border-border bg-surface px-4">
      <span className="text-[11px] text-muted-foreground">
        {slideCount} слайдов
      </span>

      <span className="text-[11px] text-muted-foreground">
        {slideWidth} × {slideHeight} px
      </span>
    </div>
  )
}
