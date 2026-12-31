/* ---
public_page: public
title_de: Bilderrahmen mit oder ohne Text
title_en: Photo frame with or without text
description_de: Rahmen mit Fuß auf der Rückseite, das Foto wird von oben eingeschoben. Ein eigener Text füllt auf Wunsch die Breite und hält ohne Kleber.
description_en: Frame with a foot at the back, the photo slides in from the top. If you like, your own text fills the width and holds without glue.
print_supports: none
print_infill: 15
print_perimeters: 2
print_de: Für eine zweite Farbe im Slicer in Objekte teilen und die Buchstaben mit anderem Filament drucken.
print_en: For a second color, split to objects in the slicer and print the letters with another filament.
tags: decoration, photo
makerworld:
printables:
thingiverse:
other_links:
--- */

// Leaning photo frame made of two halves, four pins and plug-in letters.
// Print as arranged, no supports needed. The front half lies on its visible side.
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

// de: Rahmen
/* [Frame] */
// de: Rahmenbreite, von vorne gesehen (mm)
// Width of the border, seen from the front (mm)
border_width = 12.5; // [11:0.5:30]

// de: Text
/* [Text] */
// de: Mit Text
// With text
show_label = true;
// de: Text unter dem Foto, am besten in Großbuchstaben
// Text below the photo, capital letters look best
label = "MAMA"; // 12
// de: Schriftart
// Font
font_style = "Sans"; // [Sans, Serif, Mono]

/* [Hidden] */
$fn = 64;

HALF_THICKNESS = 5;
CORNER_RADIUS = 14;
WINDOW_RADIUS = 5;     // with text only at the top, the letters need the corners at the bottom
PHOTO_OVERLAP = 3;     // how far the frame covers the photo
PHOTO_CLEARANCE = 0.5; // per side
PHOTO_GAP = 1;         // room for the photo, instant photos are about 0.5 mm thick

LEAN_ANGLE = 12;
FOOT_THICKNESS = 4;

// These fonts come with OpenSCAD, so the text looks the same everywhere
label_font = str("Liberation ", font_style, ":style=Bold");
LETTER_THICKNESS = 3;
LETTER_SINK = 0.4;     // connects round letters like O with their base
LETTER_BACK = 1;       // layer that connects loose dots with their letter
DOTTED_LETTERS = str("ÄÖÜäöüij!?:;", font_style == "Mono" ? "0" : ""); // Mono has a dot in the zero
MIN_LETTER_HEIGHT = 6;
LETTER_DISTANCE = 0.04; // additional space, so that even W and W do not touch
BASE_HEIGHT = 1.5;     // bar below each letter, hidden in the frame
TAB_LENGTH = 5;        // holds the letter in the front half, measured from the window
TAB_CLEARANCE = 0.2;   // per side

PIN_HOLE_DIAMETER = 4.2;
PIN_HOLE_DEPTH = 4;    // in each half
PIN_PRESS_FIT = 0.2;   // corners of the hexagonal pin get squeezed into the round hole

PART_DISTANCE = 3;     // on the print bed

window = [photo_width - 2 * PHOTO_OVERLAP, photo_height - 2 * PHOTO_OVERLAP];
frame_width = window.x + 2 * border_width;
frame_height = window.y + 2 * border_width;
rim = border_width - PHOTO_OVERLAP - PHOTO_CLEARANCE; // material around the photo, holds the pins
foot_length = max(35, frame_height * 0.35);

// Width of each letter as part of the font size, taken from the font files.
// OpenSCAD can measure text only in newer versions.
LETTER_WIDTHS =
    font_style == "Sans" ? [
        [0.28, "I., ijl"], [0.33, "!:;-ft"], [0.39, "r"], [0.5, "z"],
        [0.56, "J0123456789aceksvxyä"], [0.61, "FLTZß?bdghnopquöü♥"],
        [0.67, "EPSVXY"], [0.72, "ABCDHKNRUÄÜ&"], [0.78, "GOQÖw"], [0.83, "M"],
        [0.89, "m"], [0.94, "W"]
    ] :
    font_style == "Serif" ? [
        [0.28, "., il"], [0.33, "!:;-fjt"], [0.39, "Is"], [0.44, "cerz"],
        [0.5, "J0123456789?agovxyäö"], [0.56, "Sßbdhknpquü"], [0.61, "FP♥"],
        [0.67, "BELTZ"], [0.72, "ACDNRUVXYÄÜw"], [0.78, "GHKOQÖ"], [0.83, "&m"],
        [0.94, "M"], [1, "W"]
    ] :
    [];
