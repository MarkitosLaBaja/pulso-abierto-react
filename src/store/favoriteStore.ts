
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FavoriteState {
  favorites: string[]
  toggleFavorite: (id: string) => void
}

export const useFavoriteStore = create<FavoriteState>()(
  persist(
    (set) => ({
      favorites: [],

      toggleFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.includes(id)
            ? state.favorites.filter(
                (favoriteId) => favoriteId !== id
              )
            : [...state.favorites, id],
        })),
    }),
    {
      name: 'pulso-abierto-favorites',
    }
  )
)
