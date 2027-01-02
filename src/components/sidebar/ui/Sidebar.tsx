'use client'

import { Crown, LogOut, Zap } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger
} from '@/components/ui/sidebar'

import {
  sidebarBrand,
  sidebarGroups,
  sidebarPro,
  sidebarSupportItems,
  sidebarUser
} from '../config/navigation'

/**
 * Marks an item as active when the current route matches its href.
 * The root href only matches itself, nested routes match their section.
 */
function isItemActive(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/'
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function Sidebar() {
  const pathname = usePathname()

  return (
    <ShadcnSidebar
      collapsible="icon"
      className="border-r border-sidebar-border"
    >
      {/* Logo + collapse trigger */}
      <SidebarHeader className="shrink-0 gap-0 px-4 pt-4 pb-3 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:px-2">
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:gap-2">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-brand to-brand-hover shadow-lg shadow-brand/25 group-data-[collapsible=icon]:size-8">
            <Zap className="size-5 fill-white text-white" />
          </div>

          <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <p className="truncate text-[15px] leading-tight font-semibold tracking-tight">
              {sidebarBrand.name}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {sidebarBrand.tagline}
            </p>
          </div>

          <SidebarTrigger className="shrink-0 text-muted-foreground hover:text-foreground" />
        </div>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent>
        {sidebarGroups.map(group => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              {group.label}
            </SidebarGroupLabel>

            <SidebarGroupContent className="mt-1">
              <SidebarMenu className="gap-1">
                {group.items.map(item => {
                  const Icon = item.icon

                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        render={<Link href={item.href} />}
                        isActive={isItemActive(pathname, item.href)}
                        tooltip={item.label}
                        className="h-10 rounded-xl data-active:bg-brand/10 data-active:text-foreground data-active:ring-1 data-active:ring-brand/20 group-has-data-[sidebar=menu-badge]/menu-item:pr-8"
                      >
                        <Icon />
                        <span className="truncate">{item.label}</span>
                      </SidebarMenuButton>

                      {item.badge && (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="shrink-0 gap-2 pt-2 pb-3">
        <div className="relative overflow-hidden rounded-2xl border border-brand/20 bg-linear-to-br from-brand/15 via-surface-secondary to-surface p-4 group-data-[collapsible=icon]:hidden">
          <div className="pointer-events-none absolute -top-10 -right-10 size-24 rounded-full bg-brand/25 blur-2xl" />

          <div className="relative">
            <div className="flex size-8 items-center justify-center rounded-lg bg-brand/15">
              <Crown className="size-4 text-brand-light" />
            </div>

            <h3 className="mt-3 text-sm font-semibold">{sidebarPro.title}</h3>

            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {sidebarPro.description}
            </p>

            <Button className="mt-4 h-9 w-full rounded-lg text-xs font-medium">
              {sidebarPro.action}
            </Button>
          </div>
        </div>

        <SidebarSeparator className="my-1" />

        <SidebarMenu className="gap-1">
          {sidebarSupportItems.map(item => {
            const Icon = item.icon

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  render={<Link href={item.href} />}
                  isActive={isItemActive(pathname, item.href)}
                  tooltip={item.label}
                  className="h-9 rounded-lg text-muted-foreground hover:text-foreground data-active:text-foreground"
                >
                  <Icon />
                  <span className="truncate">{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>

        <SidebarSeparator className="my-1" />

        {/* Current user */}
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip={sidebarUser.name}
              className="h-12 rounded-xl group-data-[collapsible=icon]:justify-center"
            >
              <Avatar size="sm">
                <AvatarFallback className="bg-brand/15 text-xs font-medium text-brand-light">
                  {sidebarUser.initials}
                </AvatarFallback>
              </Avatar>

              <div className="grid min-w-0 flex-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
                <span className="truncate text-sm font-medium">
                  {sidebarUser.name}
                </span>
                <span className="truncate text-xs text-muted-foreground">
                  {sidebarUser.plan}
                </span>
              </div>

              <LogOut className="size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </ShadcnSidebar>
  )
}
