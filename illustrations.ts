// Painted miniatures for card faces. Keep location markers simple at board scale.
import { foes, places, items, weather, events } from './data.ts'
import { svg, icon } from './art.ts'
const ink = '#252942',
  cream = '#fff1cd',
  gold = '#efb958',
  scarlet = '#b52e3f',
  teal = '#177376',
  ice = '#b6e8e9',
  pink = '#ed9895',
  umber = '#80402f',
  blue = '#285085',
  wine = '#772945',
  white = '#fffaf0'
const p = (d: string, f = cream, c = ink, w = 1.6) =>
  `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const l = (d: string, c = ink, w = 2) => p(d, 'none', c, w)
const e = (x: number, y: number, rx: number, ry: number, f: string, c = 'none', w = 1.5) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
const d = (x: number, y: number, r: number, f: string, c = 'none') => e(x, y, r, r, f, c)
const at = (x: number, y: number, b: string, s = 1, r = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${b}</g>`
const rep = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join('')
const pair = (b: string) => b + '<g transform="scale(-1 1)">' + b + '</g>'
const spark = p('M0 -7 Q1 -1 5 0Q1 1 0 7Q-1 1 -5 0Q-1 -1 0 -7', cream, 'none')
const snowflake = rep(6, (i) =>
  at(
    0,
    0,
    l('M0 0V-30M-7 -25L0 -18L7 -25M-6 -14L0 -9L6 -14', white, 2.8) + d(0, -30, 2.5, white),
    1,
    i * 60,
  ),
)
const crown =
  p('M-16 -28L-19 -45L-9 -37L0 -48L9 -37L19 -45L16 -28Z', gold) +
  l('M-14 -32H14', cream) +
  d(0, -36, 3, scarlet, umber)
const ribbon =
  pair(p('M0 0Q22 -19 19 -4T0 0L15 13L8 12L6 18Z', scarlet, umber) + l('M1 0L12 -5', pink, 1.5)) +
  d(0, 0, 4, scarlet, umber)
const feather =
  p('M0 0Q-12 -16 16 -25Q22 -10 10 -9L14 -6Z', scarlet) + l('M-4 5L12 -19', cream, 1.4)
const shako =
  p('M-14 -25L-19 -48Q0 -52 19 -48L14 -25Z', ink) +
  l('M-17 -45H17M-14 -29H14', gold, 3) +
  p('M-16 -26Q0 -19 16 -26Z', umber) +
  d(0, -37, 5, gold) +
  d(0, -37, 2, scarlet) +
  at(10, -45, feather, 0.45, -34)
const sabre = p('M-2 5Q-7 -29 7 -55L4 0Z', ice) + l('M0 0V16M-10 0Q5 -5 9 2Q13 11 1 14', gold, 3)
function coat(color: string) {
  return (
    p('M-12 -2L-32 6L-38 39L-25 42L-19 22L-22 46H22L19 22L25 42L38 39L32 6L12 -2Z', color) +
    pair(
      p('M-13 -2L-30 4L-27 11L-10 5Z', gold) +
        l('M-28 8V14M-24 7V13M-20 6V12', gold) +
        l('M-34 31L-24 34', gold, 4),
    ) +
    rep(4, (i) => at(0, 8 + 7 * i, l('M-11 0Q0 5 11 0', gold, 1.6) + pair(d(-11, 0, 1.6, gold)))) +
    l('M-19 36H19', ink, 6) +
    p('M-5 33H5V39H-5Z', gold)
  )
}
const gown = (f: string) =>
  p('M-13 -1Q-41 4 -24 20L-14 15Q-18 25 -39 40Q0 55 39 40Q19 29 14 15L24 20Q41 4 13 -1Z', f) +
  l('M-29 36Q0 49 29 36M-14 17H14', gold, 2.5) +
  pair(l('M-10 22L-18 35', cream, 1.5))
const rat =
  pair(d(-18, -24, 11, '#b9a39a', ink) + d(-18, -24, 7, pink)) +
  p('M-20 -18Q-17 -36 0 -34Q18 -35 20 -18Q21 -7 9 -4L0 3L-9 -4Q-21 -7 -20 -18Z', '#bca9a0') +
  pair(
    e(-7, -16, 2.6, 3.7, ink) +
      d(-8, -17, 1, white) +
      e(-6, -7, 8, 5, cream) +
      l('M-7 -8L-26 -12M-7 -6L-25 -4', ink, 1.35),
  ) +
  e(0, -9, 4, 3, ink) +
  l('M-4 -4Q0 0 4 -4', ink, 1)
