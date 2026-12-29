/* ---
category: combine
title_de: hull()
title_en: hull()
description_de: Spannt eine Hülle um alles, wie ein Gummiband. Einbuchtungen verschwinden.
description_en: Stretches a skin around everything, like a rubber band. Dents disappear.
fusion_de: Erhebung
fusion_en: Loft
keywords: hülle verbinden übergang gummiband
template: slot
docs: Transformations#hull
--- */

hull() {
    cylinder(h = 5, d = 20, $fn = 64);
    translate([30, 0]) cylinder(h = 15, d = 8, $fn = 64);
}
