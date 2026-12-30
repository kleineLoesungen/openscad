import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  FileError,
  readCheatsheetFrontMatter,
  readModelFrontMatter,
  readTemplate,
} from '../build/front-matter.ts'

const publicModel = `/* ---
public_page: public
title_de: Stern
title_en: Star
description_de: Flach: mit Nabe
description_en: Flat
print_supports: bed
print_infill: 15
print_perimeters: 3
tags: decoration, wall-mount
--- */
cube(1);`

test('reads the entries of a public model', () => {
  assert.deepEqual(readModelFrontMatter(publicModel), {
    status: 'public',
    title: { de: 'Stern', en: 'Star' },
    description: { de: 'Flach: mit Nabe', en: 'Flat' },
    print: { supports: 'bed', infillPercent: 15, perimeters: 3 },
    tags: ['decoration', 'wall-mount'],
    links: [],
  })
})

test('rejects print settings that no slicer has', () => {
  const wrong: [string, string, RegExp][] = [
    ['supports: bed', 'supports: maybe', /print_supports must be none, bed, everywhere/],
    ['infill: 15', 'infill: 15 %', /print_infill must be a whole number from 0 to 100/],
    ['perimeters: 3', 'perimeters: 0', /print_perimeters must be a whole number from 1/],
  ]
  for (const [setting, wrongSetting, message] of wrong) {
    const source = publicModel.replace(setting, wrongSetting)
    assert.throws(() => readModelFrontMatter(source), message)
  }
})

test('ignores comments after a value, but keeps links complete', () => {
  const source = publicModel
    .replace('supports: bed', 'supports: bed // none, bed, everywhere')
    .replace('---\n', '---\nother_links: https://example.com/a // shop\n')
  const frontMatter = readModelFrontMatter(source)
  assert.equal(frontMatter?.print.supports, 'bed')
  assert.ok(frontMatter?.links.some(({ url }) => url === 'https://example.com/a'))
})

test('shows a print hint only in both languages', () => {
  const german = publicModel.replace('tags:', 'print_de: PETG\ntags:')
  assert.throws(() => readModelFrontMatter(german), /print_en is missing/)
  const both = german.replace('tags:', 'print_en: PETG\ntags:')
  assert.deepEqual(readModelFrontMatter(both)?.print.hint, { de: 'PETG', en: 'PETG' })
})

test('treats a model without front matter as private', () => {
  assert.equal(readModelFrontMatter('// Work in progress\ncube(1);'), undefined)
})

test('accepts public_page: private, even if entries are missing', () => {
  assert.equal(readModelFrontMatter('/* ---\npublic_page: private\n--- */'), undefined)
})

test('rejects a public model with a missing entry', () => {
  const source = publicModel.replace('title_en: Star\n', '')
  assert.throws(() => readModelFrontMatter(source), new FileError('title_en is missing'))
})

test('rejects other values for public_page, also the former true', () => {
  const source = publicModel.replace('public_page: public', 'public_page: true')
  assert.throws(() => readModelFrontMatter(source), /private, draft or public, found "true"/)
})

test('rejects unknown entries, for example typing errors', () => {
  assert.throws(() => readModelFrontMatter(publicModel.replace('tags:', 'tag:')), /unknown entry/)
})

test('rejects tags in square brackets, because OpenSCAD reads them as a group', () => {
  const source = publicModel.replace('decoration, wall-mount', '[decoration]')
  assert.throws(() => readModelFrontMatter(source), /lower case/)
})

const withLink = (line: string) => publicModel.replace('--- */', `${line}\n--- */`)

test('reads links to platforms and ignores empty ones', () => {
  const source = withLink('printables: https://www.printables.com/model/1-star\nthingiverse:')
  assert.deepEqual(readModelFrontMatter(source)?.links, [
    { platform: 'printables', name: 'Printables', url: 'https://www.printables.com/model/1-star' },
  ])
})

test('names other links after their domain', () => {
  const source = withLink('other_links: https://www.example.com/a https://cults3d.com/b')
  assert.deepEqual(
    readModelFrontMatter(source)?.links.map(({ name }) => name),
    ['example.com', 'cults3d.com'],
  )
})

test('rejects other links without https', () => {
  const source = withLink('other_links: javascript:alert(1)')
  assert.throws(() => readModelFrontMatter(source), /must start with https/)
})

test('rejects links that do not belong to the platform', () => {
  const wrongLinks = [
    'makerworld: https://www.printables.com/model/1',
    'makerworld: https://notmakerworld.com/1',
    'makerworld: http://makerworld.com/1',
    'makerworld: javascript:alert(1)',
  ]
  for (const line of wrongLinks) {
    assert.throws(() => readModelFrontMatter(withLink(line)), /must be a link like/)
  }
})

const cheatsheetEntry = `/* ---
category: combine
title_de: Hülle
title_en: Hull
description_de: a
description_en: b
fusion_de: Erhebung
fusion_en: Loft
keywords: gummiband
related: offset slot
docs: Transformations#hull
--- */

circle(5);
`

test('reads a cheatsheet entry and makes Fusion terms searchable', () => {
  const entry = readCheatsheetFrontMatter(cheatsheetEntry)
  assert.equal(entry.keywords, 'gummiband Erhebung Loft')
  assert.deepEqual(entry.related, ['offset', 'slot'])
  assert.equal(entry.code, 'circle(5);\n')
  assert.equal(entry.checkExample, true)
})

test('rejects cheatsheet entries without manual page or with unknown category', () => {
  const withoutDocs = cheatsheetEntry.replace(/docs: .*\n/, '')
  assert.throws(() => readCheatsheetFrontMatter(withoutDocs), /docs is missing/)
  const wrongCategory = cheatsheetEntry.replace('category: combine', 'category: other')
  assert.throws(() => readCheatsheetFrontMatter(wrongCategory), /category "other" is unknown/)
})

test('separates the entries of a template from its code', () => {
  const source = '/* ---\ndescription_de: a\ndescription_en: b\ntags: 2d\n--- */\n\ncircle(5);\n'
  assert.deepEqual(readTemplate(source), {
    description: { de: 'a', en: 'b' },
    tags: ['2d'],
    code: 'circle(5);\n',
  })
})
