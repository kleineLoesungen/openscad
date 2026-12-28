import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { strToU8, zipSync } from 'fflate'
import type { Template } from '../src/catalog.ts'
import { parseStl } from '../src/models/mesh.ts'
import { OpenScadError, renderStl } from '../src/openscad.ts'
import { FileError, readTemplate } from './front-matter.ts'
import { drawPreview } from './preview-image.ts'
import { publishFiles } from './publish-files.ts'

/** Example: `// Example: slot(30, 8);` gives `slot(30, 8);` */
const EXAMPLE = /^\/\/ Example: (.+)$/m

/** Example: `// --- begin: slot ---` gives `slot` */
const MARK = /^\/\/ --- (?:begin|end): (.*) ---$/gm

/** Example: `module slot(length, width)` gives `slot` */
const DEFINITION = /^(?:module|function)\s+(\w+)\s*\(/gm

/** Settings alone have no shape. */
const isParameter = (id: string) => id.startsWith('parameter_')

/** Checks all templates and writes preview images and the download for the OpenSCAD editor. */
export async function publishTemplates(folder: string, siteFolder: string): Promise<Template[]> {
  const templates = await publishFiles(folder, async (id, source): Promise<Template> => {
    const { code, description, tags } = readTemplate(source)
    const example = code.match(EXAMPLE)?.[1]
    checkName(id, code, example)
    const hasImage = !isParameter(id)
    if (hasImage) {
      const image = await drawTemplate(code, example)
      await writeFile(join(siteFolder, 'images', `template-${id}.png`), image)
    }
    return { id, description, tags, code, ...(example && { example }), hasImage }
  })
  await writeFile(join(siteFolder, 'openscad-templates.zip'), createEditorFiles(templates))
  return templates
}

/**
 * The file name is what people see in lists and links, so it must be the name they can call.
 * Example: slot.scad has the marks `slot`, defines `module slot(` and shows `slot(30, 8);`
 */
function checkName(id: string, code: string, example: string | undefined): void {
  const wrongMark = [...code.matchAll(MARK)].find(([, name]) => name !== id)
  if (wrongMark) throw new FileError(`"${wrongMark[0]}" must have the file name "${id}"`)

  const isCallable = example !== undefined
  if (!isCallable) return
  const definitions = [...code.matchAll(DEFINITION)].map(([, name]) => name)
  if (!definitions.includes(id)) {
    throw new FileError(`must define a module or function "${id}", like the file name`)
  }
  if (!new RegExp(`\\b${id}\\s*\\(`).test(example)) {
    throw new FileError(`the example must call "${id}", found "${example}"`)
  }
}

/** Also proves that the template works: a broken one stops the build. */
async function drawTemplate(code: string, example = ''): Promise<Buffer> {
  const source = `$fn = 64;\n${code}\n${example}`
  try {
    return drawPreview(parseStl(await renderStl(source)))
  } catch (error) {
    if (!(error instanceof OpenScadError)) throw error
    return drawFlatTemplate(source)
  }
}

/** Flat shapes cannot be exported as STL, so they get a height. */
async function drawFlatTemplate(source: string): Promise<Buffer> {
  try {
    const extruded = `linear_extrude(2) shape();\nmodule shape() {\n${source}\n}`
    return drawPreview(parseStl(await renderStl(extruded)))
  } catch (error) {
    if (!(error instanceof OpenScadError)) throw error
    throw new FileError(`shows nothing; modules need a line "// Example: …" (${error.message})`)
  }
}

/** The OpenSCAD editor reads one JSON file per template and replaces tabs by its own indentation. */
function createEditorFiles(templates: Template[]): Uint8Array {
  const files = templates.map(({ id, code }) => {
    const content = code.replace(/^( {4})+/gm, (indent) => '\t'.repeat(indent.length / 4))
    return [`${id}.json`, strToU8(JSON.stringify({ key: id, content }, null, 2))]
  })
  return zipSync(Object.fromEntries(files))
}
