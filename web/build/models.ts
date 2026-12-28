import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { Model, Parameter } from '../src/catalog.ts'
import { measureSize, parseStl } from '../src/models/mesh.ts'
import { renderStl, runOpenScad } from '../src/openscad.ts'
import { type FrontMatter, KEBAB_CASE, ModelError, readFrontMatter } from './front-matter.ts'
import { drawPreview } from './preview-image.ts'

/** Phones are several times slower than the build, so slower models are not usable there. */
const MAX_RENDER_SECONDS = 15

/**
 * Checks all models and writes the public ones with their preview images to the website.
 * @throws ModelError listing every problem, so the author can fix them in one go
 */
export async function publishModels(modelFolder: string, siteFolder: string): Promise<Model[]> {
  await mkdir(join(siteFolder, 'models'), { recursive: true })
  const files = (await readdir(modelFolder)).filter((name) => name.endsWith('.scad')).sort()
  const models: Model[] = []
  const problems: string[] = []
  for (const file of files) {
    try {
      const model = await publishModel(join(modelFolder, file), file, siteFolder)
      console.log(`${model ? 'public' : 'draft '}  ${file}`)
      if (model) models.push(model)
    } catch (error) {
      problems.push(`models/${file}: ${error instanceof Error ? error.message : error}`)
    }
  }
  if (problems.length > 0) throw new ModelError(problems.join('\n'))
  return models
}

async function publishModel(path: string, file: string, siteFolder: string) {
  const source = await readFile(path, 'utf8')
  const frontMatter = readFrontMatter(source)
  if (!frontMatter) return undefined

  const id = file.replace(/\.scad$/, '')
  checkFile(id, source)
  const stl = await renderInTime(source)
  await writeFile(join(siteFolder, 'models', file), source)
  await writeFile(join(siteFolder, 'images', `${id}.png`), drawPreview(parseStl(stl)))
  return createEntry(id, frontMatter, stl, await readParameters(source))
}

const createEntry = (
  id: string,
  frontMatter: FrontMatter,
  stl: Uint8Array,
  parameters: Parameter[],
): Model => ({ id, ...frontMatter, size: measureSize(parseStl(stl)), parameters })

/** The website loads a single file per model, so other files would be missing there. */
function checkFile(id: string, source: string): void {
  if (!KEBAB_CASE.test(id)) throw new ModelError('file name must be like wall-mount.scad')
  const otherFile = source.match(/^\s*(use|include)\s*<.*?>|\b(import|surface)\s*\(/m)?.[0]
  if (/\btext\s*\(/.test(source)) {
    throw new ModelError('text() has no fonts in the browser, so public models cannot use it')
  }
  if (otherFile) throw new ModelError(`public models must be a single file, found "${otherFile}"`)
}

async function renderInTime(source: string): Promise<Uint8Array> {
  const start = performance.now()
  const stl = await renderStl(source)
  const seconds = (performance.now() - start) / 1000
  if (seconds > MAX_RENDER_SECONDS) {
    throw new ModelError(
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
    throw new ModelError(`add a comment above these parameters or move them to [Hidden]: ${names}`)
  }
  return parameters
}
