/* ---
description_de: Formen in Reihen und Spalten.
description_en: Shapes in rows and columns.
tags: pattern
--- */

// --- begin: grid_pattern ---
columns = 4;
rows = 3;
spacing = 10;
for (x = [0 : columns - 1], y = [0 : rows - 1])
    translate([x * spacing, y * spacing])
        circle(d = 5);
// --- end: grid_pattern ---
