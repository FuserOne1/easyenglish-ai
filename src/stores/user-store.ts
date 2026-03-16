import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'

interface UserProfile {
  id: string
  email: string
  name: string
  avatar?: string
  level: Level
  xp: number
  streak: number
  goals: string[]
  interests: string[]
  weakPoints: string[]
  nativeLanguage: string
  createdAt: string
}

interface UserStore {
  profile: UserProfile | null
  isAuthenticated: boolean
  setProfile: (profile: UserProfile) => void
  updateXP: (amount: number) => void
  updateStreak: () => void
  logout: () => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      profile: null,
      isAuthenticated: false,
      setProfile: (profile) => set({ profile, isAuthenticated: true }),
      updateXP: (amount) =>
        set((state) => ({
          profile: state.profile
            ? { ...state.profile, xp: state.profile.xp + amount }
            : null,
        })),
      updateStreak: () =>
        set((state) => ({
          profile: state.profile
            ? { ...state.profile, streak: state.profile.streak + 1 }
            : null,
        })),
      logout: () => set({ profile: null, isAuthenticated: false }),
    }),
    {
      name: 'user-storage',
    }
  )
)
