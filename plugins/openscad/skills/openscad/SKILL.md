---
name: openscad
description: Regeln für Aufbau, Formatierung und Druckbarkeit von OpenSCAD-Modellen. Anwenden, wenn eine .scad-Datei erstellt, geändert, geprüft oder aufgeräumt wird oder ein parametrisches 3D-Druck-Modell in OpenSCAD entstehen soll.
---

# OpenSCAD

Ziel: Modelle, die ein Mensch von oben nach unten versteht, über Regler anpasst und ohne Nacharbeit druckt.

## Aufbau einer Datei

Eine Datei pro Modell, Dateiname in `kebab-case.scad`. Immer in dieser Reihenfolge:

1. **Kopfkommentar:** was es ist und wie es gedruckt wird (Lage, Stützen).
2. **Parameter** in Customizer-Gruppen.
3. **`/* [Hidden] */`:** `$fn`, Konstanten, abgeleitete Werte.
4. **Prüfungen** mit `assert()`.
5. **Module:** zuerst das Hauptmodul als Übersicht, darunter die Bauteile, zuletzt Hilfsfunktionen.
6. **Genau ein Aufruf** des Hauptmoduls als letzte Zeile.

```openscad
// Round coaster with a raised rim.
// Print flat on the bed, no supports needed.

/* [Coaster] */
// Outer diameter (mm)
outer_diameter = 90; // [40:1:150]
// Thickness of the base (mm)
base_thickness = 2; // [0.8:0.2:6]

/* [Rim] */
// Rim height above the base (mm)
rim_height = 3; // [0:0.2:10]
// Rim width (mm)
rim_width = 2; // [0.8:0.1:10]

/* [Hidden] */
$fn = 96;
MIN_WALL = 0.8; // two lines of a 0.4 mm nozzle

assert(rim_width >= MIN_WALL, "rim_width is too thin to print");
assert(rim_width < outer_diameter / 2, "rim_width must be smaller than the radius");

module coaster() {
    linear_extrude(base_thickness) base();
    linear_extrude(base_thickness + rim_height) rim();
}

module base() {
    circle(d = outer_diameter);
}

module rim() {
    difference() {
        circle(d = outer_diameter);
        circle(d = outer_diameter - 2 * rim_width);
    }
}

coaster();
```

## Parameter

- Jedes Maß, das jemand ändern möchte, ist ein Parameter. Keine unerklärten Zahlen in Modulen.
- Direkt darüber ein Kommentar mit Bedeutung und Einheit, dahinter der Bereich: `// [min:step:max]`, Auswahl: `// [small, medium, large]`.
- Alle Parameter stehen **vor dem ersten Modul**, sonst zeigt der Customizer sie nicht an.
- Parameter sind einfache Werte. Berechnetes gehört nach `[Hidden]`.
- Unmögliche Kombinationen mit `assert(condition, "message")` abfangen. Die Meldung nennt den Parameter.

## Stil

- **Code und Kommentare auf Englisch.** Erklärungen im Chat in der Sprache des Nutzers.
- `snake_case` für Parameter, Module und Funktionen, `UPPER_CASE` für Konstanten.
- Module sind Substantive (`rim`), Parameter tragen ihre Größe im Namen (`hub_diameter`), Schalter beginnen mit `has_` oder `with_`.
- Kreise und Zylinder immer mit `d =`, nie mit einer Zahl ohne Namen: Die wäre der Radius.
- 4 Leerzeichen. Jede Transformation bekommt eine eigene, eingerückte Zeile, außer die Kette ist sehr kurz.
- Kommentare erklären das Warum. Kein auskommentierter Code, kein vergessenes `#`, `%`, `*` oder `!`.

## Konstruktion

