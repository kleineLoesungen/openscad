/** Data that the build writes to catalog.json and the website reads. */

import type { Category } from './cheatsheet/categories.ts'

export type Language = 'de' | 'en'
export type Translated = Record<Language, string>

/** Width, depth and height in mm. */
export type Size = [number, number, number]

export type ParameterValue = number | string | boolean | number[]

/** One Customizer entry in the format that OpenSCAD exports, with texts in both languages. */
export interface Parameter {
  name: string
  caption: Translated
  group: Translated
  type: 'number' | 'string' | 'boolean'
  initial: ParameterValue
  min?: number
  max?: number
  step?: number
  maxLength?: number
  options?: { name: string; value: number | string }[]
}

/** `bed`: supports that stand on the print bed only, never on the model itself. */
export type Supports = 'none' | 'bed' | 'everywhere'

/** Recommended slicer settings. */
export interface PrintSettings {
  supports: Supports
  infillPercent: number
  perimeters: number
  /** Anything else that matters, for example the material. */
  hint?: Translated
}

export interface ModelLink {
  name: string
  url: string
  /** Address of the image; missing if there is no logo. */
  logo?: string
}

/** `draft` is on the website, but marked as unfinished. */
export type ModelStatus = 'draft' | 'public'

export interface Model {
  id: string
  status: ModelStatus
  title: Translated
  description: Translated
  print: PrintSettings
  tags: string[]
  /** The same model on other websites. */
  links: ModelLink[]
  size: Size
  parameters: Parameter[]
}

export interface Template {
  id: string
  description: Translated
  tags: string[]
  code: string
  /** A call that shows the block; missing if the block draws something itself. */
  example?: string
  hasImage: boolean
}

export interface CheatsheetEntry {
  id: string
  category: Category
  title: Translated
  /** Code is marked with backticks, for example `offset()`. */
  description: Translated
  /** What the entry is called in Fusion 360. */
  fusion?: Translated
  /** Command names, synonyms and Fusion 360 terms that only the search uses. */
  keywords: string
  tags: string[]
  /** Page of the OpenSCAD manual, for example `Transformations#hull`. */
  docs: string
  code?: string
  image?: string
  template?: string
  related: string[]
  link?: string
}

export interface Catalog {
  models: Model[]
  templates: Template[]
  cheatsheet: CheatsheetEntry[]
  /** The rules of the skill as Markdown, to paste into any AI chat. */
  rules: string
}
