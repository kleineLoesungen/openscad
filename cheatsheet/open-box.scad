/* ---
category: recipes
title_de: Offene Box
title_en: Open box
description_de: Boden und Wand aus derselben Kontur. Die Wandstärke bleibt überall gleich.
description_en: Floor and wall from the same outline. The wall thickness stays the same everywhere.
fusion_de: Wandung
fusion_en: Shell
keywords: kiste schachtel gehäuse aushöhlen case hollow
related: offset yapp
docs: Transformations#offset
--- */

$fn = 64;
size = [60, 40, 25];
wall = 1.6;

module box_sketch() {
    offset(r = 4) offset(delta = -4) square([size.x, size.y], center = true);
}

linear_extrude(wall) box_sketch();
linear_extrude(size.z)
    difference() {
        box_sketch();
        offset(delta = -wall) box_sketch();
    }
