# Modelle

Jede `.scad`-Datei in diesem Ordner ist ein Modell. Auf die [Website](https://kleineloesungen.github.io/openscad/) kommt es erst, wenn du es freigibst.

## Neues Modell

Im OpenSCAD-Editor eine leere Datei öffnen, Rechtsklick → Insert Template → `new_model`, und hier speichern. Der Block für die Website, Regler, Prüfung und Hauptmodul sind schon drin. Ohne OpenSCAD kopierst du dieselbe Vorlage von der [Website](https://kleineloesungen.github.io/openscad/#/templates).

## Freigeben

Der Block steht ganz am Anfang der Datei:

```scad
/* ---
public_page: true
title_de: Stern
title_en: Star
description_de: Flacher Stern mit Rahmen, Speichen und Nabe.
description_en: Flat star with rim, struts and hub.
tags: decoration, christmas
--- */
```

- **Entwurf:** ohne Block oder mit `public_page: false`. Entwürfe werden nicht geprüft und dürfen kaputt sein. Auf GitHub sind sie trotzdem für alle sichtbar, weil das Repo öffentlich ist.
- **Tags:** englisch, klein, mehrere Wörter mit Bindestrich (`wall-mount`), mit Komma getrennt. Keine eckigen Klammern, sonst zeigt OpenSCAD die Tags als Gruppe im Customizer. Vorhandene Tags bevorzugen.
- Größe, Regler und Vorschaubild entstehen automatisch.

## Bedingungen für freigegebene Modelle

Die Pipeline prüft sie bei jedem Pull Request. Ist eine verletzt, wird nichts veröffentlicht.

| Bedingung | Grund |
| --- | --- |
| Dateiname wie `wall-mount.scad` | wird zur Adresse und zum Namen der Downloads |
| Alle sechs Einträge im Block ausgefüllt | die Seite ist zweisprachig |
| Eine einzige Datei: kein `use`, `include`, `import`, `surface` | die Seite lädt nur diese Datei |
| Kein `text()` | im Browser fehlen die Schriften |
| Jeder Regler hat einen Kommentar darüber, oder er steht unter `[Hidden]` | der Kommentar ist die Beschriftung |
| Lässt sich mit den Startwerten berechnen, in höchstens 15 Sekunden | Smartphones sind deutlich langsamer |

Unmögliche Werte fängst du mit `assert(…, "message")` ab. Die Seite zeigt die Meldung an und sperrt den Download.

## Vor dem Veröffentlichen ansehen

```bash
cd web
npm ci
npm start
```

Danach http://localhost:8080 öffnen.
