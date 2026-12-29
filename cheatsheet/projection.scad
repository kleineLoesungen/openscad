/* ---
category: shapes
title_de: projection()
title_en: projection()
description_de: Macht aus einem Körper eine 2D-Form. Mit `cut = true` ist es der Schnitt bei z = 0.
description_en: Turns a solid into a 2D shape. With `cut = true` it is the slice at z = 0.
fusion_de: Projizieren
fusion_en: Project
keywords: schnitt schatten slice 2d
docs: Using_the_2D_Subsystem#3D_to_2D_Projection
--- */

projection(cut = true)
    translate([0, 0, -5]) cylinder(h = 20, d1 = 30, d2 = 5, $fn = 64);
