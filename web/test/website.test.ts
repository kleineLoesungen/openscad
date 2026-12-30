import assert from 'node:assert/strict'
import { test } from 'node:test'
import { strFromU8, unzipSync } from 'fflate'
import { createPage } from '../build/direct-pages.ts'
import type { CheatsheetEntry, Model, Parameter, ParameterValue } from '../src/catalog.ts'
import { groupByCategory, searchEntries } from '../src/cheatsheet/search.ts'
import { collectTags, filterItems, findUsefulTags } from '../src/filter/search.ts'
import { languageOfSystem } from '../src/i18n.ts'
import { create3mf } from '../src/models/export-3mf.ts'
import { measureSize, parseStl } from '../src/models/mesh.ts'
import {
  createFileName,
  initialValues,
  limitNumber,
  readQuery,
  toDefinitions,
  toQuery,
} from '../src/models/parameters.ts'
import { canShareStl, createStlFile, shareFile } from '../src/models/share.ts'
import { toCssRotation } from '../src/models/view-cube.ts'
import { findErrorMessage, renderStl } from '../src/openscad.ts'

const model = (id: string, title: string, tags: string[]): Model => ({
  id,
  status: 'public',
  title: { de: title, en: id },
  description: { de: '', en: '' },
  print: { supports: 'none', infillPercent: 15, perimeters: 3 },
  tags,
  links: [],
  size: [1, 1, 1],
  parameters: [],
})
const models = [
  model('star', 'Stern', ['decoration', 'christmas']),
  model('hook', 'Haken', ['wall']),
]
const found = (text: string, tags: string[] = []) =>
  filterItems(models, { text, tags }).map(({ id }) => id)

test('finds models by title in both languages', () => {
  assert.deepEqual(found('ster'), ['star'])
  assert.deepEqual(found('STAR'), ['star'])
})

test('needs every selected tag and every word', () => {
  assert.deepEqual(found('', ['decoration', 'christmas']), ['star'])
  assert.deepEqual(found('', ['decoration', 'wall']), [])
  assert.deepEqual(found('stern haken'), [])
})

test('lists every tag once, sorted', () => {
  assert.deepEqual(collectTags(models), ['christmas', 'decoration', 'wall'])
})

test('offers only tags that lead to a result, and always the selected ones', () => {
  const tagsFor = (filter: { text: string; tags: string[] }) =>
    findUsefulTags(filterItems(models, filter), filter)
  assert.deepEqual(tagsFor({ text: '', tags: ['christmas'] }), ['christmas', 'decoration'])
  assert.deepEqual(tagsFor({ text: 'haken', tags: [] }), ['wall'])
  assert.deepEqual(tagsFor({ text: 'nothing', tags: ['wall'] }), ['wall'])
})

const entry = (
  id: string,
  category: CheatsheetEntry['category'],
  title: string,
  keywords = '',
): CheatsheetEntry => ({
  id,
  category,
  title: { de: title, en: id },
  description: { de: 'Siehe `hull()`.', en: '' },
  keywords,
  tags: [category],
  docs: 'Transformations',
  related: [],
})
const entries = [
  entry('text-only', 'recipes', 'Knopf'),
  entry('synonym', 'recipes', 'Ring', 'hull'),
  entry('hull', 'combine', 'hull()'),
]

test('shows cheatsheet entries with the word in the title first, then synonyms', () => {
  const ids = searchEntries(entries, 'HULL').map(({ id }) => id)
  assert.deepEqual(ids, ['hull', 'synonym', 'text-only'])
})

test('shows titles with a word that starts with the search first', () => {
  const titles = [
    entry('playground', 'pitfalls', 'Playground'),
    entry('round', 'recipes', 'Round all edges'),
  ]
  assert.equal(searchEntries(titles, 'round')[0]?.id, 'round')
})

test('groups the cheatsheet by category and leaves out empty ones', () => {
  const groups = groupByCategory(entries, 'de').map(([category, members]) => [
    category,
    members.map(({ title }) => title.de),
  ])
  assert.deepEqual(groups, [
    ['combine', ['hull()']],
    ['recipes', ['Knopf', 'Ring']],
  ])
})

test('uses English for every system language except German', () => {
  assert.equal(languageOfSystem('de-AT'), 'de')
  assert.equal(languageOfSystem('fr-FR'), 'en')
})

test('OpenSCAD understands every kind of value', async () => {
  const definitions = toDefinitions({ size: [10, 20], is_flat: true, name: 'a "b"' })
  const source = `size = [1, 1]; is_flat = false; name = "";
    assert(name == "a \\"b\\""); cube([size[0], size[1], is_flat ? 1 : 9]);`
  assert.deepEqual(measureSize(parseStl(await renderStl(source, definitions))), [10, 20, 1])
})

