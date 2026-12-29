/* ---
category: combine
title_de: difference()
title_en: difference()
description_de: Behält das erste Objekt und zieht alle weiteren ab. Mehrere Objekte zuerst mit `union()` verbinden.
description_en: Keeps the first object and subtracts all others. Join several objects with `union()` first.
fusion_de: Kombinieren: Ausschneiden
fusion_en: Combine: Cut
keywords: abziehen loch ausschneiden cut hole
related: union flickering-faces
docs: CSG_Modelling#difference
--- */

difference() {
    cube([20, 20, 10]);
    translate([10, 10, -1]) cylinder(h = 12, d = 10, $fn = 64);
}
