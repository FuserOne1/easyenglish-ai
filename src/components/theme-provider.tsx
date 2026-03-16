'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'ocean' | 'forest' | 'sunset' | 'midnight' | 'minimal' | 'lavender'

interface ThemeContextType {
  theme: Theme
  setTheme: (theme: Theme) => void
  availableThemes: { id: Theme; name: string; color: string }[]
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

const availableThemes = [
  { id: 'ocean', name: 'Ocean', color: '#007AFF' },
  { id: 'forest', name: 'Forest', color: '#2D8B57' },
  { id: 'sunset', name: 'Sunset', color: '#FF6B35' },
  { id: 'midnight', name: 'Midnight', color: '#6B5BFF' },
  { id: 'minimal', name: 'Minimal', color: '#000000' },
  { id: 'lavender', name: 'Lavender', color: '#9B59B6' },
]

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('ocean')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') as Theme
    if (savedTheme && availableThemes.find(t => t.id === savedTheme)) {
      setTheme(savedTheme)
    }
  }, [])

  useEffect(() => {
    if (mounted) {
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('theme', theme)
    }
  }, [theme, mounted])

  if (!mounted) {
    return null
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, availableThemes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
