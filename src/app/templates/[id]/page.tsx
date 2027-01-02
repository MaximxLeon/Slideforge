import { Suspense } from 'react'

import { EditorShell } from '@/features/editor/components/EditorShell'

interface Props {
  params: Promise<{
    id: string
  }>
}

function EditorLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-sm text-muted-foreground">Загрузка редактора...</div>
    </div>
  )
}

async function TemplateEditorContent({ params }: Props) {
  const { id } = await params

  const templateName = id === 'new' ? 'Новый шаблон' : 'Редактор шаблона'

  return <EditorShell templateName={templateName} />
}

export default function TemplateEditorPage({ params }: Props) {
  return (
    <Suspense fallback={<EditorLoading />}>
      <TemplateEditorContent params={params} />
    </Suspense>
  )
}
