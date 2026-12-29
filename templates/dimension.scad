/* ---
description_de: Maßlinie mit Zahl. Sie erscheint nur in der Vorschau (F5) und wird nicht gedruckt.
description_en: Dimension line with its number. It only appears in the preview (F5) and is not printed.
tags: annotation
--- */

// --- begin: dimension ---
// Dimension line along x, only visible in the preview (F5)
// Example: box = [40, 25, 10];
// Example: cube(box);
// Example: translate([0, -8, 0]) dimension(box.x);
// Example: translate([box.x + 8, 0, 0]) rotate([0, 0, 90]) dimension(box.y);
// Example: translate([-8, 0, 0]) rotate([90, -90, 0]) dimension(box.z);
module dimension(length, size = 4) {
    line = 0.4;
    %color("black") linear_extrude(0.2) {
        translate([0, -line / 2]) square([length, line]);
        for (x = [0, length - line])
            translate([x, -size / 2]) square([line, size]);
        translate([length / 2, -size / 2])
            text(str(length), size = size, halign = "center", valign = "top");
    }
}
// --- end: dimension ---
