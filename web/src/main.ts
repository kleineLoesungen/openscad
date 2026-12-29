import type { Catalog } from './catalog.ts'
import { cheatsheetPage } from './cheatsheet/page.ts'
import { element, externalLink } from './dom.ts'
import { guidePage } from './guide/page.ts'
import { currentLanguage, t, toggleLanguage, translate } from './i18n.ts'
import { links } from './links.ts'
import { showModel } from './models/detail.ts'
import { modelList } from './models/list.ts'
import { templatePage } from './templates/page.ts'
import { currentTheme, onSystemThemeChange, toggleTheme } from './theme.ts'
import { topButton } from './top-button.ts'

/** Stops what the visible page keeps running, for example the 3D view. */
let leavePage = () => {}

async function start() {
  const response = await fetch('catalog.json')
  if (!response.ok) throw new Error(`catalog.json: HTTP ${response.status}`)
  const catalog: Catalog = await response.json()

  const showCurrentPage = () => showPage(catalog)
  addEventListener('hashchange', () => {
    showCurrentPage()
    scrollTo(0, 0)
  })
  onSystemThemeChange(showCurrentPage)
  showCurrentPage()
}

/**
 * Addresses: #/models, #/models/star, #/templates/slot, #/cheatsheet/hull, #/guide
 * Pages like models/star/ have no hash and name their entry in <meta name="route">.
 */
function showPage(catalog: Catalog) {
  leavePage()
  leavePage = () => {}
  const pageRoute = document.querySelector<HTMLMetaElement>('meta[name="route"]')?.content ?? ''
  const route = location.hash.replace(/^#\//, '') || pageRoute
  const [name = 'models', id] = route.split('/').filter(Boolean)
  const section = name === 'skill' ? 'guide' : name // old links to the page about the skill
  document.documentElement.lang = currentLanguage()
  document.title = pageTitle(catalog, section, id)

  const main = element('main')
  const pageHeader = header(section, catalog)
  document.body.replaceChildren(pageHeader, main, footer(), topButton(pageHeader))
  if (section === 'templates') main.append(templatePage(catalog.templates, id))
  else if (section === 'cheatsheet') main.append(cheatsheetPage(catalog.cheatsheet, id))
  else if (section === 'guide') main.append(guidePage(catalog.rules))
  else if (id) leavePage = showModel(main, catalog.models, id, location.hash ? '' : location.search)
  else main.append(modelList(catalog.models))
}

function pageTitle(catalog: Catalog, section: string, id: string | undefined): string {
  const model = catalog.models.find((candidate) => candidate.id === id)
  if (section === 'models' && model) return translate(model.title)
  const entry = catalog.cheatsheet.find((candidate) => candidate.id === id)
  if (section === 'cheatsheet') return entry ? translate(entry.title) : t('cheatsheetTitle')
  if (section === 'guide') return t('guideTitle')
  return section === 'templates' && id ? id : t('pageTitle')
}

function header(section: string, catalog: Catalog): HTMLElement {
  const link = (name: 'models' | 'templates' | 'cheatsheet' | 'guide') => {
    const isCurrent = section === name
    return element(
      'a',
      { href: `#/${name}`, ...(isCurrent && { 'aria-current': 'page' }) },
      t(name),
    )
  }
  const refreshAfter = (change: () => void) => () => {
    change()
    showPage(catalog)
  }
  const themeButton = element(
    'button',
    { type: 'button', title: t('switchTheme'), click: refreshAfter(toggleTheme) },
    currentTheme() === 'dark' ? t('toLight') : t('toDark'),
  )
  const isGerman = currentLanguage() === 'de'
  const languageButton = element(
    'button',
    { type: 'button', lang: isGerman ? 'en' : 'de', click: refreshAfter(toggleLanguage) },
    isGerman ? 'English' : 'Deutsch',
  )
  return element(
    'header',
    {},
    element('a', { href: '#/models', class: 'brand' }, 'kleineLoesungen/openscad'),
    element('nav', {}, link('models'), link('templates'), link('cheatsheet'), link('guide')),
    element('div', { class: 'switches' }, languageButton, themeButton),
  )
}

const footer = () =>
  element(
    'footer',
    {},
    element('p', {}, t('license')),
    element(
      'p',
      {},
      externalLink({ href: links.repository }, 'GitHub'),
      ' ',
      externalLink({ href: 'https://github.com/openscad/openscad' }, 'OpenSCAD'),
    ),
  )

start().catch((error) => {
  console.error(error)
  document.body.replaceChildren(element('main', {}, element('p', {}, t('loadFailed'))))
})
