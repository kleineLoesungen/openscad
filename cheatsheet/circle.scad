/* ---
category: shapes
title_de: circle()
title_en: circle()
description_de: Kreis. Immer `d =` schreiben: Eine Zahl ohne Namen ist der Radius. Mit `$fn = 6` wird es ein Sechseck.
description_en: Circle. Always write `d =`: a number without a name is the radius. `$fn = 6` makes it a hexagon.
keywords: kreis sechseck hexagon 2d
related: radius-or-diameter smooth-curves
docs: Using_the_2D_Subsystem#circle
--- */

circle(d = 20, $fn = 64);
translate([25, 0]) circle(d = 20, $fn = 6);