const lace = rep(7, (i) => d(-18 + i * 6, 3 + 6 * Math.sin((i * Math.PI) / 6), 5, white))
const keyShape =
  l('M0 -10V41M0 24H14V34H8V30', umber, 9) +
  l('M0 -10V41M0 24H14V34H8V30', gold, 6) +
  at(
    0,
    -18,
    rep(6, (i) =>
      at(
        0,
        0,
        l('M0 0V-21M-6 -17L0 -10L6 -17', gold, 4) + p('M0 -24L3 -20L0 -16L-3 -20Z', gold, umber, 1),
        1,
        i * 60,
      ),
    ) +
      d(0, 0, 9, ice, gold) +
      p('M-6 0L0 -7L6 0L0 7Z', white, '#6eafc2', 1),
  ) +
  at(0, 5, ribbon, 0.8) +
  at(10, 28, spark, 0.55)
const cheese =
  p('M-17 0L11 -12L17 -2V11H-17Z', gold, umber) +
  l('M-17 0L17 -2', cream) +
  d(4, 4, 3, '#bc712c') +
  d(-10, 6, 2, '#bc712c') +
  d(7, -5, 2, '#bc712c')
const cog =
  rep(8, (i) => at(0, 0, p('M-4 -24H4V-12H-4Z', gold, umber), 1, i * 45)) +
  d(0, 0, 18, gold, umber) +
  d(0, 0, 12, umber) +
  d(0, 0, 6, gold)
const face =
  d(0, -16, 16, '#ffcd99', ink) +
  pair(d(-6, -16, 2, ink) + e(-10, -10, 3, 2, pink)) +
  l('M-4 -8Q0 -5 4 -8', ink, 1.3)
const cross = pair(l('M-18 2L18 34', cream, 5))
const soldier =
  coat(scarlet) +
  cross +
  face +
  shako +
  l('M0 -11Q-10 -5 -12 -12M0 -11Q10 -5 12 -12', ink, 3) +
  at(31, 32, sabre, 0.88, 4)
