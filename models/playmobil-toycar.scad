/* ---
public_page: true
title_de: Spielzeugauto, passend für Playmobil-Figuren
title_en: Toy car, fits Playmobil figures
description_de: Kleines Spielzeugauto für Playmobil-Figuren.
description_en: Small toy car for Playmobil figures.
tags: playmobil, car
makerworld:
printables:
thingiverse:
other_links:
--- */

// Small toy car with rounded edges and open windows.
// Print lying on its side, no supports needed.

/* [Car] */
// Length of the car (mm)
car_length = 20; // [20:1:150]
// Width of the car (mm)
car_width = 10; // [5:0.5:60]

/* [Hidden] */
$fn = 96;

// The car was designed 100 mm long; this factor fits all other sizes to car_length.
factor = car_length / 100;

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

window_frame = 6 * factor;
window_bar = 5 * factor;
window_bottom = 22 * factor; // measured from the center of the body
window_corner = 1 * factor;
cut_size = 2 * car_length; // only has to be larger than the car

tyre_frame = 5 * factor;

assert(car_width > 2 * edge_radius, "car_width is too small for the rounded edges");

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
    hull() {
        translate([-body_offset, 0]) circle(d = body_height);
        translate([body_offset, 0]) circle(d = body_height);
    }
}

module car_roof() {
    hull() {
        translate([-roof_offset, roof_center]) circle(r = roof_radius);
        translate([roof_offset, roof_center]) circle(r = roof_radius);
    }
}

module car_tyre() {
    circle(r = tyre_radius);
}

module car_windows() {
    offset(r = window_corner) offset(delta = -window_corner)
        difference() {
            intersection() {
                offset(delta = -window_frame) car_scribble();
                translate([-cut_size / 2, window_bottom]) square(cut_size);
            }
            translate([-window_bar / 2, 0]) square([window_bar, cut_size]);
        }
}

module car_tyre_inner() {
    offset(delta = -tyre_frame) car_tyre();
}

module rounded_extrude(height, radius) {
    translate([0, 0, radius])
        minkowski() {
            linear_extrude(height - 2 * radius)
                offset(delta = -radius) children();
            sphere(r = radius, $fn = 32);
        }
}

car();