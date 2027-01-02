import type { ImageElement } from '../../types/editor-element'
import { PropertySection } from './PropertySection'

interface ImagePropertiesProps {
  element: ImageElement
  onUpdate: (updates: Partial<ImageElement>) => void
}

export function ImageProperties({ element, onUpdate }: ImagePropertiesProps) {
  return (
    <PropertySection title="ИЗОБРАЖЕНИЕ">
      <div className="space-y-3">
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Описание</span>

          <input
            type="text"
            value={element.alt}
            onChange={event => onUpdate({ alt: event.target.value })}
            className="h-9 w-full rounded-md border border-border bg-surface px-2 text-sm outline-none focus:border-brand"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Отображение</span>

          <select
            value={element.objectFit}
            onChange={event =>
              onUpdate({
                objectFit: event.target.value as ImageElement['objectFit']
              })
            }
            className="h-9 w-full rounded-md border border-border bg-surface px-2 text-sm outline-none focus:border-brand"
          >
            <option value="contain">Вписать целиком</option>
            <option value="cover">Заполнить область</option>
          </select>
        </label>
      </div>
    </PropertySection>
  )
}
