# openscad

Skill und Cheatsheet für die Arbeit mit [OpenSCAD](https://github.com/openscad/openscad/), vor allem für den 3D-Druck.

OpenSCAD ist das Hauptprojekt: ein freies CAD-Programm, in dem Modelle als Code beschrieben werden. Dieses Repo ist ein unabhängiges Begleitprojekt und enthält das Programm nicht.

## Schnellstart

1. OpenSCAD installieren: [openscad.org/downloads](https://openscad.org/downloads.html). Der Development Snapshot rendert deutlich schneller als Version 2021.01.
2. [`examples/star.scad`](examples/star.scad) öffnen, **F6** drücken und die Regler im Customizer ausprobieren.
3. Das [Cheatsheet](CHEATSHEET.md) daneben legen.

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
