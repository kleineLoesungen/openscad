import { element } from '../dom.ts'
import { t } from '../i18n.ts'
import { collectTags, type Filter, filterItems, type Searchable } from './search.ts'

/** Search field and tags above a list; `filter` is changed, so the caller can keep it. */
export function filteredList<Item extends Searchable>(
  items: Item[],
  filter: Filter,
  options: { searchLabel: string; listClass: string; showItem: (item: Item) => HTMLElement },
): HTMLElement {
  const results = element('div', { class: options.listClass })
  const showResults = () => {
    const matches = filterItems(items, filter)
    results.replaceChildren(
      ...(matches.length > 0 ? matches.map(options.showItem) : [element('p', {}, t('noResults'))]),
    )
  }
  showResults()
  return element(
    'div',
    {},
    element(
      'div',
      { class: 'filter' },
      searchField(options.searchLabel, filter, showResults),
      ...collectTags(items).map((tag) => tagButton(tag, filter, showResults)),
    ),
    results,
  )
}

function searchField(label: string, filter: Filter, onChange: () => void): HTMLInputElement {
  const input = element('input', { type: 'search', placeholder: label, 'aria-label': label })
  input.value = filter.text
  input.addEventListener('input', () => {
    filter.text = input.value
    onChange()
  })
  return input
}

function tagButton(tag: string, filter: Filter, onChange: () => void): HTMLButtonElement {
  const isSelected = () => filter.tags.includes(tag)
  const button = element('button', { type: 'button', class: 'tag' }, `#${tag}`)
  button.setAttribute('aria-pressed', String(isSelected()))
  button.addEventListener('click', () => {
    filter.tags = isSelected()
      ? filter.tags.filter((other) => other !== tag)
      : [...filter.tags, tag]
    button.setAttribute('aria-pressed', String(isSelected()))
    onChange()
  })
  return button
}
