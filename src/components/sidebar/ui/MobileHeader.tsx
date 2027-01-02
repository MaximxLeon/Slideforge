import { Zap } from 'lucide-react'

import { SidebarTrigger } from '@/components/ui/sidebar'

import { sidebarBrand } from '../config/navigation'

/**
 * Mobile-only top bar. On tablet/desktop the collapsible sidebar header is used instead.
 */
export function MobileHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b border-sidebar-border bg-sidebar/80 px-3 backdrop-blur md:hidden">
      <SidebarTrigger className="text-muted-foreground hover:text-foreground" />

      <div className="flex min-w-0 items-center gap-2">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-brand to-brand-hover">
          <Zap className="size-4 fill-white text-white" />
        </div>

        <span className="truncate text-sm font-semibold tracking-tight">
          {sidebarBrand.name}
        </span>
      </div>
    </header>
  )
}