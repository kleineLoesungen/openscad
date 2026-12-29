import { codeBlock, element, externalLink } from '../dom.ts'
import { t } from '../i18n.ts'
import { links } from '../links.ts'

const INSTALL_COMMANDS = `claude plugin marketplace add kleineLoesungen/openscad
claude plugin install openscad@openscad-skills`

export const skillPage = (): HTMLElement =>
  element(
    'div',
    { class: 'prose' },
    element('h1', {}, t('skill')),
    element('p', { class: 'lead' }, t('skillIntro')),
    element(
      'ul',
      {},
      element('li', {}, t('skillWrites')),
      element('li', {}, t('skillReviews')),
      element('li', {}, t('skillPrints')),
    ),
    element('h2', {}, t('skillInstall')),
    codeBlock(INSTALL_COMMANDS),
    element('h2', {}, t('skillUse')),
    codeBlock(`/openscad:openscad ${t('skillPrompt')}`),
    element('p', {}, externalLink({ href: links.skill }, t('skillRules'))),
    element('p', {}, element('a', { href: '#/cheatsheet' }, t('cheatsheet'))),
  )
