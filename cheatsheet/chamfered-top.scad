/* ---
category: recipes
title_de: Fase nur oben
title_en: Chamfer only the top
description_de: Schnell, aber nur für Formen ohne Einbuchtung.
description_en: Fast, but only for shapes without dents.
keywords: deckel knopf kante
related: chamfered-edges hull
docs: Transformations#hull
--- */

$fn = 64;
height = 6;
chamfer = 1.5;

module plate_sketch() { offset(r = 4) square([30, 20], center = true); }

hull() {
    linear_extrude(height - chamfer) plate_sketch();
    linear_extrude(height) offset(delta = -chamfer) plate_sketch();
}
