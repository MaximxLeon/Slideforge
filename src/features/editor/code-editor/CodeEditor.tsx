'use client'

import { useCallback } from 'react'

import type { Monaco } from '@monaco-editor/react'
import Editor from '@monaco-editor/react'

import { registerCssCompletions } from './css-completions'

interface CodeEditorProps {
  value: string
  onChange: (value: string) => void
}

export function CodeEditor({ value, onChange }: CodeEditorProps) {
  const handleBeforeMount = useCallback((monaco: Monaco) => {
    registerCssCompletions(monaco)
  }, [])

  return (
    <div className="h-full min-h-75 overflow-hidden rounded-lg border border-border">
      <Editor
        height="100%"
        language="slideforge-css"
        theme="vs-dark"
        value={value}
        beforeMount={handleBeforeMount}
        onChange={value => onChange(value ?? '')}
        options={{
          minimap: { enabled: false },
          fontSize: 13,
          lineNumbers: 'on',
          automaticLayout: true,
          wordWrap: 'on',
          tabSize: 2,
          scrollBeyondLastLine: false,
          padding: { top: 16, bottom: 16 },
          suggestOnTriggerCharacters: true,
          quickSuggestions: true,
          formatOnPaste: true,
          formatOnType: true,
          snippetSuggestions: 'top',
          fixedOverflowWidgets: true
        }}
      />
    </div>
  )
}
