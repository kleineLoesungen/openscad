/* ---
category: language
title_de: if und ? : Bedingung
title_en: if and ? : condition
description_de: `if` entscheidet, was gezeichnet wird. `a ? b : c` wählt einen Wert.
description_en: `if` decides what is drawn. `a ? b : c` chooses a value.
keywords: wenn dann else ternary
docs: Conditional_and_Iterator_Functions#If_Statement
--- */

has_lid = true;
height = has_lid ? 15 : 10;

cube([20, 20, height]);
if (has_lid) translate([-2, -2, height]) cube([24, 24, 3]);
