export type SlideTemplate = {
  id: string
  name: string
  description: string
  category: string
  updatedAt: string
  slidesCount: number
  isFavorite: boolean
  source: 'custom' | 'library'
  gradient: string
  accent: string
}

export const mockTemplates: SlideTemplate[] = [
  {
    id: 'dark-business',
    name: 'Dark Business',
    description: 'Строгий тёмный стиль для бизнеса',
    category: 'Бизнес',
    updatedAt: 'Сегодня',
    slidesCount: 8,
    isFavorite: true,
    source: 'custom',
    gradient: 'from-slate-950 via-slate-900 to-indigo-950',
    accent: '#818CF8'
  },
  {
    id: 'editorial',
    name: 'Editorial',
    description: 'Минималистичный журнальный стиль',
    category: 'Минимализм',
    updatedAt: 'Вчера',
    slidesCount: 12,
    isFavorite: false,
    source: 'custom',
    gradient: 'from-stone-100 via-stone-50 to-amber-100',
    accent: '#A16207'
  },
  {
    id: 'future-tech',
    name: 'Future Tech',
    description: 'Футуристичный дизайн для технологий',
    category: 'Технологии',
    updatedAt: '2 дня назад',
    slidesCount: 10,
    isFavorite: false,
    source: 'custom',
    gradient: 'from-violet-950 via-purple-900 to-indigo-950',
    accent: '#C4B5FD'
  },
  {
    id: 'startup-pitch',
    name: 'Startup Pitch',
    description: 'Презентации стартапов и инвесторам',
    category: 'Стартапы',
    updatedAt: '5 дней назад',
    slidesCount: 15,
    isFavorite: true,
    source: 'custom',
    gradient: 'from-emerald-950 via-teal-900 to-slate-900',
    accent: '#6EE7B7'
  },
  {
    id: 'creative-studio',
    name: 'Creative Studio',
    description: 'Яркий стиль для креативных проектов',
    category: 'Креатив',
    updatedAt: 'Неделю назад',
    slidesCount: 9,
    isFavorite: false,
    source: 'custom',
    gradient: 'from-orange-950 via-rose-900 to-pink-950',
    accent: '#FDA4AF'
  },
  {
    id: 'clean-corporate',
    name: 'Clean Corporate',
    description: 'Чистый корпоративный дизайн',
    category: 'Бизнес',
    updatedAt: '2 недели назад',
    slidesCount: 11,
    isFavorite: false,
    source: 'custom',
    gradient: 'from-blue-950 via-sky-900 to-cyan-950',
    accent: '#7DD3FC'
  }
]

export const libraryTemplates: SlideTemplate[] = [
  {
    id: 'minimal-white',
    name: 'Minimal White',
    description: 'Чистый минимализм и много пространства',
    category: 'Минимализм',
    updatedAt: '',
    slidesCount: 8,
    isFavorite: false,
    source: 'library',
    gradient: 'from-white via-slate-50 to-slate-200',
    accent: '#334155'
  },
  {
    id: 'gradient-flow',
    name: 'Gradient Flow',
    description: 'Современные градиенты и крупная типографика',
    category: 'Современный',
    updatedAt: '',
    slidesCount: 10,
    isFavorite: false,
    source: 'library',
    gradient: 'from-indigo-600 via-violet-600 to-fuchsia-500',
    accent: '#FFFFFF'
  },
  {
    id: 'finance-pro',
    name: 'Finance Pro',
    description: 'Деловые презентации и аналитика',
    category: 'Финансы',
    updatedAt: '',
    slidesCount: 12,
    isFavorite: false,
    source: 'library',
    gradient: 'from-slate-900 via-blue-950 to-slate-800',
    accent: '#60A5FA'
  }
]
