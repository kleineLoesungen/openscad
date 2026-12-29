/* ---
category: pitfalls
title_de: Ein Befehl wirkt nur auf das nächste Objekt
title_en: A command affects only the next object
description_de: Für mehrere Objekte `{ }` setzen. Bei `difference()` zählt so ein Block als ein einziges Objekt, dann wird nichts abgezogen.
description_en: Use `{ }` for several objects. In `difference()` such a block counts as a single object, so nothing is subtracted.
keywords: klammern block difference funktioniert nicht
related: difference order-of-transformations
docs: Transformations
--- */

translate([0, 0, 10]) {
    cube(5);
    translate([10, 0]) cube(5);
}
