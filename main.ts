// Cat Hotel Review: One Line, No Mercy — make.fun entry
// Writes a single one-line cat hotel review (1-159 chars, one line)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
//
// Revision 1: first draft of the line.
// Candidates drafted against the judge brief (real hotel review of the
// human, humour hardest, freshness, unmistakable cat voice, economy)
// and the playbook (2-3 beats + 4th beat + twisted closer, 120-159
// chars, first person AS the cat, specificity kit >= 2):
//   A) "Two stars. I inspected all 14 cushions, the heated seat is
//      Dave's laptop, and the spa is a sink he runs while I scream.
//      Management calls this a home." (149 chars)
//   B) "Two stars. Dave takes the chair for his 9 AM Zoom, mutes me
//      mid-yowl, and calls the litter tray 'the executive washroom.'
//      I filed this from his keyboard." (153 chars)
//   C) "One star. The garden is one fern, Dave, and he waters it more
//      than me. I ate it anyway, then billed the room to his shoes."
//      (122 chars)
// Picked B: four distinct beats (Zoom chair-theft, mid-yowl mute,
// litter tray as executive washroom, review filed from his keyboard),
// every prop fresh on this board (Zoom: 0 uses; keyboard: 3), and the
// closer twists the whole line — the cat literally typed the review.
// Specificity kit: Dave (NAME), 9 AM (NUMBER), chair / Zoom / litter
// tray / keyboard (PROPS). Avoids the saturated board angles: no
// "bed is mine", no cuddles billing, no vet spa, no sunbeam, no
// "would shed here again", no passport.

// Revision 2: "takes the chair" -> "takes MY chair" (153 -> 152
// chars): the chair is the cat's seat and the human stole it for his
// meeting — a sharper grievance, a more feline voice.
//
// Revision 3: "calls the litter tray" -> "renames the litter tray".
// Renaming is an official hotel act — management rebranding an
// amenity — which lands the hotel-review voice harder than "calls".
// Line grows 152 -> 154 characters, still inside the 1-159 gate.
// Final line, four beats: (1) Dave steals my chair for his 9 AM
// Zoom, (2) mutes me mid-yowl, (3) the litter tray rebranded as the
// executive washroom, (4) twisted closer — the review itself was
// filed from his keyboard. No further changes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars. Dave takes my chair for his 9 AM Zoom, mutes me mid-yowl, and renames the litter tray 'the executive washroom.' I filed this from his keyboard.";

if (LINE.length < 1 || LINE.length > 159) {
  throw new Error(`Line must be 1-159 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
