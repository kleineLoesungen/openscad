# Vorlagen für den OpenSCAD-Editor

Geprüfte Codebausteine, die du im Editor per Klick einfügst. Mit Bild, Suche und Tags findest du sie auch auf der [Website](https://kleineloesungen.github.io/openscad/#/templates).

## Einrichten

Der Editor braucht die Vorlagen als `.json`-Dateien. Die Website stellt sie als [ZIP-Datei](https://kleineloesungen.github.io/openscad/openscad-templates.zip) bereit. Auf dem Mac geht alles im Terminal:

```bash
target="$HOME/Library/Application Support/OpenSCAD/templates"
mkdir -p "$target"
curl -fsSLo /tmp/openscad-templates.zip https://kleineloesungen.github.io/openscad/openscad-templates.zip
unzip -o /tmp/openscad-templates.zip -d "$target"
```

Auf anderen Systemen die ZIP-Datei in diesen Ordner entpacken:

| System | Ordner |
| --- | --- |
| Windows | `%LOCALAPPDATA%\OpenSCAD\templates\` |
| Linux | `~/.config/OpenSCAD/templates/` |

Danach OpenSCAD neu starten. Für Updates dasselbe noch einmal ausführen. Gleichnamige Vorlagen werden überschrieben, eigene mit anderem Namen bleiben erhalten.

## Benutzen

1. Cursor an die gewünschte Stelle setzen.
2. Rechtsklick → **Insert Template** (oder `Alt+Ins`).
3. Vorlage doppelklicken.

Module zeichnen erst etwas, wenn du sie aufrufst. Wie das geht, steht als Kommentar im Baustein:

```scad
// --- begin: slot ---
// Rounded slot, length is measured over the ends
// Example: slot(30, 8);
module slot(length, width) { … }
// --- end: slot ---
```

Zum Ausprobieren das `// Example:` vor dem Aufruf löschen oder den Aufruf dorthin kopieren, wo du die Form brauchst. Anfang und Ende zeigen, was zusammengehört, auch bei mehreren Modulen.

**Wichtig:** Oben in der Datei `$fn = 64;` setzen. Sonst werden Rundungen eckig und Maße minimal kleiner. In `new_model` ist es schon enthalten.

Unmögliche Werte brechen bei `rounded_rectangle`, `slot`, `rounded_extrude` und `chamfered_extrude` mit einer Meldung ab. Nicht geprüft wird, ob die Form an schmalen Stellen breit genug für Rundung oder Fase ist.

## Neue Vorlage anlegen

Eine `.scad`-Datei in diesem Ordner. Der Dateiname ist der Name in der Liste, der des Moduls und Teil des Direktlinks (`…/openscad/templates/slot/`). Nach dem Teilen nicht mehr umbenennen.

```scad
/* ---
description_de: Langloch, gemessen über die runden Enden.
description_en: Slot, measured over its round ends.
tags: 2d, hole
--- */

// --- begin: slot ---
// Example: slot(30, 8);
module slot(length, width) { … }
// --- end: slot ---
```

- **Block am Anfang:** für Suche und Tags auf der Website. Er wird nicht mit eingefügt.
- **Tags:** englisch, klein, mit Komma getrennt, ohne eckige Klammern. Vorhandene bevorzugen.
- **Ein Name:** Dateiname, Anfang und Ende sowie das Modul oder die Funktion heißen gleich, und das Beispiel ruft genau diese auf. Hilfsmodule dürfen anders heißen.
- **`// Example:`** in einer Zeile. Daraus entsteht das Vorschaubild. Nur Vorlagen, die selbst etwas zeichnen, brauchen es nicht.
- **`check_example: false`** (freiwillig): nur für Vorlagen mit `text()`, die der Build nicht berechnen kann. Sie haben kein Bild. Prüfe sie selbst in OpenSCAD.

Mehr ist nicht nötig. Website und Dateien für den Editor entstehen daraus. Der Build bricht ab, wenn eine Angabe fehlt, die Namen nicht zusammenpassen oder die Vorlage nichts zeichnet.
