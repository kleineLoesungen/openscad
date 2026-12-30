import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readdir, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { beforeEach, test } from 'node:test'
import { publishModels } from '../build/models.ts'

const FRONT_MATTER = `/* ---
public_page: public
title_de: Würfel
title_en: Cube
description_de: Ein Würfel
description_en: A cube
print_supports: none
print_infill: 15
print_perimeters: 3
tags: test
--- */
`
const CUBE = `${FRONT_MATTER}// de: Würfel
/* [Cube] */
// de: Kantenlänge (mm)
// Edge length (mm)
edge = 20; // [5:1:40]
cube([edge, edge, 10]);`

let modelFolder: string
let siteFolder: string

beforeEach(async () => {
  modelFolder = await mkdtemp(join(tmpdir(), 'models-'))
  siteFolder = await mkdtemp(join(tmpdir(), 'site-'))
  await mkdir(join(siteFolder, 'images'))
})

const saveModel = (name: string, source: string) => writeFile(join(modelFolder, name), source)
const publish = () => publishModels(modelFolder, siteFolder)

test('publishes a public model with size, parameters and files', async () => {
  await saveModel('cube.scad', CUBE)
  const [model] = await publish()
  assert.equal(model?.id, 'cube')
  assert.deepEqual(model?.size, [20, 20, 10])
  assert.deepEqual(
    model?.parameters.map(({ name, caption, group }) => [name, caption.de, caption.en, group.de]),
    [['edge', 'Kantenlänge (mm)', 'Edge length (mm)', 'Würfel']],
  )
  assert.deepEqual(await readdir(join(siteFolder, 'images')), ['cube.png'])
})

test('keeps private models away from the website, even broken ones', async () => {
  await saveModel('hidden.scad', CUBE.replace('public_page: public', 'public_page: private'))
  await saveModel('sketch.scad', 'cube(')
  assert.deepEqual(await publish(), [])
  assert.deepEqual(await readdir(join(siteFolder, 'models')), [])
})

test('publishes drafts, but marks them', async () => {
  await saveModel('cube.scad', CUBE.replace('public_page: public', 'public_page: draft'))
  const [model] = await publish()
  assert.equal(model?.status, 'draft')
})

const rejected: [string, string, RegExp][] = [
  ['a syntax error', `${FRONT_MATTER}cube(`, /cube\.scad/],
  ['a failed check', `${FRONT_MATTER}assert(false, "too thin"); cube(1);`, /too thin/],
  ['a parameter without description', `${FRONT_MATTER}edge = 5;\ncube(edge);`, /edge/],
  ['a parameter without German text', CUBE.replace(/\/\/ de: K.*\n/, ''), /de: ….*edge/],
  ['a group without German text', CUBE.replace(/\/\/ de: W.*\n/, ''), /de: ….*\[Cube\]/],
  ['a second file', `${FRONT_MATTER}use <lib.scad>\ncube(1);`, /single file/],
  ['text without a font', `${FRONT_MATTER}text("Hi");`, /Liberation/],
  ['text with another font', `${FRONT_MATTER}text("Hi", font = "Arial:style=Bold");`, /Liberation/],
  ['text that is not bold', `${FRONT_MATTER}text("Hi", font = "Liberation Sans");`, /Liberation/],
]
for (const [reason, source, message] of rejected) {
  test(`rejects a public model with ${reason}`, async () => {
    await saveModel('cube.scad', source)
    await assert.rejects(publish(), message)
  })
}

test('reports the problems of all models at once', async () => {
  await saveModel('first.scad', `${FRONT_MATTER}cube(`)
  await saveModel('Second.scad', CUBE)
  await assert.rejects(publish(), /Second\.scad[\s\S]*first\.scad/)
})

test('renders text with a font that the website brings along', async () => {
  const text =
    '// text() without a font only in this comment\nlinear_extrude(1) text("Hi", font = str("Liberation ", "Serif", ":style=Bold"));'
  await saveModel('text.scad', `${FRONT_MATTER}${text}`)
  const [model] = await publish()
  assert.ok(model?.size.every((length) => length > 0))
})