const hood = p('M-20 -25Q-12 -47 19 -40L11 -35L20 -25Z', wine) + l('M-16 -26H16', pink, 2)
function portrait(k: string): string {
  switch (k) {
    case 'Mouse Maid':
      return (
        gown(blue) +
        p('M-14 4H14L11 20L25 43Q0 51 -25 43L-11 20Z', white, '#ae957e') +
        lace +
        rat +
        rep(5, (i) => d(-12 + i * 6, -32 - Math.sin((Math.PI * i) / 4) * 6, 6, white)) +
        l('M-14 -29Q0 -37 14 -29', pink, 3) +
        at(
          -22,
          21,
          e(0, 0, 22, 4, cream, ink) +
            p('M-7 -10H8L5 0H-4Z', white) +
            l('M8 -9Q17 -8 7 -3', gold) +
            l('M-3 -14Q-6 -17 -2 -21', white, 1.4),
        )
      )
    case 'queen':
      return (
        gown('#ac3351') +
        lace +
        rat +
        crown +
        l('M-25 14L5 23', wine, 11) +
        e(6, 23, 6, 4, cream, ink) +
        l('M33 42V-13', '#d2edf5', 5) +
        at(33, -19, cheese, 0.82) +
        d(33, 19, 5, cream, ink)
      )
    case 'king':
      return (
        coat(wine) +
        p('M-22 0L-37 40L-13 24M22 0L37 40L13 24', scarlet) +
        lace +
        rat +
        crown +
        pair(l('M-11 -22L-4 -19', ink, 2.5)) +
        at(0, 12, cheese, 0.53)
      )
    case 'duke':
      return (
        coat('#71396a') +
        lace +
        rat +
        e(0, -31, 23, 4, ink) +
        p('M-13 -31L-16 -48H16L13 -31Z', ink) +
        l('M-13 -35H13', gold, 4) +
        d(8, -16, 6, 'none', gold) +
        l('M14 -16Q27 4 16 15', gold, 1.5) +
        at(0, 10, ribbon, 0.6)
      )
    case 'fencer':
      return (
        coat(blue) +
        rat +
        p('M-24 -27L-11 -40L12 -40L25 -27Z', blue) +
        l('M-25 -27H26', gold, 3) +
        at(10, -31, feather, 1, 29) +
        at(0, 17, cheese, 0.64) +
        at(32, 24, sabre, 1.2, 7)
      )
    case 'phalanx':
      return (
        coat(scarlet) +
        cross +
        rat +
        shako +
        at(-17, 24, p('M-16 -18H16V5L0 23L-16 5Z', blue, gold, 3) + cheese, 0.96) +
        l('M37 42V-32', umber, 4) +
        p('M37 -46L31 -28L37 -31L43 -28Z', ice)
      )
    case 'bandit':
      return (
        coat('#4c6a50') +
        rat +
        hood +
        pair(e(-7, -16, 7, 5, ink) + d(-7, -16, 2, cream)) +
        at(
          23,
          22,
          p('M-6 -11L-14 -22H14L6 -11Q32 19 0 20Q-31 19 -6 -11Z', '#d88436') +
            l('M-7 -10H7', gold, 3) +
            at(0, 5, spark),
        )
      )
    case 'archer':
      return (
        coat(teal) +
        rat +
        p('M-22 -24L-3 -40L14 -36L21 -25Z', teal) +
        at(-10, -31, feather, 0.85, -75) +
        l('M24 -35Q65 0 24 40', gold, 4) +
        l('M24 -35V40', cream, 1.3) +
        l('M-13 21L48 -4', umber, 3) +
        p('M51 -5L37 -6L41 3Z', ice)
      )
    case 'bones':
      return (
        coat(ink) +
        cross +
        d(0, -15, 17, cream, ink) +
        shako +
        pair(d(-7, -15, 5, ink) + l('M-8 -7V-1M-4 -7V-1', ink, 1.3)) +
        l('M-9 -4H9', ink) +
        at(32, 27, sabre, 1.1)
      )
    case 'ballerina':
      return (
        gown('#da7791') +
        d(0, -35, 11, umber, ink) +
        face +
        at(0, -30, ribbon, 0.6) +
        l('M6 -29L2 -22L8 -19L6 -15', umber, 1) +
        l('M-26 11Q-53 -16 -20 -34M27 12L52 -8', cream, 6) +
        at(0, 3, lace, 0.83)
      )
    case 'maestro':
      return (
        coat(ink) +
        lace +
        at(0, -15, cog, 0.98) +
        d(0, -15, 14, cream, ink) +
        l('M0 -26V-15L8 -11', ink, 2.6) +
        at(0, 9, ribbon, 0.55) +
        l('M30 21L51 -29', cream, 3) +
        d(30, 21, 6, gold, ink)
      )
    case 'puppet':
      return (
        coat(cream) +
        rep(3, (i) => d(0, 11 + i * 12, 4, ink)) +
        lace +
        d(0, -15, 17, white, ink) +
        pair(d(-6, -15, 2, ink) + d(-11, -10, 3, pink)) +
        l('M-4 -6Q0 -9 4 -6', scarlet) +
        p('M-15 -24L0 -46L15 -24Z', ink) +
        d(0, -44, 5, white) +
        pair(l('M-31 12V-36', '#fce0b5', 1.4))
      )
    case 'gnome':
      return (
        coat(blue) +
        face +
        p('M-14 -14Q-23 4 0 32Q20 9 14 -14L0 -8Z', white) +
        p('M-19 -18Q-16 -40 9 -48L18 -18Z', scarlet) +
        d(0, -14, 6, '#e8946b') +
        l('M25 40L40 -25', umber, 5) +
        p('M28 -22L52 -25L49 -5L28 -15Z', ice)
      )
    case 'yeti':
      return (
        p(
          'M-40 35L-32 -5L-28 4L-16 -36L-9 -27L3 -45L11 -29L23 -37L38 11L31 8L44 38L25 33L0 43L-24 31Z',
          white,
        ) +
        e(0, -4, 22, 21, '#77b8cc', ink) +
        pair(d(-9, -6, 3, ink) + l('M-16 -15L-4 -11', white, 4)) +
        p('M-13 9L-4 3L0 6L5 3L13 9L0 29Z', white) +
        at(25, 23, snowflake, 0.45)
      )
    case 'wolf':
      return at(
        -4,
        2,
        p('M-38 34L-25 2L-32 -38L-10 -24L5 -32L20 -16L43 -4L41 4L22 14L6 14L-6 38Z', '#8295ae') +
          p('M-27 -29L-20 -9L-14 -19Z', pink) +
          p('M-7 -5L14 3L38 1L24 11L4 10L-9 32L-16 14Z', ice, 'none') +
          l('M6 -16L16 -13M17 7L34 5', ink) +
          d(12, -10, 3, ink) +
          d(42, -3, 4, ink),
      )
    case 'bear':
      return (
        pair(d(-22, -22, 12, white, ink) + d(-22, -22, 7, '#b7cadd')) +
        p('M-34 28Q-37 -30 0 -30Q37 -30 34 28L17 23L0 32L-17 23Z', white) +
        pair(d(-12, -5, 3, ink) + e(-18, 3, 5, 2, pink)) +
        e(0, 10, 16, 13, '#d6e5e7') +
        e(0, 5, 7, 5, ink) +
        l('M0 9V14M-7 16L0 14L7 16', ink) +
        at(
          0,
          31,
          l('M-26 -4Q0 8 26 -4', teal, 8) +
            l('M-18 -5L-16 4M-8 -2L-6 6M7 -2L5 6M18 -6L16 4', ice, 2),
        )
      )
    case 'jaw':
      return (
        d(0, 4, 34, white, ink) +
        rep(19, (i) =>
          d(((i * 7) % 40) - 23, ((i * i * 17) % 36) - 16, 1.8, [scarlet, blue, teal, gold][i % 4]),
        ) +
        p('M-31 0L27 6L-17 28Z', ink) +
        p('M-30 0L-21 12L-16 2L-9 14L-4 3L4 12L10 4Z', white) +
        d(15, -7, 7, ink) +
        d(17, -9, 2, white) +
        p('M-25 -18Q-6 -56 38 -24L15 -27L24 -18Z', scarlet) +
        l('M-23 -18H24', cream, 6) +
        d(38, -24, 6, white)
      )
    default:
      return (
        pair(e(-22, 21, 13, 20, '#a7404f', ink)) +
        p('M-26 34L-18 -20Q0 -42 18 -20L26 34Z', '#d5704a') +
        pair(d(-7, -9, 3, ink) + d(-12, 12, 5, teal, cream)) +
        l('M-6 1H6', ink, 2) +
        rep(14, (i) => d(((i * 9) % 29) - 14, ((i * i * 7) % 24) + 8, 1.2, cream))
      )
  }
}

