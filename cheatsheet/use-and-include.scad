/* ---
category: language
title_de: use und include: andere Datei
title_en: use and include: another file
description_de: `use` übernimmt nur Module und Funktionen. `include` fügt alles ein, auch Variablen und Aufrufe.
description_en: `use` takes only modules and functions. `include` inserts everything, also variables and calls.
keywords: import datei bibliothek aufteilen split
related: install-library
check_example: false
docs: Include_Statement
--- */

use <base.scad>
include <dimensions.scad>

base();