- **Erst 2D, dann extrudieren.** Kontur mit `offset`, `difference` und `hull` in 2D bauen, danach `linear_extrude` oder `rotate_extrude`. 3D-Körper nur, wenn die Form es verlangt.
- **Jedes Bauteil einzeln extrudieren**, eine Zeile pro Teil im Hauptmodul, kein gemeinsamer `linear_extrude`-Block. So lässt sich jedes Teil mit `#`, `%`, `*` oder `!` für sich ansehen und in der Höhe ändern.
- **Ein Modul pro Bauteil.** Wiederholungen als `for`-Schleife, nicht kopiert.
- **`for` in `intersection()` oder als erstes Objekt in `difference()`** immer in `union()` setzen. Sonst rechnet der OpenSCAD Playground (Option `lazy-union`) mit jedem Durchlauf einzeln, und Teile fehlen.
- **Schnittkörper ragen heraus:** Bei 3D-`difference()` steht das Werkzeug auf beiden Seiten 1 mm über. Teile, die verbunden sein sollen, überlappen.
- Rundungen in 2D: `offset(r = radius) offset(delta = -radius)`.
- **Umlaufende Kanten in 3D** mit `minkowski()`: Kugel für Rundungen, Doppelkegel für 45°-Fasen. Dabei:
  - Kontur und Höhe vorher um den Kantenwert verkleinern, damit die Außenmaße stimmen.
  - Am Werkzeug `$fn = 32`, sonst wird es langsam.
  - Pro Bauteil einmal anwenden und Ausschnitte erst danach abziehen.
  - An der Kante auf dem Druckbett die Fase bevorzugen.

## Mehrere Bauteile

- **Namen:** Bestandteile tragen ihr Bauteil als Präfix (`base_foot`, `base_pole`). Bei nur einem Bauteil kein Präfix.
- **Dateien:** Standard bleibt eine Datei. Wird sie unübersichtlich, die Aufteilung in eine Datei pro Bauteil (zusammengesetzt mit `use <base.scad>`) als Option nennen, nicht ungefragt umsetzen.
- **Farben:** Standardmäßig keine. `color()` nur bei mehreren getrennt gedruckten Bauteilen vorschlagen und erst nach Zustimmung einsetzen.

## Bibliotheken

- **Zuerst Grundfunktionen.** Eine Bibliothek nur vorschlagen, wenn sie deutlich Arbeit spart (Gewinde, Zahnräder, Gehäuse), und erst nach Zustimmung einsetzen.
- **Einbinden** per `use` oder `include`, wie es ihre Anleitung vorgibt. Im Kopfkommentar Name, Link und Version nennen.
- **Kopieren** nur einzelne kleine Module, wenn das Modell eine Datei bleiben soll. Quelle, Autor und Lizenz stehen im Kommentar darüber, bei MIT und BSD mit vollständigem Lizenztext.
- **Lizenz vor dem Kopieren prüfen.** Ohne Lizenz oder mit NC-Klausel (nicht kommerziell) nicht kopieren. Sie muss zur Lizenz des Zielprojekts passen.

## Vorlagen

Für wiederkehrende Bausteine liegen geprüfte Vorlagen neben diesem Skill in `templates/*.scad`: Dateigerüst, Muster, Langloch, abgerundetes Rechteck, weicher Übergang, Kurve, Rundung, Fase, Senkloch.

- Passende Vorlage lesen und übernehmen, statt den Baustein neu zu schreiben.
- Die Kommentare `// --- begin: … ---` und `// --- end: … ---` mit übernehmen, sie zeigen, was zusammengehört.
- Den ersten Block `/* --- … --- */` nicht übernehmen, er beschreibt die Vorlage.
- `// Example: …` zeigt den Aufruf. Der Kommentar bleibt stehen, der eigene Aufruf kommt ins passende Modul.
- Neue Dateien mit `new_model` beginnen. Dessen eigener zweiter Block ist für die Website des Projekts. Ihn nur behalten, wenn das Projekt eine Website für Modelle hat.
- Nur einfügen, was das Modell braucht, und Namen und Maße anpassen.

