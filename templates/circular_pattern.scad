/* ---
description_de: Formen gleichmäßig im Kreis.
description_en: Shapes spread evenly on a circle.
tags: pattern
--- */

// --- begin: circular_pattern ---
count = 8;
for (i = [0 : count - 1])
    rotate(i * 360 / count)
        translate([20, 0])
            circle(d = 5);
// --- end: circular_pattern ---
