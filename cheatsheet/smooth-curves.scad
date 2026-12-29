/* ---
category: shapes
title_de: $fn: Rundungen glätten
title_en: $fn: smooth curves
description_de: Anzahl der Ecken eines Kreises. `$fn = 64;` oben in der Datei gilt für alles.
description_en: Number of corners of a circle. `$fn = 64;` at the top of the file applies to everything.
keywords: eckig auflösung fein resolution
docs: Other_Language_Features#$fn
--- */

cylinder(h = 5, d = 20, $fn = 8);
translate([25, 0]) cylinder(h = 5, d = 20, $fn = 64);
