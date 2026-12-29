import type { Parameter, Translated } from '../src/catalog.ts'
import { FileError } from './front-matter.ts'

/** One Customizer entry as OpenSCAD exports it, with English texts only. */
export type ExportedParameter = Omit<Parameter, 'caption' | 'group'> & {
  caption?: string
  group: string
}

/** OpenSCAD uses this group for parameters before the first group. */
const DEFAULT_GROUP: Translated = { de: 'Parameter', en: 'Parameters' }

/** Example: `// de: Länge (mm)` gives `Länge (mm)` */
const GERMAN_TEXT = /^\/\/ de: (.+)$/

/**
 * Adds the German texts, which stand one line above the English ones:
 *
 *     // de: Länge des Autos (mm)
 *     // Length of the car (mm)
 *     car_length = 26; // [22:1:150]
 *
 * @throws FileError if a parameter has no English or no German text
 */
export function translateParameters(source: string, exported: ExportedParameter[]): Parameter[] {
  const lines = source.split(/\r?\n/).map((line) => line.trim())
  const missing = new Set<string>()

  const findGerman = (englishLine: number, name: string): string => {
    const text = lines[englishLine - 1]?.match(GERMAN_TEXT)?.[1]
    if (!text) missing.add(name)
    return text ?? ''
  }
  const translateGroup = (group: string): Translated => {
    if (group === DEFAULT_GROUP.en) return DEFAULT_GROUP
    const line = lines.findIndex((text) => text.startsWith(`/* [${group}]`))
    return { de: findGerman(line, `[${group}]`), en: group }
  }

  const undocumented = exported.filter(({ caption }) => !caption).map(({ name }) => name)
  if (undocumented.length > 0) {
    throw new FileError(
      `add a comment above these parameters or move them to [Hidden]: ${undocumented.join(', ')}`,
    )
  }
  const parameters = exported.map(({ caption = '', group, ...parameter }) => {
    const line = lines.findIndex((text) => text.split('=')[0]?.trim() === parameter.name)
    return {
      ...parameter,
      caption: { de: findGerman(line - 1, parameter.name), en: caption },
      group: translateGroup(group),
    }
  })
  if (missing.size > 0) {
    throw new FileError(
      `add a line "// de: …" above the English text of: ${[...missing].join(', ')}`,
    )
  }
  return parameters
}
