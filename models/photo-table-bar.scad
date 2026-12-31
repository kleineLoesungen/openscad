/* ---
public_page: draft
title_de: Fotoleiste zum Stehen
title_en: Freestanding Photo Display
description_de: Einfache Fotoleiste mit Auskerbung für Karten und Fotos
description_en: Simple photo rail with notches for cards and photos
print_supports: none
print_infill: 20
print_perimeters: 2
print_de: Filamenthöhe von 0.1mm könnte ein besseres Ergebnis liefern.
print_en: A filament height of 0.1 mm might produce better results.
tags: photo, decoration
makerworld:
printables:
thingiverse:
other_links:
--- */

// de: Leiste
/* [Bar] */
// de: Länge (mm)
// Total thickness (mm)
length = 250; // [40:10:300]
// de: Höhe (mm)
// Height (mm)
quader_height = 10; // [10:5:30]
// de: Nischentiefe (mm)
// Niche Deth (mm)
niche_deth = 6; // [5:1:20]
// de: Nischenbreite (mm)
// Niche Width (mm)
niche_width = 2; // [1:1:10]

/* [Hidden] */
$fn = 64;
MIN_WALL = 0.8; // two lines of a 0.4 mm nozzle

assert((quader_height-niche_width)/2 >= MIN_WALL, "niche wall is too thin to print");
assert((quader_height-niche_deth) >= MIN_WALL, "niche bottom is too thin to print");

// --- Overview: one line per part, * hides it, % makes it transparent ---
module model() {
    bar();
}

// --- Plate ---
module bar() {
    translate([length/2,0,5])
        rotate([90,0,270])
            linear_extrude(length) bar_sketch();
}

module bar_sketch() {
    difference() {
        square([quader_height,quader_height], center = true);
        translate([0,(quader_height -niche_deth)/2,0]) square([niche_width,niche_deth], center = true);
    }
    polygon([[-1*quader_height/2,quader_height/2], [-1*quader_height/2,-quader_height/2], [-1*quader_height*3/2,-1*quader_height/2]]);
}

model();
