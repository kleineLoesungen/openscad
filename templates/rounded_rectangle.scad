/* ---
description_de: Rechteck mit runden Ecken.
description_en: Rectangle with rounded corners.
tags: 2d, rounding
--- */

// --- begin: rounded_rectangle ---
// Example: rounded_rectangle([40, 20], 4);
module rounded_rectangle(size, corner_radius) {
    assert(2 * corner_radius < min(size), "corner_radius must be smaller than half the shorter side");
    offset(r = corner_radius) offset(delta = -corner_radius)
        square(size, center = true);
}
// --- end: rounded_rectangle ---
