import { element } from './dom.ts'
import { t } from './i18n.ts'

/** Floating button back to the top; appears once the header is more than one screen away. */
export function topButton(header: HTMLElement): HTMLButtonElement {
  const label = t('toTop')
  const button = element(
    'button',
    {
      type: 'button',
      class: 'to-top',
      hidden: true,
      title: label,
      'aria-label': label,
      click: scrollToTop,
    },
    '↑',
  )
  const observer = new IntersectionObserver(
    ([entry]) => {
      button.hidden = entry?.isIntersecting ?? true
    },
    { rootMargin: '100% 0px 0px' },
  )
  observer.observe(header)
  return button
}

function scrollToTop() {
  const prefersNoMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
  scrollTo({ top: 0, behavior: prefersNoMotion ? 'instant' : 'smooth' })
}
