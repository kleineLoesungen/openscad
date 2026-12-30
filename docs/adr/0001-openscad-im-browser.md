# 0001: Modelle mit OpenSCAD als WebAssembly im Browser berechnen

Datum: 2026-12-28

## Kontext

Die Website soll Modelle aus `models/` mit eigenen Maßen als 3MF und STL anbieten. Sie läuft auf GitHub Pages, also ohne Server.

## Entscheidung

OpenSCAD läuft als WebAssembly im Browser (npm-Paket `openscad-wasm-prebuilt`) in einem Web Worker. Oberfläche, 3D-Ansicht und 3MF-Export sind eigener Code mit `three` und `fflate`, ohne Framework.

Verworfen:

- **OpenSCAD Playground einbetten:** gleiche Technik, aber eine Entwicklungsumgebung. Galerie, Suche, Sprache und Freigabe pro Modell fehlen.
- **JSCAD:** Modelle müssten in JavaScript neu geschrieben werden, Vorlagen und Skill würden nicht passen.
- **CageMaker PRCG:** ist selbst ein OpenSCAD-Modell für Rack-Einschübe und keine Engine. Seine Lizenz (CC BY-NC-SA) passt nicht zur GPL.

## Konsequenzen

- Dieselbe Datei funktioniert in OpenSCAD und auf der Website, und nichts wird an einen Server geschickt.
- Beim ersten Modell werden rund 3,7 MB geladen (komprimiert).
- Das Paket hat keine Schriften. Die Website liefert deshalb Liberation Sans, Serif und Mono in Fett mit (`web/public/fonts/`) und lädt sie nur für Modelle mit `text()`. OpenSCAD bringt dieselben Schriften mit, so sieht Text überall gleich aus.
- Der 3MF-Export des Pakets stürzt ab, die 3MF-Datei entsteht in `web/src/models/export-3mf.ts`.
- Das Paket stammt von Januar 2025. Braucht ein Modell neuere Funktionen, muss es ersetzt werden; betroffen ist nur `web/src/openscad.ts`.
- Die Seite besteht aus mehreren Dateien und hat einen Build-Schritt. Das weicht von der Produktseite in coding-standards ab, weil sie selbst die Anwendung ist.
