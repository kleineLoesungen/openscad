import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { test } from 'node:test'
import { createRules } from '../build/rules.ts'

const SKILL_FILE = join(import.meta.dirname, '../../plugins/openscad/skills/openscad/SKILL.md')

test('keeps the rules of the skill, but not the parts for this repository', async () => {
  const rules = createRules(await readFile(SKILL_FILE, 'utf8'))
  assert.match(rules, /^# OpenSCAD\n/)
  assert.match(rules, /## Bibliotheken\n[\s\S]+\n\n## Druckregeln\n/)
  assert.doesNotMatch(rules, /public_page|Modelle für eine Website/)
})

test('rejects a skill whose website section was renamed', () => {
  assert.throws(() => createRules('---\nname: a\n---\n\n# A\n\n## B\n'), /SKILL\.md/)
})
