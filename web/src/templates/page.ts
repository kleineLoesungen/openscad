import type { Template } from '../catalog.ts'
import { codeBlock, copyButton, element } from '../dom.ts'
import { filteredList } from '../filter/filtered-list.ts'
import type { Filter } from '../filter/search.ts'
import { t, translate } from '../i18n.ts'
import { links } from '../links.ts'

/** Kept while the page is open, like the filter of the models. */
const filter: Filter = { text: '', tags: [] }

export const templatePage = (templates: Template[]): HTMLElement =>
  element(
    'div',
    {},
    element('h1', {}, t('templates')),
    element('p', { class: 'lead' }, t('templatesIntro')),
    element(
      'p',
      {},
      element('a', { href: 'openscad-templates.zip', download: '' }, t('templatesDownload')),
      ' ',
      element('a', { href: links.templateGuide }, t('templatesInstall')),
    ),
    filteredList(templates, filter, {
      searchLabel: t('searchTemplates'),
      listClass: 'blocks',
      showItem: templateRow,
    }),
  )

function templateRow(template: Template): HTMLElement {
  const image = template.hasImage
    ? [element('img', { src: `images/template-${template.id}.png`, alt: '', loading: 'lazy' })]
    : []
  const usage = template.example
    ? [element('p', {}, `${t('usage')}: `, element('code', {}, template.example))]
    : []
  return element(
    'section',
    { class: 'block' },
    element('div', { class: 'block-image' }, ...image),
    element(
      'div',
      { class: 'block-text' },
      element('h2', {}, template.id),
      element('p', {}, translate(template.description)),
      element('p', { class: 'tags' }, template.tags.map((tag) => `#${tag}`).join(' ')),
      ...usage,
      copyButton(template.code),
      element('details', {}, element('summary', {}, t('showCode')), codeBlock(template.code)),
    ),
  )
}
