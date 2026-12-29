import type { Template } from '../catalog.ts'
import { codeBlock, copyButton, element, externalLink } from '../dom.ts'
import { filteredList } from '../filter/filtered-list.ts'
import type { Filter } from '../filter/search.ts'
import { t, translate } from '../i18n.ts'
import { directLink, links } from '../links.ts'

/** Kept while the page is open, like the filter of the models. */
const filter: Filter = { text: '', tags: [] }

/** Shows all templates, or a single one if the address names it. */
export function templatePage(templates: Template[], id?: string): HTMLElement {
  if (!id) return templateList(templates)
  const template = templates.find((candidate) => candidate.id === id)
  return element(
    'div',
    {},
    element('a', { href: '#/templates', class: 'back' }, t('allTemplates')),
    template ? templateRow(template, { isOpen: true }) : element('p', {}, t('templateNotFound')),
  )
}

const templateList = (templates: Template[]): HTMLElement =>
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
      externalLink({ href: links.templateGuide }, t('templatesInstall')),
    ),
    filteredList(templates, filter, {
      searchLabel: t('searchTemplates'),
      listClass: 'blocks',
      showItem: (template) => templateRow(template),
    }),
  )

function templateRow(template: Template, { isOpen = false } = {}): HTMLElement {
  const image = template.hasImage
    ? [element('img', { src: `images/template-${template.id}.png`, alt: '', loading: 'lazy' })]
    : []
  const usage = template.example
    ? [element('p', {}, `${t('usage')}: `, element('code', { class: 'usage' }, template.example))]
    : []
  return element(
    'section',
    { class: 'block' },
    element('div', { class: 'block-image' }, ...image),
    element(
      'div',
      { class: 'block-text' },
      element('h2', {}, element('a', { href: `#/templates/${template.id}` }, template.id)),
      element('p', {}, translate(template.description)),
      element('p', { class: 'tags' }, template.tags.map((tag) => `#${tag}`).join(' ')),
      ...usage,
      element(
        'div',
        { class: 'sharing' },
        copyButton(template.code),
        copyButton(directLink('templates', template.id), t('copyLink')),
      ),
      element(
        'details',
        { open: isOpen },
        element('summary', {}, t('showCode')),
        codeBlock(template.code),
      ),
    ),
  )
}
