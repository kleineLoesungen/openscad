import assert from 'node:assert/strict'
import { test } from 'node:test'
import { FileError, readModelFrontMatter, readTemplate } from '../build/front-matter.ts'

const publicModel = `/* ---
public_page: true
title_de: Stern
title_en: Star
description_de: Flach: mit Nabe
description_en: Flat
tags: decoration, wall-mount
--- */
cube(1);`

test('reads the entries of a public model', () => {
  assert.deepEqual(readModelFrontMatter(publicModel), {
    title: { de: 'Stern', en: 'Star' },
    description: { de: 'Flach: mit Nabe', en: 'Flat' },
    tags: ['decoration', 'wall-mount'],
    platformLinks: {},
  })
})

test('treats a model without front matter as draft', () => {
  assert.equal(readModelFrontMatter('// Work in progress\ncube(1);'), undefined)
})

test('treats public_page: false as draft, even if entries are missing', () => {
  assert.equal(readModelFrontMatter('/* ---\npublic_page: false\n--- */'), undefined)
})

test('rejects a public model with a missing entry', () => {
  const source = publicModel.replace('title_en: Star\n', '')
  assert.throws(() => readModelFrontMatter(source), new FileError('title_en is missing'))
})

test('rejects a value for public_page that is neither true nor false', () => {
  assert.throws(() => readModelFrontMatter(publicModel.replace('true', 'yes')), /true or false/)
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
  assert.deepEqual(readModelFrontMatter(source)?.platformLinks, {
    printables: 'https://www.printables.com/model/1-star',
  })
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

test('separates the entries of a template from its code', () => {
  const source = '/* ---\ndescription_de: a\ndescription_en: b\ntags: 2d\n--- */\n\ncircle(5);\n'
  assert.deepEqual(readTemplate(source), {
    description: { de: 'a', en: 'b' },
    tags: ['2d'],
    code: 'circle(5);\n',
  })
})
