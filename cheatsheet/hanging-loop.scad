/* ---
category: recipes
title_de: Öse zum Aufhängen
title_en: Loop for hanging
description_de: Ein kleiner Kreis am Rand, das Loch zum Schluss abziehen.
description_en: A small circle at the edge, subtract the hole last.
keywords: anhänger loch schlüsselanhänger keychain
docs: CSG_Modelling#difference
--- */

$fn = 64;

linear_extrude(3)
    difference() {
        union() {
            circle(d = 40);
            translate([0, 21]) circle(d = 7);
        }
        translate([0, 21]) circle(d = 3);
    }
