/* ---
description_de: Freie Kurve durch Start- und Endpunkt, wie eine Spline.
description_en: Free curve from start to end, similar to a spline.
tags: 2d
--- */

// --- begin: curve ---
// Point on a curve from start (t = 0) to end (t = 1), pulled towards control
// Example: polygon([for (i = [0 : 20]) curve([0, 0], [25, 40], [50, 0], i / 20)]);
function curve(start, control, end, t) =
    (1 - t)^2 * start + 2 * (1 - t) * t * control + t^2 * end;
// --- end: curve ---
