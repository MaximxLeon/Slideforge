import type { ReactNode } from 'react'

interface PropertySectionProps {
  title: string
  children: ReactNode
}

export function PropertySection({ title, children }: PropertySectionProps) {
  return (
    <section>
      <h3 className="mb-3 text-xs font-semibold tracking-wide">{title}</h3>

      {children}
    </section>
  )
}
