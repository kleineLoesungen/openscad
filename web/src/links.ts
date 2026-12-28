const REPOSITORY = 'https://github.com/kleineLoesungen/openscad'
const SKILL_FOLDER = `${REPOSITORY}/blob/main/plugins/openscad/skills/openscad`

export const links = {
  repository: REPOSITORY,
  skill: `${SKILL_FOLDER}/SKILL.md`,
  templateGuide: `${SKILL_FOLDER}/templates/README.md`,
  cheatsheet: `${REPOSITORY}/blob/main/CHEATSHEET.md`,
  model: (id: string) => `${REPOSITORY}/blob/main/models/${id}.scad`,
}