const pine =
  p('M0 -54L-13 -29L-8 -30L-19 -12L-13 -14L-24 0H24L13 -14L19 -12L8 -30L13 -29Z', '#174d59') +
  p('M0 -54L-12 -31L1 -36L10 -31Z M-9 -26L-17 -13L-6 -18L9 -14L15 -16L0 -21Z', white, 'none')
const cottage =
  p('M-23 0V-31L0 -47L23 -31V0Z', '#d3854d') +
  p('M-31 -29L0 -53L30 -29L0 -43Z', white) +
  p('M-6 0V-14Q0 -22 6 -14V0Z', umber) +
  pair(p('M-17 -25H-8V-15H-17Z', gold))
const lantern =
  p('M-9 -9H9L7 9H-7Z', gold, ink, 2.3) +
  p('M-13 -9L0 -19L13 -9Z', ink) +
  d(0, -20, 2, cream) +
  at(0, 1, spark) +
  l('M-9 10H9', ink, 4)
const loaf =
  p('M-29 4Q-23 -23 11 -15Q32 -12 30 6L22 14H-18Z', '#bf6a36') +
  e(17, 1, 13, 13, '#f3c17b', umber) +
  rep(6, (i) => d(11 + ((i * 7) % 14), -6 + ((i * 4) % 16), 1.8, umber)) +
  l('M-23 -4Q-10 -19 15 -14', white, 5)
const bonbon =
  p('M-19 10Q-22 -6 0 -12Q23 -5 19 10Q0 16 -19 10Z', '#793b32') +
  l('M-11 -2Q0 -9 11 -2M-13 4Q0 -2 13 4', pink, 2) +
  p('M-21 7H21L16 15H-16Z', gold, umber)
