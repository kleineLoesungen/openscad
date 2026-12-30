import { element, externalLink } from '../dom.ts'
import { t } from '../i18n.ts'
import { links } from '../links.ts'
import { create3mf } from './export-3mf.ts'
import { parseStl } from './mesh.ts'
import { canShareStl, createStlFile, shareFile } from './share.ts'

export type Downloads = ReturnType<typeof createDownloads>

/** Buttons that save or share the rendered model, with help for printing from a phone. */
export function createDownloads(id: string, createName: () => string) {
  let stl: Uint8Array | undefined
  const message = element('p', { class: 'share-message', role: 'status' })
  const button = (label: string, className: string, use: (stl: Uint8Array) => void) =>
    element(
      'button',
      { type: 'button', class: className, disabled: true, click: () => stl && use(stl) },
      label,
    )
  const share = async (content: Uint8Array) => {
    const file = createStlFile(createName(), content)
    message.textContent = ''
    if (await shareFile(file)) return
    saveFile(file.name, file)
    message.textContent = t('shareRefused')
  }
  const buttons = [
    button(t('download3mf'), 'primary', (content) =>
      saveFile(`${createName()}.3mf`, toBlob(create3mf(parseStl(content)))),
    ),
    button(t('downloadStl'), 'primary', (content) =>
      saveFile(`${createName()}.stl`, toBlob(content)),
    ),
    ...(canShareStl() ? [button(t('shareStl'), 'share', share)] : []),
  ]
  const scad = element('a', { href: `models/${id}.scad`, download: '' }, t('downloadScad'))
  const source = externalLink({ href: links.model(id) }, t('sourceCode'))
  return {
    node: element('div', { class: 'downloads' }, ...buttons, scad, source, message, phoneHelp()),
    /** Without a file the buttons are disabled, so nobody prints an outdated shape. */
    offer(file: Uint8Array | undefined) {
      stl = file
      for (const each of buttons) each.disabled = !file
    },
  }
}

/** What the apps of the printer manufacturers do with a file from the phone. */
function phoneHelp(): HTMLElement {
  const app = (name: string, text: string) => [element('dt', {}, name), element('dd', {}, text)]
  return element(
    'details',
    { class: 'phone-help' },
    element('summary', {}, t('printFromPhone')),
    element(
      'dl',
      {},
      ...app('Prusa', t('phonePrusa')),
      ...app('Creality Cloud', t('phoneCreality')),
      ...app('Bambu Handy', t('phoneBambu')),
    ),
  )
}

const toBlob = (content: Uint8Array): Blob => new Blob([content as Uint8Array<ArrayBuffer>])

function saveFile(name: string, content: Blob): void {
  const url = URL.createObjectURL(content)
  element('a', { href: url, download: name }).click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
