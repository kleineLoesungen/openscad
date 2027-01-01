/* ---
category: recipes
title_de: Körper teilen
title_en: Split a body
description_de: Mit einem großen Würfel schneiden: `intersection()` behält den Teil im Würfel, `difference()` den Rest. `CUT` ist die Schnittstelle. Nur zum Drucken geht es auch im Slicer.
description_en: Cut with a large cube: `intersection()` keeps the part inside the cube, `difference()` the rest. `CUT` is the position. If it is only for printing, the slicer can do it, too.
fusion_de: Körper teilen
fusion_en: Split Body
keywords: trennen schneiden zerschneiden hälfte halbieren zu groß druckbett cut half halves too large bed
related: intersection difference mirror children
docs: CSG_Modelling#intersection
--- */

CUT = 10;
BIG = 1000; // larger than the model

module cutter() translate([CUT, -BIG / 2, -BIG / 2]) cube(BIG);
module right_part() intersection() { children(); cutter(); }
module left_part() difference() { children(); cutter(); }

module model() cylinder(h = 15, d = 50);

translate([5, 0]) right_part() model();
translate([-5, 0]) left_part() model();
