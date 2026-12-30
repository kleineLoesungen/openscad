# openscad

Skill und Cheatsheet für die Arbeit mit [OpenSCAD](https://github.com/openscad/openscad/), vor allem für den 3D-Druck.

OpenSCAD ist das Hauptprojekt: ein freies CAD-Programm, in dem Modelle als Code beschrieben werden. Dieses Repo ist ein unabhängiges Begleitprojekt und enthält das Programm nicht.

**[Website: Modelle anpassen und als 3MF oder STL herunterladen](https://kleineloesungen.github.io/openscad/)**

## Schnellstart

1. OpenSCAD installieren, am besten den aktuellen [Release Candidate](https://openscad.org/downloads.html#rc). Er rendert deutlich schneller als Version 2021.01.
2. [`models/star.scad`](models/star.scad) öffnen, **F6** drücken und die Regler im Customizer ausprobieren.
3. Das [Cheatsheet](https://kleineloesungen.github.io/openscad/#/cheatsheet) daneben öffnen und durchsuchen.

## Ohne Installation ausprobieren

[**Stern im OpenSCAD Playground öffnen**](https://ochafik.com/openscad2#%7B%22params%22%3A%7B%22activePath%22%3A%22%2Fstar.scad%22%2C%22sources%22%3A%5B%7B%22path%22%3A%22%2Fstar.scad%22%2C%22url%22%3A%22https%3A%2F%2Fraw.githubusercontent.com%2FkleineLoesungen%2Fopenscad%2Fmain%2Fmodels%2Fstar.scad%22%7D%5D%2C%22features%22%3A%5B%5D%7D%2C%22view%22%3A%7B%22layout%22%3A%7B%22mode%22%3A%22multi%22%2C%22editor%22%3Afalse%2C%22viewer%22%3Atrue%2C%22customizer%22%3Atrue%2C%22lineNumbers%22%3Atrue%2C%22showAxis%22%3Atrue%7D%7D%7D)

Der [Playground](https://github.com/openscad/openscad-playground) läuft komplett im Browser, auch am Smartphone, mit Reglern und Export als STL oder 3MF. Für jede öffentliche `.scad`-Datei auf GitHub geht das so:

```text
https://ochafik.com/openscad2#url=<URL-kodierte Raw-Adresse der Datei>
```

## Skill in Claude Code nutzen

```bash
claude plugin marketplace add kleineLoesungen/openscad
claude plugin install openscad@openscad-skills
```

Claude lädt den Skill automatisch, wenn eine `.scad`-Datei geschrieben oder geprüft wird. Manuell: `/openscad:openscad`.

Für andere KI-Chats gibt es dieselben Regeln [zum Kopieren auf der Website](https://kleineloesungen.github.io/openscad/#/guide).

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| [`cheatsheet/`](cheatsheet/) | Nachschlagewerk: Funktionen, Kürzel, Stolperfallen, Rezepte, Fusion-360-Übersetzung |
| [`plugins/openscad/skills/openscad/SKILL.md`](plugins/openscad/skills/openscad/SKILL.md) | Regeln für Aufbau, Stil, Druckbarkeit und Prüfung |
| [`templates/`](templates/) | Codebausteine zum Einfügen per Klick im OpenSCAD-Editor, mit Anleitung |
| [`models/`](models/) | Modelle, freigegebene erscheinen auf der Website |
| [`web/`](web/) | Quelltext der Website |

## Website

Ein Modell kommt auf die Website, sobald `public_page: public` in der Datei steht und die Prüfung grün ist. Mit `draft` erscheint es dort als Entwurf gekennzeichnet. Wie das geht, steht in [`models/README.md`](models/README.md).

Beim Merge nach `main` veröffentlicht GitHub Actions die Seite. Einmalig nötig: Settings → Pages → Source „GitHub Actions“.

Lokal ansehen, mit [Node.js](https://nodejs.org/) ab 22.18:

```bash
cd web
npm ci
npm start
```

## Lizenz

[GPL-3.0](LICENSE)
