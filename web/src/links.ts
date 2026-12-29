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
  releaseCandidate: 'https://openscad.org/downloads.html#rc',
  /** The star in the OpenSCAD Playground with editor, 3D view and sliders. */
  playground:
    'https://ochafik.com/openscad2#%7B%22params%22%3A%7B%22activePath%22%3A%22%2Fstar.scad%22%2C%22sources%22%3A%5B%7B%22path%22%3A%22%2Fstar.scad%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FkleineLoesungen%2Fopenscad%2Fmain%2Fmodels%2Fstar.scad%22%7D%5D%2C%22features%22%3A%5B%5D%7D%2C%22view%22%3A%7B%22layout%22%3A%7B%22mode%22%3A%22multi%22%2C%22editor%22%3Afalse%2C%22viewer%22%3Atrue%2C%22customizer%22%3Atrue%2C%22lineNumbers%22%3Atrue%2C%22showAxis%22%3Atrue%7D%7D%7D',
  templateGuide: `${REPOSITORY}/blob/main/templates/README.md`,
  manual: `${MANUAL}#The_OpenSCAD_User_Manual`,
  languageReference: `${MANUAL}#The_OpenSCAD_Language_Reference`,
  officialCheatsheet: 'https://openscad.org/cheatsheet/',
  tutorial: 'https://en.wikibooks.org/wiki/OpenSCAD_Tutorial',
  faq: `${MANUAL}/FAQ`,
  model: (id: string) => `${REPOSITORY}/blob/main/models/${id}.scad`,
}
