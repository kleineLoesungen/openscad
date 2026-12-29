/* ---
category: combine
title_de: union()
title_en: union()
description_de: Verbindet alles zu einem Objekt. Nötig, wenn du danach von allem gemeinsam etwas abziehst.
description_en: Joins everything into one object. Needed if you want to subtract something from all of it.
fusion_de: Kombinieren: Verbinden
fusion_en: Combine: Join
keywords: vereinigen verbinden join
related: difference
docs: CSG_Modelling#union
--- */

difference() {
    union() {
        cube([30, 10, 10]);
        cube([10, 30, 10]);
    }
    translate([5, 5, -1]) cylinder(h = 12, d = 5, $fn = 32);
}
