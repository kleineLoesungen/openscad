# Changelog

Format nach [Keep a Changelog](https://keepachangelog.com/de/), Versionen gelten für das Plugin.

## Unveröffentlicht

### Hinzugefügt

- Modell `photo-frame`: Schalter für den Text. Voreingestellt ist jetzt „MAMA“.
- Modell `photo-frame`: Regler für die Rahmenbreite.
- Website: STL-Datei direkt an eine andere App teilen, wenn der Browser das kann. Dazu Hinweise zum Drucken am Handy.
- Modell `faceted-star`: Stern mit Facetten aus zwei gleichen Hälften, auf Wunsch mit Loch zum Aufhängen.
- Modell `photo-table-bar`: Fotoleiste zum Stehen, mit Schattenfuge und spitzem Nischenboden gegen eine sichtbare Linie auf der Vorderseite.
- Cheatsheet: Körper teilen.

### Behoben

- Modell `photo-table-bar`: liegt bei jeder Höhe auf dem Druckbett. Der Regler heißt jetzt `niche_depth` statt `niche_deth`.

## [0.9.0] - 2026-12-30

### Hinzugefügt

- Modell `photo-frame`: Bilderrahmen mit eigenem Text, ohne Kleber.
- Website: Modelle können als Entwurf gekennzeichnet erscheinen (`public_page: draft`).
- Website: Modelle dürfen `text()` benutzen, mit Liberation Sans, Serif oder Mono in Fett. Die Schriften lädt der Browser nur bei Modellen mit Text.
- Website: Seite „Selbst bauen“ mit einem Einstieg in OpenSCAD in drei Schritten. Sie ersetzt die Seite „Skill“.
- Website: Regeln des Skills kopieren oder herunterladen, für jeden KI-Chat.
- Cheatsheet: Runden und ganzzahlig teilen.
- Website: Modelle lassen sich in jede Richtung frei drehen. Würfel und Ansichten führen zurück in eine gerade Lage.

### Geändert

- **Breaking:** `public_page` kennt jetzt `private`, `draft` und `public`. Ersetze `false` durch `private` und `true` durch `public`.
- Skill: `text()` ist für Website-Modelle mit den Liberation-Schriften erlaubt.
- Vorschaubilder zeigen Text in Liberation statt DejaVu.

### Behoben

- Website: Modelle ohne Regler brachen den Build ab.

## [0.8.0] - 2026-12-29

### Hinzugefügt

- Website: Stützen, Füllung und Perimeter auf jeder Modellseite, dazu ein freiwilliger Hinweis.
- Website: Regler und Gruppen auf Deutsch.
- Website: „Link kopieren“ nimmt die eingestellten Werte mit, und Downloads tragen sie im Dateinamen.
- Website: OpenSCAD-Datei direkt herunterladen.
- Skill: Druckwerte und zweisprachige Regler für Modelle auf einer Website.

### Geändert

- **Breaking:** Freigegebene Modelle brauchen `print_supports`, `print_infill` und `print_perimeters` sowie eine Zeile `// de: …` über jedem Regler und jeder Gruppe. Wie das geht, steht in `models/README.md`.
- Das Spielzeugauto liegt jetzt auf der Seite, so wie es gedruckt wird.

## [0.7.0] - 2026-12-29

### Hinzugefügt

- Skill: einheitlicher Aufbau mit Übersicht, einem Block pro Bauteil und der Endung `_sketch` für 2D-Module. Übersicht und Baugruppen platzieren nur.
- Cheatsheet: Aufbau eines Modells.
- Website: schwebender Knopf „Nach oben“ auf langen Seiten.
- Vorlage `dimension`: Maßlinie mit Zahl, nur in der Vorschau sichtbar.
- Website: Vorschaubilder auch für Vorlagen und Cheatsheet-Beispiele mit `text()`.
- Cheatsheet: Bemaßung anzeigen und Nachmessen mit dem Messwerkzeug im Release Candidate.

### Geändert

- `new_model` und beide Modelle folgen dem neuen Aufbau. Ihre Form ist unverändert.
- Das Cheatsheet ist jetzt eine durchsuchbare Seite auf der Website, deutsch und englisch, mit Bild zu jedem Beispiel und Verweis auf das Original-Handbuch. Es ersetzt `CHEATSHEET.md`.
- Website: Links zum Handbuch, zum Quelltext und zu anderen Websites öffnen sich in einem neuen Tab.

### Behoben

- Website: Einzelne Vorlagen mit langem Code waren auf dem Handy breiter als der Bildschirm.

## [0.6.0] - 2026-12-29

### Hinzugefügt

- Website: Ansicht von vorne, hinten, links, rechts, oben und unten per Klick, auf Knöpfe oder einen Würfel.

### Geändert

- Website: Der Filter zeigt nur noch Tags, die zusammen mit der Auswahl zu einem Ergebnis führen.
- Vorlagen liegen im Ordner `templates/` neben `models/`. Der Skill liefert sie nicht mehr mit und kommt ohne sie aus.

## [0.5.0] - 2026-12-28

### Hinzugefügt

- Website mit Modellen zum Anpassen und Herunterladen als 3MF oder STL, dazu Vorlagen und Skill. Deutsch und Englisch, hell und dunkel.
- Ordner `models/` mit Freigabe pro Modell (`public_page`), Suche und Tags.
- Links zu MakerWorld, Printables, Thingiverse und beliebigen weiteren Seiten pro Modell.
- Direktlinks zu jedem Modell und jeder Vorlage, mit Titel und Vorschaubild.
- Der Skill kennt die Bedingungen der Website und fragt, ob ein Modell veröffentlicht werden soll.

### Geändert

- Der Stern liegt jetzt in `models/star.scad` statt in `examples/`.
- Vorlagen sind normale `.scad`-Dateien mit Beschreibung und Tags statt JSON. Den Aufruf nennt jede als Kommentar `// Example: …`.
- Die Dateien für den OpenSCAD-Editor kommen jetzt als ZIP von der Website, der Installationsbefehl hat sich geändert.
- `new_model` enthält den Block für die Website. Neue Modelle beginnen als Entwurf.
