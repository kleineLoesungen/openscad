import { readdir, readFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { FileError } from './front-matter.ts'

/**
 * Publishes every .scad file of a folder; `publish` returns undefined for files to leave out.
 * @throws FileError listing the problems of all files, so the author can fix them in one go
 */
export async function publishFiles<Entry>(
  folder: string,
  publish: (id: string, source: string) => Promise<Entry | undefined>,
): Promise<Entry[]> {
  const files = (await readdir(folder)).filter((name) => name.endsWith('.scad')).sort()
  const entries: Entry[] = []
  const problems: string[] = []
  for (const file of files) {
    try {
      const entry = await publish(
        basename(file, '.scad'),
        await readFile(join(folder, file), 'utf8'),
      )
      if (entry) entries.push(entry)
    } catch (error) {
      const message = error instanceof Error ? error.message : error
      problems.push(`${basename(folder)}/${file}: ${message}`)
    }
  }
  if (problems.length > 0) throw new FileError(problems.join('\n'))
  return entries
}
