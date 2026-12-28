# Vorlagen für den OpenSCAD-Editor

Fertige Codebausteine, die du im Editor per Klick einfügst.

## Einrichten

Die `.json`-Dateien in den Ordner `templates` im OpenSCAD-Konfigurationsordner kopieren und OpenSCAD neu starten.

| System | Ordner |
| --- | --- |
| macOS | `~/Library/Application Support/OpenSCAD/templates/` |
| Windows | `%LOCALAPPDATA%\OpenSCAD\templates\` |
| Linux | `~/.config/OpenSCAD/templates/` |

Auf dem Mac geht beides in einem Schritt im Terminal, ohne das Repo vorher herunterzuladen:

```bash
target="$HOME/Library/Application Support/OpenSCAD/templates"
mkdir -p "$target"
curl -fsSL https://github.com/kleineLoesungen/openscad/archive/refs/heads/main.tar.gz \
  | tar -xz --strip-components=6 -C "$target" '*/templates/*.json'
ls "$target"
```

Für Updates denselben Befehl noch einmal ausführen. Er überschreibt gleichnamige Vorlagen, eigene mit anderem Namen bleiben erhalten.

## Benutzen

1. Cursor an die gewünschte Stelle setzen.
2. Rechtsklick → **Insert Template** (oder `Alt+Ins`).
3. Vorlage doppelklicken.

**Wichtig:** Oben in der Datei `$fn = 64;` setzen. Sonst werden Rundungen eckig und Maße minimal kleiner. In `new_model` ist es schon enthalten.

Jeder Baustein ist mit Anfang und Ende markiert, auch wenn er aus mehreren Modulen besteht. So siehst du, was zusammengehört, und kannst ihn als Ganzes verschieben oder löschen:

```scad
// --- begin: slot ---
module slot(length, width) { … }
// --- end: slot ---
```

Ausgenommen sind `new_model` (ganze Datei) und die beiden Regler (nur zwei Zeilen).

Vorlagen mit Modulen bringen hinter der Ende-Zeile einen **Beispielaufruf** mit, zum Beispiel `slot(30, 8);`. So siehst du nach F5 sofort etwas. Passe ihn an, oder verschiebe ihn dorthin, wo du die Form brauchst. Bleibt er stehen, gehört er zu deinem Modell. Beim Kopieren von der Website ist er nicht dabei.

## Vorlagen

**Direkt einsetzen**

| Vorlage | Ergebnis |
| --- | --- |
| `new_model` | Gerüst für eine neue Datei: Angaben für die Website, Regler, Prüfung, Hauptmodul |
| `parameter_number` | Regler für eine Zahl |
| `parameter_choice` | Auswahlliste |
| `circular_pattern` | Formen im Kreis |
| `grid_pattern` | Formen im Raster |

**Module mit Beispielaufruf**

| Vorlage | Beispiel |
| --- | --- |
| `rounded_rectangle` | `rounded_rectangle([40, 20], 4);` |
| `slot` | `slot(30, 8);` |
| `smooth_transition` | `smooth_transition(5) { circle(20); translate([25, 0]) circle(15); }` |
| `curve` | `polygon([for (i = [0 : 20]) curve([0, 0], [25, 40], [50, 0], i / 20)]);` |
| `rounded_extrude` | `rounded_extrude(8, 2) circle(20);` |
| `chamfered_extrude` | `chamfered_extrude(8, 2) circle(20);` |
| `countersunk_hole` | `difference() { cylinder(h = 5, d = 20); countersunk_hole(5); }` |

Unmögliche Werte brechen bei `rounded_rectangle`, `slot`, `rounded_extrude` und `chamfered_extrude` mit einer Meldung ab. Nicht geprüft wird, ob die Form an schmalen Stellen breit genug für Rundung oder Fase ist.

Der Skill für Claude Code nutzt dieselben Dateien.

## Eigene Vorlage anlegen

Eine `.json`-Datei pro Vorlage:

```json
{
  "key": "hole",
  "content": "translate([0, 0, -1])\n\tcylinder(h = ^~^10, d = 3.4);\n"
}
```

- `key` ist der Name in der Liste.
- `\n` ist ein Zeilenumbruch, `\t` eine Einrückung.
- `^~^` markiert, wo danach der Cursor steht.
- Für Vorlagen in diesem Repo zusätzlich `description_de` und `description_en` für die Website, OpenSCAD ignoriert sie. Module brauchen einen Beispielaufruf nach der Ende-Zeile. Der Build bricht ab, wenn eine Vorlage nichts darstellt.
