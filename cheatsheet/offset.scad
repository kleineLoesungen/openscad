/* ---
category: change
title_de: offset()
title_en: offset()
description_de: Macht eine 2D-Form größer oder mit negativem Wert kleiner. `r` rundet die Ecken, `delta` lässt sie spitz.
description_en: Makes a 2D shape larger, or smaller with a negative value. `r` rounds the corners, `delta` keeps them sharp.
fusion_de: Versatz
fusion_en: Offset
keywords: rand rahmen wand wall frame 2d
related: smooth-transition open-box
docs: Transformations#offset
--- */

difference() {
    offset(r = 5) square(20);
    offset(delta = -3) square(20);
}
