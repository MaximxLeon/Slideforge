import {
  CircleHelp,
  FolderOpen,
  House,
  Images,
  LayoutTemplate,
  type LucideIcon,
  Palette,
  Settings,
  Sparkles
} from 'lucide-react'

export type SidebarNavItem = {
  label: string
  href: string
  icon: LucideIcon
  badge?: string
}

export type SidebarNavGroup = {
  label: string
  items: SidebarNavItem[]
}

export const sidebarBrand = {
  name: 'SlideForge',
  tagline: 'AI Presentation Studio'
}

export const sidebarGroups: SidebarNavGroup[] = [
  {
    label: 'Навигация',
    items: [
      { label: 'Главная', href: '/', icon: House },
      {
        label: 'Мои презентации',
        href: '/presentations',
        icon: FolderOpen,
        badge: '0'
      },
      { label: 'Шаблоны', href: '/templates', icon: LayoutTemplate }
    ]
  },
  {
    label: 'Инструменты',
    items: [
      { label: 'Стиль и дизайн', href: '/design', icon: Palette },
      { label: 'ИИ-генерация', href: '/generate', icon: Sparkles },
      { label: 'Библиотека', href: '/library', icon: Images }
    ]
  }
]

export const sidebarSupportItems: SidebarNavItem[] = [
  { label: 'Настройки', href: '/settings', icon: Settings },
  { label: 'Помощь', href: '/help', icon: CircleHelp }
]

export const sidebarUser = {
  name: 'Анна Ковалёва',
  email: 'anna@slideforge.app',
  initials: 'АК',
  plan: 'Free план'
}

export const sidebarPro = {
  title: 'SlideForge Pro',
  description: 'Больше возможностей для создания уникальных презентаций.',
  action: 'Попробовать Pro'
}
