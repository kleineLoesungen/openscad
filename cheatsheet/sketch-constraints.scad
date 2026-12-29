/* ---
category: pitfalls
title_de: Keine Skizzen-Abhängigkeiten
title_en: No sketch constraints
description_de: Positionen berechnest du aus Variablen. Leite Maße voneinander ab, dann wachsen sie gemeinsam.
description_en: You calculate positions from variables. Derive dimensions from each other, then they grow together.
fusion_de: Skizzen-Abhängigkeiten
fusion_en: Sketch constraints
keywords: constraints bemaßung abhängig
docs: Tips_and_Tricks
--- */

plate_width = 40;
hole_inset = 6;

difference() {
    cube([plate_width, 20, 3]);
    for (x = [hole_inset, plate_width - hole_inset])
        translate([x, 10, -1]) cylinder(h = 5, d = 4, $fn = 32);
}
