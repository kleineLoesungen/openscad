/** Where GitHub Pages publishes the website. */
export const WEBSITE = 'https://kleineloesungen.github.io/openscad/'

const REPOSITORY = 'https://github.com/kleineLoesungen/openscad'
const SKILL_FOLDER = `${REPOSITORY}/blob/main/plugins/openscad/skills/openscad`

export type Section = 'models' | 'templates' | 'cheatsheet'

const MANUAL = 'https://en.wikibooks.org/wiki/OpenSCAD_User_Manual'

/** Example: `Transformations#hull` */
export const docsLink = (page: string): string => `${MANUAL}/${page}`

/** Permanent address for sharing; build/direct-pages.ts creates the page behind it. */
export const directLink = (section: Section, id: string): string => `${WEBSITE}${section}/${id}/`

export const links = {
  repository: REPOSITORY,
  skill: `${SKILL_FOLDER}/SKILL.md`,
  templateGuide: `${REPOSITORY}/blob/main/templates/README.md`,
  manual: `${MANUAL}#The_OpenSCAD_User_Manual`,
  languageReference: `${MANUAL}#The_OpenSCAD_Language_Reference`,
  officialCheatsheet: 'https://openscad.org/cheatsheet/',
  tutorial: 'https://en.wikibooks.org/wiki/OpenSCAD_Tutorial',
  faq: `${MANUAL}/FAQ`,
  model: (id: string) => `${REPOSITORY}/blob/main/models/${id}.scad`,
}
