/* ---
category: language
title_de: Variablen
title_en: Variables
description_de: Zahl, Text, Wahrheitswert oder Liste. Alle Maße sind Millimeter, alle Winkel Grad.
description_en: Number, text, boolean or list. All lengths are in millimetres, all angles in degrees.
keywords: werte zahl text boolean
related: variables-are-constants vectors
docs: General#Variables
--- */

width = 20;
size = [30, 20, 5];
is_round = true;

cube(size);
if (is_round)
    translate([width / 2, width / 2]) cylinder(h = 10, d = 8);
