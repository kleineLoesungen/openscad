import type { CheatsheetEntry } from '../catalog.ts'
import { copyButton, element, externalLink, richText } from '../dom.ts'
import { currentLanguage, t, translate } from '../i18n.ts'
import { directLink, docsLink, links } from '../links.ts'
import { type Category, categories } from './categories.ts'
import { groupByCategory, searchEntries } from './search.ts'

type Selection = Category | 'fusion' | undefined

/** Kept while the page is open, so going back from an entry does not lose the search. */
const filter: { text: string; selection: Selection } = { text: '', selection: undefined }

/** Shows the whole cheatsheet, or a single entry if the address names it. */
export function cheatsheetPage(entries: CheatsheetEntry[], id?: string): HTMLElement {
  const content = id === undefined ? overview(entries) : singleEntry(entries, id)
  return element('div', { class: 'cheatsheet' }, ...content, documentation())
}

function singleEntry(entries: CheatsheetEntry[], id: string): HTMLElement[] {
  const entry = entries.find((candidate) => candidate.id === id)
  const back = element('a', { href: '#/cheatsheet', class: 'back' }, t('allEntries'))
  return [back, entry ? entryRow(entry, entries) : element('p', {}, t('entryNotFound'))]
}

function overview(entries: CheatsheetEntry[]): HTMLElement[] {
  const results = element('div', { class: 'results' })
  const navigation = element('div', { class: 'categories', role: 'group' })
  const update = () => {
    const matches = searchEntries(entries, filter.text)
    navigation.replaceChildren(...categoryButtons(matches, update))
    results.replaceChildren(...showResults(matches, entries))
  }
  const search = searchField(update)
  update()
  // Ready to type; on touch screens the keyboard would cover the page
  if (matchMedia('(hover: hover)').matches) requestAnimationFrame(() => search.focus())
  return [
    element('h1', {}, t('cheatsheetTitle')),
    element('div', { class: 'search-bar' }, search, navigation),
    results,
  ]
}

function searchField(onChange: () => void): HTMLInputElement {
  const label = t('searchCheatsheet')
  const input = element('input', { type: 'search', placeholder: label, 'aria-label': label })
  input.value = filter.text
  input.addEventListener('input', () => {
    filter.text = input.value
    onChange()
  })
  return input
}

/** Categories without a match are left out; the selected one stays, so it can be deselected. */
function categoryButtons(matches: CheatsheetEntry[], onChange: () => void): HTMLElement[] {
  const button = (selection: Selection, label: string) => {
    const isSelected = filter.selection === selection
    const node = element('button', { type: 'button', class: 'tag' }, label)
    node.setAttribute('aria-pressed', String(isSelected))
    node.addEventListener('click', () => {
      filter.selection = isSelected ? undefined : selection
      onChange()
    })
    return node
  }
  const groups = new Map(groupByCategory(matches, currentLanguage()))
  const keys = Object.keys(categories) as Category[]
  const hasFusionTerms = matches.some((entry) => entry.fusion)
  return [
    ...keys
      .filter((key) => groups.has(key) || filter.selection === key)
      .map((key) => button(key, translate(categories[key]))),
    ...(hasFusionTerms || filter.selection === 'fusion' ? [button('fusion', t('fromFusion'))] : []),
  ]
}

function showResults(matches: CheatsheetEntry[], all: CheatsheetEntry[]): HTMLElement[] {
  const { selection, text } = filter
  if (selection === 'fusion') return [fusionTable(matches)]

  const visible = selection ? matches.filter(({ category }) => category === selection) : matches
  if (visible.length === 0) return [element('p', {}, t('noResults'))]
  const isSearching = text.trim() !== ''
  if (isSearching) return visible.map((entry) => entryRow(entry, all)) // best match first
  return groupByCategory(visible, currentLanguage()).map(([category, members]) =>
    element(
      'section',
      {},
      element('h2', { class: 'category' }, translate(categories[category])),
      ...members.map((entry) => entryRow(entry, all)),
    ),
  )
}

/** Everything is visible at once, nothing has to be opened. */
function entryRow(entry: CheatsheetEntry, all: CheatsheetEntry[]): HTMLElement {
  return element(
    'article',
    { class: 'entry' },
    element(
      'div',
      { class: 'entry-text' },
      element('h3', {}, element('a', { href: `#/cheatsheet/${entry.id}` }, translate(entry.title))),
      element('p', {}, ...richText(translate(entry.description))),
      ...(entry.fusion
        ? [element('p', { class: 'note' }, `Fusion 360: ${translate(entry.fusion)}`)]
        : []),
      element('p', { class: 'entry-links' }, ...entryLinks(entry, all)),
    ),
    ...(entry.code ? [example(entry.code, entry.image)] : []),
  )
}

function entryLinks(entry: CheatsheetEntry, all: CheatsheetEntry[]): (HTMLElement | string)[] {
  const related = entry.related.flatMap((id) => {
    const other = all.find((candidate) => candidate.id === id)
    return other ? [element('a', { href: `#/cheatsheet/${id}` }, translate(other.title))] : []
  })
  const template = entry.template
    ? [
        element(
          'a',
          { href: `#/templates/${entry.template}` },
          `${t('template')}: ${entry.template}`,
        ),
      ]
    : []
  const website = entry.link ? [externalLink({ href: entry.link }, new URL(entry.link).host)] : []
  return [
    externalLink({ href: docsLink(entry.docs), class: 'docs' }, t('manual')),
    ...website,
    ...template,
    ...related,
    copyButton(directLink('cheatsheet', entry.id), t('copyLink')),
  ]
}

const example = (code: string, image: string | undefined): HTMLElement =>
  element(
    'div',
    { class: 'example' },
    ...(image ? [element('img', { src: image, alt: '', loading: 'lazy' })] : []),
    element('div', { class: 'code' }, element('pre', { tabindex: '0' }, code), copyButton(code)),
  )

function fusionTable(entries: CheatsheetEntry[]): HTMLElement {
  const rows = entries
    .flatMap((entry) => (entry.fusion ? [{ entry, term: translate(entry.fusion) }] : []))
    .sort((a, b) => a.term.localeCompare(b.term, currentLanguage()))
  return element(
    'table',
    {},
    element('tr', {}, element('th', {}, 'Fusion 360'), element('th', {}, 'OpenSCAD')),
    ...rows.map(({ entry, term }) =>
      element(
        'tr',
        {},
        element('td', {}, term),
        element(
          'td',
          {},
          element('a', { href: `#/cheatsheet/${entry.id}` }, translate(entry.title)),
        ),
      ),
    ),
  )
}

/** Always at the end of the page, whatever the search shows. */
const documentation = (): HTMLElement =>
  element(
    'aside',
    { class: 'documentation' },
    element('strong', {}, t('officialDocs')),
    externalLink({ href: links.manual }, t('manual')),
    externalLink({ href: links.languageReference }, t('languageReference')),
    externalLink({ href: links.officialCheatsheet }, t('officialCheatsheet')),
    externalLink({ href: links.tutorial }, 'Tutorial'),
    externalLink({ href: links.faq }, 'FAQ'),
  )
