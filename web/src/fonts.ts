/** File name and content of the fonts for text(). */
export type Fonts = Map<string, Uint8Array>

/**
 * OpenSCAD brings the Liberation fonts along on every system,
 * so text looks the same on the website and in the downloaded file.
 */
export const FONT_FILES = [
  'LiberationSans-Bold.ttf',
  'LiberationSerif-Bold.ttf',
  'LiberationMono-Bold.ttf',
]

export const usesText = (source: string): boolean => /\btext\s*\(/.test(source)

/** @param load reads one of FONT_FILES */
export const loadFonts = async (load: (fileName: string) => Promise<Uint8Array>): Promise<Fonts> =>
  new Map(await Promise.all(FONT_FILES.map(async (name) => [name, await load(name)] as const)))
