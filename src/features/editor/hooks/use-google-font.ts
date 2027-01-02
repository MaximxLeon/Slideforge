'use client'

import { useEffect } from 'react'

const loadedFonts = new Set<string>()

export function useGoogleFont(fontFamily: string) {
  useEffect(() => {
    if (!fontFamily || loadedFonts.has(fontFamily)) return

    const id = `google-font-${fontFamily.replace(/\s+/g, '-').toLowerCase()}`

    if (document.getElementById(id)) {
      loadedFonts.add(fontFamily)
      return
    }

    const link = document.createElement('link')

    link.id = id
    link.rel = 'stylesheet'
    link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
      fontFamily
    ).replace(/%20/g, '+')}:wght@300;400;500;600;700;800;900&display=swap`

    link.onload = () => loadedFonts.add(fontFamily)

    document.head.appendChild(link)
  }, [fontFamily])
}
