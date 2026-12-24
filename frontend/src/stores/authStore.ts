import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export interface DemoUser {
  name: string
  email: string
}

const STORAGE_KEY = 'kw_demo_auth'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<DemoUser | null>(loadStoredUser())

  const isAuthenticated = computed(() => user.value !== null)

  function loadStoredUser(): DemoUser | null {
    if (typeof window === 'undefined') return null
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (!raw) return null
      const parsed = JSON.parse(raw) as Partial<DemoUser>
      if (typeof parsed.email === 'string' && parsed.email.trim()) {
        return {
          name: typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name : 'Sophea & Vicheka',
          email: parsed.email,
        }
      }
    } catch {
      // Ignore malformed storage
    }
    return null
  }

  function loginDemo(email: string, name?: string): void {
    const cleanEmail = email.trim() || 'sophea.vicheka@example.com'
    const displayName =
      name?.trim() ||
      (cleanEmail.toLowerCase().startsWith('sophea') ? 'Sophea & Vicheka' : cleanEmail.split('@')[0] || 'Couple Workspace')
    user.value = { name: displayName, email: cleanEmail }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user.value))
    }
  }

  function logout(): void {
    user.value = null
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY)
    }
  }

  return {
    user,
    isAuthenticated,
    loginDemo,
    logout,
  }
})
