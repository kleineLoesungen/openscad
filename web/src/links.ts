/** Where GitHub Pages publishes the website. */
export const WEBSITE = 'https://kleineloesungen.github.io/openscad/'

const REPOSITORY = 'https://github.com/kleineLoesungen/openscad'
const SKILL_FOLDER = `${REPOSITORY}/blob/main/plugins/openscad/skills/openscad`

/** Permanent address for sharing; build/direct-pages.ts creates the page behind it. */
export const directLink = (section: 'models' | 'templates', id: string): string =>
  `${WEBSITE}${section}/${id}/`

export const links = {
  repository: REPOSITORY,
  skill: `${SKILL_FOLDER}/SKILL.md`,
  templateGuide: `${REPOSITORY}/blob/main/templates/README.md`,
  cheatsheet: `${REPOSITORY}/blob/main/CHEATSHEET.md`,
  model: (id: string) => `${REPOSITORY}/blob/main/models/${id}.scad`,
}
