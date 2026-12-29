/* ---
description_de: Rundet nur die inneren Ecken zwischen 2D-Formen.
description_en: Rounds only the inner corners between 2D shapes.
tags: 2d, rounding
--- */

// --- begin: smooth_transition ---
// Rounds only the inner corners between 2D shapes
// Example: smooth_transition(5) { circle(20); translate([25, 0]) circle(15); }
module smooth_transition(radius) {
    offset(r = -radius) offset(delta = radius) children();
}
// --- end: smooth_transition ---
