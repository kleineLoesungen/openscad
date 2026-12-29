/* ---
category: language
title_de: [Hidden]: interne Werte
title_en: [Hidden]: internal values
description_de: Werte unter `/* [Hidden] */` zeigt der Customizer nicht an. Auch berechnete Werte und alles nach der ersten `{` fehlen dort.
description_en: The Customizer does not show values below `/* [Hidden] */`. Calculated values and everything after the first `{` are missing, too.
keywords: verstecken parameter
related: customizer
docs: Customizer
--- */

// Diameter (mm)
diameter = 30; // [10:1:100]

/* [Hidden] */
$fn = 64;
wall = 2;

difference() {
    cylinder(h = 10, d = diameter);
    translate([0, 0, wall]) cylinder(h = 10, d = diameter - 2 * wall);
}
