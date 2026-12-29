import { codeBlock, copyButton, element, externalLink, richText } from '../dom.ts'
import { t } from '../i18n.ts'
import { links } from '../links.ts'

const INSTALL_COMMANDS = `claude plugin marketplace add kleineLoesungen/openscad
claude plugin install openscad@openscad-skills`

/** How to build own models, by hand or with AI. */
export const guidePage = (rules: string): HTMLElement =>
  element(
    'div',
    { class: 'prose' },
    element('h1', {}, t('guideTitle')),
    ...buildByHand(),
    ...buildWithAi(rules),
  )

const buildByHand = (): HTMLElement[] => [
  element('h2', {}, t('byHand')),
  element(
    'ol',
    { class: 'steps' },
    step(t('stepInstall'), t('stepInstallText'), [
      externalLink({ href: links.releaseCandidate }, t('downloadOpenScad')),
    ]),
    step(t('stepTry'), t('stepTryText'), [
      element('a', { href: 'models/star.scad', download: '' }, t('downloadStar')),
    ]),
    step(t('stepStart'), t('stepStartText'), [
      element('a', { href: '#/templates/new_model' }, t('openNewModel')),
      element('a', { href: '#/cheatsheet' }, t('cheatsheet')),
    ]),
  ),
  element(
    'p',
    {},
    `${t('withoutInstall')} `,
    externalLink({ href: links.playground }, t('openPlayground')),
  ),
]

const step = (title: string, text: string, stepLinks: HTMLElement[]): HTMLElement =>
  element(
    'li',
    {},
    element('strong', {}, title),
    element('p', {}, ...richText(text)),
    element('p', { class: 'actions' }, ...stepLinks),
  )

const buildWithAi = (rules: string): HTMLElement[] => [
  element('h2', {}, t('withAi')),
  element('p', {}, t('rulesIntro')),
  element(
    'ul',
    {},
    element('li', {}, t('skillWrites')),
    element('li', {}, t('skillReviews')),
    element('li', {}, t('skillPrints')),
  ),
  element('h3', {}, t('anyChat')),
  element('p', {}, t('anyChatText')),
  element(
    'p',
    { class: 'actions' },
    copyButton(`${t('rulesPrompt')}\n\n${rules}`, t('copyRules')),
    element('a', { href: 'openscad-rules.md', download: '' }, t('downloadRules')),
    externalLink({ href: links.skill }, t('skillRules')),
  ),
  element('p', {}, t('checkAiCode')),
  element('h3', {}, 'Claude Code'),
  element('p', {}, t('skillInstall')),
  codeBlock(INSTALL_COMMANDS),
  element('p', {}, t('skillUse')),
  codeBlock(`/openscad:openscad ${t('skillPrompt')}`),
]
