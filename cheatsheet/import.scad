/* ---
category: shapes
title_de: import(): Datei laden
title_en: import(): load a file
description_de: Lädt SVG und DXF als 2D-Form, STL und 3MF als Körper.
description_en: Loads SVG and DXF as 2D shape, STL and 3MF as solid.
keywords: svg stl dxf logo laden inkscape
check_example: false
docs: Importing_Geometry#import
--- */

linear_extrude(2) import("logo.svg");
import("part.stl");
