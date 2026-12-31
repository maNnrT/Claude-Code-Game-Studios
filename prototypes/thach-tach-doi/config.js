// PROTOTYPE - NOT FOR PRODUCTION
// Question: Bỏ máu me rồi thì cắt và xếp có còn vui không?
// Date: 2026-12-31
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // the journey: level L of journey S is always the same level (?seed= overrides)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },
  journey_levels: { value: 10, min: 3, max: 30, step: 1 },      // levels before the ending
  solutions_easy: { value: 6, min: 1, max: 60, step: 1 },       // most answers a one-cut level may have: fewer is harder
  solutions_hard: { value: 60, min: 5, max: 300, step: 5 },     // the same for two-cut levels
  hint_penalty: { value: 30, min: 0, max: 120, step: 5 },       // seconds a hint adds in the daily challenge
  snap_reach: { value: 0.6, min: 0.3, max: 1, step: 0.05 },     // cells: how far off a drop still snaps
  swipe_length: { value: 0.5, min: 0.2, max: 1.5, step: 0.1 },  // cells: the shortest stroke that cuts
  swipe_reach: { value: 0.65, min: 0.3, max: 1.5, step: 0.05 }, // cells: how far off a seam a stroke still finds it
  follow_speed: { value: 26, min: 6, max: 60, step: 1 },        // per second: how fast a held piece catches the finger
  glide_speed: { value: 11, min: 3, max: 30, step: 1 },         // per second: how fast a let-go piece glides home
  wobble_stiff: { value: 260, min: 60, max: 700, step: 10 },    // the jelly's spring
  wobble_damp: { value: 9, min: 2, max: 30, step: 1 },          // how soon the wobble settles
  wobble_kick: { value: 3.2, min: 0, max: 8, step: 0.2 },       // how hard a drop squashes it
  // The ramp from level 3 on, a row a level; after the last row the final three repeat.
  // n: tray side, cuts: cuts given and needed, decoys: spare pieces, min and max: cells a piece.
  ramp: [
    { n: 4, cuts: 1, decoys: 1, min: 3, max: 5 },
    { n: 4, cuts: 1, decoys: 2, min: 3, max: 5 },
    { n: 5, cuts: 1, decoys: 1, min: 3, max: 6 },
    { n: 5, cuts: 1, decoys: 2, min: 4, max: 6 },
    { n: 5, cuts: 2, decoys: 1, min: 4, max: 6 },
    { n: 6, cuts: 1, decoys: 1, min: 4, max: 7 },
    { n: 6, cuts: 1, decoys: 2, min: 4, max: 7 },
    { n: 6, cuts: 2, decoys: 1, min: 5, max: 7 },
  ],
  // The daily challenge, Sunday first: gentle on Monday, hardest at the weekend.
  daily: [
    { n: 6, cuts: 2, decoys: 1, min: 5, max: 7 },
    { n: 5, cuts: 1, decoys: 1, min: 3, max: 6 },
    { n: 5, cuts: 1, decoys: 2, min: 4, max: 6 },
    { n: 6, cuts: 1, decoys: 1, min: 4, max: 7 },
    { n: 6, cuts: 1, decoys: 2, min: 4, max: 7 },
    { n: 5, cuts: 2, decoys: 1, min: 4, max: 6 },
    { n: 6, cuts: 2, decoys: 1, min: 5, max: 7 },
  ],
};
