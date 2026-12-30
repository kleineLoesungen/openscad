/* ---
description_de: Gerüst für eine neue Datei: Angaben für die Website, Regler, Prüfung und Hauptmodul.
description_en: Skeleton for a new file: website details, parameters, a check and the main module.
tags: file
--- */

/* ---
public_page: private // private, draft, public
title_de:
title_en:
description_de:
description_en:
print_supports: none // none, bed, everywhere
print_infill: 15
print_perimeters: 3
print_de:
print_en:
tags:
makerworld:
printables:
thingiverse:
other_links:
--- */

// Short description of the model.
// Print flat on the bed, no supports needed.

// de: Modell
/* [Model] */
// de: Außendurchmesser (mm)
// Outer diameter (mm)
outer_diameter = 40; // [10:1:200]
// de: Dicke (mm)
// Total thickness (mm)
thickness = 3; // [1:0.2:20]

/* [Hidden] */
$fn = 64;
MIN_WALL = 0.8; // two lines of a 0.4 mm nozzle

assert(thickness >= MIN_WALL, "thickness is too thin to print");

// --- Overview: one line per part, * hides it, % makes it transparent ---
module model() {
    plate();
}

// --- Plate ---
module plate() {
    linear_extrude(thickness) plate_sketch();
}

module plate_sketch() {
    circle(d = outer_diameter);
}

model();
