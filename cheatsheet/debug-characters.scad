/* ---
category: debug
title_de: #, %, *, !: Teile hervorheben
title_en: #, %, *, !: highlight parts
description_de: Vor ein Objekt setzen: `#` hebt hervor, `%` macht durchsichtig, `*` blendet aus, `!` zeigt nur dieses Objekt. Mit F5 ansehen.
description_en: Put it in front of an object: `#` highlights, `%` makes transparent, `*` hides, `!` shows only this object. View with F5.
keywords: hervorheben transparent ausblenden highlight hide
related: color preview
docs: Modifier_Characters
--- */

difference() {
    cube([20, 20, 10]);
    #translate([10, 10, -1]) cylinder(h = 12, d = 10);
}
