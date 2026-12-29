/* ---
description_de: Extrudiert eine 2D-Form mit 45°-Fasen, gut für die Seite auf dem Druckbett.
description_en: Extrudes a 2D shape with 45° chamfers, good for the side on the print bed.
tags: 3d, chamfer
--- */

// --- begin: chamfered_extrude ---
// Extrudes a 2D shape with 45 degree chamfers, outer size stays the same
// Example: chamfered_extrude(8, 2) circle(20);
module chamfered_extrude(height, chamfer) {
    assert(2 * chamfer < height, "chamfer must be smaller than half the height");
    translate([0, 0, chamfer])
        minkowski() {
            linear_extrude(height - 2 * chamfer)
                offset(delta = -chamfer) children();
            double_cone(chamfer);
        }
}

module double_cone(size) {
    cylinder(h = size, r1 = size, r2 = 0, $fn = 32);
    mirror([0, 0, 1]) cylinder(h = size, r1 = size, r2 = 0, $fn = 32);
}
// --- end: chamfered_extrude ---
