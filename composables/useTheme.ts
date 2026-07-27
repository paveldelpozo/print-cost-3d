type Theme = 'light' | 'dark'

export function useTheme() {
  const theme = useState<Theme>('app-theme', () => 'dark')

  function getSystemTheme(): Theme {
    if (import.meta.client) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    }
    return 'dark'
  }

  function applyTheme(t: Theme) {
    if (t === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  function initTheme() {
    const stored = localStorage.getItem('theme') as Theme | null
    const resolved = stored || getSystemTheme()
    theme.value = resolved
    applyTheme(resolved)
  }

  function toggleTheme() {
    const next = theme.value === 'dark' ? 'light' : 'dark'
    theme.value = next
    localStorage.setItem('theme', next)
    applyTheme(next)
  }

  return {
    theme,
    initTheme,
    toggleTheme,
  }
}
