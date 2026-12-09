import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

const STORAGE_KEY = 'horizon:favorites'

type FavoritesContextValue = {
  ids: string[]
  has: (slug: string) => boolean
  toggle: (slug: string) => void
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null)

function readStored(): string[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (!stored) return []
    const parsed = JSON.parse(stored)
    return Array.isArray(parsed) ? parsed.filter((value): value is string => typeof value === 'string') : []
  } catch {
    return []
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(readStored)

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
    } catch {
      // Ignore unavailable storage.
    }
  }, [ids])

  const toggle = useCallback((slug: string) => {
    setIds((current) =>
      current.includes(slug) ? current.filter((id) => id !== slug) : [...current, slug],
    )
  }, [])

  const value = useMemo<FavoritesContextValue>(
    () => ({ ids, has: (slug: string) => ids.includes(slug), toggle }),
    [ids, toggle],
  )

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites must be used inside FavoritesProvider')
  return context
}
