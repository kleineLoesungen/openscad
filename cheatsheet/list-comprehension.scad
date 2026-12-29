/* ---
category: language
title_de: Liste erzeugen
title_en: Create a list
description_de: `for` in eckigen Klammern baut eine Liste, wie `map()` in JavaScript. `let` legt Zwischenwerte an.
description_en: `for` in square brackets builds a list, like `map()` in JavaScript. `let` creates helper values.
keywords: map array punkte
related: polygon
docs: List_Comprehensions#for
--- */

points = [
    for (i = [0 : 7])
        let (radius = i % 2 == 0 ? 20 : 10)
        [radius * cos(i * 45), radius * sin(i * 45)]
];

linear_extrude(3) polygon(points);
