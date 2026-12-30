/* ---
public_page: false
title_de: Bilderrahmen mit eigenem Text
title_en: Photo frame with your own text
description_de: Zwei Hälften mit angedrucktem Fuß, das Foto wird von oben eingeschoben. Die Buchstaben halten ohne Kleber.
description_en: Two halves with the foot printed on, the photo slides in from the top. The letters hold without glue.
print_supports: none
print_infill: 15
print_perimeters: 3
print_de: Für eine zweite Farbe im Slicer in Objekte teilen und die Buchstaben mit anderem Filament drucken.
print_en: For a second color, split to objects in the slicer and print the letters with another filament.
tags: decoration, photo
makerworld:
printables:
thingiverse:
other_links:
--- */

// Standing photo frame made of two halves, four pins and plug-in letters.
// Print as arranged, all parts lie flat, no supports needed.
// Assembly: put the letters into the back of the front half, press the pins in, press both halves together.
// For a look at the finished frame, replace the last line with: photo_frame_assembled();

// de: Foto
/* [Photo] */
// de: Breite des Fotos (mm)
// Width of the photo (mm)
photo_width = 88; // [50:1:200]
// de: Höhe des Fotos (mm)
// Height of the photo (mm)
photo_height = 107; // [50:1:200]

// de: Text
/* [Text] */
// de: Text unter dem Foto, am besten in Großbuchstaben
// Text below the photo, capital letters look best
label = "LOVE"; // 12
// de: Schriftart
// Font
font_style = "Sans"; // [Sans, Serif, Mono]

/* [Hidden] */
$fn = 64;

HALF_THICKNESS = 5;
RIM = 7;               // material beside and above the photo
PHOTO_OVERLAP = 3;     // how far the frame covers the photo
PHOTO_CLEARANCE = 0.5; // per side
PHOTO_GAP = 1;         // room for the photo, instant photos are about 0.5 mm thick

FOOT_HEIGHT = 8;
FOOT_OVERHANG = 10;    // beside the frame
FOOT_ROUNDING = 3;

// These fonts come with OpenSCAD, so the text looks the same everywhere
label_font = str("Liberation ", font_style, ":style=Bold");
LETTER_THICKNESS = 3;
LETTER_SINK = 0.4;     // connects round letters like O with their base
LETTER_BACK = 1;       // layer that connects loose dots with their letter
MIN_LETTER_HEIGHT = 6;
MAX_LETTER_FILL = 0.7; // a wide W must not touch its neighbor
DOTTED_LETTERS = "ÄÖÜäöüij!?:;";
BASE_HEIGHT = 1.5;     // bar below each letter, hidden in the frame
TAB_LENGTH = 5;        // holds the letter in the front half, measured from the window
TAB_CLEARANCE = 0.2;   // per side

PIN_HOLE_DIAMETER = 4.2;
PIN_HOLE_DEPTH = 4;    // in each half
PIN_PRESS_FIT = 0.2;   // corners of the hexagonal pin get squeezed into the round hole

PART_DISTANCE = 3;     // on the print bed

window = [photo_width - 2 * PHOTO_OVERLAP, photo_height - 2 * PHOTO_OVERLAP];
window_bottom = FOOT_HEIGHT + PHOTO_OVERLAP;
frame_width = photo_width + 2 * (PHOTO_CLEARANCE + RIM);
frame_height = FOOT_HEIGHT + photo_height + RIM;
foot_width = frame_width + 2 * FOOT_OVERHANG;
foot_depth = max(30, frame_height * 0.3);

// Portrait frames lie side by side, the back half turned around so that the feet fit past each other.
// Landscape frames lie one above the other. Photos of 100 x 150 mm fit on a bed of 256 mm both ways.
is_portrait = frame_height > frame_width;
back_half_position = is_portrait
    ? [frame_width + PART_DISTANCE, frame_height + FOOT_HEIGHT + PART_DISTANCE]
    : [0, frame_height + PART_DISTANCE];

// Letters spread over the whole window, long words get smaller letters
letter_space = window.x / max(1, len(label));
letter_height = min(window.x * 0.17, window.y * 0.2, letter_space * MAX_LETTER_FILL);
letter_pitch = min(letter_space, letter_height * 2);

assert(letter_height >= MIN_LETTER_HEIGHT, "label is too long for this photo_width");

// --- Overview: everything on the print bed, small parts inside the windows ---
module photo_frame() {
    front_half();
    translate([0, window_bottom + window.y / 2, 0]) letters();
    translate(back_half_position)
        rotate(is_portrait ? 180 : 0) {
            back_half();
            translate([0, window_bottom + window.y / 2, 0]) pins();
        }
}

// The finished frame on a table, only to look at
module photo_frame_assembled() {
    rotate([90, 0, 0]) {
        color("white") front_half();
        translate([0, window_bottom, 0]) color("crimson") letters();
    }
    rotate([90, 0, 180]) color("gainsboro") back_half();
}

// --- Front half: lies on the side that touches the back half ---
module front_half() {
    difference() {
        linear_extrude(HALF_THICKNESS) frame_sketch();
        translate([0, 0, -1])
            linear_extrude(HALF_THICKNESS + 2) window_sketch();
        front_half_letter_pockets();
        pin_holes();
    }
    difference() {
        foot_half();
        front_half_letter_pockets();
        pin_holes();
    }
}

// The back half closes the pockets, so the letters cannot fall out
module front_half_letter_pockets() {
    translate([0, window_bottom, -1])
        linear_extrude(LETTER_THICKNESS + TAB_CLEARANCE + 1)
            offset(delta = TAB_CLEARANCE)
                letter_places() letter_sketch(label[$letter]);
}

