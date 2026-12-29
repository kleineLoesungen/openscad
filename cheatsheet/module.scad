/* ---
category: language
title_de: module: eigenes Bauteil
title_en: module: your own part
description_de: Fasst Geometrie unter einem Namen zusammen. Gezeichnet wird erst beim Aufruf. Vorgabewerte sind möglich.
description_en: Groups geometry under a name. It is drawn only when you call it. Default values are possible.
fusion_de: Komponente
fusion_en: Component
keywords: komponente funktion aufrufen
related: model-structure children function
docs: User-Defined_Functions_and_Modules#Modules
--- */

module plate(width, height = 3) {
    cube([width, width, height]);
}

plate(20);
translate([25, 0]) plate(10, height = 8);
