# openscad

OpenSCAD-Skill, Editor-Vorlagen, Cheatsheet und eine Website mit eigenen 3D-Druck-Modellen.

## Befehle (im Ordner `web/`, Node ab 22.18)

- `npm ci` – Pakete installieren
- `npm run check` – Typen, Linter, Format (`npx biome check --write .` behebt Format)
- `npm test` – Tests
- `npm run build` – Modelle prüfen und Website nach `site/` bauen
- `npm start` – bauen und unter http://localhost:8080 ansehen

## Besonderheiten

- **Modelle:** Für Dateien in `models/` gilt zusätzlich `models/README.md`. Neue Modelle sind `public_page: private`. `draft` oder `public` nur setzen, wenn der Nutzer es ausdrücklich möchte.
- **Vorlagen** in `templates/` sind die einzige Quelle für Website und OpenSCAD-Editor. Der Build erzeugt daraus die JSON-Dateien für den Editor. Regeln in `templates/README.md`. Beim Schreiben von Modellen in diesem Repo passende Vorlagen übernehmen statt neu erfinden.
- **Cheatsheet:** Jede Datei in `cheatsheet/` ist ein Eintrag, Regeln in `cheatsheet/README.md`. Texte kurz halten, `docs` verweist immer auf das Original-Handbuch.
- **Dateinamen** in `models/`, `templates/` und `cheatsheet/` sind Teil öffentlicher Direktlinks. Nicht umbenennen, ohne nachzufragen.
- **`site/`** ist erzeugt und wird nicht committet. Quelltext liegt in `web/`.
- **Texte der Oberfläche** stehen in `web/src/texts.ts`, immer deutsch und englisch.
- Ändert sich der Skill, steigt `version` in `plugins/openscad/.claude-plugin/plugin.json`.
