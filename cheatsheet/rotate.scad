/* ---
category: change
title_de: rotate()
title_en: rotate()
description_de: Eine Zahl dreht um Z, `[x, y, z]` um jede Achse. Immer um den Nullpunkt.
description_en: One number rotates around Z, `[x, y, z]` around each axis. Always around the origin.
keywords: drehen winkel angle
related: order-of-transformations
docs: Transformations#rotate
--- */

rotate(30) cube([30, 10, 5]);
translate([50, 0]) rotate([90, 0, 0]) cylinder(h = 20, d = 10);