// --- Back half: lies on the side that touches the front half ---
module back_half() {
    difference() {
        union() {
            linear_extrude(HALF_THICKNESS) frame_sketch();
            foot_half();
        }
        back_half_photo_pocket();
        pin_holes();
    }
}

// Open at the top. The 45 degree slope holds the photo and needs no supports.
module back_half_photo_pocket() {
    bottom = FOOT_HEIGHT - PHOTO_CLEARANCE;
    size = [photo_width + 2 * PHOTO_CLEARANCE, 2 * frame_height];
    slope = PHOTO_OVERLAP + PHOTO_CLEARANCE;
    opening = size - 2 * [slope, slope];
    translate([0, bottom + size.y / 2, 0]) {
        translate([0, 0, -1]) linear_extrude(PHOTO_GAP + 1.01) square(size, center = true);
        translate([0, 0, PHOTO_GAP]) tapered_block(size, opening, slope);
        // Continues to the end of the foot
        translate([0, 0, PHOTO_GAP + slope - 0.01]) linear_extrude(foot_depth) square(opening, center = true);
    }
}

// --- Letters ---
module letters() {
    letter_places() {
        linear_extrude(LETTER_THICKNESS) letter_sketch(label[$letter]);
        if (len(search(label[$letter], DOTTED_LETTERS)) > 0)
            linear_extrude(LETTER_BACK) letter_back_sketch(label[$letter]);
    }
}

// Places its children at every letter and tells them its number in $letter
module letter_places() {
    if (len(label) > 0)
        for ($letter = [0 : len(label) - 1])
            if (label[$letter] != " ")
                translate([($letter - (len(label) - 1) / 2) * letter_pitch, 0, 0])
                    children();
}

module letter_sketch(character) {
    letter_character_sketch(character);
    letter_base_sketch();
}

module letter_character_sketch(character) {
    translate([0, -LETTER_SINK])
        text(character, size = letter_height, font = label_font, halign = "center");
}

// Fills narrow gaps, so that dots hold on to their letter
module letter_back_sketch(character) {
    gap = letter_height * 0.12;
    offset(delta = -gap) offset(delta = gap) letter_character_sketch(character);
}

// A bar that every letter stands on and a tab that gets wider, so it cannot be pulled out
module letter_base_sketch() {
    width = letter_height * 0.9;
    neck = letter_height * 0.3;
    end = letter_height * 0.5;
    translate([-width / 2, -BASE_HEIGHT]) square([width, BASE_HEIGHT]);
    polygon([
        [-neck / 2, -BASE_HEIGHT / 2], [-neck / 2, -BASE_HEIGHT], [-end / 2, -TAB_LENGTH],
        [end / 2, -TAB_LENGTH], [neck / 2, -BASE_HEIGHT], [neck / 2, -BASE_HEIGHT / 2]
    ]);
}

// --- Pins: lie on a flat side ---
module pins() {
    length = 2 * PIN_HOLE_DEPTH - 0.4;
    diameter = PIN_HOLE_DIAMETER + PIN_PRESS_FIT;
    for (x = [-1, 1], y = [-1, 1])
        translate([x * (length + 3) / 2 - length / 2, y * diameter, diameter / 2 * cos(30)])
            rotate([0, 90, 0])
                rotate(30) cylinder(h = length, d = diameter, $fn = 6);
}

// --- Shared ---
module frame_sketch() {
    translate([-frame_width / 2, 0]) square([frame_width, frame_height]);
}

module window_sketch() {
    translate([-window.x / 2, window_bottom]) square(window);
}

// Half of an oval foot with rounded edges
module foot_half() {
    intersection() {
        translate([0, FOOT_HEIGHT, 0])
            rotate([90, 0, 0])
                rounded_extrude(FOOT_HEIGHT, FOOT_ROUNDING) slot(foot_width, foot_depth);
        translate([-foot_width, -1, 0]) cube(2 * foot_width);
    }
}

// Same positions in both halves: two in the foot, two at the top
module pin_holes() {
    for (side = [-1, 1]) {
        translate([side * frame_width / 2, FOOT_HEIGHT / 2, 0]) pin_hole();
        translate([side * (frame_width - RIM) / 2, frame_height - RIM, 0]) pin_hole();
    }
}

// Slightly wider at the opening, where the first layer gets squeezed
module pin_hole() {
    translate([0, 0, -1]) cylinder(h = PIN_HOLE_DEPTH + 1, d = PIN_HOLE_DIAMETER);
    translate([0, 0, -0.01])
        cylinder(h = 0.5, d1 = PIN_HOLE_DIAMETER + 1, d2 = PIN_HOLE_DIAMETER);
}

module tapered_block(bottom_size, top_size, height) {
    linear_extrude(height, scale = [top_size.x / bottom_size.x, top_size.y / bottom_size.y])
        square(bottom_size, center = true);
}

// --- begin: slot ---
// Rounded slot, length is measured over the ends
// Example: slot(30, 8);
module slot(length, width) {
    assert(length >= width, "length must not be smaller than width");
    hull() {
        translate([-(length - width) / 2, 0]) circle(d = width);
        translate([(length - width) / 2, 0]) circle(d = width);
    }
}
// --- end: slot ---

// --- begin: rounded_extrude ---
// Extrudes a 2D shape with rounded edges, outer size stays the same
// Example: rounded_extrude(8, 2) circle(20);
module rounded_extrude(height, radius) {
    assert(2 * radius < height, "radius must be smaller than half the height");
    translate([0, 0, radius])
        minkowski() {
            linear_extrude(height - 2 * radius)
                offset(delta = -radius) children();
            sphere(r = radius, $fn = 32);
        }
}
// --- end: rounded_extrude ---

photo_frame();
