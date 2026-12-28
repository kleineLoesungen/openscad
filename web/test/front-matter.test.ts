import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ModelError, readFrontMatter } from '../build/front-matter.ts'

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
  assert.deepEqual(readFrontMatter(publicModel), {
    title: { de: 'Stern', en: 'Star' },
    description: { de: 'Flach: mit Nabe', en: 'Flat' },
    tags: ['decoration', 'wall-mount'],
  })
})

test('treats a model without front matter as draft', () => {
  assert.equal(readFrontMatter('// Work in progress\ncube(1);'), undefined)
})

test('treats public_page: false as draft, even if entries are missing', () => {
  assert.equal(readFrontMatter('/* ---\npublic_page: false\n--- */'), undefined)
})

test('rejects a public model with a missing entry', () => {
  const source = publicModel.replace('title_en: Star\n', '')
  assert.throws(() => readFrontMatter(source), new ModelError('title_en is missing'))
})

test('rejects a value for public_page that is neither true nor false', () => {
  assert.throws(() => readFrontMatter(publicModel.replace('true', 'yes')), /true or false/)
})

test('rejects unknown entries, for example typing errors', () => {
  assert.throws(() => readFrontMatter(publicModel.replace('tags:', 'tag:')), /unknown entry/)
})

test('rejects tags in square brackets, because OpenSCAD reads them as a group', () => {
  const source = publicModel.replace('decoration, wall-mount', '[decoration]')
  assert.throws(() => readFrontMatter(source), /lower case/)
})
