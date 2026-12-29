/* ---
description_de: Extrudiert eine 2D-Form und rundet alle Kanten.
description_en: Extrudes a 2D shape and rounds all edges.
tags: 3d, rounding
--- */

// --- begin: rounded_extrude ---
// Extrudes a 2D shape and rounds all edges, outer size stays the same
// Example: rounded_extrude(8, 2) circle(20);
module rounded_extrude(height, radius) {
    assert(2 * radius < height, "radius must be smaller than half the height");
    translate([0, 0, radius])
        minkowski() {
            linear_extrude(height - 2 * radius)
                offset(delta = -radius) children();
            sphere(r = radius, $fn = 32);
        }
}
// --- end: rounded_extrude ---
