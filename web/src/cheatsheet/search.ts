import type { CheatsheetEntry, Language } from '../catalog.ts'
import { filterItems } from '../filter/search.ts'
import { type Category, categoryKeys } from './categories.ts'

/** Words in the title count most, then the synonyms, then the text. */
export function searchEntries(entries: CheatsheetEntry[], text: string): CheatsheetEntry[] {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean)
  const score = ({ title, keywords }: CheatsheetEntry) => {
    const titles = `${title.de} ${title.en}`.toLowerCase()
    const synonyms = keywords.toLowerCase()
    return (
      2 * words.filter((word) => titles.includes(word)).length +
      // "round" should find "Round all edges" before "Playground"
      words.filter((word) => startsAnyWord(titles, word)).length +
      words.filter((word) => synonyms.includes(word)).length
    )
  }
  return filterItems(entries, { text, tags: [] }).sort((a, b) => score(b) - score(a))
}

const startsAnyWord = (text: string, start: string): boolean => ` ${text}`.includes(` ${start}`)

/** Entries by category in the order of the page, sorted by title; empty categories are left out. */
export function groupByCategory(
  entries: CheatsheetEntry[],
  language: Language,
): [Category, CheatsheetEntry[]][] {
  return categoryKeys
    .map((category): [Category, CheatsheetEntry[]] => [
      category,
      entries
        .filter((entry) => entry.category === category)
        .sort((a, b) => a.title[language].localeCompare(b.title[language], language)),
    ])
    .filter(([, members]) => members.length > 0)
}
