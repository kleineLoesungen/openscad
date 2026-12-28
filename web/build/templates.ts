import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Template } from '../src/catalog.ts'
import { parseStl } from '../src/models/mesh.ts'
import { OpenScadError, renderStl } from '../src/openscad.ts'
import { drawPreview } from './preview-image.ts'

/** File format of the OpenSCAD editor; it ignores the entries that only the website needs. */
interface TemplateFile {
  key: string
  content: string
  description_de: string
  description_en: string
}

const CURSOR_MARK = '^~^'
const END_MARK = /^\/\/ --- end: .* ---$/m

/** Settings alone have no shape. */
const isParameter = ({ key }: TemplateFile) => key.startsWith('parameter_')

export async function publishTemplates(folder: string, siteFolder: string): Promise<Template[]> {
  const files = (await readdir(folder)).filter((name) => name.endsWith('.json')).sort()
  const templates: Template[] = []
  for (const file of files) {
    const template: TemplateFile = JSON.parse(await readFile(join(folder, file), 'utf8'))
    if (!template.description_de || !template.description_en) {
      throw new Error(`templates/${file}: description_de and description_en are required`)
    }
    const content = template.content.replace(CURSOR_MARK, '').replaceAll('\t', '    ')
    const hasImage = !isParameter(template)
    if (hasImage) {
      const image = await drawTemplate(content)
      await writeFile(join(siteFolder, 'images', `template-${template.key}.png`), image)
    }
    templates.push({
      id: template.key,
      description: { de: template.description_de, en: template.description_en },
      ...splitExample(content),
      hasImage,
    })
  }
  return templates
}

/**
 * Separates the block from the example after the end mark, because the website copies only the
 * block. Patterns have no example, because they draw something themselves.
 */
function splitExample(content: string): Pick<Template, 'code' | 'example'> {
  const endMark = content.match(END_MARK)
  if (!endMark) return { code: content }
  const blockLength = (endMark.index ?? 0) + endMark[0].length
  const example = content.slice(blockLength).trim()
  return { code: `${content.slice(0, blockLength)}\n`, ...(example && { example }) }
}

/** Also proves that the template works: a broken one stops the build. */
async function drawTemplate(content: string): Promise<Buffer> {
  const source = `$fn = 64;\n${content}`
  try {
    return drawPreview(parseStl(await renderStl(source)))
  } catch (error) {
    if (!(error instanceof OpenScadError)) throw error
    // Most likely a flat shape, which cannot be exported as STL without a height.
    const extruded = `linear_extrude(2) shape();\nmodule shape() {\n${source}\n}`
    return drawPreview(parseStl(await renderStl(extruded)))
  }
}
