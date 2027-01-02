import type { EditorElement } from '../../types/editor-element'

interface ElementTypeLabelProps {
  element: EditorElement
}

export function ElementTypeLabel({ element }: ElementTypeLabelProps) {
  const labels = {
    text: 'Текст',
    shape: 'Фигура',
    image: 'Изображение'
  }

  return (
    <div>
      <p className="mb-2 text-xs text-muted">Тип элемента</p>

      <div className="rounded-lg border border-border bg-surface px-3 py-2 text-sm">
        {labels[element.type]}
      </div>
    </div>
  )
}
