import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Model, ModelLink, Parameter } from '../src/catalog.ts'
import { measureSize, parseStl } from '../src/models/mesh.ts'
import { renderStl, runOpenScad } from '../src/openscad.ts'
import { FileError, KEBAB_CASE, readModelFrontMatter, type SharedLink } from './front-matter.ts'
import { drawPreview } from './preview-image.ts'
import { publishFiles } from './publish-files.ts'

/** Phones are several times slower than the build, so slower models are not usable there. */
const MAX_RENDER_SECONDS = 15

/** Checks all models and writes the public ones with their preview images to the website. */
export async function publishModels(modelFolder: string, siteFolder: string): Promise<Model[]> {
  await mkdir(join(siteFolder, 'models'), { recursive: true })
  return publishFiles(modelFolder, async (id, source) => {
    const frontMatter = readModelFrontMatter(source)
    console.log(`${frontMatter ? 'public' : 'draft '}  ${id}`)
    if (!frontMatter) return undefined

    checkFile(id, source)
    const stl = await renderInTime(source)
    await writeFile(join(siteFolder, 'models', `${id}.scad`), source)
    await writeFile(join(siteFolder, 'images', `${id}.png`), drawPreview(parseStl(stl)))
    return {
      id,
      ...frontMatter,
      links: frontMatter.links.map((link) => addLogo(link, siteFolder)),
      size: measureSize(parseStl(stl)),
      parameters: await readParameters(source),
    }
  })
}

/** Without a logo file the website shows only the name. */
function addLogo({ platform, name, url }: SharedLink, siteFolder: string): ModelLink {
  const logo = `logos/${platform}.svg`
  const hasLogo = platform !== undefined && existsSync(join(siteFolder, logo))
  return { name, url, ...(hasLogo && { logo }) }
}

/** The website loads a single file per model, so other files would be missing there. */
function checkFile(id: string, source: string): void {
  if (!KEBAB_CASE.test(id)) throw new FileError('file name must be like wall-mount.scad')
  const otherFile = source.match(/^\s*(use|include)\s*<.*?>|\b(import|surface)\s*\(/m)?.[0]
  if (/\btext\s*\(/.test(source)) {
    throw new FileError('text() has no fonts in the browser, so public models cannot use it')
  }
  if (otherFile) throw new FileError(`public models must be a single file, found "${otherFile}"`)
}

async function renderInTime(source: string): Promise<Uint8Array> {
  const start = performance.now()
  const stl = await renderStl(source)
  const seconds = (performance.now() - start) / 1000
  if (seconds > MAX_RENDER_SECONDS) {
    throw new FileError(
      `rendering takes ${seconds.toFixed(0)} s, the limit is ${MAX_RENDER_SECONDS} s`,
    )
  }
  return stl
}

async function readParameters(source: string): Promise<Parameter[]> {
  const json = await runOpenScad(source, ['--export-format=param'])
  const { parameters }: { parameters: Parameter[] } = JSON.parse(new TextDecoder().decode(json))
  const undocumented = parameters.filter((parameter) => !parameter.caption)
  if (undocumented.length > 0) {
    const names = undocumented.map((parameter) => parameter.name).join(', ')
    throw new FileError(`add a comment above these parameters or move them to [Hidden]: ${names}`)
  }
  return parameters
}
