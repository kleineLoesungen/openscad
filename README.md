# openscad

Skill und Cheatsheet für die Arbeit mit [OpenSCAD](https://github.com/openscad/openscad/), vor allem für den 3D-Druck.

OpenSCAD ist das Hauptprojekt: ein freies CAD-Programm, in dem Modelle als Code beschrieben werden. Dieses Repo ist ein unabhängiges Begleitprojekt und enthält das Programm nicht.

## Schnellstart

1. OpenSCAD installieren, am besten den aktuellen [Release Candidate](https://openscad.org/downloads.html#rc). Er rendert deutlich schneller als Version 2021.01.
2. [`examples/star.scad`](examples/star.scad) öffnen, **F6** drücken und die Regler im Customizer ausprobieren.
3. Das [Cheatsheet](CHEATSHEET.md) daneben legen.

## Ohne Installation ausprobieren

[**Stern im OpenSCAD Playground öffnen**](https://ochafik.com/openscad2#url=https%3A%2F%2Fraw.githubusercontent.com%2FkleineLoesungen%2Fopenscad%2Fmain%2Fexamples%2Fstar.scad)

Der [Playground](https://github.com/openscad/openscad-playground) läuft komplett im Browser, auch am Smartphone, mit Reglern und Export als STL oder 3MF. Für jede öffentliche `.scad`-Datei auf GitHub geht das so:

```text
https://ochafik.com/openscad2#url=<URL-kodierte Raw-Adresse der Datei>
```

## Skill in Claude Code nutzen

```bash
claude plugin marketplace add kleineLoesungen/openscad
claude plugin install openscad@kleineloesungen-openscad
```

Claude lädt den Skill automatisch, wenn eine `.scad`-Datei geschrieben oder geprüft wird. Manuell: `/openscad:openscad`.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| [`CHEATSHEET.md`](CHEATSHEET.md) | Funktionen, Kürzel, Einstellungen, Stolperfallen, Rezepte, Fusion-360-Übersetzung |
| [`plugins/openscad/skills/openscad/SKILL.md`](plugins/openscad/skills/openscad/SKILL.md) | Regeln für Aufbau, Stil, Druckbarkeit und Prüfung |
| [`examples/`](examples/) | Beispielmodelle nach diesen Regeln |

## Lizenz

[GPL-3.0](LICENSE)
