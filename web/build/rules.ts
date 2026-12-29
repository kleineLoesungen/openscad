import { FileError } from './front-matter.ts'

/** Only useful inside a project like this one, not in a chat. */
const WEBSITE_SECTION = '## Modelle für eine Website\n'

/**
 * Turns the skill into rules for any AI chat: without its front matter and the website section.
 * @throws FileError if SKILL.md has another structure than expected
 */
export function createRules(skill: string): string {
  const withoutFrontMatter = skill.replace(/^---\n[\s\S]*?\n---\n+/, '')
  const start = withoutFrontMatter.indexOf(WEBSITE_SECTION)
  const end = withoutFrontMatter.indexOf('\n## ', start)
  if (withoutFrontMatter === skill || start < 0 || end < 0) {
    throw new FileError('SKILL.md: the front matter or the section about websites is missing')
  }
  return withoutFrontMatter.slice(0, start) + withoutFrontMatter.slice(end + 1)
}
