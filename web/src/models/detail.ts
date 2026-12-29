import type { Model } from '../catalog.ts'
import { copyButton, element, externalLink } from '../dom.ts'
import { t, translate } from '../i18n.ts'
import { directLink, links } from '../links.ts'
import { customizer } from './customizer.ts'
import { RenderEngine, type RenderResult } from './engine.ts'
import { create3mf } from './export-3mf.ts'
import { measureSize, parseStl } from './mesh.ts'
import { initialValues, type ParameterValues, toDefinitions } from './parameters.ts'
import { createViewIcon } from './view-icon.ts'
import { createViewer, type View, type Viewer, views } from './viewer.ts'

/** Kept while the page is open, so switching language or theme does not lose the values. */
const valuesByModel = new Map<string, ParameterValues>()

/** Shows one model and returns a function that stops it. */
export function showModel(main: HTMLElement, models: Model[], id: string): () => void {
  const back = element('a', { href: '#/models', class: 'back' }, t('back'))
  const model = models.find((candidate) => candidate.id === id)
  if (!model) {
    main.append(back, element('p', {}, t('notFound')))
    return () => {}
  }

  const stage = createStage()
  const form = element('form', { submit: (event) => event.preventDefault() })
  const downloads = createDownloads(model.id)
  main.append(
    back,
    element('h1', {}, translate(model.title)),
    element('p', { class: 'lead' }, translate(model.description)),
    sharing(model),
    element(
      'div',
      { class: 'workbench' },
      stage.node,
      element('div', { class: 'controls' }, downloads.node, form),
    ),
  )
  const viewer = tryCreateViewer(stage)
  const stopRendering = connect(model, form, stage, downloads, viewer)
  return () => {
    stopRendering()
    viewer?.dispose()
  }
}

/** Links to the model on other websites and the address to use there. */
function sharing({ id, links: sharedLinks }: Model): HTMLElement {
  const anchors = sharedLinks.map(({ name, url, logo }) =>
    externalLink(
      { href: url, class: 'shared-link' },
      ...(logo ? [element('img', { src: logo, alt: '' })] : []),
      name,
    ),
  )
  return element(
    'p',
    { class: 'sharing' },
    ...(anchors.length > 0 ? [t('alsoOn'), ...anchors] : []),
    copyButton(directLink('models', id), t('copyLink')),
  )
}

type Stage = ReturnType<typeof createStage>
type Downloads = ReturnType<typeof createDownloads>

function createStage() {
  const status = element('p', { class: 'status', role: 'status' }, t('loading'))
  const dimension = element('span', { class: 'dimension' })
  const view = element('div', { class: 'view', role: 'group', 'aria-label': t('view3d') })
  const viewButtons = element('div', { class: 'views', role: 'group', 'aria-label': t('views') })
  const picture = element('div', { class: 'picture' }, view, status, dimension)
  const node = element('div', { class: 'stage' }, picture, viewButtons)
  return { node, view, status, dimension, viewButtons }
}

function tryCreateViewer(stage: Stage): Viewer | undefined {
  try {
    const viewer = createViewer(stage.view)
    stage.viewButtons.append(...views.map((view) => viewButton(view, viewer)))
    return viewer
  } catch (error) {
    console.error(error)
    stage.view.append(element('p', {}, t('noWebGl')))
    stage.viewButtons.hidden = true
    return undefined
  }
}

const viewButton = (view: View, viewer: Viewer): HTMLButtonElement =>
  element(
    'button',
    {
      type: 'button',
      title: t(`${view}View`),
      'aria-label': t(`${view}View`),
      click: () => viewer.lookFrom(view),
    },
    createViewIcon(view),
  )

function createDownloads(id: string) {
  let stl: Uint8Array | undefined
  const button = (label: string, extension: string, convert: (stl: Uint8Array) => Uint8Array) =>
    element(
      'button',
      {
        type: 'button',
        class: 'primary',
        disabled: true,
        click: () => stl && saveFile(`${id}.${extension}`, convert(stl)),
      },
      label,
    )
  const buttons = [
    button(t('download3mf'), '3mf', (file) => create3mf(parseStl(file))),
    button(t('downloadStl'), 'stl', (file) => file),
  ]
  const source = externalLink({ href: links.model(id) }, t('sourceCode'))
  return {
    node: element('div', { class: 'downloads' }, ...buttons, source),
    /** Without a file the buttons are disabled, so nobody prints an outdated shape. */
    offer(file: Uint8Array | undefined) {
      stl = file
      for (const each of buttons) each.disabled = !file
    },
  }
}

function saveFile(name: string, content: Uint8Array): void {
  const url = URL.createObjectURL(new Blob([content as Uint8Array<ArrayBuffer>]))
  element('a', { href: url, download: name }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** Connects form, OpenSCAD, 3D view and downloads. */
function connect(
  model: Model,
  form: HTMLFormElement,
  stage: Stage,
  downloads: Downloads,
  viewer: Viewer | undefined,
): () => void {
  let source: string | undefined
  let isStopped = false

  const showResult = (result: RenderResult) => {
    const isRendered = 'stl' in result
    stage.node.classList.toggle('failed', !isRendered)
    stage.status.textContent = isRendered ? '' : errorText(result)
    downloads.offer(isRendered ? result.stl : undefined)
    if (!isRendered) return
    const triangles = parseStl(result.stl)
    stage.dimension.textContent = `${measureSize(triangles).join(' × ')} mm`
    viewer?.show(triangles)
  }
  const engine = new RenderEngine(showResult)

  const values = valuesByModel.get(model.id) ?? initialValues(model.parameters)
  valuesByModel.set(model.id, values)
  const render = () => {
    if (source === undefined) return
    stage.status.textContent = t('rendering')
    downloads.offer(undefined)
    engine.render({ source, definitions: toDefinitions(values) })
  }
  const showForm = () => {
    const reset = element('button', { type: 'button' }, t('reset'))
    reset.addEventListener('click', () => {
      Object.assign(values, initialValues(model.parameters))
      showForm()
      render()
    })
    form.replaceChildren(...customizer(model.parameters, values, render), reset)
  }
  showForm()

  loadSource(model.id)
    .then((text) => {
      source = text
      if (!isStopped) render()
    })
    .catch((error) => showResult({ error: String(error) }))

  return () => {
    isStopped = true
    engine.stop()
  }
}

async function loadSource(id: string): Promise<string> {
  const response = await fetch(`models/${id}.scad`)
  if (!response.ok) throw new Error(`models/${id}.scad: HTTP ${response.status}`)
  return response.text()
}

const errorText = (result: { error: string } | { timeout: true }): string =>
  'timeout' in result ? t('timeout') : result.error
