import type { Language, Translated } from './catalog.ts'
import { readSetting, saveSetting } from './storage.ts'
import { texts } from './texts.ts'

const SETTING = 'language'

const isLanguage = (value: string | null): value is Language => value === 'de' || value === 'en'

/** German for German systems, English for everyone else. */
export const languageOfSystem = (systemLanguage: string): Language =>
  systemLanguage.toLowerCase().startsWith('de') ? 'de' : 'en'

let language: Language | undefined

export function currentLanguage(): Language {
  if (!language) {
    const saved = readSetting(SETTING)
    language = isLanguage(saved) ? saved : languageOfSystem(navigator.language)
  }
  return language
}

/** Choosing the system's own language removes the choice, like the theme does. */
export function toggleLanguage(): void {
  language = currentLanguage() === 'de' ? 'en' : 'de'
  const isSystemLanguage = language === languageOfSystem(navigator.language)
  saveSetting(SETTING, isSystemLanguage ? null : language)
}

export const translate = (text: Translated): string => text[currentLanguage()]

export const t = (key: keyof typeof texts): string => translate(texts[key])
