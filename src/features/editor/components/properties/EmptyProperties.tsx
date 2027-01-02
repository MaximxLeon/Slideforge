export function EmptyProperties() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-surface-secondary text-muted">
        <span className="text-xl">↖</span>
      </div>

      <p className="text-sm font-medium">Нет выбранного элемента</p>

      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Выбери объект на слайде, чтобы редактировать его свойства.
      </p>
    </div>
  )
}
