import type { Catalog } from './catalog.ts'
import { element } from './dom.ts'
import { currentLanguage, t, toggleLanguage } from './i18n.ts'
import { links } from './links.ts'
import { showModel } from './models/detail.ts'
import { modelList } from './models/list.ts'
import { skillPage } from './skill/page.ts'
import { templatePage } from './templates/page.ts'
import { currentTheme, onSystemThemeChange, toggleTheme } from './theme.ts'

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

/** Addresses: #/models, #/models/star, #/templates, #/skill */
function showPage(catalog: Catalog) {
  leavePage()
  leavePage = () => {}
  const [section = 'models', id] = location.hash.replace(/^#\//, '').split('/').filter(Boolean)
  document.documentElement.lang = currentLanguage()
  document.title = t('pageTitle')

  const main = element('main')
  document.body.replaceChildren(header(section, catalog), main, footer())
  if (section === 'templates') main.append(templatePage(catalog.templates))
  else if (section === 'skill') main.append(skillPage())
  else if (id) leavePage = showModel(main, catalog.models, id)
  else main.append(modelList(catalog.models))
}

function header(section: string, catalog: Catalog): HTMLElement {
  const link = (name: 'models' | 'templates' | 'skill') => {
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
    element('nav', {}, link('models'), link('templates'), link('skill')),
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
      element('a', { href: links.repository }, 'GitHub'),
      ' ',
      element('a', { href: 'https://github.com/openscad/openscad' }, 'OpenSCAD'),
    ),
  )

start().catch((error) => {
  console.error(error)
  document.body.replaceChildren(element('main', {}, element('p', {}, t('loadFailed'))))
})
