import { ref, onMounted } from 'vue'

const THEME_KEY = 'biblio:theme'
const theme = ref('auto') // 'auto' | 'light' | 'dark'
let initialized = false

function applyTheme(value) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (value === 'light' || value === 'dark') {
    root.setAttribute('data-theme', value)
  } else {
    root.removeAttribute('data-theme')
  }
}

export function useTheme() {
  onMounted(() => {
    if (initialized) return
    initialized = true
    try {
      const saved = localStorage.getItem(THEME_KEY)
      if (saved === 'light' || saved === 'dark') {
        theme.value = saved
      }
    } catch {
      // ignore storage errors
    }
    applyTheme(theme.value)
  })

  function isDarkActive() {
    if (theme.value === 'dark') return true
    if (theme.value === 'light') return false
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false
  }

  function toggleTheme() {
    const next = isDarkActive() ? 'light' : 'dark'
    theme.value = next
    applyTheme(next)
    try {
      localStorage.setItem(THEME_KEY, next)
    } catch {
      // ignore storage errors
    }
  }

  return { theme, isDarkActive, toggleTheme }
}
