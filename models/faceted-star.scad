/* ---
public_page: draft // private, draft, public
title_de: Stern aus zwei Hälften
title_en: Star in two halves
description_de: Plastischer Stern mit Spitzen und Facetten auf beiden Seiten. Zwei gleiche Hälften werden mit Stiften zusammengesteckt.
description_en: Faceted star with points, the same on both sides. Two identical halves are joined with pins.
print_supports: none // none, bed, everywhere
print_infill: 15
print_perimeters: 3
print_de: Die Hälften stehen auf der schmalen Schnittfläche, ein Brim gibt ihnen Halt.
print_en: The halves stand on their narrow cut face, a brim keeps them in place.
tags: decoration, christmas
makerworld:
printables:
thingiverse:
other_links:
--- */

// Assembly: press the pins into one half, then press the other half on.
// For a look at the finished star, replace the last line with: star();

// de: Stern
/* [Star] */
// de: Anzahl der Spitzen
// Number of tips
tips = 8; // [5:1:30]
// de: Durchmesser außen (mm)
// Outer diameter, from tip to tip (mm)
outer_diameter = 50; // [25:1:250]
// de: Durchmesser innen, zwischen den Spitzen (mm)
// Inner diameter, between the tips (mm)
inner_diameter = 30; // [20:1:240]
// de: Dicke in der Mitte (mm)
// Thickness in the middle (mm)
height = 10; // [10:1:50]
// de: Loch zum Aufhängen in einer Spitze
// Hole for hanging in one of the tips
show_hanging_hole = true;

/* [Hidden] */
$fn = 64;
MIN_WALL = 0.8; // two lines of a 0.4 mm nozzle

PIN_HOLE_DIAMETER = 3;
PIN_HOLE_DEPTH = 4;  // in each half, still fits into the smallest star
PIN_PRESS_FIT = 0.2; // corners of the hexagonal pin get squeezed into the round hole
PART_DISTANCE = 3;   // on the print bed

HANGING_HOLE_DIAMETER = 1;
HANGING_HOLE_THICKNESS = 1.2; // of the star at the hole, it gets thinner towards the tip

pin_position = inner_diameter / 6; // from the center
pin_length = 2 * PIN_HOLE_DEPTH - 0.4;
pin_diameter = PIN_HOLE_DIAMETER + PIN_PRESS_FIT;

// The hanging hole is as close to the tip as width and thickness allow.
// Very slender tips are too narrow, then it ends up below them.
valley = inner_diameter / 2 * [cos(180 / tips), sin(180 / tips)];
tip_angle = atan2(valley.y, outer_diameter / 2 - valley.x); // between its center line and its edge
hanging_hole_wall = HANGING_HOLE_DIAMETER / 2 + MIN_WALL;
hanging_hole_from_tip = min(
    max(hanging_hole_wall / sin(tip_angle), HANGING_HOLE_THICKNESS / height * outer_diameter / 2),
    outer_diameter / 2 - valley.x + hanging_hole_wall
);

assert(inner_diameter < outer_diameter, "inner_diameter must be smaller than outer_diameter");

// --- Overview: one line per part, * hides it, % makes it transparent ---
module model() {
    half_position = height / 2 + PART_DISTANCE + pin_diameter / 2;
    translate([0, half_position, 0]) star_half(show_hanging_hole);
    translate([0, -half_position, 0]) star_half();
    pins();
}

// --- Star half: both are the same except for the hanging hole, the cut face lies on the print bed ---
module star_half(has_hanging_hole = false) {
    rotate([0, -90, -90])
        difference() {
            intersection() {
                star();
                translate([0, -outer_diameter, -height]) cube(2 * max(outer_diameter, height));
            }
            pin_holes();
            if (has_hanging_hole) hanging_hole();
        }
}

module star() {
    star_side();
    mirror([0, 0, 1]) star_side();
}

module star_side() {
    linear_extrude(height / 2, scale = 0) star_sketch();
}

// One tip points along the cut, so both halves are the same for every number of tips
module star_sketch() {
    rotate(90)
        polygon([
            for (i = [0 : 2 * tips - 1])
                let (
                    radius = (i % 2 == 0 ? outer_diameter : inner_diameter) / 2,
                    angle = i * 180 / tips
                )
                radius * [cos(angle), sin(angle)]
        ]);
}

// Slightly wider at the opening, where the first layer gets squeezed
module pin_holes() {
    for (side = [-1, 1])
        translate([0, side * pin_position, 0]) rotate([0, 90, 0]) {
            translate([0, 0, -1]) cylinder(h = PIN_HOLE_DEPTH + 1, d = PIN_HOLE_DIAMETER);
            translate([0, 0, -0.01])
                cylinder(h = 0.5, d1 = PIN_HOLE_DIAMETER + 1, d2 = PIN_HOLE_DIAMETER);
        }
}

// In the tip next to the cut. There the halves hang side by side and hardly pull on the pins.
module hanging_hole() {
    rotate(90 - 360 / tips)
        translate([outer_diameter / 2 - hanging_hole_from_tip, 0, 0])
            cylinder(h = 2 * height, d = HANGING_HOLE_DIAMETER, center = true);
}

// --- Pins: lie on a flat side, so they do not break between two layers ---
module pins() {
    for (side = [-1, 1])
        translate([side * (pin_length + PART_DISTANCE) / 2 - pin_length / 2, 0, pin_diameter / 2 * cos(30)])
            rotate([0, 90, 0])
                rotate(30) cylinder(h = pin_length, d = pin_diameter, $fn = 6);
}

model();
