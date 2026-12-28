/** Data that the build writes to catalog.json and the website reads. */

export type Language = 'de' | 'en'
export type Translated = Record<Language, string>

/** Width, depth and height in mm. */
export type Size = [number, number, number]

export type ParameterValue = number | string | boolean | number[]

/** One Customizer entry in the format that OpenSCAD exports. */
export interface Parameter {
  name: string
  caption?: string
  group: string
  type: 'number' | 'string' | 'boolean'
  initial: ParameterValue
  min?: number
  max?: number
  step?: number
  maxLength?: number
  options?: { name: string; value: number | string }[]
}

export interface ModelLink {
  name: string
  url: string
  /** Address of the image; missing if there is no logo. */
  logo?: string
}

export interface Model {
  id: string
  title: Translated
  description: Translated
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

export interface Catalog {
  models: Model[]
  templates: Template[]
}
