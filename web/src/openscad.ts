import { createOpenSCAD } from 'openscad-wasm-prebuilt'

/** OpenSCAD stopped; the message is meant for the person using the model. */
export class OpenScadError extends Error {}

const INPUT_FILE = '/model.scad'
const OUTPUT_FILE = '/output'

/** Where OpenSCAD looks for fonts, and the settings it needs to find them there. */
const FONT_FOLDER = '/fonts'
const FONT_SETTINGS = `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig><dir>${FONT_FOLDER}</dir></fontconfig>`

/**
 * Runs OpenSCAD once and returns the exported file.
 * Every run needs a fresh instance, because OpenSCAD keeps state between runs.
 * @param font TTF file for text(), which draws nothing without it
 * @throws OpenScadError if the model has errors or is empty
 */
export async function runOpenScad(
  source: string,
  args: string[],
  font?: Uint8Array,
): Promise<Uint8Array> {
  const log: string[] = []
  const write = (line: string) => log.push(line)
  const openScad = await createOpenSCAD({ print: write, printErr: write })
  const instance = openScad.getInstance()
  instance.FS.writeFile(INPUT_FILE, source)
  if (font) {
    instance.FS.mkdir(FONT_FOLDER)
    instance.FS.writeFile(`${FONT_FOLDER}/fonts.conf`, FONT_SETTINGS)
    instance.FS.writeFile(`${FONT_FOLDER}/font.ttf`, font)
  }

  let exitCode: number
  try {
    exitCode = instance.callMain([INPUT_FILE, '-o', OUTPUT_FILE, ...args])
  } catch (error) {
    throw new OpenScadError(findErrorMessage(log) ?? `OpenSCAD crashed: ${error}`)
  }
  if (exitCode !== 0) {
    throw new OpenScadError(findErrorMessage(log) ?? 'OpenSCAD could not render this model')
  }
  return instance.FS.readFile(OUTPUT_FILE, { encoding: 'binary' })
}

export const renderStl = (source: string, definitions: string[] = [], font?: Uint8Array) =>
  runOpenScad(
    source,
    [
      '--export-format=binstl',
      '--backend=manifold',
      ...definitions.flatMap((definition) => ['-D', definition]),
    ],
    font,
  )

/**
 * Prefers the text of a failed assert(), because model authors write it for users.
 * Example: `ERROR: Assertion '(a < b)' failed: "a is too big" in file …` gives `a is too big`
 */
export function findErrorMessage(log: string[]): string | undefined {
  const errorLine = log.find((line) => line.startsWith('ERROR:'))
  const assertText = errorLine?.match(/failed: "(.*?)"/)?.[1]
  return assertText ?? errorLine?.replace('ERROR: ', '')
}