const tracks = rep(5, (i) =>
  at(
    i % 2 ? 5 : -6,
    30 - i * 14,
    e(0, 0, 4, 7, '#487183') + p('M-3 8H3V11H-3Z', '#487183', 'none'),
    1,
    i % 2 ? 8 : -8,
  ),
)
const bell =
  p('M-12 -8Q-14 -28 0 -29Q14 -28 12 -8L17 8L22 12H-22L-17 8Z', gold, umber, 2) +
  d(0, 16, 5, gold, umber) +
  l('M-7 -18L-11 4M-14 7H14', cream, 3) +
  at(0, -28, ribbon, 0.72)
const wheel =
  d(0, 0, 15, umber, ink) +
  d(0, 0, 12, ink, gold) +
  rep(8, (i) => at(0, 0, l('M0 0V-11', gold, 2), 1, i * 45)) +
  d(0, 0, 4, gold)
const notes = rep(3, (i) =>
  at(
    0,
    -i * 8,
    l('M-4 0V-12L5 -15V-4', cream) + e(-7, 0, 4, 3, cream) + e(2, -4, 4, 3, cream),
    0.8,
    i * 21,
  ),
)
const bellows =
  p('M-29 -4L7 -2L34 -13L31 3L0 12L-24 10Z', scarlet, gold, 2) +
  l('M-31 15Q36 20 42 7M-13 11V16M21 7V15', gold, 3)
