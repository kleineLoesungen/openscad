import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import type { CheatsheetEntry, Template } from '../src/catalog.ts'
import { drawCode } from './draw-code.ts'
import { FileError, readCheatsheetFrontMatter } from './front-matter.ts'
import { publishFiles } from './publish-files.ts'

/** Checks all entries of the cheatsheet and writes a picture for every example. */
export async function publishCheatsheet(
  folder: string,
  templates: Template[],
  siteFolder: string,
): Promise<CheatsheetEntry[]> {
  const entries = await publishFiles(folder, async (id, source): Promise<CheatsheetEntry> => {
    const { code, checkExample, ...frontMatter } = readCheatsheetFrontMatter(source)
    const template = findTemplate(templates, frontMatter.template)
    if (code === '') return { id, ...frontMatter, ...copyFromTemplate(template) }
    if (!checkExample) return { id, ...frontMatter, code }

    const image = `images/cheatsheet-${id}.png`
    await writeFile(join(siteFolder, image), await drawCode(code))
    return { id, ...frontMatter, code, image }
  })
  checkRelated(entries)
  return entries
}

function findTemplate(templates: Template[], id: string | undefined): Template | undefined {
  if (id === undefined) return undefined
  const template = templates.find((candidate) => candidate.id === id)
  if (!template) throw new FileError(`template "${id}" does not exist`)
  return template
}

/** An entry without code of its own shows the template, so the code exists only once. */
function copyFromTemplate(template: Template | undefined): Pick<CheatsheetEntry, 'code' | 'image'> {
  if (!template) return {}
  const { id, code, hasImage } = template
  return { code, ...(hasImage && { image: `images/template-${id}.png` }) }
}

function checkRelated(entries: CheatsheetEntry[]): void {
  const ids = new Set(entries.map(({ id }) => id))
  const problems = entries.flatMap(({ id, related }) =>
    related
      .filter((other) => !ids.has(other))
      .map((other) => `cheatsheet/${id}.scad: related entry "${other}" does not exist`),
  )
  if (problems.length > 0) throw new FileError(problems.join('\n'))
}
