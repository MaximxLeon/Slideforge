'use client'

import { useMemo, useState } from 'react'

import { Check, ChevronDown, Search } from 'lucide-react'

import { useGoogleFont } from '../../hooks'
import { GOOGLE_FONTS, SYSTEM_FONTS } from '../../lib/google-fonts'

interface GoogleFontPickerProps {
  value: string
  onChange: (value: string) => void
}

export function GoogleFontPicker({ value, onChange }: GoogleFontPickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')

  useGoogleFont(value)

  const fonts = useMemo(() => {
    const query = search.trim().toLowerCase()

    return [
      ...SYSTEM_FONTS.map(name => ({
        name,
        category: 'Системный'
      })),
      ...GOOGLE_FONTS.map(font => ({
        name: font.name,
        category: 'Google Fonts'
      }))
    ].filter(font => font.name.toLowerCase().includes(query))
  }, [search])

  const selectedFont = fonts.find(font => font.name === value)

  return (
    <div className="relative space-y-2">
      <label className="text-xs text-muted">Семейство шрифта</label>

      <button
        type="button"
        onClick={() => setIsOpen(open => !open)}
        className="flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-left text-sm transition hover:bg-surface-hover"
      >
        <span className="min-w-0">
          <span
            className="block truncate text-sm"
            style={{ fontFamily: `"${value}", sans-serif` }}
          >
            {value}
          </span>

          <span className="block text-[10px] text-muted">
            {GOOGLE_FONTS.some(font => font.name === value)
              ? 'Google Fonts'
              : 'Системный шрифт'}
          </span>
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 text-muted transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-border bg-surface shadow-xl">
          <div className="border-b border-border p-2">
            <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-2.5">
              <Search
                size={15}
                className="shrink-0 text-muted"
              />

              <input
                autoFocus
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Найти шрифт..."
                className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto p-1.5">
            {fonts.length > 0 ? (
              <>
                {fonts.map(font => {
                  const active = font.name === value

                  return (
                    <button
                      key={font.name}
                      type="button"
                      onClick={() => {
                        onChange(font.name)
                        setIsOpen(false)
                        setSearch('')
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition hover:bg-surface-hover ${
                        active ? 'bg-brand/10 text-brand' : ''
                      }`}
                    >
                      <span className="min-w-0">
                        <span
                          className="block truncate text-sm"
                          style={{
                            fontFamily: `"${font.name}", sans-serif`
                          }}
                        >
                          {font.name}
                        </span>

                        <span className="text-[10px] text-muted">
                          {font.category}
                        </span>
                      </span>

                      {active && (
                        <Check
                          size={15}
                          className="shrink-0 text-brand"
                        />
                      )}
                    </button>
                  )
                })}
              </>
            ) : (
              <div className="px-3 py-6 text-center text-xs text-muted">
                Шрифты не найдены
              </div>
            )}
          </div>

          <div className="border-t border-border px-3 py-2">
            <p className="text-[10px] text-muted">
              {fonts.length} шрифтов доступно
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
