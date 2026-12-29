/* ---
description_de: Langloch, gemessen über die runden Enden.
description_en: Slot, measured over its round ends.
tags: 2d, hole
--- */

// --- begin: slot ---
// Rounded slot, length is measured over the ends
// Example: slot(30, 8);
module slot(length, width) {
    assert(length >= width, "length must not be smaller than width");
    hull() {
        translate([-(length - width) / 2, 0]) circle(d = width);
        translate([(length - width) / 2, 0]) circle(d = width);
    }
}
// --- end: slot ---