## Modelle für eine Website

Gilt, wenn das Projekt einen Ordner `models/` mit einer `README.md` hat, die Bedingungen für freigegebene Modelle nennt. Diese Datei vor dem Schreiben lesen, sie geht im Zweifel vor.

- **Ort:** Neue Modelle kommen nach `models/`. Der Block `/* --- … --- */` mit Titel, Beschreibung und Tags steht vor dem Kopfkommentar.
- **Freigabe:** Neue Modelle sind Entwürfe (`public_page: false`). Ist das Modell fertig, einmal fragen, ob es auf die Website soll. `public_page: true` nur nach ausdrücklicher Zustimmung setzen.
- **Texte und Tags** in beiden Sprachen selbst vorschlagen und mit der Frage zeigen. Vorhandene Tags aus den anderen Modellen bevorzugen.
- **Plattformen:** `makerworld`, `printables` und `thingiverse` sind Links zum selben Modell dort, `other_links` ist für alle weiteren. Nur eintragen, was der Nutzer nennt, nie raten. Leer lassen ist in Ordnung.
- **Bedingungen früh beachten:** Soll das Modell auf die Website, von Anfang an ohne `text()`, `use`, `include` und `import` planen und lange Berechnungen vermeiden. Braucht es etwas davon, den Konflikt nennen und fragen, was wichtiger ist.
- **Prüfen:** Vor dem Abschluss den Build der Website ausführen, wenn das Projekt einen hat, und gemeldete Probleme beheben.

## Druckregeln

Startwerte für FDM mit 0,4-mm-Düse. Angaben des Nutzers zu Drucker und Material gehen vor.

| Thema | Wert |
| --- | --- |
| Wandstärke | mindestens 0,8 mm, tragend ab 1,6 mm |
| Boden und Deckel | mindestens 0,8 mm, Vielfaches der Schichthöhe |
| Spiel zwischen beweglichen Teilen | 0,2–0,3 mm pro Seite |
| Spiel für feste Steckverbindung | 0,1–0,15 mm pro Seite |
| Überhang ohne Stütze | bis 45° |

- Das Modell liegt flach auf `z = 0`, mit der größten ebenen Fläche nach unten.
- Spiel ist ein eigener Parameter (`clearance`), nie in ein Maß eingerechnet.
- Bei Passungen zuerst ein kleines Teststück vorschlagen.

## Fertige Datei schreiben

1. Fehlen Maße, die nur der Nutzer kennt (z. B. ein Gegenstück), nachfragen. Alles andere sinnvoll annehmen und nennen.
2. Datei nach diesem Aufbau schreiben.
3. Prüfen (siehe unten).
4. Kurz antworten: Datei, wichtigste Regler, Annahmen, Drucklage.

## Vorhandenen Code prüfen

1. Ausgangsstand als STL exportieren.
2. Befunde nach Wichtigkeit nennen: Fehler und Warnungen, Druckbarkeit, Aufbau, Stil. Je mit Zeile und Vorschlag.
3. Beim Aufräumen bleibt die **Geometrie unverändert**: Nach dem Umbau erneut exportieren und Außenmaße sowie Volumen vergleichen. Änderungen an der Form nur nach Rückfrage.
4. Umbenannte Parameter auflisten, weil gespeicherte Customizer-Voreinstellungen sonst nicht mehr passen.

## Prüfen

Wenn OpenSCAD installiert ist:

```bash
openscad --hardwarnings -o /tmp/model.stl model.scad
openscad --render -o /tmp/model.png --autocenter --viewall model.scad
```

- Der Export läuft ohne Warnung durch, und das Bild zeigt die gewünschte Form.
- Kleinste und größte sinnvolle Reglerwerte testen, z. B. `-D 'rim_width=0.8'`.
- Ist OpenSCAD nicht verfügbar, offen sagen, dass der Code nicht getestet ist.
