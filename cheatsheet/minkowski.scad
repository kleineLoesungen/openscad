/* ---
category: combine
title_de: minkowski()
title_en: minkowski()
description_de: Fährt die erste Form mit der zweiten ab. Eine Kugel rundet alle Kanten, das Ergebnis wird größer. Langsam.
description_en: Moves the second shape along the first. A ball rounds all edges, the result gets larger. Slow.
keywords: abrunden runden kanten
related: rounded-edges manifold
docs: Transformations#minkowski
--- */

minkowski() {
    cube([20, 20, 5]);
    sphere(r = 2, $fn = 24);
}
