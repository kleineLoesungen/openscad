/* ---
category: pitfalls
title_de: circle(5) ist 10 mm breit
title_en: circle(5) is 10 mm wide
description_de: Eine Zahl ohne Namen ist der Radius. `r` und `d` zusammen ergeben eine Warnung, dann gilt `d`.
description_en: A number without a name is the radius. `r` and `d` together cause a warning, then `d` counts.
keywords: radius durchmesser warnung diameter warning
related: circle cylinder
docs: Using_the_2D_Subsystem#circle
--- */

circle(5);
translate([15, 0]) circle(d = 5);
