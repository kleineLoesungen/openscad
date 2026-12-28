import { readSetting, saveSetting } from './storage.ts'

export type Theme = 'light' | 'dark'

/** public/theme-init.js reads the same setting before the first paint. */
const SETTING = 'theme'
const systemPrefersDark = matchMedia('(prefers-color-scheme: dark)')

const systemTheme = (): Theme => (systemPrefersDark.matches ? 'dark' : 'light')

export function currentTheme(): Theme {
  const chosen = document.documentElement.dataset.theme ?? readSetting(SETTING)
  return chosen === 'light' || chosen === 'dark' ? chosen : systemTheme()
}

/** Choosing the system's own theme removes the choice, so the page follows the system again. */
export function toggleTheme(): void {
  const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
  if (next === systemTheme()) {
    delete document.documentElement.dataset.theme
    saveSetting(SETTING, null)
  } else {
    document.documentElement.dataset.theme = next
    saveSetting(SETTING, next)
  }
}

export const onSystemThemeChange = (listener: () => void) =>
  systemPrefersDark.addEventListener('change', listener)
