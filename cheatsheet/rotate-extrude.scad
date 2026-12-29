/* ---
category: shapes
title_de: rotate_extrude()
title_en: rotate_extrude()
description_de: Dreht eine 2D-Form um die Z-Achse, gut für Ringe und Vasen. Die Form muss rechts vom Nullpunkt liegen.
description_en: Turns a 2D shape around the Z axis, good for rings and vases. The shape must lie to the right of the origin.
fusion_de: Drehen
fusion_en: Revolve
keywords: ring vase drehkörper torus 3d
related: linear-extrude
docs: Using_the_2D_Subsystem#rotate_extrude
--- */

rotate_extrude($fn = 96)
    translate([15, 0]) circle(d = 8);