const clockwork = at(-13, 0, cog, 1.23) + at(22, 21, cog, 0.72)
const soldiers = at(-36, 7, soldier, 0.68) + at(36, 7, soldier, 0.68) + at(0, 0, soldier, 0.92)
function scenery(k: string) {
  switch (k) {
    case 'Thin Ice':
      return (
        p('M-65 14L-14 -21L62 3L9 36Z', '#a2dce7', cream, 2) +
        l('M-15 -18L-4 -6L-11 2L6 0L-4 13L13 31M6 0L21 12L40 11M-4 13L-28 10L-34 17', ink, 2.8) +
        at(32, -12, pine, 0.62)
      )
    case 'Mouse Maid':
      return portrait(k)
    case 'Sugar Trail':
      return (
        at(-37, 8, pine, 0.73) +
        at(28, -7, cottage, 0.65) +
        l('M26 -5Q-54 3 2 29', cream, 8) +
        rep(9, (i) =>
          d(26 - 55 * Math.sin(i * 0.31), i * 5 - 6, 3.4, i % 2 ? scarlet : gold, cream),
        )
      )
    case 'Cold Snap':
      return pair(at(33, 34, pine, 1.05)) + at(0, -8, snowflake, 1.27)
    case 'Toy Trap':
      return (
        at(-7, -6, cog, 1.35) +
        p(
          'M-53 12L-39 0L-29 14L-17 2L-5 14L7 2L18 14L30 2L40 14L51 2Q42 36 0 35Q-43 33 -53 12Z',
          '#8da2ad',
        ) +
        d(0, 24, 4, gold)
      )
    case 'Lost Tracks':
      return (
        at(-27, 30, pine, 1.28) +
        at(34, 20, pine, 0.89) +
        at(3, 4, tracks, 0.97, 19) +
        l('M-15 -30Q22 -18 27 -27M-5 -19H19', white, 2)
      )
    case 'The Last Chime':
      return at(0, 5, bell, 1.34, -14) + pair(l('M31 -10L44 -19M35 0L49 2M33 10L41 16', gold, 3))
    case 'The Royal Ledger':
      return (
        p('M-49 -24Q-18 -33 0 -20Q20 -33 49 -24V29Q28 24 0 35Q-20 25 -49 29Z', wine, gold, 2) +
        pair(
          p('M0 -20Q-17 -35 -43 -29V22Q-23 17 0 28Z', cream, umber) +
            rep(5, (i) => at(0, i * 7, l('M-35 -19Q-26 -21 -9 -15', umber, 1.3))),
        ) +
        at(22, 17, d(0, 0, 12, scarlet, umber) + at(0, 16, crown, 0.43))
      )
    case 'Midwinter Feast':
      return (
        at(0, 18, e(0, 0, 58, 13, cream, gold, 3)) +
        at(-17, 4, loaf) +
        at(25, 11, bonbon, 0.94) +
        at(1, -26, bell, 0.52)
      )
    case 'The Snowmaker':
      return clockwork + at(21, -14, snowflake, 0.94)
    case 'Sleigh Run':
      return (
        at(38, 13, pine, 1.03) +
        at(-42, 15, pine, 0.55) +
        at(-4, 10, bellows, 1.25, -12) +
        l('M-53 34L-9 28M-61 25L-45 23', white)
      )
    case 'Tin Soldier Ambush':
    case 'Marching Orders':
      return k === 'Marching Orders'
        ? soldiers
        : pair(at(-39, 33, pine, 1.12)) + at(0, 0, soldier, 0.94)
    case 'The Lamplighter':
      return (
        l('M25 -14V40', ink, 6) +
        at(25, -20, lantern, 1.12) +
        at(-17, 8, coat('#49616c') + face + hood, 0.82) +
        l('M-6 19L18 -22', umber, 3) +
        d(18, -22, 3, white)
      )
    case 'Counterfeit Key':
      return (
        at(0, 0, keyShape, 1, -46) +
        at(
          13,
          1,
          d(0, 0, 22, '#baf4ff88', ink) +
            l('M16 16L33 33', umber, 8) +
            l('M-13 -9L-4 1L-11 8', scarlet, 3),
        )
      )
    case 'Cracked Music Box':
      return (
        p('M-32 -4L-42 -32H21L32 -4Z', wine, gold, 2) +
        p('M-35 -5H35V27H-35Z', umber, gold, 2) +
        at(0, 10, cog, 0.57) +
        l('M-25 -30L-10 -20L-22 -15L-14 -6', cream, 2) +
        at(38, -16, notes)
      )
    case 'The Baker’s Shortcut':
      return at(1, 14, cottage, 1.15) + at(-12, 24, loaf, 0.94, -10) + at(34, 6, pine, 0.8)
    case 'Howl Across the Valley':
      return (
        d(21, -14, 26, cream) +
        at(-35, 24, pine, 1.07) +
        at(
          -1,
          12,
          p('M-24 21L-15 -13L-20 -34L-4 -23L14 -37L19 -33L11 -14L0 -3L7 19Z', '#758ba5') +
            d(-5, -16, 2, ink),
        )
      )
    case 'The Toymaker’s Workshop':
      return (
        clockwork +
        at(21, -7, p('M-4 -11H4V31H-4Z', umber) + p('M-19 -23H14L24 -12H-19Z', '#a3bac5'), 1, 36)
      )
    case 'Cheese Rind Snares':
      return (
        e(0, 11, 48, 22, umber, cream, 3) +
        e(0, 11, 41, 16, ink, gold) +
        at(-3, 0, cheese, 1.74) +
        l('M39 22L55 32', gold, 3)
      )
    case 'Snowfall':
      return pair(at(-35, 25, pine, 0.95)) + at(0, 27, cottage) + at(0, -27, snowflake, 0.5)
    case 'Heat Wave':
      return (
        d(0, -8, 24, gold, cream) +
        rep(12, (i) => at(0, -8, l('M0 -29V-36', gold, 3), 1, i * 30)) +
        pair(at(-42, 28, pine, 0.74)) +
        l('M-44 23Q0 16 44 23M-25 30H19', cream, 3)
      )
    case 'Belligerent Blizzard':
      return (
        at(-35, 32, pine, 1.36, 18) +
        at(16, 23, pine, 0.86, 18) +
        rep(4, (i) =>
          at(i % 2 ? 13 : 0, i * 12 - 21, l('M-46 0Q-10 9 23 -3Q39 -9 34 1', white, 2.6)),
        )
      )
    case 'Winter Patrol':
      return (
        d(-32, -19, 19, cream) +
        at(-39, 29, cottage, 0.68) +
        at(45, 24, pine, 1.1) +
        at(-6, 13, soldier, 0.55) +
        at(20, 8, soldier, 0.73)
      )
    default:
      return at(0, 3, lantern, 1.7)
  }
}

const macaron = (f: string) =>
  e(0, -2, 14, 6, f, umber) + e(0, 2, 14, 6, f, umber) + l('M-13 0H13', cream, 3)
