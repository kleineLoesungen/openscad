/* ---
category: pitfalls
title_de: Im Playground fehlen Teile
title_en: Parts are missing in the Playground
description_de: Eine `for`-Schleife in `intersection()` oder als erstes Objekt in `difference()` in `union()` setzen.
description_en: Put a `for` loop inside `intersection()`, or as first object in `difference()`, into `union()`.
keywords: lazy-union browser
related: intersection for-loop
docs: Conditional_and_Iterator_Functions#Intersection_For_Loop
--- */

intersection() {
    cylinder(h = 5, d = 30, $fn = 64);
    union() {
        for (i = [0 : 2]) rotate(i * 60) translate([-20, -2, 0]) cube([40, 4, 5]);
    }
}
