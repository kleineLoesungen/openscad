/* ---
category: language
title_de: for: Schleife
title_en: for: loop
description_de: `[0 : 5]` zählt 0 bis 5 einschließlich, `[0 : 2 : 10]` in Zweierschritten. Eine Liste geht auch.
description_en: `[0 : 5]` counts from 0 up to and including 5, `[0 : 2 : 10]` in steps of two. A list works, too.
keywords: wiederholen repeat anordnung
related: loop-count circular-pattern grid-pattern
docs: Conditional_and_Iterator_Functions#For_loop
--- */

for (i = [0 : 4])
    translate([i * 10, 0]) cube([5, 5, 5 + i * 3]);
