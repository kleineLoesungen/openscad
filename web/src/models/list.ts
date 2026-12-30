import type { Model } from '../catalog.ts'
import { element } from '../dom.ts'
import { filteredList } from '../filter/filtered-list.ts'
import type { Filter } from '../filter/search.ts'
import { t, translate } from '../i18n.ts'

/** Kept while the page is open, so going back from a model does not lose the search. */
const filter: Filter = { text: '', tags: [] }

export const modelList = (models: Model[]): HTMLElement =>
  element(
    'div',
    {},
    element('h1', {}, t('intro')),
    filteredList(sortDraftsLast(models), filter, {
      searchLabel: t('search'),
      listClass: 'sheets',
      showItem: modelCard,
    }),
  )

const sortDraftsLast = (models: Model[]): Model[] => [
  ...models.filter(({ status }) => status === 'public'),
  ...models.filter(({ status }) => status === 'draft'),
]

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
      ...(model.status === 'draft' ? [element('span', { class: 'draft-stamp' }, t('draft'))] : []),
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
