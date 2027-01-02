import type { Monaco } from '@monaco-editor/react'

const PROPERTIES = [
  'color',
  'background',
  'background-color',
  'background-image',
  'background-size',
  'background-position',
  'background-repeat',

  'border',
  'border-width',
  'border-style',
  'border-color',
  'border-radius',
  'border-top-left-radius',
  'border-top-right-radius',
  'border-bottom-left-radius',
  'border-bottom-right-radius',

  'box-shadow',
  'text-shadow',
  'filter',
  'backdrop-filter',
  'object-fit',
  'object-position',
  'clip-path',

  'font-family',
  'font-size',
  'font-weight',
  'font-style',
  'line-height',
  'letter-spacing',
  'text-align',
  'text-decoration',
  'text-transform',
  'text-overflow',
  'white-space',
  'word-break',
  'overflow-wrap',

  'opacity',
  'visibility',
  'outline',
  'outline-color',
  'outline-width',
  'outline-style',
  'mix-blend-mode',
  'transform',
  'transform-origin',

  'padding',
  'padding-top',
  'padding-right',
  'padding-bottom',
  'padding-left',

  'overflow',
  'overflow-x',
  'overflow-y',
  'cursor'
] as const

const VALUE_SUGGESTIONS: Record<string, string[]> = {
  'border-radius': [
    '0',
    '8px',
    '12px',
    '16px',
    '24px',
    '32px',
    '50%',
    '9999px'
  ],

  'box-shadow': [
    '0 4px 12px rgba(0, 0, 0, 0.15)',
    '0 10px 30px rgba(0, 0, 0, 0.2)',
    '0 20px 60px rgba(0, 0, 0, 0.25)',
    '0 20px 60px rgba(139, 92, 246, 0.35)',
    'inset 0 2px 8px rgba(0, 0, 0, 0.15)',
    'none'
  ],

  'text-shadow': [
    '0 2px 4px rgba(0, 0, 0, 0.3)',
    '0 4px 12px rgba(0, 0, 0, 0.4)',
    'none'
  ],

  filter: [
    'blur(4px)',
    'blur(8px)',
    'brightness(1.2)',
    'contrast(1.2)',
    'grayscale(100%)',
    'saturate(1.5)',
    'sepia(100%)',
    'none'
  ],

  'backdrop-filter': [
    'blur(8px)',
    'blur(12px)',
    'blur(20px)',
    'brightness(0.8)',
    'none'
  ],

  'clip-path': [
    'circle(50%)',
    'ellipse(50% 40% at 50% 50%)',
    'inset(10%)',
    'polygon(50% 0%, 100% 100%, 0% 100%)',
    'polygon(0 0, 100% 0, 100% 80%, 0 100%)'
  ],

  'background-image': [
    'linear-gradient(135deg, #8b5cf6, #ec4899)',
    'linear-gradient(to right, #6366f1, #8b5cf6)',
    'radial-gradient(circle, #8b5cf6, #171523)',
    'none'
  ],

  transform: [
    'scale(1.1)',
    'scale(0.9)',
    'rotate(5deg)',
    'rotate(-5deg)',
    'translateY(-10px)',
    'translateX(10px)',
    'skewX(5deg)',
    'none'
  ],

  'object-fit': ['cover', 'contain', 'fill', 'none'],

  'background-size': ['cover', 'contain', '100% 100%', 'auto'],

  'background-position': ['center', 'top', 'bottom', 'left', 'right'],

  'background-repeat': ['no-repeat', 'repeat', 'repeat-x', 'repeat-y'],

  'text-align': ['left', 'center', 'right', 'justify'],

  'font-weight': ['300', '400', '500', '600', '700', '800', '900'],

  'font-style': ['normal', 'italic'],

  'text-decoration': ['none', 'underline', 'line-through'],

  opacity: ['0.25', '0.5', '0.75', '0.9', '1'],

  visibility: ['visible', 'hidden'],

  overflow: ['visible', 'hidden', 'auto'],

  cursor: ['default', 'pointer', 'move', 'grab', 'not-allowed'],

  'mix-blend-mode': [
    'normal',
    'multiply',
    'screen',
    'overlay',
    'darken',
    'lighten'
  ]
}

const PROPERTY_DETAILS: Record<string, string> = {
  'border-radius': 'Скругление углов элемента',
  'box-shadow': 'Внешняя или внутренняя тень',
  'text-shadow': 'Тень текста',
  filter: 'Визуальные фильтры',
  'backdrop-filter': 'Фильтры фона за элементом',
  'clip-path': 'Произвольная форма обрезки',
  transform: 'Поворот, масштабирование и перемещение',
  'background-image': 'Градиенты и фоновые изображения',
  opacity: 'Прозрачность элемента',
  'mix-blend-mode': 'Режим смешивания цветов'
}

let registered = false

export function registerCssCompletions(monaco: Monaco) {
  if (registered) return

  registered = true

  monaco.languages.register({
    id: 'slideforge-css'
  })

  monaco.languages.setMonarchTokensProvider('slideforge-css', {
    tokenizer: {
      root: [
        [/[a-zA-Z-]+(?=\s*:)/, 'attribute.name'],
        [/:/, 'delimiter'],
        [/#([0-9a-fA-F]{3,8})\b/, 'number.hex'],
        [/\b\d+(\.\d+)?(px|rem|em|%|deg|vh|vw)?\b/, 'number'],
        [/rgba?\([^)]+\)/, 'number'],
        [/;|,/, 'delimiter'],
        [/"[^"]*"|'[^']*'/, 'string'],
        [/\/\*/, 'comment', '@comment'],
        [/[a-zA-Z-]+/, 'attribute.value']
      ],
      comment: [
        [/[^*/]+/, 'comment'],
        [/\*\//, 'comment', '@pop'],
        [/./, 'comment']
      ]
    }
  })

  monaco.languages.registerCompletionItemProvider('slideforge-css', {
    triggerCharacters: ['-', ':', '('],

    provideCompletionItems(
      model: import('monaco-editor').editor.ITextModel,
      position: import('monaco-editor').Position
    ) {
      const line = model.getLineContent(position.lineNumber)
      const beforeCursor = line.slice(0, position.column - 1)

      const propertyMatch = beforeCursor.match(/^\s*([\w-]+)\s*:\s*([^;]*)$/)

      const suggestions: import('monaco-editor').languages.CompletionItem[] = []

      const word = model.getWordUntilPosition(position)

      const range = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: position.column
      }

      // Пользователь вводит значение CSS-свойства.
      if (propertyMatch) {
        const property = propertyMatch[1].toLowerCase()
        const values = VALUE_SUGGESTIONS[property] ?? []

        for (const value of values) {
          suggestions.push({
            label: value,
            kind: monaco.languages.CompletionItemKind.Value,
            insertText: value,
            detail: `Значение для ${property}`,
            range,
            sortText: `1-${value}`
          })
        }

        return { suggestions }
      }

      // Пользователь вводит название CSS-свойства.
      const typedProperty = beforeCursor.match(/[\w-]*$/)?.[0] ?? ''

      for (const property of PROPERTIES) {
        if (
          typedProperty &&
          !property.startsWith(typedProperty.toLowerCase())
        ) {
          continue
        }

        suggestions.push({
          label: property,
          kind: monaco.languages.CompletionItemKind.Property,
          insertText: `${property}: `,
          detail: PROPERTY_DETAILS[property] ?? 'CSS-свойство SlideForge',
          range,
          sortText: `1-${property}`
        })
      }

      return { suggestions }
    }
  })
}