DEFAULT_LETTER_WIDTH = 0.6; // all letters of the font Mono
CAPITAL_HEIGHT = 0.72;      // text() measures capital letters, the widths belong to the font size

// The text fills the window, but covers at most a quarter of its height
word = show_label ? label : "";
label_space = window.x - 1;
letter_height = min(window.y / 4, label_space * CAPITAL_HEIGHT / max(1, label_width(len(word))));
font_size = letter_height / CAPITAL_HEIGHT;
// Short words get more space between their letters
letter_gap = min(
    letter_height * 0.6,
    (label_space - label_width(len(word)) * font_size) / max(1, len(word) - 1)
);
label_start = -(label_width(len(word)) * font_size + (len(word) - 1) * letter_gap) / 2;

assert(rim >= PIN_HOLE_DIAMETER + 3, "border_width is too small for the pins");
assert(letter_height >= MIN_LETTER_HEIGHT, "label is too long for this photo_width");

// --- Overview: everything on the print bed, small parts inside the windows ---
// With the default border, photos of 100 x 150 mm fit on a bed of 256 mm both ways
module photo_frame() {
    is_portrait = frame_height > frame_width;
    translate([0, 0, HALF_THICKNESS])
        rotate([0, 180, 0]) front_half();
    translate([0, frame_height / 2, 0]) letters();
    translate(is_portrait ? [frame_width + PART_DISTANCE, 0] : [0, frame_height + PART_DISTANCE]) {
        back_half();
        translate([0, frame_height / 2, 0]) pins();
    }
}

// The finished frame on a table, only to look at
module photo_frame_assembled() {
    rotate([90 - LEAN_ANGLE, 0, 0])
        translate([0, 0, -HALF_THICKNESS]) {
            color("white") front_half();
            translate([0, border_width, 0]) color("crimson") letters();
            rotate([0, 180, 0]) color("gainsboro") back_half();
        }
}

// --- Front half: z = 0 is the side that touches the back half ---
module front_half() {
    difference() {
        linear_extrude(HALF_THICKNESS) frame_sketch();
        translate([0, 0, -1])
            linear_extrude(HALF_THICKNESS + 2) window_sketch();
        front_half_letter_pockets();
        pin_holes();
        rotate([0, 180, 0]) table();
    }
}

// The back half closes the pockets, so the letters cannot fall out
module front_half_letter_pockets() {
    translate([0, border_width, -1])
        linear_extrude(LETTER_THICKNESS + TAB_CLEARANCE + 1)
            offset(delta = TAB_CLEARANCE)
                letter_places() letter_sketch(word[$letter]);
}

// --- Back half: z = 0 is the side that touches the front half ---
module back_half() {
    difference() {
        linear_extrude(HALF_THICKNESS) frame_sketch();
        back_half_photo_pocket();
        pin_holes();
        table();
    }
    back_half_foot();
}

// Open at the top. The 45 degree slope holds the photo and needs no supports.
module back_half_photo_pocket() {
    size = [photo_width + 2 * PHOTO_CLEARANCE, 2 * frame_height];
    slope = PHOTO_OVERLAP + PHOTO_CLEARANCE;
    opening = size - 2 * [slope, slope];
    translate([0, rim + size.y / 2, 0]) {
        translate([0, 0, -1]) linear_extrude(PHOTO_GAP + 1.01) square(size, center = true);
        translate([0, 0, PHOTO_GAP]) tapered_block(size, opening, slope);
        translate([0, 0, PHOTO_GAP + slope - 0.01]) linear_extrude(HALF_THICKNESS) square(opening, center = true);
    }
}

// Lies on the table, its front part is inside the half
module back_half_foot() {
    intersection() {
        on_table() translate([0, 0, -FOOT_THICKNESS]) linear_extrude(FOOT_THICKNESS) foot_sketch();
        translate([-frame_width, -frame_width, 0]) cube([2 * frame_width, 4 * frame_width, 2 * foot_length]);
    }
}

