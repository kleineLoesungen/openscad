/* ---
category: shapes
title_de: text()
title_en: text()
description_de: Schrift. Sie braucht `linear_extrude`, um druckbar zu sein.
description_en: Text. It needs `linear_extrude` to be printable.
keywords: schrift font beschriftung name 2d
related: raised-text
check_example: false
docs: Text
--- */

linear_extrude(2)
    text("Hello", size = 10, halign = "center", valign = "center");
