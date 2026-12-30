import type {
  CheatsheetEntry,
  ModelStatus,
  PrintSettings,
  Supports,
  Translated,
} from '../src/catalog.ts'
import { type Category, categoryKeys } from '../src/cheatsheet/categories.ts'
import { type Platform, platformKeys, platforms } from './platforms.ts'

/** What the website shows about models and templates. */
export interface TemplateFrontMatter {
  description: Translated
  tags: string[]
}

export interface SharedLink {
  platform?: Platform
  name: string
  url: string
}

export interface ModelFrontMatter extends TemplateFrontMatter {
  status: ModelStatus
  title: Translated
  print: PrintSettings
  links: SharedLink[]
}

/** Problem in a model or template; the message tells the author what to change. */
export class FileError extends Error {}

const TEMPLATE_KEYS = ['description_de', 'description_en', 'tags']
const MODEL_KEYS = [
  'public_page',
  'title_de',
  'title_en',
  ...TEMPLATE_KEYS,
  'print_supports',
  'print_infill',
  'print_perimeters',
  'print_de',
  'print_en',
  ...platformKeys,
  'other_links',
]

const CHEATSHEET_KEYS = [
  'category',
  'title_de',
  'title_en',
  'description_de',
  'description_en',
  'fusion_de',
  'fusion_en',
  'keywords',
  'template',
  'related',
  'link',
  'check_example',
  'docs',
]

/** Lower case words joined by hyphens, for example `wall-mount`. */
export const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/

/** The comment at the very start, from the line with `/* ---` to the line that closes it. */
const FRONT_MATTER = /^\s*\/\* ---\r?\n([\s\S]*?)\r?\n--- \*\/\s*/

/**
 * Reads the block at the start of a model, for example with the line `title_de: Stern`.
 * @returns undefined for private models, which means no block or `public_page: private`
 * @throws FileError if a draft or public model has missing or unknown entries
 */
export function readModelFrontMatter(source: string): ModelFrontMatter | undefined {
  const block = source.match(FRONT_MATTER)?.[1]
  if (block === undefined) return undefined

  const entries = parseEntries(block, MODEL_KEYS)
  const status = entries.get('public_page')
  if (status === 'private') return undefined
  if (status !== 'draft' && status !== 'public') {
    throw new FileError(`public_page must be private, draft or public, found "${status ?? ''}"`)
  }
  return {
    status,
    title: requireTranslated(entries, 'title'),
    ...readSharedEntries(entries),
    print: readPrintSettings(entries),
    links: readLinks(entries),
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

export interface CheatsheetFrontMatter extends Omit<CheatsheetEntry, 'id' | 'code' | 'image'> {
  code: string
  /** False for examples that need other files, so the build cannot render them. */
  checkExample: boolean
}

/**
 * Reads an entry of the cheatsheet; the code below the block is its example.
 * @throws FileError if entries are missing or unknown
 */
export function readCheatsheetFrontMatter(source: string): CheatsheetFrontMatter {
  const match = source.match(FRONT_MATTER)
  if (match?.[1] === undefined) throw new FileError('the block /* --- … --- */ is missing')
  const entries = parseEntries(match[1], CHEATSHEET_KEYS)
  const category = readCategory(entries)
  const fusion = entries.has('fusion_de') ? requireTranslated(entries, 'fusion') : undefined
  const template = entries.get('template')
  const link = entries.get('link')
  return {
    category,
    title: requireTranslated(entries, 'title'),
    description: requireTranslated(entries, 'description'),
    ...(fusion && { fusion }),
    keywords: [entries.get('keywords'), fusion?.de, fusion?.en].filter(Boolean).join(' '),
    tags: [category],
    docs: requireEntry(entries, 'docs'),
    ...(template && { template }),
    related: (entries.get('related') ?? '').split(/\s+/).filter(Boolean),
    ...(link && { link: readOtherLink(link).url }),
    checkExample: entries.get('check_example') !== 'false',
    code: source.slice(match[0].length),
  }
}

type Entries = Map<string, string>

function readCategory(entries: Entries): Category {
  const text = requireEntry(entries, 'category')
  const category = categoryKeys.find((key) => key === text)
  if (!category) {
    throw new FileError(`category "${text}" is unknown; allowed are ${categoryKeys.join(', ')}`)
  }
  return category
}

const SUPPORTS: Supports[] = ['none', 'bed', 'everywhere']
const MAX_INFILL_PERCENT = 100
const MAX_PERIMETERS = 20

function readPrintSettings(entries: Entries): PrintSettings {
  const text = requireEntry(entries, 'print_supports')
  const supports = SUPPORTS.find((value) => value === text)
  if (!supports) {
    throw new FileError(`print_supports must be ${SUPPORTS.join(', ')}, found "${text}"`)
  }
  const hasHint = Boolean(entries.get('print_de') || entries.get('print_en'))
  return {
    supports,
    infillPercent: requireNumber(entries, 'print_infill', 0, MAX_INFILL_PERCENT),
    perimeters: requireNumber(entries, 'print_perimeters', 1, MAX_PERIMETERS),
    ...(hasHint && { hint: requireTranslated(entries, 'print') }),
  }
}

/** Whole numbers without unit, for example `15`. */
function requireNumber(entries: Entries, key: string, min: number, max: number): number {
  const text = requireEntry(entries, key)
  const value = Number(text)
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new FileError(`${key} must be a whole number from ${min} to ${max}, found "${text}"`)
  }
  return value
}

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

/** Links are optional. Known platforms come first, `other_links` are separated by spaces. */
function readLinks(entries: Entries): SharedLink[] {
  const platformLinks = platformKeys.flatMap((platform) => {
    const text = entries.get(platform)
    return text ? [readPlatformLink(platform, text)] : []
  })
  const otherLinks = (entries.get('other_links') ?? '').split(/\s+/).filter(Boolean)
  return [...platformLinks, ...otherLinks.map(readOtherLink)]
}

/** Checking the domain finds links that were put into the wrong line. */
function readPlatformLink(platform: Platform, text: string): SharedLink {
  const { name, domain } = platforms[platform]
  const url = URL.parse(text)
  const isOnPlatform = url?.hostname === domain || url?.hostname.endsWith(`.${domain}`)
  if (url?.protocol !== 'https:' || !isOnPlatform) {
    throw new FileError(`${platform} must be a link like https://${domain}/…, found "${text}"`)
  }
  return { platform, name, url: url.href }
}

/** Example: `https://www.example.com/star` is shown as `example.com` */
function readOtherLink(text: string): SharedLink {
  const url = URL.parse(text)
  if (url?.protocol !== 'https:') {
    throw new FileError(`links must start with https://, found "${text}"`)
  }
  return { name: url.hostname.replace(/^www\./, ''), url: url.href }
}

/** Example: ` // none, bed, everywhere` after a value; links like https://… stay complete. */
const COMMENT = /\s\/\/ .*$/

function parseEntries(block: string, allowedKeys: string[]): Entries {
  const entries: Entries = new Map()
  for (const line of block.split(/\r?\n/).filter((text) => text.trim() !== '')) {
    const separator = line.indexOf(':')
    const key = line.slice(0, separator).trim()
    if (!allowedKeys.includes(key)) {
      throw new FileError(`unknown entry "${line}"; allowed are ${allowedKeys.join(', ')}`)
    }
    entries.set(
      key,
      line
        .slice(separator + 1)
        .replace(COMMENT, '')
        .trim(),
    )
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
