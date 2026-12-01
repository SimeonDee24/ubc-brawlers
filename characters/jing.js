// JING LI-CHOU — sushi, Hawaii, avocados, pickleball and a real love of food,
// all in blue (her favourite colour). She shares every normal attack, grab and
// throw with Simeon (same skeleton, same animations); her look, a few stats,
// her smash attacks and her four specials are her own.
import { px } from '../engine/fixed.js';
import { anim } from '../engine/skeleton.js';
import { BASE as SIMEON } from './base.js';   // the shared 2D template (Simeon's original data)
import { GINGER } from './ginger.js';
import { FAYBUA } from './faybua.js';

const stats = {
  ...SIMEON.stats,
  weight: 88,               // light and quick
  runSpeed: px(3.0),
  dashSpeed: px(3.2),
  airSpeed: px(2.9),
};

// ---------------------------------------------------------------------------
// Body parts: pixel art at 2 art pixels per world pixel, facing right.
// Drawn from her Oahu photos: long, straight, very dark hair worn down past
// her chest, a warm smile, small drop earrings (E), a light blue embroidered
// top with white stitching (Z) and wide-leg trousers.
// ---------------------------------------------------------------------------
const HEAD = [
  '...kkkkkkk....',
  '.kkkkkkkkkkk..',
  'kkkkkkkkkkkkl.',
  'kkkkkkkkkkkkl.',
  'Kkkkkkkkkkbbk.',
  'Kkkkkkkkkeeek.',
  'Kkkkkkkkkmek..',
  'KkkkkkkkoKkkl.',
  'KkkkkkkkkKkkk.',
  'KKkkkkkkkkkk..',
  '.KKkkkkkkkpp..',
  '.KKkEkkkkkk...',
  '..KKEkkkkkk...',
  '....KKKKkK....',
];
const face = (...edits) => {
  const rows = HEAD.map((r) => r.split(''));
  for (const [r, c, str] of edits) for (let i = 0; i < str.length; i++) rows[r][c + i] = str[i];
  return { pivot: [5, 14], px: rows.map((r) => r.join('')) };
};
// Long straight hair (hair column = head column + 3, row = head row + 4):
// near black (h) with a cool sheen (n), falling straight down her back.
const HAIR = [
  '......hhhhhhh.....',
  '....hhhhhhhhhhh...',
  '...hhhhnnhhhhhhh..',
  '..hhhnnhhhhhhhhhh.',
  '..hhnhhhhhhhhhhhh.',
  '.hhhhhhhhhhhhhhh..',
  '.hhhhhhhhhhhhh....',
  '.hhhhhhhhhhh......',
  '.hhhhhhhhhh.......',
  '.hhhnhhhhh........',
  '.hhhnhhhhh........',
  '.hhhnhhhh.........',
  '.hhhnhhhh.........',
  '.hhhhnhhh.........',
  '.hhhhnhhh.........',
  '.hhhhnhhh.........',
  '.hhhhnhhh.........',
  '.hhhhnhhh.........',
  '.hhhhnhhh.........',
  '.hhhhhnhh.........',
  '.hhhhhnhh.........',
  '.hhhhhnhh.........',
  '.hhhhhnhh.........',
  '.hhhhhnhh.........',
  '.hhhhhhnh.........',
  '.hhhhhhnh.........',
  '..hhhhhhh.........',
  '..hhhhhhh.........',
  '..hhhhhhh.........',
  '..hhhhhh..........',
  '...hhhh...........',
];
const parts = {
  ...SIMEON.parts,
  head_neutral: face(),
  head_smile: face([10, 9, 'ppp']),
  head_yell: face([4, 9, 'kbb'], [10, 9, 'krr'], [11, 9, 'rr']),
  head_hurt: face([5, 9, 'kkkk'], [6, 9, 'eee'], [10, 10, 'rr']),
  hair: { pivot: [8, 18], px: HAIR },
  // a light, loose peasant top with white embroidery round the neckline and hem
  torso: {
    pivot: [6, 26],
    px: [
      '.....kkkk.....',
      '.....KkkkK....',
      '...TTZkkkZtu..',
      '..TTtZZZZZtuu.',
      '.TTtttZtZttuu.',
      'TTTttttttttttu',
      'TTtttttttttttu',
      'TTtttZtttZtttu',
      'TTttttttttttuu',
      'TTxttttttttttu',
      'TTTxttttttttuu',
      'TTtTxtttttttuu',
      '.TTttxttttttu.',
      '.TTtttZttZttu.',
      '.TTtttttttxtu.',
      '.TTttttttxttu.',
      '.TTtttttxtttu.',
      '.TZtZtZtZtZtu.',
      '.kkkkkkkkkkkk.',
      '.KkkkkkkkkkkK.',
      '.BBBBBBBBBBBB.',
      '.JJjjjjjjjjii.',
      '.JJjjjjjjjjii.',
      '.JJjjjjjjjjii.',
      '.JJjjjjjjjjii.',
      '.JJjjjjjjjjii.',
      '.JJjjjjjjjjii.',
      '..JJjjjjjjii..',
    ],
  },
  // short puffed sleeves, a thin bracelet (Z) at the wrist
  upperArm: { pivot: [2, 0], px: ['TTtuu', 'TTttu', 'TTttu', 'TZtZu', 'Kkkkl', 'Kkkkl', 'Kkkkl', 'Kkkkl', 'Kkkkl', 'KKkkl', 'Kkkkl', 'Kkkkl', '.Kkk.'] },
};

