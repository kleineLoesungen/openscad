/* ---
category: debug
title_de: #, %, *, !: Teile hervorheben
title_en: #, %, *, !: highlight parts
description_de: Vor ein Objekt setzen: `#` hebt hervor, `%` macht durchsichtig, `*` blendet aus, `!` zeigt nur dieses Objekt. Mit F5 ansehen, danach wieder entfernen: Mit `%` und `*` fehlt das Teil auch im Export.
description_en: Put it in front of an object: `#` highlights, `%` makes transparent, `*` hides, `!` shows only this object. View with F5, then remove it again: with `%` and `*` the part is missing in the export, too.
keywords: hervorheben transparent ausblenden highlight hide
related: model-structure color preview
docs: Modifier_Characters
--- */

difference() {
    cube([20, 20, 10]);
    #translate([10, 10, -1]) cylinder(h = 12, d = 10);
}
