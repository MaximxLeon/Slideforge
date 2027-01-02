import type { EditorElement } from '../../types/editor-element'

interface ElementTransformSectionProps {
  element: EditorElement
  onUpdate: (id: string, updates: Partial<EditorElement>) => void
}

export function ElementTransformSection({
  element,
  onUpdate
}: ElementTransformSectionProps) {
  const numberField = (
    label: string,
    value: number,
    key: 'x' | 'y' | 'width' | 'height' | 'rotation'
  ) => (
    <label className="block">
      <span className="mb-1.5 block text-xs text-muted">{label}</span>

      <input
        type="number"
        value={value}
        onChange={event =>
          onUpdate(element.id, {
            [key]: Number(event.target.value)
          })
        }
        className="h-9 w-full rounded-md border border-border bg-surface px-2 text-sm outline-none focus:border-brand"
      />
    </label>
  )

  return (
    <>
      <section>
        <h3 className="mb-3 text-xs font-semibold tracking-wide">
          ПОЗИЦИЯ И РАЗМЕР
        </h3>

        <div className="grid grid-cols-2 gap-3">
          {numberField('X', element.x, 'x')}
          {numberField('Y', element.y, 'y')}
          {numberField('Ширина', element.width, 'width')}
          {numberField('Высота', element.height, 'height')}
        </div>
      </section>

      <div className="h-px bg-border" />

      <section>
        <h3 className="mb-3 text-xs font-semibold tracking-wide">ПОВОРОТ</h3>

        {numberField('Угол (°)', element.rotation, 'rotation')}
      </section>
    </>
  )
}
