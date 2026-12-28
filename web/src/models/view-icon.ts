import type { View } from './viewer.ts'

/** Corners of a cube seen diagonally in a 24 × 24 picture. */
const TOP = '12,2'
const BOTTOM = '12,22'
const UPPER_LEFT = '3.3,7'
const UPPER_RIGHT = '20.7,7'
const LOWER_LEFT = '3.3,17'
const LOWER_RIGHT = '20.7,17'
/** The nearest and the farthest corner lie on the same point. */
const CENTER = '12,12'

const OUTLINE = [TOP, UPPER_RIGHT, LOWER_RIGHT, BOTTOM, LOWER_LEFT, UPPER_LEFT]

const FACES = {
  front: [CENTER, UPPER_RIGHT, LOWER_RIGHT, BOTTOM],
  left: [CENTER, BOTTOM, LOWER_LEFT, UPPER_LEFT],
  top: [CENTER, UPPER_LEFT, TOP, UPPER_RIGHT],
  back: [CENTER, TOP, UPPER_LEFT, LOWER_LEFT],
  right: [CENTER, LOWER_RIGHT, UPPER_RIGHT, TOP],
  bottom: [CENTER, LOWER_LEFT, BOTTOM, LOWER_RIGHT],
}

const VISIBLE_EDGES = [UPPER_LEFT, UPPER_RIGHT, BOTTOM]
const HIDDEN_EDGES = [TOP, LOWER_LEFT, LOWER_RIGHT]

/** A cube with the side filled that the view shows. Hidden sides are seen through the cube. */
export function createViewIcon(view: View): SVGSVGElement {
  const isHidden = view === 'back' || view === 'right' || view === 'bottom'
  const edges = isHidden ? HIDDEN_EDGES : VISIBLE_EDGES
  const icon = svgElement('svg', { viewBox: '0 0 24 24', class: 'icon', 'aria-hidden': 'true' })
  if (view !== 'diagonal') {
    icon.append(svgElement('polygon', { points: FACES[view].join(' '), class: 'icon-face' }))
  }
  icon.append(
    svgElement('polygon', { points: OUTLINE.join(' ') }),
    ...edges.map((corner) => svgElement('polyline', { points: `${CENTER} ${corner}` })),
  )
  return icon
}

function svgElement<Tag extends keyof SVGElementTagNameMap>(
  tag: Tag,
  attributes: Record<string, string>,
): SVGElementTagNameMap[Tag] {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value)
  return node
}
