# Modelle

Jede `.scad`-Datei in diesem Ordner ist ein Modell. Auf die [Website](https://kleineloesungen.github.io/openscad/) kommt es erst, wenn du es freigibst.

## Neues Modell

Im OpenSCAD-Editor eine leere Datei öffnen, Rechtsklick → Insert Template → `new_model`, und hier speichern. Der Block für die Website, Regler, Prüfung und Hauptmodul sind schon drin. Ohne OpenSCAD kopierst du dieselbe Vorlage von der [Website](https://kleineloesungen.github.io/openscad/#/templates).

## Freigeben

Der Block steht ganz am Anfang der Datei:

```scad
/* ---
public_page: public
title_de: Stern
title_en: Star
description_de: Flacher Stern mit Rahmen, Speichen und Nabe.
description_en: Flat star with rim, struts and hub.
print_supports: none
print_infill: 15
print_perimeters: 3
tags: decoration, christmas
makerworld: https://makerworld.com/…
printables:
thingiverse:
other_links: https://example.com/star https://example.org/star
--- */
```

- **`public_page`:** drei Stufen.
  - `private`: nicht auf der Website, ebenso Dateien ohne Block. Wird nicht geprüft und darf kaputt sein. Auf GitHub ist die Datei trotzdem für alle sichtbar, weil das Repo öffentlich ist.
  - `draft`: auf der Website, deutlich als Entwurf gekennzeichnet und am Ende der Liste. Wird geprüft wie `public`.
  - `public`: normal veröffentlicht.
- **Kommentare** sind hinter einem Wert erlaubt, ohne eckige Klammern: `print_supports: none // none, bed, everywhere`.
- **`print_supports`:** `none` (keine), `bed` (nur Druckplatte) oder `everywhere` (überall).
- **`print_infill`** in Prozent und **`print_perimeters`** als Anzahl, beides ohne Einheit.
- **`print_de`, `print_en`** (freiwillig): was sonst wichtig ist, zum Beispiel das Material.
- **Lage:** Das Modell liegt in der Datei schon so, wie es gedruckt wird, denn genau so wird es heruntergeladen.
- **Tags:** englisch, klein, mehrere Wörter mit Bindestrich (`wall-mount`), mit Komma getrennt. Keine eckigen Klammern, sonst zeigt OpenSCAD die Tags als Gruppe im Customizer. Vorhandene Tags bevorzugen.
- **Plattformen:** freiwillig, der vollständige Link zum Modell dort. Leere Zeilen sind erlaubt. Die Seite zeigt nur ausgefüllte an.
- **`other_links`:** alle weiteren Links, mit Leerzeichen getrennt. Die Seite zeigt die Domain als Namen, zum Beispiel `example.com`.
- **Logos:** liegen in [`web/public/logos/`](../web/public/logos/).
- Größe, Regler und Vorschaubild entstehen automatisch.

## Regler auf Deutsch

OpenSCAD zeigt den Kommentar direkt über dem Regler. Die deutsche Beschriftung für die Website steht eine Zeile darüber und beginnt mit `// de:`. Für Gruppen gilt dasselbe.

```scad
// de: Stern
/* [Star] */
// de: Anzahl der Zacken
// Number of points
point_count = 6; // [3:1:24]
```

## Direktlink

Jedes freigegebene Modell hat eine feste Adresse, die du auf anderen Plattformen verwenden kannst:

```text
https://kleineloesungen.github.io/openscad/models/star/
```

Der letzte Teil ist der Dateiname. **Datei nach dem Teilen nicht mehr umbenennen**, sonst führen die Links ins Leere. Auf der Seite kopiert „Link kopieren“ die Adresse, mit geänderten Reglern auch deren Werte (`…/models/star/?point_count=8`). **Regler nach dem Teilen nicht umbenennen**, sonst wird ihr Wert ignoriert. Vorlagen haben ebenso eine, zum Beispiel `templates/slot/`.

## Bedingungen für freigegebene Modelle

Die Pipeline prüft sie bei jedem Pull Request. Ist eine verletzt, wird nichts veröffentlicht.

| Bedingung | Grund |
| --- | --- |
| Dateiname wie `wall-mount.scad` | wird zur Adresse und zum Namen der Downloads |
| `public_page`, Titel, Beschreibung, Druckwerte und Tags ausgefüllt | die Seite ist zweisprachig |
| Links beginnen mit `https://`, die drei Plattformen passen zu ihrer Zeile | schützt vor vertauschten Zeilen |
| Eine einzige Datei: kein `use`, `include`, `import`, `surface` | die Seite lädt nur diese Datei |
| `text()` nur mit `font = "Liberation Sans:style=Bold"`, auch `Serif` oder `Mono` | diese Schriften bringen OpenSCAD und die Website mit, andere würden unbemerkt ersetzt |
| Jeder Regler hat einen englischen Kommentar und darüber `// de: …`, oder er steht unter `[Hidden]` | die Kommentare sind die Beschriftung |
| Lässt sich mit den Startwerten berechnen, in höchstens 15 Sekunden | Smartphones sind deutlich langsamer |

Unmögliche Werte fängst du mit `assert(…, "message")` ab. Die Seite zeigt die Meldung an und sperrt den Download.

## Vor dem Veröffentlichen ansehen

```bash
cd web
npm ci
npm start
```

Danach http://localhost:8080 öffnen.
