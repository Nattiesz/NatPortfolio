import { ref, computed, onMounted, watch } from 'vue'

const theme = ref('light')

export function useTheme() {
  const toggleTheme = () => {
    // Disabled
  }

  const applyTheme = (val) => {
    document.documentElement.setAttribute('data-theme', val)
  }

  // Initial application
  if (typeof window !== 'undefined') {
    theme.value = 'light' // Force light theme for now
    localStorage.setItem('theme', 'light')
    applyTheme(theme.value)
  }

  watch(theme, (newVal) => {
    applyTheme(newVal)
  }, { immediate: true })

  return {
    theme,
    toggleTheme,
    isDark: computed(() => theme.value === 'dark')
  }
}
