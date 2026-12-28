import type { Template } from '../catalog.ts'
import { codeBlock, copyButton, element } from '../dom.ts'
import { t, translate } from '../i18n.ts'
import { links } from '../links.ts'

export const templatePage = (templates: Template[]): HTMLElement =>
  element(
    'div',
    {},
    element('h1', {}, t('templates')),
    element('p', { class: 'lead' }, t('templatesIntro')),
    element('p', {}, element('a', { href: links.templateGuide }, t('templatesInstall'))),
    element('div', { class: 'blocks' }, ...templates.map(templateRow)),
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
      ...usage,
      copyButton(template.code),
      element('details', {}, element('summary', {}, t('showCode')), codeBlock(template.code)),
    ),
  )
}
