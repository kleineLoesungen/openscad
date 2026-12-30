import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { strFromU8, unzipSync } from 'fflate'
import { readModelFrontMatter, readTemplate } from '../build/front-matter.ts'
import { publishTemplates } from '../build/templates.ts'

const FRONT_MATTER = '/* ---\ndescription_de: a\ndescription_en: b\ntags: 3d\n--- */\n\n'

async function publishCode(code: string) {
  const folder = await mkdtemp(join(tmpdir(), 'templates-'))
  await mkdir(join(folder, 'images'))
  await writeFile(join(folder, 'block.scad'), FRONT_MATTER + code)
  const templates = await publishTemplates(folder, folder)
  const editorFiles = unzipSync(await readFile(join(folder, 'openscad-templates.zip')))
  return { template: templates[0], editorFiles }
}

test('reads the example from the comment in the code', async () => {
  const { template } = await publishCode('// Example: block();\nmodule block() cube(5);\n')
  assert.equal(template?.example, 'block();')
})

test('joins an example of several lines', async () => {
  const lines = '// Example: size = 5;\n// Example: block(size);\n'
  const { template } = await publishCode(`${lines}module block(size) cube(size);\n`)
  assert.equal(template?.example, 'size = 5;\nblock(size);')
})

test('writes templates for the OpenSCAD editor, indented with tabs', async () => {
  const { editorFiles } = await publishCode('translate([1, 0, 0])\n    cube(5);\n')
  assert.deepEqual(JSON.parse(strFromU8(editorFiles['block.json'] ?? new Uint8Array())), {
    key: 'block',
    content: 'translate([1, 0, 0])\n\tcube(5);\n',
  })
})

test('rejects a template that shows nothing', async () => {
  await assert.rejects(publishCode('module block() cube(5);\n'), /block\.scad: shows nothing/)
})

test('draws text and parts that OpenSCAD shows only in the preview', async () => {
  const { template } = await publishCode(
    '// Example: block();\nmodule block() {\n    %text("Hi");\n}\n',
  )
  assert.equal(template?.hasImage, true)
})

const wrongNames: [string, string, RegExp][] = [
  ['another module', '// Example: other();\nmodule other() cube(5);\n', /must define/],
  ['another example', '// Example: cube(5);\nmodule block() cube(5);\n', /must call "block"/],
  ['other marks', '// --- begin: other ---\ncube(5);\n// --- end: other ---\n', /file name/],
]
for (const [reason, code, message] of wrongNames) {
  test(`rejects a template whose file name differs from ${reason}`, async () => {
    await assert.rejects(publishCode(code), message)
  })
}

test('new_model starts private with every entry for the website', async () => {
  const file = '../../templates/new_model.scad'
  const { code } = readTemplate(await readFile(join(import.meta.dirname, file), 'utf8'))
  assert.equal(readModelFrontMatter(code), undefined)

  const filled = code
    .replace('public_page: private', 'public_page: public')
    .replace(/^((title|description|print)_..|tags):$/gm, '$1: x')
  assert.deepEqual(readModelFrontMatter(filled)?.tags, ['x'])
})
