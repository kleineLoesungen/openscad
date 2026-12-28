import type { Model } from '../catalog.ts'
import { element } from '../dom.ts'
import { t, translate } from '../i18n.ts'
import { collectTags, type Filter, filterModels } from './search.ts'

/** Kept while the page is open, so going back from a model does not lose the search. */
const filter: Filter = { text: '', tags: [] }

export function modelList(models: Model[]): HTMLElement {
  const results = element('div', { class: 'sheets', 'aria-live': 'polite' })
  const showResults = () => {
    const matches = filterModels(models, filter)
    results.replaceChildren(
      ...(matches.length > 0 ? matches.map(modelCard) : [element('p', {}, t('noResults'))]),
    )
  }
  showResults()
  return element(
    'div',
    {},
    element('h1', {}, t('intro')),
    element(
      'div',
      { class: 'filter' },
      searchField(showResults),
      ...collectTags(models).map((tag) => tagButton(tag, showResults)),
    ),
    results,
  )
}

function searchField(onChange: () => void): HTMLInputElement {
  const label = t('search')
  const input = element('input', { type: 'search', placeholder: label, 'aria-label': label })
  input.value = filter.text
  input.addEventListener('input', () => {
    filter.text = input.value
    onChange()
  })
  return input
}

function tagButton(tag: string, onChange: () => void): HTMLButtonElement {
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

/** A drawing sheet: the part with its dimensions, below it the title block. */
function modelCard(model: Model): HTMLElement {
  const [width, depth, height] = model.size
  return element(
    'a',
    { class: 'sheet', href: `#/models/${model.id}` },
    element(
      'div',
      { class: 'drawing' },
      element('img', { src: `images/${model.id}.png`, alt: '', loading: 'lazy' }),
      element('span', { class: 'dimension' }, `${width} × ${depth} × ${height} mm`),
    ),
    element(
      'div',
      { class: 'title-block' },
      element('h2', {}, translate(model.title)),
      element('p', {}, translate(model.description)),
      element('p', { class: 'tags' }, model.tags.map((tag) => `#${tag}`).join(' ')),
    ),
  )
}