module foot_sketch() {
    width = frame_width - 2 * CORNER_RADIUS;
    radius = 12;
    hull() {
        translate([-width / 2, 0]) square([width, 1]);
        for (side = [-1, 1])
            translate([side * (width / 2 - radius), foot_length - radius]) circle(r = radius);
    }
}

// --- Letters ---
module letters() {
    letter_places() {
        linear_extrude(LETTER_THICKNESS) letter_sketch(word[$letter]);
        if (is_one_of(word[$letter], DOTTED_LETTERS))
            linear_extrude(LETTER_BACK) letter_back_sketch(word[$letter]);
    }
}

// Places its children at every letter and tells them its number in $letter
module letter_places() {
    if (len(word) > 0)
        for ($letter = [0 : len(word) - 1])
            if (word[$letter] != " ") {
                before = label_width($letter) * font_size + $letter * letter_gap;
                translate([label_start + before + letter_width(word[$letter]) * font_size / 2, 0, 0])
                    children();
            }
}

module letter_sketch(character) {
    letter_character_sketch(character);
    letter_base_sketch(letter_width(character) * font_size * 0.75);
}

module letter_character_sketch(character) {
    translate([0, -LETTER_SINK])
        text(character, size = letter_height, font = label_font, halign = "center");
}

// Fills narrow gaps, so that dots hold on to their letter
module letter_back_sketch(character) {
    gap = letter_height * 0.12;
    if (is_one_of(character, ":;")) hull() letter_character_sketch(character);
    else offset(delta = -gap) offset(delta = gap) letter_character_sketch(character);
}

// A bar that every letter stands on and a tab that gets wider, so it cannot be pulled out
module letter_base_sketch(width) {
    neck = min(6, width * 0.45);
    end = min(10, width * 0.8);
    translate([-width / 2, -BASE_HEIGHT]) square([width, BASE_HEIGHT]);
    polygon([
        [-neck / 2, -BASE_HEIGHT / 2], [-neck / 2, -BASE_HEIGHT], [-end / 2, -TAB_LENGTH],
        [end / 2, -TAB_LENGTH], [neck / 2, -BASE_HEIGHT], [neck / 2, -BASE_HEIGHT / 2]
    ]);
}

function is_one_of(character, characters) = len(search(character, characters)) > 0;

function letter_width(character) =
    let (widths = [for (group = LETTER_WIDTHS) if (is_one_of(character, group[1])) group[0]])
    (len(widths) > 0 ? widths[0] : DEFAULT_LETTER_WIDTH) + LETTER_DISTANCE;

// Width of the first letters of the word
function label_width(count) = count <= 0 ? 0 : label_width(count - 1) + letter_width(word[count - 1]);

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
    translate([0, frame_height / 2])
        offset(r = CORNER_RADIUS)
            square([frame_width, frame_height] - 2 * [CORNER_RADIUS, CORNER_RADIUS], center = true);
}

module window_sketch() {
    translate([0, border_width])
        hull() {
            if (show_label) translate([-window.x / 2, 0]) square([window.x, 1]);
            for (side = [-1, 1], y = [WINDOW_RADIUS, window.y - WINDOW_RADIUS])
                translate([side * (window.x / 2 - WINDOW_RADIUS), y])
                    circle(r = WINDOW_RADIUS);
        }
}

// Seen from the back half: the table touches the front edge and rises towards the back.
// Children are drawn on the table with x along the frame and y towards the back, z points down.
module on_table() {
    translate([0, 0, -HALF_THICKNESS])
        rotate([90 - LEAN_ANGLE, 0, 0]) children();
}

module table() {
    on_table() translate([-frame_width, -10, 0]) cube([2 * frame_width, 60, 20]);
}

// Same positions in both halves, on the straight part of the sides
module pin_holes() {
    for (side = [-1, 1], y = [CORNER_RADIUS + 4, frame_height - CORNER_RADIUS - 4])
        translate([side * (frame_width - rim) / 2, y, 0]) pin_hole();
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

photo_frame();
