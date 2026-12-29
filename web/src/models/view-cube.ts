import { element } from '../dom.ts'
import { t } from '../i18n.ts'
import type { View } from './viewer.ts'

export interface ViewCube {
  node: HTMLElement
  /** `worldToCamera` is the camera's 4 × 4 matrix, column by column as three.js stores it. */
  turn(worldToCamera: number[]): void
}

const FACES = ['front', 'back', 'left', 'right', 'top', 'bottom'] as const

/**
 * A cube that turns with the part; clicking a side looks from there.
 * It is drawn with CSS, so its labels stay sharp. Keyboards and screen readers use the buttons
 * below the picture, which do the same.
 */
export function createViewCube(lookFrom: (view: View) => void): ViewCube {
  const faces = FACES.map((view) => {
    const attributes = { type: 'button', class: `face face-${view}`, tabindex: '-1' }
    return element('button', { ...attributes, click: () => lookFrom(view) }, t(`${view}View`))
  })
  const cube = element('div', { class: 'cube' }, ...faces)
  return {
    node: element('div', { class: 'view-cube', 'aria-hidden': 'true' }, cube),
    turn(worldToCamera) {
      cube.style.transform = `matrix3d(${toCssRotation(worldToCamera).join()})`
    },
  }
}

/** Keeps only the rotation. In CSS y points down, so the entries that mix y with x or z flip. */
export function toCssRotation(matrix: number[]): number[] {
  return matrix.map((value, index) => {
    const column = Math.floor(index / 4)
    const row = index % 4
    if (column === 3 || row === 3) return column === row ? 1 : 0
    const isFlipped = (column === 1) !== (row === 1)
    return isFlipped ? -value : value
  })
}
