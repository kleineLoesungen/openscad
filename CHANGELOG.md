# Changelog

Format nach [Keep a Changelog](https://keepachangelog.com/de/), Versionen gelten für das Plugin.

## [0.5.0] - 2026-12-28

### Hinzugefügt

- Website mit Modellen zum Anpassen und Herunterladen als 3MF oder STL, dazu Vorlagen und Skill. Deutsch und Englisch, hell und dunkel.
- Ordner `models/` mit Freigabe pro Modell (`public_page`), Suche und Tags.
- Der Skill kennt die Bedingungen der Website und fragt, ob ein Modell veröffentlicht werden soll.

### Geändert

- Der Stern liegt jetzt in `models/star.scad` statt in `examples/`.
- Vorlagen mit Modulen enthalten einen Beispielaufruf, damit nach dem Einfügen sofort etwas zu sehen ist.
- `new_model` enthält den Block für die Website. Neue Modelle beginnen als Entwurf.
