/* ---
public_page: public
title_de: Halterung für ein Schwebebrett in einer Wandnische
title_en: Mount for a floating shelf in a wall niche
description_de: Leiste für die Wand. Das Brett hat eine Nut und wird auf die Leiste geschoben.
description_en: Bar for the wall. The shelf board has a groove and slides onto the bar.
print_supports: none
print_infill: 30
print_perimeters: 5
print_de: PETG, weil PLA unter Dauerlast langsam nachgibt. Zwei Leisten drucken. NOCH NICHT GEDRUCKT
print_en: PETG, because PLA slowly gives way under constant load. Print two bars. NOT PRINTED YET
tags: mount, wall, board
makerworld:
printables:
thingiverse:
other_links:
--- */

// Wall bar for a floating shelf board with a groove.
// Print with the wall side on the bed, no supports needed.

// de: Brett
/* [Board] */
// de: Dicke des Bretts (mm)
// Thickness of the board (mm)
wood_height = 16; // [12:1:40]
// de: Holz über und unter der Nut (mm)
// Wood above and below the groove (mm)
wood_cutout_frame = 3; // [2:0.5:15]
// de: Tiefe der Nut (mm)
// Depth of the groove (mm)
wood_cutout_depth = 10; // [6:1:30]

// de: Leiste
/* [Mount] */
// de: Länge der Leiste (mm)
// Length of the bar (mm)
mount_length = 300; // [60:10:400]
// de: Spiel über und unter der Leiste (mm)
// Clearance above and below the bar (mm)
clearance = 0.3; // [0.1:0.1:2]

// de: Schrauben
/* [Screws] */
// de: Loch für den Senkkopf (mm)
// Hole for the countersunk head (mm)
screw_head_diameter = 7.4; // [3:0.1:15]
// de: Loch für die Schraube (mm)
// Hole for the screw (mm)
screw_diameter = 3.9; // [2:0.1:8]
// de: Abstand zwischen den Schraubenköpfen (mm)
// Gap between the screw heads (mm)
screw_spacing = 90; // [20:5:150]

/* [Hidden] */
$fn = 96;
MIN_SCREW_WALL = 1; // material beside the screw head
SCREW_FLOOR = 3; // material between screw head and wall
DEPTH_CLEARANCE = 1; // the bar must not touch the bottom of the groove
EDGE_CHAMFER = 0.5;

mount_height = wood_height - 2 * wood_cutout_frame - 2 * clearance;
mount_depth = wood_cutout_depth - DEPTH_CLEARANCE;

screw_pitch = screw_spacing + screw_head_diameter; // center to center
screw_count = max(1, floor(mount_length / screw_pitch + 0.001));

// The board is only a preview
board_width = 40;
board_overhang = 2.5 * mount_height;
board_length = mount_length + 2 * board_overhang;

assert(screw_head_diameter + 2 * MIN_SCREW_WALL <= mount_height + 0.001,
    "screw_head_diameter is too big for the height of the mount");
assert(screw_diameter < screw_head_diameter,
    "screw_diameter must be smaller than screw_head_diameter");
assert(SCREW_FLOOR + (screw_head_diameter - screw_diameter) / 2 < mount_depth,
    "wood_cutout_depth is too small for the screw head");

// --- Overview ---
module shelf_mount() {
    %board(); // preview only, not exported
    mount();
}

// --- Board ---
module board() {
    difference() {
        linear_extrude(board_width) board_sketch();
        translate([-board_overhang, 0, -1])
            linear_extrude(wood_cutout_depth + 1) board_groove_sketch();
    }
}

module board_sketch() {
    square([board_length, wood_height], center = true);
}

// Open at one end, so the board slides onto the bar
module board_groove_sketch() {
    groove_height = wood_height - 2 * wood_cutout_frame;
    square([board_length, groove_height], center = true);
    translate([board_length / 2, 0]) circle(d = groove_height);
}

// --- Mount ---
module mount() {
    difference() {
        chamfered_extrude(mount_depth, EDGE_CHAMFER) mount_sketch();
        for (i = [0 : screw_count - 1])
            translate([(i - (screw_count - 1) / 2) * screw_pitch, 0, 0])
                mount_screw_hole();
    }
}

module mount_sketch() {
    square([mount_length, mount_height], center = true);
}

// Shaft, 45 degree seat for the countersunk head, room for the screwdriver
module mount_screw_hole() {
    seat_height = (screw_head_diameter - screw_diameter) / 2;
    translate([0, 0, -1])
        cylinder(h = mount_depth + 2, d = screw_diameter);
    translate([0, 0, SCREW_FLOOR])
        cylinder(h = seat_height, d1 = screw_diameter, d2 = screw_head_diameter);
    translate([0, 0, SCREW_FLOOR + seat_height - 0.01])
        cylinder(h = mount_depth, d = screw_head_diameter);
}

// --- Shared ---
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

shelf_mount();
