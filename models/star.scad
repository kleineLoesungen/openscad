/* ---
public_page: true
title_de: Stern
title_en: Star
description_de: Flacher Stern mit Rahmen, Speichen und Nabe. Zacken, Größe und Breiten sind einstellbar.
description_en: Flat star with rim, struts and hub. Points, size and widths are adjustable.
tags: decoration, christmas
--- */

// Flat star ornament with rim, struts and a center hub.
// Print flat on the bed, no supports needed.

/* [Star] */
// Number of points
point_count = 6; // [3:1:24]
// Center to outer tip (mm)
outer_radius = 50; // [15:1:120]
// Center to inner corner (mm)
inner_radius = 30; // [5:1:110]
// Total thickness (mm)
thickness = 3; // [1:0.2:10]

/* [Details] */
// Width of rim and struts (mm)
bar_width = 2.5; // [0.8:0.1:8]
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

module star() {
    linear_extrude(thickness) rim();
    linear_extrude(thickness) struts();
    linear_extrude(thickness) circle(d = hub_diameter);
}

module rim() {
    difference() {
        outline();
        offset(delta = -bar_width) outline();
    }
}

// All struts have full length; the outline trims them to fit.
// union() is needed because the Playground would intersect every strut separately.
module struts() {
    intersection() {
        outline();
        union() {
            for (i = [0 : corner_count - 1])
                rotate(i * corner_angle)
                    translate([0, -bar_width / 2])
                        square([outer_radius, bar_width]);
        }
    }
}

module outline() {
    polygon([for (i = [0 : corner_count - 1]) corner_position(i)]);
}

// Even corners are tips, odd corners are inner corners.
function corner_position(i) =
    let (radius = i % 2 == 0 ? outer_radius : inner_radius)
    [radius * cos(i * corner_angle), radius * sin(i * corner_angle)];

star();
