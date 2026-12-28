/**
 * Platforms where models are shared. The key is the entry in the front matter of a model.
 * To support another platform, add it here and to the template new_model. Its logo is shown if
 * public/logos has an SVG file named like the key.
 */
export const platforms = {
  makerworld: { name: 'MakerWorld', domain: 'makerworld.com' },
  printables: { name: 'Printables', domain: 'printables.com' },
  thingiverse: { name: 'Thingiverse', domain: 'thingiverse.com' },
} as const

export type Platform = keyof typeof platforms

export const platformKeys = Object.keys(platforms) as Platform[]
