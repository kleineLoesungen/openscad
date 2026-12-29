import { t } from './i18n.ts'

type Attributes = Record<string, string | boolean | ((event: Event) => void)>

/**
 * Creates an element. Children are added as text, never as HTML, so content cannot inject code.
 * Example: `element('a', { href: '#/skill' }, 'Skill')`
 */
export function element<Tag extends keyof HTMLElementTagNameMap>(
  tag: Tag,
  attributes: Attributes = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[Tag] {
  const node = document.createElement(tag)
  for (const [name, value] of Object.entries(attributes)) {
    if (typeof value === 'function') node.addEventListener(name, value)
    else if (typeof value === 'boolean') node.toggleAttribute(name, value)
    else node.setAttribute(name, value)
  }
  node.append(...children)
  return node
}

/** Opens in a new tab, so that the search and the model stay as they are. */
export const externalLink = (
  attributes: { href: string; class?: string },
  ...children: (Node | string)[]
): HTMLAnchorElement =>
  element('a', { ...attributes, target: '_blank', rel: 'noopener' }, ...children)

/** Turns `code` in backticks into code elements. */
export const richText = (text: string): (Node | string)[] =>
  text.split('`').map((part, index) => {
    const isCode = index % 2 === 1
    return isCode ? element('code', {}, part) : part
  })

const COPIED_MESSAGE_MS = 1500

/** @param text can be a function if the text changes while the button is visible */
export function copyButton(text: string | (() => string), label = t('copy')): HTMLButtonElement {
  const button = element('button', { type: 'button', 'aria-live': 'polite' }, label)
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(typeof text === 'function' ? text() : text)
      button.textContent = t('copied')
    } catch {
      button.textContent = t('copyFailed')
    }
    setTimeout(() => {
      button.textContent = label
    }, COPIED_MESSAGE_MS)
  })
  return button
}

export const codeBlock = (code: string): HTMLElement =>
  element(
    'div',
    { class: 'code' },
    element('pre', { tabindex: '0' }, element('code', {}, code)),
    copyButton(code),
  )
