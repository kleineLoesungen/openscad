/* ---
description_de: Loch mit Senkung zum Abziehen, voreingestellt für M3.
description_en: Countersunk hole to subtract, preset for M3.
tags: 3d, hole
--- */

// --- begin: countersunk_hole ---
// Subtract this from a plate that lies on z = 0; default fits an M3 screw
// Example: difference() { cylinder(h = 5, d = 20); countersunk_hole(5); }
module countersunk_hole(thickness, hole_diameter = 3.4, head_diameter = 6.4) {
    head_depth = (head_diameter - hole_diameter) / 2; // 45 degree cone
    translate([0, 0, -1]) cylinder(h = thickness + 2, d = hole_diameter);
    // Runs 1 mm past the surface with the same slope
    translate([0, 0, thickness - head_depth])
        cylinder(h = head_depth + 1, d1 = hole_diameter, d2 = head_diameter + 2);
}
// --- end: countersunk_hole ---
