import type { Translated } from '../catalog.ts'

/** Categories of the cheatsheet in the order in which the website shows them. */
export const categories = {
  shapes: { de: 'Formen', en: 'Shapes' },
  change: { de: 'Verändern', en: 'Change' },
  combine: { de: 'Kombinieren', en: 'Combine' },
  language: { de: 'Sprache', en: 'Language' },
  recipes: { de: 'Rezepte', en: 'Recipes' },
  operate: { de: 'Bedienung', en: 'Using OpenSCAD' },
  debug: { de: 'Fehlersuche', en: 'Debugging' },
  pitfalls: { de: 'Stolperfallen', en: 'Pitfalls' },
  libraries: { de: 'Bibliotheken', en: 'Libraries' },
} satisfies Record<string, Translated>

export type Category = keyof typeof categories

export const categoryKeys = Object.keys(categories) as Category[]