const darker = (hex, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const BASE_COLORS = {
  ...SIMEON.palettes[0].colors,
  k: '#f1d0b0', K: '#d9ad8c', l: '#fbe3cc', q: '#c4916f', o: '#eeb0a0',   // skin, a little blush
  h: '#120e10', n: '#2e3240', b: '#1a1214',                               // near-black hair with a cool sheen; brows
  e: '#160f0e', m: '#ffffff', r: '#8c3a36', p: '#d97d80',                 // eyes, mouth, lips
  E: '#e9d58a',                                                          // gold drop earrings
  w: '#c9a27a', W: '#8f6b4a', g: '#c9a27a',                               // tan strappy sandals
  B: '#1a1f33',
};
const alt = (name, top, pants, stitch, extra = {}) => ({
  name,
  colors: { ...BASE_COLORS, t: top[0], T: top[1], u: top[2], x: darker(top[1], 0.8), Z: stitch,
    j: pants[0], J: pants[1], i: pants[2], y: darker(pants[1], 0.78), ...extra },
});
const palettes = [
  // her colour: a light blue embroidered top and navy wide-leg trousers
  alt('Aloha Blue', ['#8fc1ee', '#6a9fd4', '#b8dbf7'], ['#24345e', '#18244a', '#34487a'], '#ffffff'),
  // her main photo: black halter and black wide-leg trousers
  alt('Night Out', ['#232328', '#141418', '#35353d'], ['#1e1e23', '#121216', '#2e2e35'], '#35353d', { w: '#1b1b22', W: '#0d0d12', g: '#1b1b22' }),
];

// ---------------------------------------------------------------------------
// Poses and animations.
// ---------------------------------------------------------------------------
const FISTS = { handF: 'fist', handB: 'fist' };
const OPEN = { handF: 'open', handB: 'open' };
const STAND = { torso: 2, armF: [4, 10], armB: [-6, 8], legF: [5, -4], legB: [-6, -2] };
const AIR = { torso: 6, armF: [75, 20], armB: [-80, 15], legF: [18, -28], legB: [-14, -18], footF: 25, footB: 35 };
// surf stance: low, knees bent, arms out for balance
const SURF = { hip: [0, 6], torso: 10, head: -6, armF: [80, 20], armB: [-70, 20], legF: [40, -70], legB: [-20, -50], footF: 30, footB: 10, ...OPEN, face: 'smile' };
// hula: hips swaying, arms flowing out to the sides
const HULA = { hip: [0, 3], torso: 0, head: -4, armF: [95, 30], armB: [-95, 30], legF: [16, -24], legB: [-14, -20], ...OPEN, face: 'smile' };

const animations = {
  // Sushi Roll: crouches and bowls a maki roll along the floor (Ginger's truck send-off).
  sushi: GINGER.animations.truck,
  // Dink Shot: a quick sidearm paddle swing that sends a pickleball (Faybua's toss).
  dink: FAYBUA.animations.cookie,
  // Aloha Wave: crouches onto her surfboard and rides a wave straight up.
  aloha: anim(false, [
    [5, { hip: [0, 6], torso: 14, armF: [40, 60], armB: [-30, 60], legF: [50, -95], legB: [30, -80], ...OPEN }],
    [24, SURF],
    [8, { ...SURF, hip: [0, 3], torso: 4, armF: [100, 20], armB: [-100, 20], face: 'yell' }],
    [14, AIR],
  ]),
  // Snack Attack: a chomp, then a bite of her poke bowl (Ginger's snack timing).
  snack: GINGER.animations.snack,
  // --- Smash attacks ---
  // Avocado Smash: a big overhead swing with a giant avocado half (Ginger's guitar swing).
  fsmash: GINGER.animations.fsmash,
  // Volcano Pop: stamps the floor, then throws both arms up as a little volcano erupts.
  usmash: anim(false, [
    [5, { hip: [0, 4], torso: 12, armF: [30, 40], armB: [20, 40], legF: [24, -40], legB: [-14, -20], ...FISTS }],
    [4, { hip: [0, 6], torso: 18, head: 6, armF: [10, 30], armB: [0, 30], legF: [30, -56], legB: [-16, -30], ...FISTS }],
    [2, { hip: [0, 6], torso: 18, head: 6, armF: [10, 30], armB: [0, 30], legF: [30, -56], legB: [-16, -30], ...FISTS, face: 'yell' }],
    [4, { hip: [0, -1], torso: -6, head: -18, armF: [160, 10], armB: [150, 10], legF: [8, -4], legB: [-8, -4], ...OPEN, face: 'yell' }],
    [12, { hip: [0, -1], torso: -8, head: -18, armF: [172, 6], armB: [164, 6], legF: [8, -4], legB: [-8, -4], ...OPEN, face: 'smile' }],
    [10, { torso: 2, armF: [60, 30], armB: [40, 30], legF: [8, -6], legB: [-8, -4], ...OPEN }],
    [6, STAND],
  ]),
  // Hula Spin: sways into a hula, then spins on the spot (the renderer spins her).
  dsmash: anim(false, [
    [5, { ...HULA, hip: [-2, 3], torso: -6 }],
    [6, { ...HULA, hip: [2, 3], torso: 6 }],
    [12, { ...HULA, face: 'yell' }],
    [10, { ...HULA, hip: [0, 2] }],
    [8, STAND],
  ]),
};

// ---------------------------------------------------------------------------
// Moves. See simeon.js for the hitbox format.
// ---------------------------------------------------------------------------
const hit = (from, to, at, r, damage, angle, bkb, kbg, extra = {}) => ({
  frames: [from, to], at, r, damage: Math.round(damage * 10), angle, bkb, kbg, ...extra,
});
const hits = (from, to, list, damage, angle, bkb, kbg, extra) =>
  list.map(([at, r]) => hit(from, to, at, r, damage, angle, bkb, kbg, extra));

const moves = {
  // Neutral special: Sushi Roll. Bowls a maki roll along the floor (it falls
  // off edges): 7%, knocking them up and away. One roll at a time.
  sushi: { faf: 38, limit: 1, spawn: { frame: 10, from: 'fistF', projectile: 'maki' }, hitboxes: [] },

  // Side special: Dink Shot. Swings her blue pickleball paddle and sends a
  // ball out in a lob that bounces once (7%). The paddle itself hits up close
  // (5%). One ball at a time.
  dink: { faf: 32, limit: 1, gear: { kind: 'paddle', from: 0, to: 26 },
    spawn: { frame: 8, from: 'fistF', projectile: 'pickleball' },
    hitboxes: hits(7, 10, [['weaponF', 7]], 5, 361, 30, 60) },

  // Up special: Aloha Wave. Rides her surfboard up on a wave, steering
  // freely; the wave hits a few times (2% each) and the crest pops them up
  // (5%). Falls helpless afterwards.
  aloha: { faf: 54, landLag: 16, helpless: true, gear: { kind: 'surfboard', board: '#3f7fd0', from: 5, to: 37 },
    fly: { frame: 6, frames: 20, rise: px(4.4), accel: px(1.5), drift: px(1.4), steer: px(0.14) },
    ledgeGrab: { from: 6, rising: true },
    hitboxes: [
      ...[0, 1, 2, 3].map((i) => hit(7 + i * 4, 8 + i * 4, 'hip', 12, 2, 90, 0, 100, { fkb: 40, group: i, off: [-4, 8] })),
      hit(25, 28, 'hip', 13, 5, 80, 50, 72, { group: 4, off: [0, 0] }),
    ] },

  // Down special: Snack Attack. A quick chomp right in front of her (8%),
  // then a bite of her poke bowl that heals 3% (only once every ten seconds;
  // otherwise it's just a snack).
  snack: { faf: 50, gear: { kind: 'pokebowl', from: 4, to: 46 }, heal: { frame: 24, amount: 30, every: 600 },
    hitboxes: [hit(18, 21, 'chest', 9, 8, 45, 40, 70, { off: [10, -8] })] },

  // --- Smash attacks (see simeon.js for how they are performed) ---
  // Forward: Avocado Smash. A giant avocado half swung overhead into them:
  // 18% with the pit at the end, 15% with the rest.
  fsmash: { faf: 52, charge: { at: 13, max: 60, smash: true }, gear: { kind: 'avocado', from: 0, to: 42 },
    trail: { part: 'weaponF', from: 16, to: 20, width: 12, arc: true }, hitboxes: [
      hit(16, 19, 'weaponF', 9, 18, 361, 34, 100, { chargeScale: [180, 252], lagMult: 150 }),
      ...hits(16, 19, [['weaponMidF', 9], ['fistF', 6]], 15, 361, 30, 94, { chargeScale: [150, 210], lagMult: 150 }),
    ] },
  // Up: Volcano Pop. A little Hawaiian volcano bursts out of the floor in
  // front of her and erupts straight up: 15%.
  usmash: { faf: 50, charge: { at: 9, max: 60, smash: true }, gear: { kind: 'volcano', from: 9, to: 36, active: [11, 24] }, hitboxes: [
      hit(11, 16, 'hip', 11, 15, 88, 34, 96, { off: [10, -8], chargeScale: [150, 210], lagMult: 150 }),
      hit(11, 16, 'hip', 10, 15, 88, 34, 96, { off: [10, -26], chargeScale: [150, 210], lagMult: 150 }),
    ] },
  // Down: Hula Spin. Spins on the spot, grass skirt and lei flying out on both
  // sides: 14%.
  dsmash: { faf: 46, charge: { at: 11, max: 60, smash: true }, twirl: [[11, 22]],
    gear: { kind: 'hula', from: 0, to: 40, active: [11, 22] }, hitboxes: [
      hit(12, 17, 'hip', 11, 14, 35, 30, 94, { off: [14, 0], radial: true, chargeScale: [140, 196], lagMult: 150 }),
      hit(12, 17, 'hip', 11, 14, 35, 30, 94, { off: [-14, 0], radial: true, chargeScale: [140, 196], lagMult: 150 }),
    ] },
};

export const JING = {
  ...SIMEON,
  id: 'jing',
  name: 'JING',
  lastName: 'LI-CHOU',
  heightInches: 64,
  stats,
  parts,
  palettes,
  trailColors: ['#3f7fd0', '#9fd0ff', '#ffffff'],   // ocean blue, sky blue, foam
  animations: { ...SIMEON.animations, ...animations },
  moves: { ...SIMEON.moves, ...moves },
  specials: { neutral: 'sushi', side: 'dink', up: 'aloha', down: 'snack' },
  projectiles: {
    // a maki roll: dropped, it lands and rolls along the floor
    maki: {
      draw: 'maki', r: 5, hitPad: 1,
      speed: [px(2.6), 0], chargeSpeed: [0, 0],
      gravity: px(0.3), maxFall: px(4),
      bounce: 0, bounceKeepX: 256, minBounce: px(9), maxBounces: 0,
      rollFriction: px(0.005), minRollSpeed: px(0.3),
      life: 140, fadeFrames: 12, popUp: px(1.4),
      hit: { damage: 70, angle: 55, bkb: 45, kbg: 58 },
      rollHit: { damage: 70, angle: 55, bkb: 45, kbg: 58 },
    },
    // a pickleball: a soft lob that bounces once, then rolls out
    pickleball: {
      draw: 'pickleball', r: 3, hitPad: 1,
      speed: [px(3.0), px(1.8)], chargeSpeed: [0, 0],
      gravity: px(0.14), maxFall: px(4),
      bounce: 150, bounceKeepX: 200, minBounce: px(0.7), maxBounces: 1,
      rollFriction: px(0.08), minRollSpeed: px(0.3),
      life: 90, fadeFrames: 12, popUp: px(1.6),
      hit: { damage: 70, angle: 361, bkb: 30, kbg: 62 },
      rollHit: { damage: 30, angle: 361, bkb: 20, kbg: 40 },
    },
  },
};
