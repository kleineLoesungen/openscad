/* ---
category: language
title_de: Customizer: Regler anlegen
title_en: Customizer: add sliders
description_de: Der Kommentar darüber ist die Beschriftung, `// [min:step:max]` dahinter der Bereich. Dort nur Zahlen, keine Variablen. Einblenden über das Menü Window.
description_en: The comment above is the label, `// [min:step:max]` behind it the range. Only numbers there, no variables. Show it with the Window menu.
fusion_de: Parameter ändern
fusion_en: Change parameters
keywords: parameter slider einstellen auswahl
related: hidden-parameters assert
docs: Customizer
--- */

/* [Box] */
// Outer width (mm)
width = 30; // [10:1:100]
// Shape of the corners
style = "round"; // [round, square]

linear_extrude(5)
    offset(r = style == "round" ? 3 : 0) square(width);
