/* ---
category: recipes
title_de: Erhabene Schrift
title_en: Raised text
description_de: Schrift höher als die Platte. Zum Eingravieren stattdessen mit `difference()` abziehen.
description_en: Text higher than the plate. To engrave it, subtract it with `difference()` instead.
fusion_de: Prägen
fusion_en: Emboss
keywords: schild name gravur beschriftung engrave
related: text
check_example: false
docs: Text
--- */

linear_extrude(2) square([50, 16], center = true);
linear_extrude(3) text("Hello", size = 9, halign = "center", valign = "center");
