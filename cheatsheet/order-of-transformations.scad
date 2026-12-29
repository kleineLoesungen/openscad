/* ---
category: change
title_de: Reihenfolge: von innen nach außen
title_en: Order: from inside to outside
description_de: Der Befehl direkt vor der Form wirkt zuerst. Drehen und dann Verschieben ergibt etwas anderes als umgekehrt.
description_en: The command right before the shape acts first. Rotating and then moving gives a different result than the other way round.
keywords: verschachteln kette
related: translate rotate one-object-only
docs: Transformations
--- */

translate([30, 0]) rotate(45) cube(10);
rotate(45) translate([30, 0]) cube(10);
