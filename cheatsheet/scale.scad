/* ---
category: change
title_de: scale() und resize()
title_en: scale() and resize()
description_de: `scale` multipliziert, `resize` bringt auf ein Maß in Millimetern. 0 bei `resize` lässt die Richtung unverändert.
description_en: `scale` multiplies, `resize` sets a size in millimetres. 0 in `resize` keeps that direction unchanged.
fusion_de: Maßstab
fusion_en: Scale
keywords: größe skalieren vergrößern
docs: Transformations#scale
--- */

scale([1, 1, 2]) cube(10);
translate([20, 0]) resize([30, 0, 0]) cube(10);
