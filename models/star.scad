/* ---
public_page: true
title_de: Stern
title_en: Star
description_de: Flacher Stern mit Rahmen, Speichen und Nabe. Zacken, Größe und Breiten sind einstellbar.
description_en: Flat star with rim, struts and hub. Points, size and widths are adjustable.
print_de: Flach auf dem Druckbett, ohne Stützen.
print_en: Flat on the bed, no supports needed.
tags: decoration, christmas
--- */

// Flat star ornament with rim, struts and a center hub.
// Print flat on the bed, no supports needed.

// de: Stern
/* [Star] */
// de: Anzahl der Zacken
// Number of points
point_count = 6; // [3:1:24]
// de: Mitte bis zur Spitze (mm)
// Center to outer tip (mm)
outer_radius = 50; // [15:1:120]
// de: Mitte bis zur inneren Ecke (mm)
// Center to inner corner (mm)
inner_radius = 30; // [5:1:110]
// de: Dicke (mm)
// Total thickness (mm)
thickness = 3; // [1:0.2:10]

// de: Details
/* [Details] */
// de: Breite von Rahmen und Speichen (mm)
// Width of rim and struts (mm)
bar_width = 2.5; // [0.8:0.1:8]
// de: Durchmesser der Nabe (mm)
// Diameter of the center disc (mm)
hub_diameter = 30; // [0:1:100]

/* [Hidden] */
$fn = 64;
MIN_WALL = 0.8; // two lines of a 0.4 mm nozzle

corner_count = 2 * point_count; // tips and inner corners alternate
corner_angle = 360 / corner_count;

assert(inner_radius < outer_radius, "inner_radius must be smaller than outer_radius");
assert(hub_diameter / 2 < inner_radius, "hub_diameter must fit inside the inner corners");
assert(bar_width >= MIN_WALL, "bar_width is too thin to print");

// --- Overview ---
module star() {
    rim();
    struts();
    hub();
}

// --- Rim ---
module rim() {
    linear_extrude(thickness) rim_sketch();
}

module rim_sketch() {
    difference() {
        star_sketch();
        offset(delta = -bar_width) star_sketch();
    }
}

// --- Struts ---
module struts() {
    linear_extrude(thickness) struts_sketch();
}

// All struts have full length; the star trims them to fit.
// union() is needed because the Playground would intersect every strut separately.
module struts_sketch() {
    intersection() {
        star_sketch();
        union() {
            for (i = [0 : corner_count - 1])
                rotate(i * corner_angle)
                    translate([0, -bar_width / 2])
                        square([outer_radius, bar_width]);
        }
    }
}

// --- Hub ---
module hub() {
    linear_extrude(thickness) circle(d = hub_diameter);
}

// --- Shared ---
module star_sketch() {
    polygon([for (i = [0 : corner_count - 1]) corner_position(i)]);
}

// Even corners are tips, odd corners are inner corners.
function corner_position(i) =
    let (radius = i % 2 == 0 ? outer_radius : inner_radius)
    [radius * cos(i * corner_angle), radius * sin(i * corner_angle)];

star();
