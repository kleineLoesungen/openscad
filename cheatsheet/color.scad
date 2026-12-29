/* ---
category: change
title_de: color()
title_en: color()
description_de: Färbt die Anzeige, der zweite Wert ist die Deckkraft. STL speichert keine Farben, und `%` wirkt auf gefärbte Teile nicht.
description_en: Colours the display, the second value is the opacity. STL stores no colours, and `%` has no effect on coloured parts.
fusion_de: Darstellung
fusion_en: Appearance
keywords: farbe transparent durchsichtig
related: debug-characters
docs: Transformations#color
--- */

color("SteelBlue") cube(10);
translate([15, 0]) color("orange", 0.4) cube(10);
