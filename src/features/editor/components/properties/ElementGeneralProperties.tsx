import type { EditorElement } from '../../types/editor-element'
import { PropertyNumberField } from './PropertyNumberField'
import { PropertyRangeField } from './PropertyRangeField'
import { PropertySection } from './PropertySection'
import { PropertyToggle } from './PropertyToggle'

interface ElementGeneralPropertiesProps {
  element: EditorElement
  onUpdate: (updates: Partial<EditorElement>) => void
}

export function ElementGeneralProperties({
  element,
  onUpdate
}: ElementGeneralPropertiesProps) {
  return (
    <>
      <PropertySection title="ПОЗИЦИЯ И РАЗМЕР">
        <div className="grid grid-cols-2 gap-3">
          <PropertyNumberField
            label="X"
            value={element.x}
            onChange={value => onUpdate({ x: value })}
          />

          <PropertyNumberField
            label="Y"
            value={element.y}
            onChange={value => onUpdate({ y: value })}
          />

          <PropertyNumberField
            label="Ширина"
            value={element.width}
            min={1}
            onChange={value => onUpdate({ width: Math.max(1, value) })}
          />

          <PropertyNumberField
            label="Высота"
            value={element.height}
            min={1}
            onChange={value => onUpdate({ height: Math.max(1, value) })}
          />
        </div>
      </PropertySection>

      <div className="h-px bg-border" />

      <PropertySection title="ПОВОРОТ">
        <PropertyNumberField
          label="Угол (°)"
          value={element.rotation}
          onChange={value => onUpdate({ rotation: value })}
        />
      </PropertySection>

      <div className="h-px bg-border" />

      <PropertyRangeField
        label="ПРОЗРАЧНОСТЬ"
        value={Math.round(element.opacity * 100)}
        onChange={value => onUpdate({ opacity: value / 100 })}
      />

      <div className="h-px bg-border" />

      <PropertySection title="НАСТРОЙКИ">
        <PropertyToggle
          label="Видимость"
          checked={element.visible}
          onChange={value => onUpdate({ visible: value })}
        />

        <PropertyToggle
          label="Заблокировать"
          checked={element.locked}
          onChange={value => onUpdate({ locked: value })}
        />
      </PropertySection>
    </>
  )
}
