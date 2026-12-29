/* ---
public_page: true
title_de: Spielzeugauto, passend für Playmobil-Figuren
title_en: Toy car, fits Playmobil figures
description_de: Kleines Spielzeugauto für Playmobil-Figuren.
description_en: Small toy car for Playmobil figures.
<<<<<<< HEAD
=======
print_supports: none
print_infill: 15
print_perimeters: 3
>>>>>>> origin/main
tags: playmobil, car
makerworld:
printables:
thingiverse:
other_links:
--- */

// Small toy car with rounded edges and open windows.
// Print lying on its side, no supports needed.

<<<<<<< HEAD
/* [Car] */
// Length of the car (mm)
car_length = 26; // [22:1:150]
=======
// de: Auto
/* [Car] */
// de: Länge des Autos (mm)
// Length of the car (mm)
car_length = 20; // [20:1:150]
// de: Breite des Autos (mm)
>>>>>>> origin/main
// Width of the car (mm)
car_width = 10; // [5:0.5:60]

/* [Hidden] */
$fn = 96;

<<<<<<< HEAD
// The car was designed 130 mm long; this factor fits all other sizes to car_length.
factor = car_length / 130;
=======
// The car was designed 100 mm long; this factor fits all other sizes to car_length.
factor = car_length / 100;
>>>>>>> origin/main

body_height = 50 * factor;
body_offset = 40 * factor;
roof_radius = 28 * factor;
roof_offset = 5 * factor;
roof_center = 20 * factor;
transition_radius = 20 * factor;
edge_radius = 3 * factor;

tyre_radius = 15 * factor;
tyre_offset = 30 * factor;
ground_clearance = -3 * factor;
<<<<<<< HEAD
=======
body_elevation = body_height / 2 + tyre_radius + ground_clearance; // center of the body
>>>>>>> origin/main

window_frame = 6 * factor;
window_bar = 5 * factor;
window_bottom = 22 * factor; // measured from the center of the body
window_corner = 1 * factor;
cut_size = 2 * car_length; // only has to be larger than the car

tyre_frame = 5 * factor;

assert(car_width > 2 * edge_radius, "car_width is too small for the rounded edges");

<<<<<<< HEAD
module car() {
    rotate([90, 0, 0]) {
        difference() {
            union() {
                translate([0, body_height / 2 + tyre_radius + ground_clearance, 0]) extruded_car();
                translate([0, tyre_radius, 0]) extruded_car_tyres();
            }
            for (x = [-tyre_offset, tyre_offset])
                translate([x, tyre_radius, -0.5])
                    linear_extrude(car_width +1) car_tyre_inner();
        }
    }
}

module extruded_car() {
    difference() {
        rounded_extrude(car_width, edge_radius) car_scribble();
        translate([0, 0, -0.5])
            linear_extrude(car_width +1) car_windows();
    }
}

module extruded_car_tyres() {
    for (x = [-tyre_offset, tyre_offset])
        translate([x, 0, 0])
            rounded_extrude(car_width, edge_radius) car_tyre();
}

module car_scribble() {
    offset(r = -transition_radius)
        offset(delta = transition_radius) {
            car_body();
            car_roof();
        }
}

module car_body() {
=======
// --- Overview ---
module car() {
    translate([0, body_elevation, 0]) body();
    for (x = [-tyre_offset, tyre_offset])
        translate([x, tyre_radius, 0]) tyre();
}

// --- Body ---
module body() {
    difference() {
        rounded_extrude(car_width, edge_radius) body_sketch();
        translate([0, 0, -0.5])
            linear_extrude(car_width + 1) body_windows_sketch();
        translate([0, 0, -0.5])
            linear_extrude(car_width + 1) body_tyre_holes_sketch();
    }
}

module body_sketch() {
    offset(r = -transition_radius)
        offset(delta = transition_radius) {
            body_base_sketch();
            body_roof_sketch();
        }
}

module body_base_sketch() {
>>>>>>> origin/main
    hull() {
        translate([-body_offset, 0]) circle(d = body_height);
        translate([body_offset, 0]) circle(d = body_height);
    }
}

<<<<<<< HEAD
module car_roof() {
=======
module body_roof_sketch() {
>>>>>>> origin/main
    hull() {
        translate([-roof_offset, roof_center]) circle(r = roof_radius);
        translate([roof_offset, roof_center]) circle(r = roof_radius);
    }
}

<<<<<<< HEAD
module car_tyre() {
    circle(r = tyre_radius);
}

module car_windows() {
    offset(r = window_corner) offset(delta = -window_corner)
        difference() {
            intersection() {
                offset(delta = -window_frame) car_scribble();
=======
module body_windows_sketch() {
    offset(r = window_corner) offset(delta = -window_corner)
        difference() {
            intersection() {
                offset(delta = -window_frame) body_sketch();
>>>>>>> origin/main
                translate([-cut_size / 2, window_bottom]) square(cut_size);
            }
            translate([-window_bar / 2, 0]) square([window_bar, cut_size]);
        }
}

<<<<<<< HEAD
module car_tyre_inner() {
    offset(delta = -tyre_frame) car_tyre();
}

=======
// The holes of the tyres continue through the body.
module body_tyre_holes_sketch() {
    for (x = [-tyre_offset, tyre_offset])
        translate([x, tyre_radius - body_elevation]) tyre_hole_sketch();
}

// --- Tyre ---
module tyre() {
    difference() {
        rounded_extrude(car_width, edge_radius) tyre_sketch();
        translate([0, 0, -0.5])
            linear_extrude(car_width + 1) tyre_hole_sketch();
    }
}

module tyre_sketch() {
    circle(r = tyre_radius);
}

module tyre_hole_sketch() {
    offset(delta = -tyre_frame) tyre_sketch();
}

// --- Shared ---
>>>>>>> origin/main
module rounded_extrude(height, radius) {
    translate([0, 0, radius])
        minkowski() {
            linear_extrude(height - 2 * radius)
                offset(delta = -radius) children();
            sphere(r = radius, $fn = 32);
        }
}

<<<<<<< HEAD
car();
=======
car();
>>>>>>> origin/main
