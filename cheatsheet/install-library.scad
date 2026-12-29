/* ---
category: libraries
title_de: Bibliothek installieren
title_en: Install a library
description_de: Repo herunterladen und als Ordner in den Bibliotheksordner legen: File → Show Library Folder. Wer dein Modell öffnet, braucht sie auch.
description_en: Download the repository and put it as a folder into the library folder: File → Show Library Folder. Everyone who opens your model needs it, too.
related: use-and-include
link: https://openscad.org/libraries.html
check_example: false
docs: Libraries
--- */

use <threads-scad/threads.scad>

ScrewHole(outer_diam = 8, height = 10)
    cylinder(h = 10, d = 20);
