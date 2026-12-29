import { parseStl } from '../src/models/mesh.ts'
import { OpenScadError, renderStl } from '../src/openscad.ts'
import { FileError } from './front-matter.ts'
import { drawPreview } from './preview-image.ts'

/**
 * Renders code and draws it as PNG. This also proves that the code works.
 * @throws FileError if the code has errors or shows nothing
 */
export async function drawCode(code: string): Promise<Buffer> {
  const source = `$fn = 64;\n${code}`
  try {
    return drawPreview(parseStl(await renderStl(source)))
  } catch (error) {
    if (!(error instanceof OpenScadError)) throw error
    return drawFlatCode(source)
  }
}

/** Flat shapes cannot be exported as STL, so they get a height. */
async function drawFlatCode(source: string): Promise<Buffer> {
  try {
    const extruded = `linear_extrude(2) shape();\nmodule shape() {\n${source}\n}`
    return drawPreview(parseStl(await renderStl(extruded)))
  } catch (error) {
    if (!(error instanceof OpenScadError)) throw error
    throw new FileError(`shows nothing; modules need a line "// Example: …" (${error.message})`)
  }
}
