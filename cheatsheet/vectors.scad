/* ---
category: language
title_de: Listen und Vektoren
title_en: Lists and vectors
description_de: Zugriff über die Nummer ab 0 oder mit `.x`, `.y`, `.z`. `len(size)` zählt die Einträge.
description_en: Access by number starting at 0 or with `.x`, `.y`, `.z`. `len(size)` counts the entries.
keywords: array index
docs: General#Vectors
--- */

size = [30, 20, 5];

cube(size);
translate([0, 0, size.z]) cube([size.x / 2, size[1], 5]);
