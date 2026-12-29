/* ---
category: shapes
title_de: linear_extrude()
title_en: linear_extrude()
description_de: Zieht eine 2D-Form hoch. `twist` verdreht sie, `scale` verändert die Größe bis oben.
description_en: Pulls a 2D shape up. `twist` turns it, `scale` changes the size towards the top.
fusion_de: Extrusion
fusion_en: Extrude
keywords: höhe hochziehen 3d
related: rotate-extrude rounded-edges
docs: Using_the_2D_Subsystem#linear_extrude
--- */

linear_extrude(5) square(20, center = true);
translate([35, 0])
    linear_extrude(25, twist = 90, scale = 0.5, slices = 40) square(20, center = true);
