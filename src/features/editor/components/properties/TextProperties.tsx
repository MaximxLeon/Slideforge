'use client'

import { GOOGLE_FONTS, SYSTEM_FONTS } from '../../lib/google-fonts'
import type { TextElement } from '../../types/editor-element'
import { GoogleFontPicker } from './GoogleFontPicker'
import { PropertyColorField } from './PropertyColorField'
import { PropertyNumberField } from './PropertyNumberField'
import { PropertySection } from './PropertySection'

interface TextPropertiesProps {
  element: TextElement
  onUpdate: (updates: Partial<TextElement>) => void
}

export function TextProperties({ element, onUpdate }: TextPropertiesProps) {
  const allFonts = [
    ...SYSTEM_FONTS.map(name => ({
      name,
      category: 'System'
    })),
    ...GOOGLE_FONTS.map(font => ({
      name: font.name,
      category: 'Google Fonts'
    }))
  ]

  return (
    <div className="space-y-5">
      <PropertySection title="Текст">
        <textarea
          value={element.content}
          onChange={event => onUpdate({ content: event.target.value })}
          rows={4}
          className="w-full resize-none rounded-lg border border-border bg-background p-3 text-sm outline-none focus:border-brand"
        />
      </PropertySection>

      <PropertySection title="Шрифт">
        <div className="space-y-2">
          <label className="text-xs text-muted">Семейство шрифта</label>

          <GoogleFontPicker
            value={element.fontFamily}
            onChange={fontFamily => onUpdate({ fontFamily })}
          />
        </div>

        <PropertyNumberField
          label="Размер"
          value={element.fontSize}
          min={1}
          max={300}
          onChange={value => onUpdate({ fontSize: value })}
        />

        <div className="space-y-2">
          <label className="text-xs text-muted">Начертание</label>

          <select
            value={element.fontWeight}
            onChange={event =>
              onUpdate({ fontWeight: Number(event.target.value) })
            }
            className="w-full rounded-lg border border-border bg-background p-2 text-sm"
          >
            {[300, 400, 500, 600, 700, 800, 900].map(weight => (
              <option
                key={weight}
                value={weight}
              >
                {weight}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs text-muted">Стиль</label>

          <div className="flex gap-2">
            {(['normal', 'italic'] as const).map(style => (
              <button
                key={style}
                onClick={() => onUpdate({ fontStyle: style })}
                className={`flex-1 rounded-lg border p-2 text-sm ${
                  element.fontStyle === style
                    ? 'border-brand bg-brand/10 text-brand'
                    : 'border-border'
                }`}
              >
                {style === 'normal' ? 'Обычный' : 'Курсив'}
              </button>
            ))}
          </div>
        </div>
      </PropertySection>

      <PropertySection title="Оформление">
        <PropertyColorField
          label="Цвет текста"
          value={element.color}
          onChange={value => onUpdate({ color: value })}
        />

        <PropertyNumberField
          label="Межстрочный интервал"
          value={element.lineHeight}
          min={0.5}
          max={3}
          step={0.1}
          onChange={value => onUpdate({ lineHeight: value })}
        />

        <PropertyNumberField
          label="Межбуквенный интервал"
          value={element.letterSpacing}
          min={-10}
          max={30}
          step={0.5}
          onChange={value => onUpdate({ letterSpacing: value })}
        />

        <div className="space-y-2">
          <label className="text-xs text-muted">Выравнивание</label>

          <div className="flex gap-2">
            {(['left', 'center', 'right'] as const).map(align => (
              <button
                key={align}
                onClick={() => onUpdate({ textAlign: align })}
                className={`flex-1 rounded-lg border p-2 text-sm ${
                  element.textAlign === align
                    ? 'border-brand bg-brand/10 text-brand'
                    : 'border-border'
                }`}
              >
                {align === 'left'
                  ? 'Слева'
                  : align === 'center'
                    ? 'Центр'
                    : 'Справа'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs text-muted">Декорация</label>

          <select
            value={element.textDecoration}
            onChange={event =>
              onUpdate({
                textDecoration: event.target
                  .value as TextElement['textDecoration']
              })
            }
            className="w-full rounded-lg border border-border bg-background p-2 text-sm"
          >
            <option value="none">Нет</option>
            <option value="underline">Подчёркивание</option>
            <option value="line-through">Зачёркивание</option>
          </select>
        </div>
      </PropertySection>
    </div>
  )
}
