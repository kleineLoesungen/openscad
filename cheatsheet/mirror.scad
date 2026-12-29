/* ---
category: change
title_de: mirror()
title_en: mirror()
description_de: Spiegelt und ersetzt dabei das Original. Für beide Hälften die Form zweimal aufrufen.
description_en: Mirrors and replaces the original. Call the shape twice to get both halves.
fusion_de: Spiegeln
fusion_en: Mirror
keywords: spiegeln symmetrisch symmetry
docs: Transformations#mirror
--- */

module half() translate([3, 0]) linear_extrude(5) polygon([[0, 0], [20, 0], [0, 15]]);

half();
mirror([1, 0, 0]) half();
