/* ---
category: language
title_de: Runden und ganzzahlig teilen
title_en: Rounding and whole-number division
description_de: `floor(a / b)` rundet ab, `ceil` auf, `round` normal. `a % b` ist der Rest. Auf eine Nachkommastelle: `round(x * 10) / 10`, auf Vielfache von 0.2: `round(x / 0.2) * 0.2`. Achtung: `floor(0.6 / 0.2)` ergibt 2 statt 3, weil Dezimalzahlen minimal ungenau sind. Dagegen hilft `floor(a / b + 0.001)`.
description_en: `floor(a / b)` rounds down, `ceil` up, `round` to the nearest. `a % b` is the remainder. To one decimal place: `round(x * 10) / 10`, to multiples of 0.2: `round(x / 0.2) * 0.2`. Beware: `floor(0.6 / 0.2)` gives 2 instead of 3, because decimals are slightly inexact. `floor(a / b + 0.001)` avoids this.
keywords: abrunden aufrunden abschneiden dezimalstellen nachkommastellen ganzzahl division modulo rest teilen anzahl truncate integer div mod decimal schichthöhe
related: maths for-loop
docs: Mathematical_Functions#floor
--- */

// As many holes as fit, with equal margins
length = 100;
spacing = 12;
count = floor(length / spacing + 0.001);
margin = (length - count * spacing) / 2;

difference() {
    cube([length, 16, 4]);
    for (i = [0 : count - 1])
        translate([margin + spacing / 2 + i * spacing, 8, -1])
            cylinder(h = 6, d = 7);
}
