/* ---
category: language
title_de: function: Wert berechnen
title_en: function: calculate a value
description_de: Berechnet einen Wert und zeichnet nichts.
description_en: Calculates a value and draws nothing.
related: module maths
docs: User-Defined_Functions_and_Modules#Functions
--- */

function half(value) = value / 2;

cylinder(h = half(20), d = half(40));
