import assert from 'node:assert/strict'
import { access, mkdir, mkdtemp, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { publishCheatsheet } from '../build/cheatsheet.ts'
import type { Template } from '../src/catalog.ts'

const template: Template = {
  id: 'slot',
  description: { de: '', en: '' },
  tags: [],
  code: '// Example: slot(30, 8);\n',
  hasImage: true,
}

async function publishEntry(lines: string, code = '') {
  const folder = await mkdtemp(join(tmpdir(), 'cheatsheet-'))
  await mkdir(join(folder, 'images'))
  const required =
    'category: shapes\ntitle_de: a\ntitle_en: a\ndescription_de: a\ndescription_en: a\ndocs: Text\n'
  await writeFile(join(folder, 'entry.scad'), `/* ---\n${required}${lines}--- */\n\n${code}`)
  const [entry] = await publishCheatsheet(folder, [template], folder)
  return { entry, folder }
}

test('draws a picture of the example', async () => {
  const { entry, folder } = await publishEntry('', 'cube(5);\n')
  assert.equal(entry?.image, 'images/cheatsheet-entry.png')
  await access(join(folder, 'images/cheatsheet-entry.png'))
})

test('takes code and picture from the template if the entry has no code', async () => {
  const { entry } = await publishEntry('template: slot\n')
  assert.equal(entry?.code, template.code)
  assert.equal(entry?.image, 'images/template-slot.png')
})

test('rejects broken examples unless they are marked as not checkable', async () => {
  await assert.rejects(publishEntry('', 'cube('), /entry\.scad/)
  const { entry } = await publishEntry('check_example: false\n', 'import("part.stl");')
  assert.equal(entry?.image, undefined)
})

test('rejects references to missing templates and entries', async () => {
  await assert.rejects(publishEntry('template: nothing\n'), /template "nothing"/)
  await assert.rejects(publishEntry('related: nothing\n'), /related entry "nothing"/)
})
