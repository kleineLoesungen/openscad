import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { readFrontMatter } from '../build/front-matter.ts'
import { publishTemplates } from '../build/templates.ts'

const templateFolder = join(import.meta.dirname, '../../plugins/openscad/skills/openscad/templates')

async function publishContent(content: string) {
  const folder = await mkdtemp(join(tmpdir(), 'templates-'))
  await mkdir(join(folder, 'images'))
  const template = { key: 'block', content, description_de: 'Block', description_en: 'Block' }
  await writeFile(join(folder, 'block.json'), JSON.stringify(template))
  return publishTemplates(folder, folder)
}

test('keeps the example out of the code that gets copied', async () => {
  const [template] = await publishContent(
    '// --- begin: block ---\nmodule block() cube(5);\n// --- end: block ---\n^~^block();\n',
  )
  assert.equal(template?.example, 'block();')
  assert.equal(
    template?.code,
    '// --- begin: block ---\nmodule block() cube(5);\n// --- end: block ---\n',
  )
})

test('rejects a template that shows nothing after inserting it', async () => {
  await assert.rejects(publishContent('module block() cube(5);'))
})

test('new_model starts as a draft with every entry for the website', async () => {
  const { content } = JSON.parse(await readFile(join(templateFolder, 'new_model.json'), 'utf8'))
  const code: string = content.replace('^~^', '')
  assert.equal(readFrontMatter(code), undefined)

  const filled = code
    .replace('public_page: false', 'public_page: true')
    .replace(/^(\w+):$/gm, '$1: x')
  assert.deepEqual(readFrontMatter(filled.replace('title_de: ', 'title_de: x'))?.tags, ['x'])
})
