/* ---
category: language
title_de: assert(): Werte prüfen
title_en: assert(): check values
description_de: Bricht mit einer Meldung ab, wenn die Bedingung nicht stimmt. Gut für unmögliche Reglerwerte.
description_en: Stops with a message if the condition is false. Good for impossible slider values.
keywords: fehler prüfen validierung error
related: echo customizer
docs: Other_Language_Features#assert
--- */

width = 20;
assert(width > 5, "width must be larger than 5");

cube(width);
