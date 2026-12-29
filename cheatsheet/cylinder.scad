/* ---
category: shapes
title_de: cylinder()
title_en: cylinder()
description_de: Zylinder. Mit `d1` unten und `d2` oben wird er zum Kegel.
description_en: Cylinder. With `d1` at the bottom and `d2` at the top it becomes a cone.
fusion_de: Zylinder
fusion_en: Cylinder
keywords: kegel cone loch 3d
related: smooth-curves
docs: Primitive_Solids#cylinder
--- */

$fn = 64;
cylinder(h = 15, d = 15);
translate([25, 0]) cylinder(h = 15, d1 = 15, d2 = 5);
