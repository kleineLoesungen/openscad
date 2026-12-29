# openscad

OpenSCAD-Skill, Editor-Vorlagen, Cheatsheet und eine Website mit eigenen 3D-Druck-Modellen.

## Befehle (im Ordner `web/`, Node ab 22.18)

- `npm ci` – Pakete installieren
- `npm run check` – Typen, Linter, Format (`npx biome check --write .` behebt Format)
- `npm test` – Tests
- `npm run build` – Modelle prüfen und Website nach `site/` bauen
- `npm start` – bauen und unter http://localhost:8080 ansehen

## Besonderheiten

- **Modelle:** Für Dateien in `models/` gilt zusätzlich `models/README.md`. Neue Modelle sind Entwürfe. `public_page: true` nur setzen, wenn der Nutzer es ausdrücklich möchte.
- **Vorlagen** in `templates/` sind die einzige Quelle für Skill, Website und OpenSCAD-Editor. Der Build erzeugt daraus die JSON-Dateien für den Editor. Regeln in `templates/README.md`. Im Skill liegt ein Symlink darauf, damit das Plugin sie mitliefert. Ihn nicht durch Kopien ersetzen.
- **Dateinamen** in `models/` und `templates/` sind Teil öffentlicher Direktlinks. Nicht umbenennen, ohne nachzufragen.
- **`site/`** ist erzeugt und wird nicht committet. Quelltext liegt in `web/`.
- **Texte der Oberfläche** stehen in `web/src/texts.ts`, immer deutsch und englisch.
- Ändert sich der Skill oder eine Vorlage, steigt `version` in `plugins/openscad/.claude-plugin/plugin.json`.
