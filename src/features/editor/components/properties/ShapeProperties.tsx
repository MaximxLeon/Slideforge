import type { ShapeElement } from '../../types/editor-element'
import { PropertyColorField } from './PropertyColorField'
import { PropertyNumberField } from './PropertyNumberField'
import { PropertySection } from './PropertySection'

interface ShapePropertiesProps {
  element: ShapeElement
  onUpdate: (updates: Partial<ShapeElement>) => void
}

export function ShapeProperties({ element, onUpdate }: ShapePropertiesProps) {
  return (
    <>
      <PropertySection title="ТИП ФИГУРЫ">
        <select
          value={element.shape}
          onChange={event =>
            onUpdate({
              shape: event.target.value as ShapeElement['shape']
            })
          }
          className="h-9 w-full rounded-md border border-border bg-surface px-2 text-sm outline-none focus:border-brand"
        >
          <option value="rectangle">Прямоугольник</option>
          <option value="circle">Круг</option>
          <option value="line">Линия</option>
        </select>
      </PropertySection>

      <div className="h-px bg-border" />

      <PropertySection title="ЗАЛИВКА">
        <PropertyColorField
          label="Цвет заливки"
          value={element.fill}
          onChange={value => onUpdate({ fill: value })}
        />
      </PropertySection>

      <div className="h-px bg-border" />

      <PropertySection title="ОБВОДКА">
        <div className="space-y-3">
          <PropertyColorField
            label="Цвет обводки"
            value={element.stroke}
            onChange={value => onUpdate({ stroke: value })}
          />

          <PropertyNumberField
            label="Толщина"
            value={element.strokeWidth}
            min={0}
            onChange={value => onUpdate({ strokeWidth: Math.max(0, value) })}
          />
        </div>
      </PropertySection>
    </>
  )
}
