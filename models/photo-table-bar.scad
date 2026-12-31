/* ---
public_page: draft
title_de: Fotoleiste zum Stehen
title_en: Freestanding Photo Display
description_de: Einfache Fotoleiste mit Auskerbung für Karten und Fotos
description_en: Simple photo rail with notches for cards and photos
print_supports: none
print_infill: 20
print_perimeters: 5 // fills the wall in front of the niche, so every layer looks the same from outside
print_de: Schichthöhe 0,1 mm und eine langsame Außenwand machen die Vorderseite glatter.
print_en: A layer height of 0.1 mm and a slow outer wall make the front smoother.
tags: photo, decoration
makerworld:
printables:
thingiverse:
other_links:
--- */

// de: Leiste
/* [Bar] */
// de: Länge (mm)
// Length (mm)
length = 250; // [40:10:300]
// de: Höhe (mm)
// Height (mm)
quader_height = 10; // [10:5:30]
// de: Nischentiefe (mm)
// Niche depth (mm)
niche_depth = 6; // [5:1:20]
// de: Nischenbreite (mm)
// Niche width (mm)
niche_width = 2; // [1:1:10]
// de: Schattenfuge vorne, versteckt die Linie auf Höhe des Nischenbodens
// Shadow gap at the front, hides the line at the height of the niche bottom
show_shadow_gap = true;

/* [Hidden] */
$fn = 64;
MIN_WALL = 0.8; // two lines of a 0.4 mm nozzle
SHADOW_GAP_DEPTH = 0.6;
MAX_TAPER = 1; // the shadow gap covers this height

// The niche gets narrower at its bottom, so the layers do not change all at once.
// A sudden change is visible as a line on the front.
niche_taper = min(niche_width / 2, MAX_TAPER);
niche_bottom = quader_height / 2 - niche_depth;
front_wall = (quader_height - niche_width) / 2 - (show_shadow_gap ? SHADOW_GAP_DEPTH : 0);

assert(front_wall >= MIN_WALL, "niche wall is too thin to print");
assert(quader_height - niche_depth >= MIN_WALL, "niche bottom is too thin to print");

// --- Overview: one line per part, * hides it, % makes it transparent ---
module model() {
    bar();
}

// --- Bar ---
module bar() {
    translate([length / 2, 0, quader_height / 2])
        rotate([90, 0, 270])
            linear_extrude(length) bar_sketch();
}

// Seen from the side, the front is on the right
module bar_sketch() {
    half = quader_height / 2;
    difference() {
        square([quader_height, quader_height], center = true);
        bar_niche_sketch();
        if (show_shadow_gap) bar_shadow_gap_sketch();
    }
    polygon([[-half, half], [-half, -half], [-3 * half, -half]]);
}

module bar_niche_sketch() {
    side = niche_width / 2;
    top = quader_height / 2 + 1;
    polygon([
        [-side, top], [-side, niche_bottom + niche_taper], [niche_taper - side, niche_bottom],
        [side - niche_taper, niche_bottom], [side, niche_bottom + niche_taper], [side, top]
    ]);
}

// 45 degrees, prints without supports
module bar_shadow_gap_sketch() {
    translate([quader_height / 2, niche_bottom + niche_taper / 2])
        rotate(45) square(SHADOW_GAP_DEPTH * sqrt(2), center = true);
}

model();
