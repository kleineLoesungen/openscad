/* ---
description_de: Maßlinie mit Zahl. Sie erscheint nur in der Vorschau (F5) und wird nicht gedruckt.
description_en: Dimension line with its number. It only appears in the preview (F5) and is not printed.
tags: annotation
check_example: false
--- */

// --- begin: dimension ---
// Dimension line along x, only visible in the preview (F5)
// Along y: rotate([0, 0, 90]) dimension(25);
// Along z: rotate([90, -90, 0]) dimension(10);
// Example: dimension(40);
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
