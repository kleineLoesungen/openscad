import type { Translated } from '../catalog.ts'

export interface Filter {
  text: string
  tags: string[]
}

/** What models and templates have in common. */
export interface Searchable {
  id: string
  title?: Translated
  description: Translated
  tags: string[]
  keywords?: string
}

/** An item matches if it has every selected tag and contains every search word. */
export function filterItems<Item extends Searchable>(items: Item[], filter: Filter): Item[] {
  const words = filter.text.toLowerCase().split(/\s+/).filter(Boolean)
  return items.filter((item) => {
    const text = searchableText(item)
    const hasTags = filter.tags.every((tag) => item.tags.includes(tag))
    return hasTags && words.every((word) => text.includes(word))
  })
}

/** Both languages, so that "Stern" is found on the English page, too. */
const searchableText = ({ id, title, description, tags, keywords }: Searchable): string =>
  [id, title?.de, title?.en, description.de, description.en, keywords, ...tags]
    .join(' ')
    .toLowerCase()

export const collectTags = (items: Searchable[]): string[] =>
  [...new Set(items.flatMap((item) => item.tags))].sort()

/**
 * Tags that still lead to a result together with the current filter.
 * Selected tags stay in the list, so that they can always be deselected.
 */
export const findUsefulTags = (matches: Searchable[], filter: Filter): string[] =>
  [...new Set([...filter.tags, ...collectTags(matches)])].sort()
