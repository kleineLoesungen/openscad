/* ---
category: recipes
title_de: Aufbau eines Modells
title_en: Structure of a model
description_de: Oben die Übersicht, eine Zeile pro Teil. Darunter ein Block pro Bauteil: erst der Körper, dann seine Skizze mit der Endung `_sketch`. Übersicht und Baugruppen platzieren nur, geformt wird im Bauteil. So blendet ein `*` oder `%` vor der Zeile ein Teil aus, ohne andere zu verändern.
description_en: The overview comes first, one line per part. Below it one block per part: the body, then its sketch with the ending `_sketch`. Overview and assemblies only place parts, shaping happens inside the part. So a `*` or `%` in front of a line hides a part without changing others.
fusion_de: Browser
fusion_en: Browser
keywords: struktur gliederung komponenten baugruppe bauteil skizze körper übersicht ausblenden component assembly sketch hide
related: module debug-characters
docs: User-Defined_Functions_and_Modules#Modules
--- */

$fn = 48;

// --- Overview ---
module car() {
    body();
    translate([-30, 0, 0]) axle();
    translate([30, 0, 0]) axle();
}

// --- Body ---
module body() {
    translate([0, 0, 4]) linear_extrude(16) body_sketch();
}

module body_sketch() {
    square([90, 30], center = true);
}

// --- Axle: assembly of rod and wheels ---
module axle() {
    rod();
    for (y = [-20, 20])
        translate([0, y, 0]) wheel();
}

// --- Rod ---
module rod() {
    rotate([90, 0, 0]) cylinder(h = 46, d = 4, center = true);
}

// --- Wheel ---
module wheel() {
    rotate([90, 0, 0]) linear_extrude(6, center = true) wheel_sketch();
}

module wheel_sketch() {
    difference() {
        circle(d = 24);
        circle(d = 4);
    }
}

car();
