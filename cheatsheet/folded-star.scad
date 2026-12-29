/* ---
category: recipes
title_de: Gefalteter Stern
title_en: Folded star
description_de: `scale = 0` lässt die Form oben in einem Punkt zusammenlaufen.
description_en: `scale = 0` makes the shape meet in one point at the top.
keywords: pyramide spitze pyramid
related: linear-extrude list-comprehension
docs: Using_the_2D_Subsystem#linear_extrude
--- */

points = 8;

linear_extrude(height = 15, scale = 0)
    polygon([
        for (i = [0 : 2 * points - 1])
            let (r = i % 2 == 0 ? 50 : 25, w = i * 180 / points)
            [r * cos(w), r * sin(w)]
    ]);
