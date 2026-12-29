import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { build } from 'esbuild'
import type { Catalog } from '../src/catalog.ts'
import { publishCheatsheet } from './cheatsheet.ts'
import { createDirectPages } from './direct-pages.ts'
import { FileError } from './front-matter.ts'
import { publishModels } from './models.ts'
import { createRules } from './rules.ts'
import { publishTemplates } from './templates.ts'

const web = join(import.meta.dirname, '..')
const repository = join(web, '..')
const site = join(repository, 'site')
const skillFile = join(repository, 'plugins/openscad/skills/openscad/SKILL.md')

/** Creates the complete website in site/. */
async function buildSite() {
  await rm(site, { recursive: true, force: true })
  await cp(join(web, 'public'), site, { recursive: true })
  await rm(join(site, 'logos/README.md'))
  await mkdir(join(site, 'images'))

  const templates = await publishTemplates(join(repository, 'templates'), site)
  const catalog: Catalog = {
    models: await publishModels(join(repository, 'models'), site),
    templates,
    cheatsheet: await publishCheatsheet(join(repository, 'cheatsheet'), templates, site),
    rules: createRules(await readFile(skillFile, 'utf8')),
  }
  await writeFile(join(site, 'openscad-rules.md'), catalog.rules)
  await writeFile(join(site, 'catalog.json'), JSON.stringify(catalog))
  await createDirectPages(catalog, site)
  await bundleScripts()
}

const bundleScripts = () =>
  build({
    entryPoints: {
      main: join(web, 'src/main.ts'),
      'engine.worker': join(web, 'src/models/engine.worker.ts'),
    },
    outdir: site,
    bundle: true,
    minify: true,
    format: 'esm',
    target: 'es2023',
    external: ['node:*', 'module', 'fs', 'path', 'crypto', 'url'],
    logLevel: 'warning',
  })

try {
  await buildSite()
} catch (error) {
  if (!(error instanceof FileError)) throw error
  console.error(`\n${error.message}\n\nThe rules are in the README.md of the folder`)
  process.exitCode = 1
}
