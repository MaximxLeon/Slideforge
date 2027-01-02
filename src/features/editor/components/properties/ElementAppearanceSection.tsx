import type { EditorElement } from '../../types/editor-element'

interface ElementAppearanceSectionProps {
  element: EditorElement
  onUpdate: (id: string, updates: Partial<EditorElement>) => void
}

export function ElementAppearanceSection({
  element,
  onUpdate
}: ElementAppearanceSectionProps) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-semibold tracking-wide">ПРОЗРАЧНОСТЬ</h3>

        <span className="text-xs text-muted">
          {Math.round(element.opacity * 100)}%
        </span>
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={Math.round(element.opacity * 100)}
        onChange={event =>
          onUpdate(element.id, {
            opacity: Number(event.target.value) / 100
          })
        }
        className="w-full accent-brand"
      />
    </section>
  )
}
