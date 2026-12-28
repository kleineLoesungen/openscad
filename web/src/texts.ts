import type { Translated } from './catalog.ts'

/** Every text of the interface. Texts about models and templates come from the catalog. */
export const texts = {
  pageTitle: { de: '3D-Druck-Modelle in OpenSCAD', en: '3D printing models in OpenSCAD' },
  models: { de: 'Modelle', en: 'Models' },
  templates: { de: 'Vorlagen', en: 'Templates' },
  skill: { de: 'Skill', en: 'Skill' },
  intro: {
    de: 'Modelle für den 3D-Druck. Maße anpassen, herunterladen, drucken.',
    en: 'Models for 3D printing. Adjust the dimensions, download, print.',
  },
  toLight: { de: 'hell', en: 'light' },
  toDark: { de: 'dunkel', en: 'dark' },
  switchTheme: { de: 'Farbschema wechseln', en: 'Switch colour theme' },
  search: { de: 'Modelle suchen', en: 'Search models' },
  searchTemplates: { de: 'Vorlagen suchen', en: 'Search templates' },
  noResults: {
    de: 'Nichts passt dazu. Suche kürzen oder Tags abwählen.',
    en: 'Nothing matches. Shorten the search or deselect tags.',
  },
  alsoOn: { de: 'Auch auf', en: 'Also on' },
  allTemplates: { de: 'Alle Vorlagen', en: 'All templates' },
  templateNotFound: {
    de: 'Diese Vorlage gibt es hier nicht.',
    en: 'This template does not exist here.',
  },
  back: { de: 'Alle Modelle', en: 'All models' },
  notFound: {
    de: 'Dieses Modell gibt es hier nicht.',
    en: 'This model does not exist here.',
  },
  reset: { de: 'Zurücksetzen', en: 'Reset' },
  views: { de: 'Ansicht', en: 'View' },
  diagonalView: { de: 'Schräg', en: 'Diagonal' },
  frontView: { de: 'Vorne', en: 'Front' },
  backView: { de: 'Hinten', en: 'Back' },
  leftView: { de: 'Links', en: 'Left' },
  rightView: { de: 'Rechts', en: 'Right' },
  topView: { de: 'Oben', en: 'Top' },
  bottomView: { de: 'Unten', en: 'Bottom' },
  download3mf: { de: '3MF herunterladen', en: 'Download 3MF' },
  downloadStl: { de: 'STL herunterladen', en: 'Download STL' },
  sourceCode: { de: 'Quellcode', en: 'Source code' },
  loading: { de: 'OpenSCAD wird geladen …', en: 'Loading OpenSCAD …' },
  rendering: { de: 'Wird berechnet …', en: 'Rendering …' },
  timeout: {
    de: 'Die Berechnung dauert zu lange. Kleinere Werte probieren oder das Modell in OpenSCAD öffnen.',
    en: 'Rendering takes too long. Try smaller values or open the model in OpenSCAD.',
  },
  noWebGl: {
    de: 'Die 3D-Ansicht braucht WebGL. Der Download funktioniert trotzdem.',
    en: 'The 3D view needs WebGL. Downloads work without it.',
  },
  view3d: { de: '3D-Ansicht des Modells', en: '3D view of the model' },
  copy: { de: 'Kopieren', en: 'Copy' },
  copyLink: { de: 'Link kopieren', en: 'Copy link' },
  copied: { de: 'Kopiert', en: 'Copied' },
  copyFailed: { de: 'Bitte von Hand kopieren', en: 'Please copy by hand' },
  templatesIntro: {
    de: 'Geprüfte Bausteine für eigene Modelle. Oben in der Datei $fn = 64; setzen, damit Rundungen glatt werden.',
    en: 'Tested blocks for your own models. Set $fn = 64; at the top of the file to get smooth curves.',
  },
  templatesDownload: {
    de: 'Alle für den OpenSCAD-Editor herunterladen',
    en: 'Download all for the OpenSCAD editor',
  },
  templatesInstall: { de: 'Anleitung', en: 'Guide (German)' },
  usage: { de: 'Beispiel', en: 'Example' },
  showCode: { de: 'Code anzeigen', en: 'Show code' },
  skillIntro: {
    de: 'Der Skill bringt Claude Code bei, OpenSCAD-Modelle nach festen Regeln zu schreiben und zu prüfen.',
    en: 'The skill teaches Claude Code to write and review OpenSCAD models by fixed rules.',
  },
  skillWrites: {
    de: 'Schreibt neue Modelle mit Reglern, geprüften Eingaben und einem Modul pro Bauteil.',
    en: 'Writes new models with parameters, checked inputs and one module per part.',
  },
  skillReviews: {
    de: 'Prüft und ordnet vorhandene Dateien, ohne die Form zu verändern.',
    en: 'Reviews and tidies existing files without changing the shape.',
  },
  skillPrints: {
    de: 'Achtet auf Wandstärken, Spiel, Überhänge und die Lage auf dem Druckbett.',
    en: 'Watches wall thickness, clearance, overhangs and the position on the print bed.',
  },
  skillInstall: { de: 'Installieren', en: 'Install' },
  skillUse: { de: 'Benutzen', en: 'Use' },
  skillPrompt: {
    de: 'Ein Modell anlegen: runder Untersetzer mit Rand, 90 mm',
    en: 'Create a model: round coaster with a rim, 90 mm',
  },
  skillRules: { de: 'Alle Regeln lesen', en: 'Read all rules' },
  cheatsheet: { de: 'OpenSCAD-Cheatsheet', en: 'OpenSCAD cheatsheet (German)' },
  license: {
    de: 'Modelle und Seite: GPL-3.0. Berechnet im Browser mit OpenSCAD (GPL-2.0-or-later).',
    en: 'Models and website: GPL-3.0. Rendered in your browser by OpenSCAD (GPL-2.0-or-later).',
  },
  loadFailed: {
    de: 'Die Seite konnte nicht geladen werden. Bitte neu laden.',
    en: 'The page could not be loaded. Please reload.',
  },
} satisfies Record<string, Translated>
