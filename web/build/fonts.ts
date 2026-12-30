import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { loadFonts, usesText } from '../src/fonts.ts'
import { FileError } from './front-matter.ts'

const FONT_FOLDER = join(import.meta.dirname, '../public/fonts')

export const FONTS = await loadFonts((name) => readFile(join(FONT_FOLDER, name)))

const COMMENTS = /\/\*[\s\S]*?\*\/|\/\/.*$/gm

const RULE =
  'text() needs font = "Liberation Sans:style=Bold", or Serif or Mono; other fonts are missing in the browser'

/**
 * OpenSCAD replaces missing fonts without a message, so the names are checked here.
 * @throws FileError if a model uses text() with another font
 */
export function checkFonts(source: string): void {
  const code = source.replace(COMMENTS, '')
  if (!usesText(code)) return
  const calls = code.match(/\btext\s*\([^;]*;/g) ?? []
  const styles = [...code.matchAll(/:style=([^"]*)"/g)].map(([, style]) => style)
  const hasFontEverywhere = calls.every((call) => /\bfont\s*=/.test(call))
  const isBold = styles.length > 0 && styles.every((style) => style === 'Bold')
  const isLiberation = /"Liberation (Sans|Serif|Mono)?[":]/.test(code)
  if (!hasFontEverywhere || !isBold || !isLiberation) throw new FileError(RULE)
}
