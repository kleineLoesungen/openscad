/* ---
category: recipes
title_de: Platte mit vier Löchern
title_en: Plate with four holes
description_de: Runde Ecken und Löcher mit gleichem Abstand zum Rand.
description_en: Round corners and holes with the same distance to the edge.
keywords: halterung montage schraube mount
related: countersunk-hole
docs: Transformations#offset
--- */

$fn = 64;
size = [60, 40];
corner_radius = 5;
hole_inset = 6;

linear_extrude(3)
    difference() {
        offset(r = corner_radius) offset(delta = -corner_radius)
            square(size, center = true);
        for (x = [-1, 1], y = [-1, 1])
            translate([x * (size.x / 2 - hole_inset), y * (size.y / 2 - hole_inset)])
                circle(d = 3.4); // M3 with clearance
    }