const stack = at(0, 15, macaron(pink)) + at(0, 2, macaron('#8ec88c')) + at(0, -11, macaron(gold))
function object(k: string) {
  switch (k) {
    case 'Palace Key':
      return at(0, 0, keyShape, 1, -39) + at(26, 2, spark) + at(-37, -12, spark, 0.66)
    case 'Tactical Taffy':
      return at(
        0,
        0,
        pair(
          p('M-18 -5L-40 -17L-37 -7L-42 -2L-37 4L-41 15L-17 6Z', gold, umber) +
            l('M-17 1L-36 -9M-17 0L-35 8', scarlet, 2),
        ) +
          p('M-25 -12Q0 -19 25 -12V12Q0 19 -25 12Z', pink, cream) +
          rep(4, (i) => at(-20 + i * 11, 0, l('M0 11L9 -11', scarlet, 6))) +
          at(0, 0, spark),
        1.2,
        -24,
      )
    case 'Peppermint Buckler':
      return (
        d(0, 0, 37, '#a1bec7', ink) +
        d(0, 0, 31, white, ink) +
        rep(8, (i) =>
          at(
            0,
            0,
            p('M0 0Q16 -10 1 -30L16 -25Q24 -11 0 0', scarlet, 'none') + d(0, -34, 1.8, cream),
            1,
            i * 45,
          ),
        )
      )
    case 'Midnight Mint':
      return (
        at(
          0,
          0,
          d(0, 0, 30, cream, gold) +
            rep(7, (i) =>
              at(0, 0, p('M0 0Q-18 -12 0 -28L17 -22Q-7 -12 0 0', teal, 'none'), 1, (i * 360) / 7),
            ) +
            d(0, 0, 14, ink, gold) +
            l('M0 -10V0L8 3', cream),
        ) +
        at(-38, -19, spark) +
        at(37, 18, spark)
      )
    case 'Krakatuk Nut':
      return at(
        0,
        7,
        p('M-23 -11Q-28 20 0 33Q28 16 23 -11Z', '#bd6a30', umber) +
          p('M-26 -5Q-27 -28 0 -23Q28 -23 26 -5Z', gold, umber) +
          l('M-18 0Q-15 14 -5 20', cream, 2.5) +
          l('M0 -22Q-2 -38 16 -43', umber, 5) +
          p('M0 -27L-27 -27L-18 -31L-33 -43L-15 -38L-14 -47Z', scarlet, umber),
        1,
        -22,
      )
    case 'Chocolate Bonbon':
      return at(-21, 9, bonbon, 1.25) + at(17, -10, bonbon, 1.1) + at(22, 20, bonbon)
    case 'Curing Candy Cane':
      return at(
        0,
        2,
        l('M-11 36V-23Q-10 -45 10 -37Q24 -34 16 -18', cream, 13) +
          rep(5, (i) => at(0, i * 12, l('M-17 -18L-5 -12', scarlet, 5))) +
          l('M-8 -38L-2 -29M12 -42L7 -31M13 -28L23 -26', scarlet, 5) +
          at(-10, 4, ribbon),
        1,
        22,
      )
    case 'Soothing Stollen':
      return at(0, 0, loaf, 1.6, -10)
    case 'Macaron Musket':
      return (
        at(
          0,
          0,
          p('M-54 -6L-14 -4L41 -6L40 2L-22 4L-53 13Z', umber) +
            l('M-14 -8H52', ink, 8) +
            l('M-14 -11H54', '#b9c8cb', 2.5) +
            l('M-21 -6L-26 -18L-18 -16M-20 5Q-15 17 -6 5M45 -11V-4', gold, 3),
          1,
          -27,
        ) + at(33, 18, stack, 0.88)
      )
    case 'Macaron Cannon':
      return (
        at(
          -12,
          -7,
          p('M-35 6L28 -19L34 -4L-25 23Z', '#4a635c', ink, 3) +
            l('M27 -20L33 -2M-20 1L-13 19', gold, 5) +
            l('M-40 32L4 12', umber, 8) +
            at(-11, 21, wheel, 1.36),
        ) + at(36, 12, stack, 1.08)
      )
    case 'Sugar Rush Stick':
      return (
        at(
          -9,
          -10,
          p('M-34 -8H30L25 -3L30 1L25 5L30 8H-34Z', scarlet, cream, 2) +
            rep(5, (i) => at(i * 10 - 29, 0, l('M0 7L5 -7', cream, 4))),
          1,
          28,
        ) +
        p('M-12 32L15 18L42 32Z', cream, gold) +
        at(14, 12, spark) +
        at(33, 16, spark, 0.66)
      )
    case 'Candy Cane Cuirass':
      return (
        p(
          'M-15 -36L-35 -27L-27 -9L-20 -8L-19 27L0 39L19 27L20 -8L27 -9L35 -27L15 -36Q0 -19 -15 -36Z',
          '#87a2b2',
          cream,
          2,
        ) +
        pair(
          l('M-23 -28L13 26', cream, 8) +
            rep(5, (i) => at(i * 7 - 23, i * 10 - 25, l('M-2 3L4 -2', scarlet, 5))),
        ) +
        at(0, 2, cheese, 0.64)
      )
    case 'Velvet Cake Vest':
      return (
        p(
          'M-14 -35L-32 -25L-24 -7V31L-6 37L0 29L6 37L24 31V-7L32 -25L14 -35L0 -12Z',
          wine,
          cream,
          2,
        ) +
        pair(
          p('M-16 -32L-21 -18L-12 -15L-16 -8L0 5Z', scarlet, umber) + l('M-19 18L-7 14', gold, 2.8),
        ) +
        rep(3, (i) => d(0, i * 8 + 8, 2, gold))
      )
    case 'Licorice Boots':
      return at(
        0,
        0,
        p('M-26 -37H7L4 4L21 16Q40 16 35 31H-25V15L-19 2Z', ink, cream) +
          l('M-26 -31H6M-24 27H33', umber, 5) +
          rep(4, (i) => at(0, i * 8 - 23, l('M-9 0L4 6M4 0L-9 6', gold, 1.7))),
      )
    case 'Trading Turtle-Dove':
      return (
        p(
          'M-7 4Q-41 6 -47 -28Q-20 -26 -5 -16Q1 -38 19 -40L13 -13Q35 -27 40 -8L49 -5L36 0Q21 23 -10 20L-36 32L-33 21L-46 19Z',
          white,
          ink,
        ) +
        d(30, -10, 2, ink) +
        l('M41 -6L49 19', '#60843a', 3) +
        e(48, 6, 6, 3, '#83983f') +
        e(42, 10, 5, 3, '#8eba67')
      )
    case 'Sugarglass Wings':
      return (
        pair(
          p('M0 18Q-4 -32 -49 -37Q-56 2 -18 9Q-46 9 -32 30Q-10 39 0 18Z', ice, cream, 2) +
            l('M-4 14Q-25 -19 -45 -33M-7 16L-31 23M-8 8L-39 -4', '#5698ad', 1.8) +
            at(-21, -12, spark),
        ) + at(0, 10, spark, 1.7)
      )
    default:
      return at(0, 0, icon(k), 1.84)
  }
}
export function illustration(k: string) {
  const unit = foes[k],
    item = items[k],
    night = weather[k] || events[k]
  const bg =
    unit?.family === 'Rat'
      ? wine
      : unit?.family === 'Doll'
        ? '#504175'
        : item
          ? '#18535a'
          : k === 'Heat Wave'
            ? '#ad4a31'
            : '#224965'
  const subject = unit ? portrait(k) : item ? object(k) : scenery(k)
  const frame =
    p(
      'M-63 -54H63Q64 -42 76 -42V42Q64 42 63 54H-63Q-64 42 -76 42V-42Q-64 -42 -63 -54Z',
      bg,
      gold,
      2,
    ) +
    p(
      'M-61 -49H61Q61 -38 71 -38V38Q61 38 61 49H-61Q-61 38 -71 38V-38Q-61 -38 -61 -49Z',
      'none',
      '#ffe0a580',
      0.9,
    )
  const ground = night
    ? p('M-70 25Q-37 12 2 22T70 16V37Q60 38 60 48H-60Q-60 38 -70 37Z', '#91bbc8', 'none')
    : ''
  return svg(
    frame +
      d(0, -2, 44, '#ffefb811') +
      ground +
      rep(21, (i) =>
        d(((i * 37) % 123) - 60, ((i * i * 17) % 80) - 40, (i % 3) * 0.5 + 0.45, '#fff7dc88'),
      ) +
      e(0, 39, 39, 5, '#10183142') +
      at(0, 1, subject, unit || k === 'Mouse Maid' ? 0.92 : 0.95) +
      pair(at(60, -31, spark, 0.68) + at(65, 30, spark, 0.47)),
    '-79 -57 158 114',
  ).replace('<svg', '<svg class="miniature"')
}
