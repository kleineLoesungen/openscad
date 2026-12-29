/* ---
description_de: Gerüst für eine neue Datei: Angaben für die Website, Regler, Prüfung und Hauptmodul.
description_en: Skeleton for a new file: website details, parameters, a check and the main module.
tags: file
--- */

/* ---
public_page: false
title_de:
title_en:
description_de:
description_en:
tags:
makerworld:
printables:
thingiverse:
other_links:
--- */

// Short description of the model.
// Print flat on the bed, no supports needed.

/* [Model] */
// Outer diameter (mm)
outer_diameter = 40; // [10:1:200]
// Total thickness (mm)
thickness = 3; // [1:0.2:20]

/* [Hidden] */
$fn = 64;
MIN_WALL = 0.8; // two lines of a 0.4 mm nozzle

assert(thickness >= MIN_WALL, "thickness is too thin to print");

module model() {
    linear_extrude(thickness) outline();
}

module outline() {
    circle(d = outer_diameter);
}

model();
