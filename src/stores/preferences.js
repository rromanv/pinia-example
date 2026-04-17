import { computed } from 'vue'
import { defineStore } from 'pinia'
import { useStorage } from '@vueuse/core'

const THEME_KEY = 'pinia-theme'
const FONT_KEY = 'pinia-font-size'
const MOTION_KEY = 'pinia-reduced-motion'

export const usePreferencesStore = defineStore('preferences', () => {
  const theme = useStorage(THEME_KEY, 'light')
  const fontSize = useStorage(FONT_KEY, 16)
  const reducedMotion = useStorage(MOTION_KEY, false)

  const isDark = computed(() => theme.value === 'dark')

  function setTheme(value) {
    theme.value = value
  }

  function toggleTheme() {
    theme.value = isDark.value ? 'light' : 'dark'
  }

  function setFontSize(size) {
    fontSize.value = Number(size)
  }

  function toggleReducedMotion() {
    reducedMotion.value = !reducedMotion.value
  }

  return {
    theme,
    fontSize,
    reducedMotion,
    isDark,
    setTheme,
    toggleTheme,
    setFontSize,
    toggleReducedMotion,
  }
})
