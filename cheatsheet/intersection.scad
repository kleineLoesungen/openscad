/* ---
category: combine
title_de: intersection()
title_en: intersection()
description_de: Behält nur, was alle Objekte gemeinsam haben.
description_en: Keeps only what all objects have in common.
fusion_de: Kombinieren: Schnittmenge
fusion_en: Combine: Intersect
keywords: schnittmenge überschneidung
related: missing-parts-in-playground split-body
docs: CSG_Modelling#intersection
--- */

intersection() {
    cube(20, center = true);
    sphere(d = 26, $fn = 64);
}
