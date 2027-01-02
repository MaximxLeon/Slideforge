import type { EditorElement } from '../../types/editor-element'

interface ElementGeneralSectionProps {
  element: EditorElement
  onUpdate: (id: string, updates: Partial<EditorElement>) => void
}

export function ElementGeneralSection({
  element,
  onUpdate
}: ElementGeneralSectionProps) {
  return (
    <section>
      <h3 className="mb-3 text-xs font-semibold tracking-wide">НАСТРОЙКИ</h3>

      <label className="flex cursor-pointer items-center justify-between py-2">
        <span className="text-sm">Видимость</span>

        <input
          type="checkbox"
          checked={element.visible}
          onChange={event =>
            onUpdate(element.id, {
              visible: event.target.checked
            })
          }
          className="h-4 w-4 accent-brand"
        />
      </label>

      <label className="flex cursor-pointer items-center justify-between py-2">
        <span className="text-sm">Заблокировать</span>

        <input
          type="checkbox"
          checked={element.locked}
          onChange={event =>
            onUpdate(element.id, {
              locked: event.target.checked
            })
          }
          className="h-4 w-4 accent-brand"
        />
      </label>
    </section>
  )
}
