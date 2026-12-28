import type { Model, Translated } from '../src/catalog.ts'
import { platformKeys, platforms } from '../src/platforms.ts'

/** What the website shows about models and templates. */
export interface TemplateFrontMatter {
  description: Translated
  tags: string[]
}

export interface ModelFrontMatter extends TemplateFrontMatter {
  title: Translated
  platformLinks: Model['platformLinks']
}

/** Problem in a model or template; the message tells the author what to change. */
export class FileError extends Error {}

const TEMPLATE_KEYS = ['description_de', 'description_en', 'tags']
const MODEL_KEYS = ['public_page', 'title_de', 'title_en', ...TEMPLATE_KEYS, ...platformKeys]

/** Lower case words joined by hyphens, for example `wall-mount`. */
export const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** The comment at the very start, from the line with `/* ---` to the line that closes it. */
const FRONT_MATTER = /^\s*\/\* ---\r?\n([\s\S]*?)\r?\n--- \*\/\s*/

/**
 * Reads the block at the start of a model, for example with the line `title_de: Stern`.
 * @returns undefined for drafts, which means no block or `public_page: false`
 * @throws FileError if a public model has missing or unknown entries
 */
export function readModelFrontMatter(source: string): ModelFrontMatter | undefined {
  const block = source.match(FRONT_MATTER)?.[1]
  if (block === undefined) return undefined

  const entries = parseEntries(block, MODEL_KEYS)
  const isPublic = entries.get('public_page')
  if (isPublic !== 'true' && isPublic !== 'false') {
    throw new FileError('public_page must be true or false')
  }
  if (isPublic === 'false') return undefined
  return {
    title: requireTranslated(entries, 'title'),
    ...readSharedEntries(entries),
    platformLinks: readPlatformLinks(entries),
  }
}

/**
 * Separates the block at the start of a template from the code below it.
 * @throws FileError if entries are missing or unknown
 */
export function readTemplate(source: string): TemplateFrontMatter & { code: string } {
  const match = source.match(FRONT_MATTER)
  if (match?.[1] === undefined) throw new FileError('the block /* --- … --- */ is missing')
  const entries = parseEntries(match[1], TEMPLATE_KEYS)
  return { ...readSharedEntries(entries), code: source.slice(match[0].length) }
}

type Entries = Map<string, string>

const readSharedEntries = (entries: Entries): TemplateFrontMatter => ({
  description: requireTranslated(entries, 'description'),
  tags: parseTags(requireEntry(entries, 'tags')),
})

const requireTranslated = (entries: Entries, key: string): Translated => ({
  de: requireEntry(entries, `${key}_de`),
  en: requireEntry(entries, `${key}_en`),
})

function requireEntry(entries: Entries, key: string): string {
  const value = entries.get(key)
  if (!value) throw new FileError(`${key} is missing`)
  return value
}

/** Links are optional. Checking the domain finds links that were put into the wrong line. */
function readPlatformLinks(entries: Entries): Model['platformLinks'] {
  const links: Model['platformLinks'] = {}
  for (const key of platformKeys) {
    const link = entries.get(key)
    if (!link) continue
    const { domain } = platforms[key]
    const url = URL.parse(link)
    const isOnPlatform = url?.hostname === domain || url?.hostname.endsWith(`.${domain}`)
    if (url?.protocol !== 'https:' || !isOnPlatform) {
      throw new FileError(`${key} must be a link like https://${domain}/…, found "${link}"`)
    }
    links[key] = url.href
  }
  return links
}

function parseEntries(block: string, allowedKeys: string[]): Entries {
  const entries: Entries = new Map()
  for (const line of block.split(/\r?\n/).filter((text) => text.trim() !== '')) {
    const separator = line.indexOf(':')
    const key = line.slice(0, separator).trim()
    if (!allowedKeys.includes(key)) {
      throw new FileError(`unknown entry "${line}"; allowed are ${allowedKeys.join(', ')}`)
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
    throw new FileError(`tag "${invalid}" must be lower case with hyphens, like wall-mount`)
  }
  return tags
}
