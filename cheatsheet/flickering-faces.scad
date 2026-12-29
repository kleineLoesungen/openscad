/* ---
category: pitfalls
title_de: Flimmernde Flächen beim Abziehen
title_en: Flickering faces when subtracting
description_de: Das abgezogene Teil muss auf beiden Seiten herausragen, 1 mm reicht. Sonst bleiben hauchdünne Reste.
description_en: The subtracted part must stick out on both sides, 1 mm is enough. Otherwise paper-thin rests remain.
keywords: z-fighting loch zu hole closed
related: difference
docs: FAQ
--- */

height = 10;

difference() {
    cube([20, 20, height]);
    translate([10, 10, -1]) cylinder(h = height + 2, d = 10, $fn = 64);
}
