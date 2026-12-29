import { element } from '../dom.ts'
import { t } from '../i18n.ts'
import { collectTags, type Filter, filterItems, findUsefulTags, type Searchable } from './search.ts'

/** Search field and tags above a list; `filter` is changed, so the caller can keep it. */
export function filteredList<Item extends Searchable>(
  items: Item[],
  filter: Filter,
  options: { searchLabel: string; listClass: string; showItem: (item: Item) => HTMLElement },
): HTMLElement {
  const results = element('div', { class: options.listClass })
  const tagButtons = new Map(collectTags(items).map((tag) => [tag, tagButton(tag)]))
  const update = () => {
    const matches = filterItems(items, filter)
    results.replaceChildren(
      ...(matches.length > 0 ? matches.map(options.showItem) : [element('p', {}, t('noResults'))]),
    )
    const usefulTags = findUsefulTags(matches, filter)
    for (const [tag, button] of tagButtons) {
      button.hidden = !usefulTags.includes(tag)
      button.setAttribute('aria-pressed', String(filter.tags.includes(tag)))
    }
  }
  for (const [tag, button] of tagButtons) {
    button.addEventListener('click', () => {
      toggleTag(filter, tag)
      update()
    })
  }
  update()
  return element(
    'div',
    {},
    element(
      'div',
      { class: 'filter' },
      searchField(options.searchLabel, filter, update),
      ...tagButtons.values(),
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

const tagButton = (tag: string): HTMLButtonElement =>
  element('button', { type: 'button', class: 'tag' }, `#${tag}`)

function toggleTag(filter: Filter, tag: string): void {
  const isSelected = filter.tags.includes(tag)
  filter.tags = isSelected ? filter.tags.filter((other) => other !== tag) : [...filter.tags, tag]
}
