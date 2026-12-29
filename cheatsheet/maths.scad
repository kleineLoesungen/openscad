/* ---
category: language
title_de: Rechnen
title_en: Maths
description_de: `sin`, `cos` und `atan2` rechnen in Grad. Dazu `min`, `max`, `abs`, `round`, `sqrt` und `^` für Potenzen. `%` ist der Rest.
description_en: `sin`, `cos` and `atan2` use degrees. Also `min`, `max`, `abs`, `round`, `sqrt` and `^` for powers. `%` is the remainder.
keywords: mathematik winkel sinus runden
related: rounding
docs: Mathematical_Functions
--- */

for (x = [0 : 10 : 360])
    translate([x / 6, 0]) cube([1.5, 5, 12 + 10 * sin(x)]);
