/* ---
category: language
title_de: children(): Objekt dahinter
title_en: children(): the object behind it
description_de: Steht im Modul für das Objekt, das hinter dem Aufruf kommt. So baust du eigene Befehle wie `translate`.
description_en: Inside a module it stands for the object after the call. This is how you build your own commands like `translate`.
related: module
docs: User-Defined_Functions_and_Modules#Children
--- */

module on_corners(distance) {
    for (x = [0, distance], y = [0, distance])
        translate([x, y]) children();
}

on_corners(20) cylinder(h = 5, d = 6);
