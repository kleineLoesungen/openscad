# OpenSCAD-Cheatsheet

Alle Maße in Millimetern, alle Winkel in Grad. Jeder Codeblock läuft für sich allein.

[Bedienung](#bedienung) · [Sprache](#sprache) · [Formen](#formen) · [Verändern](#verändern) · [Kombinieren](#kombinieren) · [Fehlersuche](#fehlersuche) · [Stolperfallen](#stolperfallen) · [Rezepte](#rezepte) · [Bibliotheken](#bibliotheken) · [Von Fusion 360](#von-fusion-360)

## Bedienung

Auf dem Mac gilt `Cmd` statt `Ctrl`, F-Tasten eventuell mit `fn`.

| Kürzel | Wirkung |
| --- | --- |
| **F5** | Vorschau: schnell, zeigt `#`, `%` und Farben |
| **F6** | Rendern: exakt, nötig vor dem Export |
| **F7** | Exportieren (STL) |
| F4 | Datei neu laden und Vorschau |
| Ctrl+D / Ctrl+Shift+D | Zeilen aus- / einkommentieren |
| Ctrl+I / Ctrl+Shift+I | Ein- / ausrücken |
| Rechtsklick → Insert Template | Codebaustein einfügen, [eigene Vorlagen](plugins/openscad/skills/openscad/templates/README.md) möglich |
| Ctrl+4 / Ctrl+8 / Ctrl+0 | Ansicht oben / vorne / diagonal |
| Ctrl+Shift+V | Alles anzeigen |
| Ctrl+1 / Ctrl+2 | Kanten / Achsen ein- und ausblenden |

**Maus:** links drehen, rechts verschieben, Rad zoomt.

**Einstellungen, die sich lohnen**

| Wo | Was | Warum |
| --- | --- | --- |
| Preferences → Advanced → 3D Rendering | Backend **Manifold** (ab Version 2026.11, auch im Release Candidate) | F6 wird deutlich schneller |
| Design | Automatic Reload and Preview | Vorschau bei jedem Speichern, auch mit externem Editor |
| Window | Customizer einblenden | Regler für die Parameter |

## Sprache

```openscad
width = 20;                 // Zahl
label = "Hi";               // Text
size = [20, 10, 5];         // Vektor, Zugriff mit size[0] oder size.x
is_round = true;            // Wahrheitswert

module plate(w, h = 2) {    // Modul: erzeugt Geometrie
    cube([w, w, h]);
}

function half(x) = x / 2;   // Funktion: berechnet einen Wert

plate(half(width));
if (is_round) translate([20, 0]) cylinder(h = 2, d = 10);
```

| Ausdruck | Bedeutung |
| --- | --- |
| `for (i = [0 : 5])` | 0 bis **einschließlich** 5 |
| `for (i = [0 : 2 : 10])` | Start : **Schritt** : Ende |
| `for (x = [3, 7, 20])` | Liste durchgehen |
| `a > b ? 1 : 2` | Bedingung in einem Ausdruck |
| `[for (i = [0 : 3]) i * 10]` | Liste erzeugen, wie `map()` in JS |
| `let (r = 5) …` | Zwischenwert |
| `len(list)`, `min`, `max`, `abs`, `round`, `sqrt` | Rechnen |
| `sin`, `cos`, `atan2` | in **Grad** |
| `include <f.scad>` | Datei einfügen und ausführen |
| `use <f.scad>` | nur Module und Funktionen übernehmen |

**Customizer:** Kommentar darüber ist die Beschreibung, der dahinter der Regler.

```openscad
/* [Box] */
// Outer width (mm)
width = 30; // [10:1:100]
// Shape of the corners
style = "round"; // [round, square]
has_lid = false;

/* [Hidden] */
$fn = 64;

linear_extrude(5)
    offset(r = style == "round" ? 3 : 0)
        square(width, center = true);
```

**Interne Parameter** zeigt der Customizer nicht an:

| Wo | Wofür |
| --- | --- |
| Unter `/* [Hidden] */` | Werte für mehrere Module, die niemand einstellen soll |
| Berechnet, z. B. `radius = width / 2;` | Abgeleitete Maße |
| Nach der ersten `{`, also nach dem ersten Modul | Vermeiden: Hier fehlen auch gewollte Regler |
| Innerhalb eines Moduls | Werte, die nur dieses Modul braucht |

Über die Kommandozeile lassen sich auch versteckte Werte setzen: `-D '$fn=32'`. Variablen innerhalb eines Moduls nicht.

## Formen

| 2D | |
| --- | --- |
| `circle(d = 10)` | Kreis |
| `square([20, 10], center = true)` | Rechteck |
| `polygon([[0, 0], [10, 0], [0, 5]])` | Freie Form aus Punkten |
| `text("Hi", size = 10, halign = "center")` | Schrift |
| `import("logo.svg")` | SVG oder DXF laden |

| 3D | |
| --- | --- |
| `cube([20, 10, 5], center = true)` | Quader |
| `cylinder(h = 5, d = 10)` | Zylinder |
| `cylinder(h = 5, d1 = 10, d2 = 0)` | Kegel |
| `sphere(d = 10)` | Kugel |
| `import("part.stl")` | STL oder 3MF laden |

| 2D → 3D | |
| --- | --- |
| `linear_extrude(5)` | Hochziehen |
| `linear_extrude(20, twist = 90, scale = 0.5)` | Verdreht und verjüngt |
| `rotate_extrude()` | Um die Z-Achse drehen, Form muss bei x ≥ 0 liegen |
| `projection(cut = true)` | 3D → 2D, Schnitt bei z = 0 |

`$fn = 64` macht Rundungen glatt. `circle(d = 10, $fn = 6)` ergibt ein Sechseck.

## Verändern

| Befehl | Wirkung |
| --- | --- |
| `translate([x, y, z])` | Verschieben |
| `rotate(30)` / `rotate([90, 0, 0])` | Drehen um Z / um jede Achse |
| `mirror([1, 0, 0])` | An der Y-Z-Ebene spiegeln (ersetzt das Original) |
| `scale([1, 1, 2])` / `resize([20, 0, 0])` | Skalieren / auf Maß bringen |
| `offset(r = 2)` | 2D vergrößern, Ecken rund |
| `offset(delta = -2)` | 2D verkleinern, Ecken spitz |
| `color("red")` | Farbe |

Ein Befehl wirkt nur auf das **eine Objekt oder den einen `{ }`-Block danach**. Die Kette liest sich von innen nach außen:

```openscad
translate([20, 0]) rotate(45) square(10);   // erst drehen, dann verschieben
rotate(45) translate([20, 0]) square(10);   // erst verschieben, dann um den Nullpunkt drehen
```

## Kombinieren

| Befehl | Wirkung |
| --- | --- |
| `union() { … }` | Vereinigen (passiert ohne Angabe automatisch) |
| `difference() { a; b; c; }` | `a` behalten, `b` und `c` abziehen |
| `intersection() { a; b; }` | Nur die gemeinsame Fläche oder den gemeinsamen Körper |
| `hull() { a; b; }` | Hülle, wie ein Gummiband um beide |
| `minkowski() { a; b; }` | `a` mit `b` umfahren: rundet Kanten, macht größer, langsam |

## Fehlersuche

| Zeichen vor dem Objekt | Wirkung |
| --- | --- |
| `#` | hervorheben, zählt zum Modell |
| `%` | transparent, zählt nicht zum Modell |
| `*` | ausblenden |
| `!` | nur dieses Objekt anzeigen |

`echo(width);` schreibt in die Konsole, `assert(width > 0, "width must be positive");` bricht mit Meldung ab.

## Stolperfallen

- **2D sieht in der Vorschau dick aus.** F5 zeigt flache Formen mit etwas Höhe, F6 zeigt sie wirklich flach.
- **`circle(5)` hat 10 mm Durchmesser.** Eine Zahl ohne Namen ist der Radius. Besser immer `d =` schreiben.
- **`r` und `d` zusammen** ergeben eine Warnung, es gilt `d`.
- **Variablen sind Konstanten.** Bei doppelter Zuweisung gilt überall der letzte Wert.
- **Eine Form verdeckt die andere.** Alles, was aufgerufen wird, wird vereinigt. Einen Testaufruf wie `outline();` wieder entfernen.
- **2D und 3D nicht mischen.** Erst extrudieren, dann kombinieren.
- **Flimmernde Flächen bei `difference()`:** Das Werkzeug muss auf beiden Seiten herausragen.
- **`[0 : n]` hat n + 1 Schritte.** Im Kreis deshalb `[0 : n - 1]`.
- **Im Playground fehlen Teile:** Eine `for`-Schleife in `intersection()` oder als erstes Objekt in `difference()` dort in `union() { … }` setzen.
- **Echte Spitzen** kann eine 0,4-mm-Düse nicht drucken, der Slicer kürzt sie.

## Rezepte

**Kreismuster**

```openscad
count = 8;
for (i = [0 : count - 1])
    rotate(i * 360 / count)
        translate([20, 0]) circle(d = 5);
```

**Platte mit runden Ecken und Schraublöchern**

```openscad
$fn = 64;
size = [60, 40];
corner_radius = 5;
hole_diameter = 3.4; // M3 with clearance
hole_inset = 6;

linear_extrude(3)
    difference() {
        offset(r = corner_radius) offset(delta = -corner_radius)
            square(size, center = true);
        for (x = [-1, 1], y = [-1, 1])
            translate([x * (size.x / 2 - hole_inset), y * (size.y / 2 - hole_inset)])
                circle(d = hole_diameter);
    }
```

**Senkloch**

```openscad
$fn = 64;
thickness = 5;

difference() {
    translate([-10, -10, 0]) cube([20, 20, thickness]);
    translate([0, 0, -1]) cylinder(h = thickness + 2, d = 3.4);
    // Head: 6.4 mm wide at the surface, 1 mm overshoot at the same slope
    translate([0, 0, thickness - 1.5]) cylinder(h = 2.5, d1 = 3.4, d2 = 8.4);
}
```

**Offene Box**

```openscad
$fn = 64;
outer = [60, 40, 25];
wall = 1.6;
corner_radius = 4;

module footprint() {
    offset(r = corner_radius) offset(delta = -corner_radius)
        square([outer.x, outer.y], center = true);
}

linear_extrude(wall) footprint();
linear_extrude(outer.z)
    difference() {
        footprint();
        offset(delta = -wall) footprint();
    }
```

**Weicher Übergang zwischen zwei Formen** (2D, wie die Skizzen-Abrundung in Fusion)

```openscad
$fn = 96;
transition_radius = 10;

// Grow, then shrink: only inner corners get rounded
offset(r = -transition_radius)
    offset(delta = transition_radius) {
        circle(d = 50);
        translate([35, 0]) circle(d = 40);
    }
```

Umgekehrt, `offset(r = 5) offset(delta = -5)`, werden nur die äußeren Ecken rund.

**Freie Kurve** (Bézier, Ersatz für die Fusion-Spline)

```openscad
steps = 40; // more steps look smoother

// Starts at start, ends at end, pulled towards control (example: t = 0.5 is the middle)
function curve(start, control, end, t) =
    (1 - t)^2 * start + 2 * (1 - t) * t * control + t^2 * end;

polygon([
    for (i = [0 : steps])
        curve([0, 0], [25, 40], [50, 0], i / steps)
]);
```

`polygon()` verbindet Punkte immer gerade, weich wirkt es erst durch viele Punkte. Komplizierte Umrisse besser zeichnen und mit `import("shape.svg")` laden.

**Alle Kanten abrunden oder anfasen** (Ersatz für den Fusion-Klick)

```openscad
$fn = 64;

module shape() {
    circle(d = 30);
    translate([-20, -10]) square([40, 10]);
}

module rounded_extrude(height, radius) {
    translate([0, 0, radius])
        minkowski() {
            linear_extrude(height - 2 * radius)
                offset(delta = -radius) children();
            sphere(r = radius, $fn = 32);
        }
}

module chamfered_extrude(height, chamfer) {
    translate([0, 0, chamfer])
        minkowski() {
            linear_extrude(height - 2 * chamfer)
                offset(delta = -chamfer) children();
            double_cone(chamfer);
        }
}

module double_cone(size) {
    cylinder(h = size, r1 = size, r2 = 0, $fn = 32);
    mirror([0, 0, 1]) cylinder(h = size, r1 = size, r2 = 0, $fn = 32);
}

rounded_extrude(8, 2) shape();
translate([50, 0]) chamfered_extrude(8, 2) shape();
```

- Eine Kugel ergibt Rundungen, ein Doppelkegel 45°-Fasen. Die Außenmaße bleiben bis auf wenige Hundertstel gleich.
- Der Wert muss kleiner sein als die halbe Höhe und die halbe Breite der schmalsten Stelle.
- Senkrechte Außenecken werden in beiden Fällen rund.
- Unten auf dem Druckbett ist die Fase besser: Sie hängt nur 45° über, eine Rundung zunächst fast waagerecht.
- Löcher und Fenster erst danach abziehen, dann bleiben deren Kanten scharf.

**Fase nur oben** (schnell, nur für Formen ohne Einbuchtung)

```openscad
$fn = 64;
height = 6;
chamfer = 1;

module shape() { offset(r = 4) square([30, 20], center = true); }

// hull() closes concave shapes, so use this for convex outlines only
hull() {
    linear_extrude(height - chamfer) shape();
    linear_extrude(height) offset(delta = -chamfer) shape();
}
```

**Öse zum Aufhängen**

```openscad
$fn = 64;
linear_extrude(3)
    difference() {
        union() {
            circle(d = 40);
            translate([0, 21]) circle(d = 7);
        }
        translate([0, 21]) circle(d = 3);
    }
```

**Erhabene Schrift**

```openscad
linear_extrude(2) square([50, 16], center = true);
linear_extrude(3) text("Hallo", size = 9, halign = "center", valign = "center");
```

**Gefalteter Stern**

```openscad
points = 8;
linear_extrude(height = 15, scale = 0)
    polygon([
        for (i = [0 : 2 * points - 1])
            let (r = i % 2 == 0 ? 50 : 25, w = i * 180 / points)
            [r * cos(w), r * sin(w)]
    ]);
```

Ein vollständiges Modell nach den Regeln des Skills: [`examples/star.scad`](examples/star.scad)

## Bibliotheken

Fertige Module für Dinge, die man nicht selbst bauen will. Alle stehen auf der [offiziellen Liste](https://openscad.org/libraries.html).

| Bibliothek | Wofür | Lizenz | Im Playground |
| --- | --- | --- | --- |
| [threads.scad](https://github.com/rcolyer/threads-scad) | Metrische Schrauben, Muttern, Gewinde | CC0 | ja |
| [YAPP](https://github.com/mrWheel/YAPP_Box) | Gehäuse für Elektronik | MIT | ja |
| [Catch'n'Hole](https://github.com/mmalecki/catchnhole) | Schraublöcher, Senkungen, Muttertaschen | MIT | nein |
| [Pathbuilder](https://github.com/dinther/pathbuilder) | Freie Umrisse mit Rundungen und Fasen | MIT | ja |
| [BOSL2](https://github.com/BelfrySCAD/BOSL2) | Großer Werkzeugkasten für fast alles | BSD-2 | ja |

**Installieren:** Repo herunterladen, den Ordner nach dem Repo benennen (z. B. `threads-scad`) und in den Bibliotheksordner legen (File → Show Library Folder). Danach zum Beispiel:

```scad
use <threads-scad/threads.scad>

ScrewHole(outer_diam = 8, height = 10)
    cylinder(h = 10, d = 20);
```

**Kopieren** nur bei kleinen Modulen, mit Quelle und Lizenz im Kommentar. Lizenzen mit „NC“ erlauben keine kommerzielle Nutzung.

## Von Fusion 360

| Fusion 360 | OpenSCAD |
| --- | --- |
| Parameter ändern | Variablen und Customizer |
| Skizze | 2D-Formen, `polygon()` |
| Skizzen-Abhängigkeiten | gibt es nicht, Positionen berechnen |
| Extrusion | `linear_extrude()` |
| Drehen (Revolve) | `rotate_extrude()` |
| Versatz (Offset) | `offset()` |
| Abrundung in der Skizze | doppeltes `offset()`, siehe Rezept „Weicher Übergang“ |
| Spline | nicht eingebaut, siehe Rezept „Freie Kurve“ |
| Runde Anordnung | `for` + `rotate()` |
| Rechteckige Anordnung | `for (x = …, y = …)` + `translate()` |
| Kombinieren: Verbinden / Ausschneiden / Schnittmenge | `union()` / `difference()` / `intersection()` |
| Spiegeln | Original und `mirror()` |
| Abrundung (Fillet) | in 2D `offset()`, in 3D `minkowski()` mit Kugel, siehe Rezept |
| Fase (Chamfer) | `minkowski()` mit Doppelkegel, siehe Rezept |
| Erhebung (Loft) | `hull()`, nur für konvexe Formen |
| Zeitachse | der Code selbst, Verlauf in Git |
| STEP-Export | gibt es nicht, nur Netze wie STL und 3MF |

## Kommandozeile

```bash
openscad -o star.stl examples/star.scad
openscad -o star-8.stl -D 'point_count=8' examples/star.scad
```

## Mehr

[Offizielles Cheatsheet](https://openscad.org/cheatsheet/) · [Handbuch](https://en.wikibooks.org/wiki/OpenSCAD_User_Manual) · [OpenSCAD auf GitHub](https://github.com/openscad/openscad/)
