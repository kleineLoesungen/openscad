# Cheatsheet

Nachschlagewerk zu OpenSCAD. Lesen und durchsuchen auf der [Website](https://kleineloesungen.github.io/openscad/#/cheatsheet), dort mit Bildern.

Jede `.scad`-Datei in diesem Ordner ist ein Eintrag.

## Neuer Eintrag

```scad
/* ---
category: combine
title_de: hull()
title_en: hull()
description_de: Spannt eine Hülle um alles, wie ein Gummiband. Einbuchtungen verschwinden.
description_en: Stretches a skin around everything, like a rubber band. Dents disappear.
fusion_de: Erhebung
fusion_en: Loft
keywords: hülle verbinden gummiband
template: slot
related: offset
docs: Transformations#hull
--- */

hull() {
    cylinder(h = 5, d = 20);
    translate([30, 0]) cylinder(h = 15, d = 8);
}
```

| Zeile | Bedeutung |
| --- | --- |
| `category` | `shapes`, `change`, `combine`, `language`, `recipes`, `operate`, `debug`, `pitfalls` oder `libraries` |
| `title_…` | Befehl oder Problem, so wie man danach sucht |
| `description_…` | Ein bis drei kurze Sätze. Code in `` `Backticks` `` |
| `docs` | Seite im [Handbuch](https://en.wikibooks.org/wiki/OpenSCAD_User_Manual), der Teil hinter `OpenSCAD_User_Manual/` |
| `keywords` | freiwillig: Suchwörter, die im Text nicht vorkommen, deutsch und englisch |
| `fusion_…` | freiwillig: Name in Fusion 360, erscheint in der Fusion-Übersicht |
| `template` | freiwillig: passende Vorlage. Ohne eigenen Code zeigt der Eintrag deren Code |
| `related` | freiwillig: Dateinamen verwandter Einträge, mit Leerzeichen getrennt |
| `link` | freiwillig: weitere Seite |
| `check_example: false` | nur für Beispiele, die andere Dateien oder Bibliotheken brauchen und die der Build deshalb nicht berechnen kann |

Der Code ist das Beispiel, daraus entsteht das Bild. Er ist freiwillig. Der Build bricht ab, wenn ein Beispiel nicht funktioniert, eine Pflichtzeile fehlt oder ein Verweis ins Leere geht. Der Dateiname ist Teil des Direktlinks (`…/openscad/cheatsheet/hull/`).
