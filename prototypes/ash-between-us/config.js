// PROTOTYPE - NOT FOR PRODUCTION
// Question: Việc một nhân vật mở hay chặn đường cho nhân vật kia có khiến người chơi thật sự dừng lại cân nhắc không?
// Date: 2026-12-14
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.45, min: 0, max: 1, step: 0.05 },

  // ---- Movement (px/s, px/s^2) ----------------------------------------------------------
  kienWalk:      { value: 158, min: 60,  max: 320, step: 2 },   // Kiên walk speed
  kienCrouch:    { value: 74,  min: 20,  max: 200, step: 2 },   // Kiên crouch-walk speed
  kienJump:      { value: 780, min: 300, max: 1000, step: 10 }, // Kiên jump impulse (~152px rise)
  hacWalk:       { value: 142, min: 60,  max: 320, step: 2 },   // Hạc walk speed (heavier)
  hacCrouch:     { value: 66,  min: 20,  max: 200, step: 2 },
  hacJump:       { value: 730, min: 300, max: 1000, step: 10 }, // ~133px rise: a 2-tile step, never 4
  accel:         { value: 1500, min: 200, max: 6000, step: 50 },// ground acceleration
  airAccel:      { value: 820, min: 100, max: 4000, step: 20 },
  friction:      { value: 2300, min: 200, max: 8000, step: 50 },
  gravity:       { value: 2000, min: 400, max: 5000, step: 50 },
  fallMult:      { value: 1.55, min: 1,   max: 3,   step: 0.05 },// fall faster than you rise
  jumpCutMult:   { value: 0.45, min: 0.1, max: 1,   step: 0.05 },// release early, rise less
  coyoteTime:    { value: 0.10, min: 0,   max: 0.3, step: 0.01 },// late jump off a ledge
  jumpBuffer:    { value: 0.12, min: 0,   max: 0.3, step: 0.01 },// early press before landing
  ladderSpeed:   { value: 118, min: 30,  max: 300, step: 2 },

  // ---- Health (hits) ---------------------------------------------------------------------
  kienHp:        { value: 3, min: 1, max: 10, step: 1 },
  hacHp:         { value: 5, min: 1, max: 10, step: 1 },
  hurtInvuln:    { value: 1.1, min: 0.2, max: 3, step: 0.1 },  // seconds of mercy after a hit
  benchHeal:     { value: 99, min: 1, max: 99, step: 1 },      // a bench heals this much
  medicineHeal:  { value: 2, min: 0, max: 9, step: 1 },        // a dose from the cache

  // ---- Attacks (seconds, px, hits) --------------------------------------------------------
  kienWindup:    { value: 0.09, min: 0.02, max: 0.5, step: 0.01 },
  kienActive:    { value: 0.09, min: 0.02, max: 0.5, step: 0.01 },
  kienRecover:   { value: 0.21, min: 0.02, max: 0.8, step: 0.01 },
  kienReach:     { value: 50,  min: 20, max: 140, step: 2 },
  kienDmg:       { value: 1,   min: 1,  max: 9,  step: 1 },
  hacWindup:     { value: 0.17, min: 0.02, max: 0.6, step: 0.01 },
  hacActive:     { value: 0.13, min: 0.02, max: 0.6, step: 0.01 },
  hacRecover:    { value: 0.29, min: 0.02, max: 0.9, step: 0.01 },
  hacReach:      { value: 74,  min: 20, max: 180, step: 2 },
  hacDmg:        { value: 3,   min: 1,  max: 9,  step: 1 },
  knockback:     { value: 210, min: 0,  max: 600, step: 10 },  // a hit pushes both apart
  selfKnock:     { value: 90,  min: 0,  max: 400, step: 10 },

  // ---- Kiên's skill: the thrown brick -------------------------------------------------------
  brickSpeed:    { value: 430, min: 100, max: 900, step: 10 },
  brickArc:      { value: -230, min: -600, max: 0, step: 10 },  // upward impulse on throw
  brickCooldown: { value: 0.75, min: 0, max: 3, step: 0.05 },
  brickNoise:    { value: 330, min: 40, max: 900, step: 10 },   // noise where it lands

  // ---- Hạc's skill: the parry -----------------------------------------------------------
  parryWindow:   { value: 0.24, min: 0.05, max: 0.8, step: 0.01 },
  parryRecover:  { value: 0.30, min: 0.05, max: 1, step: 0.01 },
  parryStun:     { value: 1.45, min: 0.2, max: 4, step: 0.05 },// how long a parried foe reels

  // ---- Noise (px of radius) ----------------------------------------------------------------
  noiseCrouch:   { value: 44,  min: 0,  max: 400, step: 4 },
  noiseWalk:     { value: 124, min: 0,  max: 500, step: 4 },
  noiseLand:     { value: 190, min: 0,  max: 600, step: 5 },
  noiseAttack:   { value: 280, min: 0,  max: 800, step: 5 },
  noisePry:      { value: 520, min: 0,  max: 1200, step: 10 }, // prying the shutter is loud
  noiseKick:     { value: 460, min: 0,  max: 1200, step: 10 }, // Hạc kicking it open
  noiseStepRate: { value: 0.30, min: 0.05, max: 1, step: 0.01 },// a footfall this often

  // ---- Sight (px, degrees) -----------------------------------------------------------------
  sightRange:    { value: 330, min: 60, max: 900, step: 10 },
  sightRangeDark:{ value: 150, min: 30, max: 600, step: 10 },  // shadows hide you
  sightHalfAngle:{ value: 34,  min: 5,  max: 90,  step: 1 },
  suspicionRise: { value: 1.55, min: 0.2, max: 6, step: 0.05 },// per second, full at 1
  suspicionNear: { value: 2.2, min: 0.2, max: 8, step: 0.1 },  // multiplier at point blank
  suspicionFall: { value: 0.55, min: 0.05, max: 4, step: 0.05 },
  searchTime:    { value: 3.4, min: 0.5, max: 12, step: 0.1 }, // looks around where you were

  // ---- Enemies (px/s, hits) ------------------------------------------------------------------
  listenerHp:    { value: 3, min: 1, max: 20, step: 1 },
  listenerWalk:  { value: 56,  min: 10, max: 200, step: 2 },
  listenerChase: { value: 142, min: 20, max: 400, step: 2 },
  listenerHear:  { value: 400, min: 50, max: 1200, step: 10 }, // it is blind: this is its ear
  listenerDmg:   { value: 1, min: 0, max: 5, step: 1 },
  dogHp:         { value: 2, min: 1, max: 20, step: 1 },
  dogWalk:       { value: 96,  min: 10, max: 300, step: 2 },
  dogChase:      { value: 248, min: 20, max: 500, step: 2 },
  dogDmg:        { value: 1, min: 0, max: 5, step: 1 },
  embracerHp:    { value: 6, min: 1, max: 30, step: 1 },
  embracerWalk:  { value: 48,  min: 10, max: 200, step: 2 },
  embracerLunge: { value: 300, min: 40, max: 700, step: 10 },
  embracerTell:  { value: 0.62, min: 0.1, max: 2, step: 0.02 },// the wind-up you parry
  embracerDmg:   { value: 2, min: 0, max: 5, step: 1 },
  motherHp:      { value: 4, min: 1, max: 20, step: 1 },
  sporePeriod:   { value: 4.4, min: 1, max: 10, step: 0.1 },   // a cloud this often
  sporeOpen:     { value: 1.5, min: 0.2, max: 5, step: 0.1 },  // the sac is open this long
  sporeRadius:   { value: 170, min: 40, max: 500, step: 5 },
  sporeDmg:      { value: 1, min: 0, max: 5, step: 1 },
  sporeTick:     { value: 1.2, min: 0.2, max: 4, step: 0.1 },  // how often the cloud bites

  // ---- Interaction and feel -------------------------------------------------------------------
  reachUse:      { value: 56, min: 20, max: 200, step: 2 },    // how near to press E
  pryTime:       { value: 1.15, min: 0.2, max: 4, step: 0.05 },// holding E on the shutter
  cameraLead:    { value: 120, min: 0, max: 400, step: 5 },    // the camera leads where you head
  cameraLerp:    { value: 4.2, min: 0.5, max: 20, step: 0.1 },
  shakeOnHit:    { value: 7, min: 0, max: 30, step: 1 },
  ashCount:      { value: 110, min: 0, max: 400, step: 10 },   // drifting ash motes
  ashNearMult:   { value: 2.4, min: 1, max: 6, step: 0.1 },    // thicker near a monster
  captionTime:   { value: 4.2, min: 1, max: 12, step: 0.2 },

  // ---- The ending ----------------------------------------------------------------------------
  trustGood:     { value: 5, min: 1, max: 12, step: 1 },       // at or above: both get out
  trustMid:      { value: 2, min: 0, max: 12, step: 1 },       // at or above: one walks away
};
