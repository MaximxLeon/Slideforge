import safeParser from 'postcss-safe-parser'

import type { EditorCustomStyles } from '../types/editor-element'

const ALLOWED_PROPERTIES = new Set([
  // Цвета и фон
  'color',
  'background',
  'background-color',
  'background-image',
  'background-size',
  'background-position',
  'background-repeat',

  // Границы и скругления
  'border',
  'border-width',
  'border-style',
  'border-color',
  'border-radius',
  'border-top-left-radius',
  'border-top-right-radius',
  'border-bottom-left-radius',
  'border-bottom-right-radius',

  // Тени
  'box-shadow',
  'text-shadow',

  // Фильтры
  'filter',
  'backdrop-filter',

  // Изображения
  'object-fit',
  'object-position',
  'clip-path',

  // Текст
  'font-family',
  'font-size',
  'font-weight',
  'font-style',
  'line-height',
  'letter-spacing',
  'text-align',
  'text-decoration',
  'text-transform',
  'text-shadow',
  'text-overflow',
  'white-space',
  'word-break',
  'overflow-wrap',

  // Внешний вид
  'opacity',
  'visibility',
  'outline',
  'outline-color',
  'outline-width',
  'outline-style',
  'mix-blend-mode',

  // Трансформации и эффекты
  'transform',
  'transform-origin',

  // Отступы внутри элемента
  'padding',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',

  // Дополнительные свойства
  'overflow',
  'overflow-x',
  'overflow-y',
  'cursor'
])

function toCamelCase(property: string) {
  return property.replace(/-([a-z])/g, (_, letter: string) =>
    letter.toUpperCase()
  )
}

export interface CssParseResult {
  styles: EditorCustomStyles
  errors: string[]
}

export function parseElementCss(source: string): CssParseResult {
  const styles: EditorCustomStyles = {}
  const errors: string[] = []

  if (!source.trim()) {
    return { styles, errors }
  }

  let root

  try {
    root = safeParser(source)
  } catch {
    return {
      styles,
      errors: ['Не удалось разобрать CSS. Проверь синтаксис.']
    }
  }

  root.walk(node => {
    if (node.type === 'atrule') {
      errors.push(`Правило @${node.name} пока не поддерживается.`)
      return
    }

    if (node.type !== 'decl') return

    const property = node.prop.toLowerCase()
    const value = node.value.trim()

    if (!ALLOWED_PROPERTIES.has(property)) {
      errors.push(`Свойство "${node.prop}" пока не поддерживается.`)
      return
    }

    if (!value) {
      errors.push(`У свойства "${node.prop}" отсутствует значение.`)
      return
    }

    // Не разрешаем CSS URL, чтобы не загружать произвольные ресурсы.
    if (/url\s*\(/i.test(value)) {
      errors.push(`Значение url() для "${node.prop}" не поддерживается.`)
      return
    }

    if (/expression\s*\(/i.test(value)) {
      errors.push(`expression() не поддерживается.`)
      return
    }

    styles[toCamelCase(property)] = value
  })

  return { styles, errors }
}
