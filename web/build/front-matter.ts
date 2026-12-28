import type { Translated } from '../src/catalog.ts'

/** The information about a model that the website shows. */
export interface FrontMatter {
  title: Translated
  description: Translated
  tags: string[]
}

/** Problem in a model file; the message tells the author what to change. */
export class ModelError extends Error {}

const KEYS = ['public_page', 'title_de', 'title_en', 'description_de', 'description_en', 'tags']

/** Lower case words joined by hyphens, for example `wall-mount`. */
export const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/

/**
 * Reads the block at the start of a model file:
 * ```
 * /* ---
 * public_page: true
 * title_de: Stern
 * --- (end of comment)
 * ```
 * @returns undefined for drafts, which means no block or `public_page: false`
 * @throws ModelError if a public model has missing or unknown entries
 */
export function readFrontMatter(source: string): FrontMatter | undefined {
  const block = source.match(/^\s*\/\* ---\r?\n([\s\S]*?)\r?\n--- \*\//)?.[1]
  if (block === undefined) return undefined

  const entries = parseEntries(block)
  const isPublic = entries.get('public_page')
  if (isPublic !== 'true' && isPublic !== 'false') {
    throw new ModelError('public_page must be true or false')
  }
  if (isPublic === 'false') return undefined

  const required = (key: string) => {
    const value = entries.get(key)
    if (!value) throw new ModelError(`${key} is missing`)
    return value
  }
  return {
    title: { de: required('title_de'), en: required('title_en') },
    description: { de: required('description_de'), en: required('description_en') },
    tags: parseTags(required('tags')),
  }
}

function parseEntries(block: string): Map<string, string> {
  const entries = new Map<string, string>()
  for (const line of block.split(/\r?\n/).filter((text) => text.trim() !== '')) {
    const separator = line.indexOf(':')
    const key = line.slice(0, separator).trim()
    if (!KEYS.includes(key)) {
      throw new ModelError(`unknown entry "${line}"; allowed are ${KEYS.join(', ')}`)
    }
    entries.set(key, line.slice(separator + 1).trim())
  }
  return entries
}

/** Square brackets are not allowed: OpenSCAD would show the tags as a Customizer group. */
function parseTags(text: string): string[] {
  const tags = text.split(',').map((tag) => tag.trim())
  const invalid = tags.find((tag) => !KEBAB_CASE.test(tag))
  if (invalid !== undefined) {
    throw new ModelError(`tag "${invalid}" must be lower case with hyphens, like wall-mount`)
  }
  return tags
}