function createParameter(
  name: string,
  initial: ParameterValue,
  limits: Partial<Parameter> = {},
): Parameter {
  const text = { de: name, en: name }
  return { name, caption: text, group: text, type: 'number', initial, ...limits }
}
const parameters = [
  createParameter('count', 6, { min: 3, max: 24 }),
  createParameter('size', [10, 20]),
  createParameter('is_flat', false),
  createParameter('shape', 'round', { options: [{ name: 'Round', value: 'round' }] }),
  createParameter('label', 'Hi', { maxLength: 5 }),
]

test('a shared link brings back every kind of value', () => {
  const values = { count: 8, size: [1.5, 2], is_flat: true, shape: 'round', label: 'ä & b' }
  assert.deepEqual(readQuery(parameters, toQuery(parameters, values)), values)
})

test('a shared link contains only changed values', () => {
  const values = initialValues(parameters)
  assert.equal(toQuery(parameters, values), '')
  assert.equal(toQuery(parameters, { ...values, count: 8 }), 'count=8')
})

test('replaces wrong values in a shared link', () => {
  const query = 'count=999&size=1,x&shape=other&label=much too long&unknown=1'
  assert.deepEqual(readQuery(parameters, query), {
    ...initialValues(parameters),
    count: 24,
    label: 'much ',
  })
  assert.equal(readQuery(parameters, 'count=x').count, 6)
})

test('names downloads after the changed values', () => {
  const values = initialValues(parameters)
  assert.equal(createFileName('star', parameters, values), 'star')
  const changed = { ...values, count: 8, size: [1, 2], label: '../Ü' }
  assert.equal(createFileName('star', parameters, changed), 'star-count-8-size-1-2-label-..-Ü')
})

test('keeps numbers in their range and replaces empty input', () => {
  const parameter = createParameter('a', 5, { min: 1, max: 9 })
  assert.equal(limitNumber(20, parameter), 9)
  assert.equal(limitNumber(Number.NaN, parameter), 5)
})

test('shows the text of a failed assert', () => {
  const log = [`ERROR: Assertion '(a < b)' failed: "a is too big" in file model.scad, line 3`]
  assert.equal(findErrorMessage(log), 'a is too big')
})

test('writes a closed mesh with shared corners as 3MF', async () => {
  const file = unzipSync(create3mf(parseStl(await renderStl('cube(10);'))))
  const xml = strFromU8(file['3D/3dmodel.model'] ?? new Uint8Array())
  assert.equal(xml.match(/<vertex /g)?.length, 8)
  assert.equal(xml.match(/<triangle /g)?.length, 12)
})

test('escapes texts in the head of a direct page', () => {
  const html = createPage('<!-- page start --><!-- page end -->', {
    section: 'models',
    id: 'star',
    title: '"A" <b>',
    description: '',
  })
  assert.match(html, /<title>&quot;A&quot; &lt;b&gt;<\/title>/)
  assert.match(html, /<meta name="route" content="models\/star">/)
})

test('drops the camera position and flips y for the view cube', () => {
  const camera = [1, 2, 3, 0, 4, 5, 6, 0, 7, 8, 9, 0, 10, 20, 30, 1]
  assert.deepEqual(toCssRotation(camera), [1, -2, 3, 0, -4, 5, -6, 0, 7, -8, 9, 0, 0, 0, 0, 1])
})

test('leaves out triangles without area', () => {
  const triangles = new Float32Array([0, 0, 0, 0, 0, 0, 1, 1, 1])
  const file = unzipSync(create3mf(triangles))
  assert.doesNotMatch(strFromU8(file['3D/3dmodel.model'] ?? new Uint8Array()), /<triangle /)
})

const failingShare = (name: string) => ({
  canShare: () => true,
  share: () => Promise.reject(new DOMException('', name)),
})

test('offers sharing only if the browser accepts STL files', () => {
  const share = async () => {}
  assert.equal(canShareStl({}), false)
  assert.equal(canShareStl({ share, canShare: () => false }), false)
  assert.equal(
    canShareStl({ share, canShare: (data) => data?.files?.[0]?.name.endsWith('.stl') ?? false }),
    true,
  )
})

test('tells a closed share menu from a refused file', async () => {
  const file = createStlFile('star', new Uint8Array(1))
  assert.equal(await shareFile(file, { canShare: () => true, share: async () => {} }), true)
  assert.equal(await shareFile(file, failingShare('AbortError')), true)
  assert.equal(await shareFile(file, failingShare('NotAllowedError')), false)
})
