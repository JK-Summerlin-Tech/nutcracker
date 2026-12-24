import { type Game } from './engine.ts'
import { foes, places, items, key, nut } from './data.ts'
const many = (n: number, fn: (i: number) => string) =>
  Array.from({ length: n }, (_, i) => fn(i)).join('')
export const svg = (body: string, box = '-24 -24 48 48') =>
  `<svg aria-hidden="true" viewBox="${box}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`
function g(x: number, y: number, s: number, inner: string, r = 0) {
  return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${inner}</g>`
}
const path = (d: string, f: string, c = 'none', w = 1.5) =>
  `<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
const dot = (x: number, y: number, r: number, f: string, c = 'none', w = 1.5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`
const ink = '#18364a',
  snow = '#fffdf2',
  gold = '#ffd379',
  red = '#bd3843',
  teal = '#16777b'
const star = path('M0 -6 Q1 -1 5 0 Q1 1 0 6 Q-1 1 -5 0 Q-1 -1 0 -6', snow)
const sparkle = many(
  6,
  (i) =>
    `<g class="spark" style="animation-delay:-${i * 0.26}s">${g(18 * Math.sin(i * 1.05), 18 * Math.cos(i * 1.05), 0.6, star)}</g>`,
)
export const pawn = (color: string) =>
  path('M-5 -3 Q-6 7 -14 12 L-14 17 Q0 21 14 17 L14 12 Q6 7 5 -3Z', color, snow, 2) +
  dot(0, -9, 9, color, snow, 2) +
  path('M-11 12 Q0 15 11 12 M-5 -10 Q-4 -14 0 -14', 'none', '#ffffffaa', 2)
export const heart = svg(
  path(
    'M0 18 L-18 0 L-18 -10 L-12 -16 L-5 -16 L0 -10 L6 -16 L13 -16 L19 -9 L18 0Z',
    'currentColor',
    snow,
  ) + path('M-18 0 L-9 -5 L0 18 L9 -5 L18 0 M-9 -5 L0 -10 L9 -5', '#ffffff44', '#ffffff66'),
)
const crown = path('M-12 -9L-15 -21L-6 -15L0 -23L7 -15L15 -21L12 -9Z', gold, '#884525')
const flake = many(6, (i) =>
  g(
    0,
    0,
    1,
    path('M0 0V-16M-4 -12L0 -8L4 -12', 'none', 'currentColor', 2) +
      dot(0, -16, 1.7, 'currentColor') +
      dot(-4, -12, 1.5, 'currentColor') +
      dot(4, -12, 1.5, 'currentColor'),
    60 * i,
  ),
)
const rat =
  dot(-12, -6, 7, '#bb9e97', ink) +
  dot(12, -6, 7, '#bb9e97', ink) +
  path('M-14 -3 Q0 -23 14 -3 L6 12 L0 17 L-6 12Z', '#acabb4', ink) +
  dot(-6, 1, 2, ink) +
  dot(6, 1, 2, ink) +
  dot(0, 11, 3, ink) +
  path('M4 9L19 6M4 11L18 13M-4 9L-19 6M-4 11L-18 13', 'none', ink, 1)
// A gumdrop has a rounded crown, flat base and a translucent edge of sugar.
function gumdrop(fill: string, rim: string, detailed: boolean) {
  return (
    path('M-14 6Q-13 -12 0 -12Q13 -12 14 6Q14 10 0 10Q-14 10 -14 6Z', fill, '#311d50', 1.8) +
    path('M-13 5Q0 9 13 5Q13 10 0 10Q-13 10 -13 5', rim) +
    path('M-9 -1Q-8 -7 -2 -8', 'none', '#fff6efbb', 2.4) +
    (detailed
      ? many(18, (i) =>
          dot(((i * 7) % 19) - 9, ((i * i * 5 + i) % 11) - 5, 0.52 + (i % 2) * 0.23, '#fff2e486'),
        )
      : '')
  )
}
export function gumdropGolem(detailed = true) {
  const purple = '#8b49be',
    shadow = '#57287d',
    violet = '#b774eb',
    sugar = '#ffe1ff',
    plum = '#331b4c'
  const mirror = (b: string) => b + '<g transform="scale(-1 1)">' + b + '</g>'
  const arms = mirror(
    path('M-20 4L-37 1Q-47 11 -47 28Q-50 42 -37 42Q-29 42 -28 36L-24 19Z', shadow, plum, 2) +
      path('M-46 23L-28 27L-30 34L-48 30Z', purple, plum) +
      path('M-46 23L-29 27', 'none', gold, 2.5),
  )
  const body =
    path('M-26 -1Q0 -13 26 -1L22 39Q0 49 -22 39Z', purple, plum, 2) +
    path('M-20 37Q-5 40 10 33L19 15L22 39Q0 49 -22 39Z', shadow) +
    mirror(path('M-9 6Q-22 14 -18 32', 'none', '#c489dc', 2))
  const shoulders = mirror(g(-33, 3, 1.22, gumdrop(violet, shadow, detailed), -14))
  const buttons = many(3, (i) =>
    g(
      0,
      10 + i * 12,
      0.5,
      gumdrop(['#ffae3a', '#46d8b6', '#ff667a'][i], ['#c85826', '#138685', '#bf314d'][i], false),
    ),
  )
  const head =
    g(0, -13, 1.49, gumdrop('#9f5bd0', shadow, detailed)) +
    mirror(
      dot(-8, -12, 3.8, plum) +
        dot(-8.7, -13, 1.25, snow) +
        path('M-14 -19L-5 -17', 'none', plum, 2.4),
    ) +
    path('M-4 -5Q0 -7 4 -5', 'none', plum, 1.8)
  const fez = g(
    6,
    -34,
    0.83,
    gumdrop('#ee3043', '#9f1630', detailed) +
      path('M0 -11Q20 -22 23 -1', 'none', gold, 2.5) +
      dot(0, -11, 2.5, gold) +
      path('M23 -4Q18 1 19 11L29 8Q27 -2 23 -4Z', gold, '#703843', 1) +
      dot(23, -3, 2.5, '#ffea8a'),
    19,
  )
  return (
    arms +
    body +
    shoulders +
    buttons +
    head +
    fez +
    (detailed ? g(-40, -5, 0.6, star) + g(37, 1, 0.5, star) + dot(-11, 15, 1, sugar) : '')
  )
}
function beast(k: string) {
  if (k === 'golem') return g(0, 0, 0.405, gumdropGolem(false))
  if (k === 'duke')
    return (
      rat +
      path('M-13 -8V-16L0 -13L13 -16V-8Z', '#873673', gold) +
      dot(7, 2, 5, 'none', gold) +
      path('M12 2L17 14', 'none', gold, 1)
    )
  if (k === 'archer')
    return (
      g(-3, 0, 0.75, rat) +
      path('M11 -16Q26 0 11 16Z', 'none', gold, 2) +
      path('M0 1H20L16 -2', 'none', snow, 2)
    )
  if (k === 'yeti')
    return (
      path(
        'M-18 11L-14 -10L-7 -16L-2 -12L6 -19L9 -12L16 -7L18 10L9 8L7 16L0 11L-9 18L-10 8Z',
        snow,
        '#7197ab',
      ) +
      dot(0, 0, 10, '#92dbeb') +
      dot(-5, -3, 2, ink) +
      dot(5, -3, 2, ink) +
      path('M-6 5Q0 1 6 5', 'none', ink, 2)
    )
  if (k === 'ballerina')
    return (
      path('M0 1L-9 16M0 1L12 14M-12 -13L0 -2L12 -13', 'none', snow, 3) +
      path('M-6 -5H6L4 1L15 9H-15L-4 1Z', '#ffacbd', gold) +
      dot(0, -17, 4, gold) +
      dot(0, -10, 5, '#ffddb2', ink)
    )
  if (k === 'maestro')
    return (
      dot(0, 1, 14, gold, ink) +
      dot(0, 1, 11, snow) +
      path('M0 -6V1L7 5M-14 -10H14M-7 -10V-18H7V-10', ink, ink, 2) +
      path('M-11 11L11 18V11L-11 18Z', red)
    )
  if (k === 'queen' || k === 'king')
    return (
      (k === 'queen'
        ? path('M-19 20Q-13 0 0 7Q12 0 20 20Z', '#ad3056', gold) +
          path('M16 18V-13', 'none', '#ddd', 2) +
          path('M11 -12L19 -19L21 -10Z', gold)
        : '') + g(0, -1, 0.82, rat + crown)
    )
  if (foes[k]?.family === 'Rat' || k === 'Mouse Maid')
    return (
      rat +
      path('M-18 -6L-9 -16L8 -17L18 -6Z', k === 'Mouse Maid' ? snow : teal, ink) +
      path('M4 -11Q8 -23 19 -19L15 -13Z', gold)
    )
  if (k === 'jaw')
    return (
      dot(0, 1, 16, snow, ink) +
      path('M-15 0L12 1L-7 12Z', ink) +
      path('M-12 1L-9 4L-6 1L-3 5L0 1', snow) +
      dot(6, -5, 3, ink) +
      dot(8, 9, 2, red) +
      dot(-8, -6, 2, teal) +
      path('M-13 -10Q2 -29 17 -11L4 -15L8 -11Z', red) +
      dot(17, -11, 3, snow)
    )
  if (k === 'gnome')
    return (
      path('M-14 -3L0 -22L10 -4Z', red, ink) +
      path('M-12 -3Q-10 15 0 19Q10 9 10 -3Z', snow, ink) +
      dot(-1, -3, 4, '#eda376') +
      path('M10 14L15 -9', 'none', '#8e5430', 3) +
      path('M13 -10L22 -10L20 -2L12 -5Z', '#d8e7ee', ink)
    )
  if (k === 'wolf' || k === 'bear')
    return (
      path(
        k === 'wolf'
          ? 'M-20 17L-13 -2L-12 -20L-4 -11L7 -9L12 -2L21 3L16 10L5 10L1 17Z'
          : 'M-22 14Q-16 -12 -6 -11Q-5 -20 1 -13L10 -11L14 -3L21 0L18 8L3 10L-1 15Z',
        k === 'bear' ? snow : '#b9c5da',
        ink,
      ) +
      dot(7, -4, 2, ink) +
      dot(19, 2, 2, ink)
    )
  return (
    dot(0, 1, 14, snow, ink) +
    path('M-15 -6V-18H15V-6Z M-12 0L-4 -3L-6 5ZM12 0L4 -3L6 5Z', ink) +
    path('M-9 8H9M-5 7V12M0 7V12M5 7V12', 'none', ink, 2) +
    dot(0, -12, 3, gold)
  )
}
export function icon(k: string, i = 0) {
  const a = ['#285798', '#863e71', '#007579'][i % 3],
    b = [gold, '#ffe99c', '#ffd799'][i % 3]
  let body = '',
    bg = a
  if (k === 'Midnight Mint') {
    bg = '#18214a'
    body =
      dot(0, 0, 15, snow, '#89fade') +
      many(6, (j) => g(0, 0, 1, path('M0 0Q6 -3 1 -15L8 -12Q11 -6 0 0', teal), j * 60)) +
      sparkle
  } else if (k === 'frost') {
    bg = ['#125289', '#26587d', '#475095'][i % 3]
    body =
      `<g style="color:${[snow, '#afffff', gold][i % 3]}">${flake}${g(0, 0, 0.47, flake, 30)}</g>` +
      sparkle
  } else if (k === 'threat') {
    bg = ['#feaa43', '#ffcb54', '#ff774c'][i % 3]
    body =
      path('M0 -19L18 14H-18Z', red, ink, 2) + path('M0 -7V3', 'none', ink, 4) + dot(0, 9, 2, ink)
  } else if (k === 'event')
    body =
      path('M-16 3Q-2 2 7 -14L17 0Q2 -2 -4 9Q-11 17 -14 7L-7 5Q-9 9 -5 5Z', b, '#9f561e') +
      path('M-4 2L-2 10L-5 15H2L-2 10M6 -12L16 2', 'none', snow, 2)
  else if (k === 'named') {
    bg = '#ffcd75'
    body = dot(-4, -4, 9, '#c6f8ff', ink, 3) + path('M3 3L13 14', 'none', ink, 5)
  } else if (k === 'item')
    body =
      [
        path('M-4 -8L-9 -15H9L4 -8Q24 15 0 16Q-24 15 -4 -8Z', b),
        path('M-15 13V-5Q-15 -18 0 -15Q15 -18 15 -5V13Z', b) + path('M-15 -3H15', 'none', a, 3),
        path('M-14 -8H14V14H-14ZM0 -7Q-18 -23 -10 -11ZM0 -7Q18 -23 10 -11Z', b, snow) +
          path('M0 -8V14M-14 0H14', 'none', red, 3),
      ][i % 3] +
      (i % 3 !== 2
        ? `<text y="10" text-anchor="middle" font-size="19" fill="${a}" font-weight="900">?</text>`
        : '')
  else if (k === key)
    body =
      g(
        0,
        0,
        1,
        path('M0 -5V17H8V12H4', 'none', gold, 4) +
          g(0, -9, 0.56, `<g style="color:#ffdf87">${flake}</g>`) +
          dot(0, -9, 4, '#afffff', gold) +
          path('M-10 -4L9 3L10 -4L-9 3Z', red),
        -36,
      ) + sparkle
  else if (k === nut)
    body =
      path('M-11 -5Q-14 9 0 18Q13 12 11 -5Z', '#cc7431', gold) +
      path('M-13 -3Q-9 -17 11 -7L13 -2Z', gold) +
      path('M0 -9L-14 -17L-3 -15L3 -22L4 -13L15 -15Z', red)
  else if (foes[k] || k === 'Mouse Maid') {
    body = beast(k)
    bg = foes[k]?.family === 'Rat' ? '#b64242' : foes[k]?.family === 'Frost' ? '#397c96' : '#765090'
  } else if (k === 'Macaron Cannon')
    body =
      path('M-15 8L10 -15L16 -8L-7 10Z', ink, gold, 2) +
      dot(-7, 6, 9, '#924d32', gold, 2) +
      dot(-7, 6, 3, ink) +
      many(3, (j) => dot(11, 12 - j * 6, 4, ['#f5b9af', '#a6eaae', '#fab86f'][j], snow))
  else if (k === 'Sugar Rush Stick')
    body = path('M-15 -12L-9 -16L6 -3L0 2Z', red, snow) + path('M-12 12L4 4L15 12Z', snow) + sparkle
  else if (k === 'Curing Candy Cane')
    body =
      path('M-7 15L0 -10Q7 -20 13 -6', 'none', snow, 7) +
      path('M-9 11L-4 13M-7 4L-2 6M-5 -3L0 -1M-3 -10L2 -8M6 -15V-10M9 -7L15 -10', 'none', red, 3)
  else if (k === 'Soothing Stollen')
    body =
      path('M-16 7V-5Q-9 -20 14 -6V7L5 14Z', '#a26339', snow, 3) +
      dot(-6, 2, 2, ink) +
      dot(2, 5, 2, ink) +
      dot(8, 0, 2, ink)
  else if (k.includes('Macaron'))
    body =
      path('M-15 13L10 -12', 'none', '#d5bf91', 7) +
      many(3, (j) => dot(9, 12 - j * 7, 5, ['#f5b9af', '#a6eaae', '#fab86f'][j], snow))
  else if (k === 'Peppermint Buckler')
    body =
      dot(0, 0, 17, snow, '#b1c6d9', 3) +
      many(7, (j) => g(0, 0, 1, path('M0 0Q7 -5 0 -16L7 -14Q10 -5 0 0', red), (j * 360) / 7))
  else if (k === 'Velvet Cake Vest')
    body =
      path('M-13 -15L-5 -17L0 -7L6 -17L13 -15L16 1L11 3V15H-11V3L-16 1Z', '#903f3b', '#ebb879', 2) +
      path('M0 -7V14M-10 8L-4 6M4 6L10 8', 'none', gold)
  else if (k.includes('Cuirass'))
    body =
      path('M-13 -13L0 -9L13 -13V5L0 16L-13 5Z', red, snow, 2) +
      path('M-10 -3L9 4M-7 6L4 10', 'none', snow, 3)
  else if (k.includes('Wings') || k.includes('Dove'))
    body = path('M0 13Q-23 8 -17 -14Q-6 -12 0 0Q5 -16 18 -14Q19 8 0 13', snow) + sparkle
  else if (k.includes('Boots'))
    body =
      path('M-11 -16H2V3Q15 5 15 13H-10Z', ink, gold) +
      path('M-8 -12L0 -8L-8 -4L0 1', 'none', red, 2)
  else if (items[k])
    body =
      path('M0 0L-15 -13L-16 -1L15 14L16 3Z', gold) +
      dot(0, 0, 9, red, snow) +
      path('M-6 6L6 -6', 'none', snow, 3)
  else body = star
  return dot(0, 0, 22, bg, snow, 2) + body
}

const pine =
  path('M-3 0V-16H3V0Z', '#815033') +
  path(
    'M0 -59L-12 -34L-7 -36L-17 -20L-10 -22L-21 -5Q0 3 21 -5L10 -22L17 -20L7 -36L12 -34Z',
    '#24606a',
  ) +
  path(
    'M0 -61L-11 -37L-2 -42L8 -36L5 -42L11 -39Z M-6 -32L-15 -21L-4 -25L4 -21L13 -24L5 -25L0 -29Z M-13 -17L-20 -6L-7 -11L7 -6L18 -8L10 -10L1 -14Z',
    snow,
  )
const house =
  path('M-24 0V-29H21V0Z', '#dd9661', ink) +
  path('M4 0V-30L21 -47L36 -28V0Z', '#fecb83', ink) +
  path('M-29 -27L-15 -47H21L4 -27Z', '#a54839', ink) +
  path('M-12 -42V-58H-5V-42Z', '#ae664b', ink) +
  path('M-30 -28L-16 -49H22L38 -28L22 -43L5 -24L6 -30Z', snow, ink) +
  path('M15 0V-16Q21 -24 27 -16V0M-17 -20H-5V-8H-17Z', gold, ink) +
  path('M-11 -20V-8M-17 -14H-5', 'none', ink) +
  dot(-7, -65, 4, '#ffffffaa') +
  dot(-2, -73, 6, '#ffffff88')
const mill =
  path('M-21 0L-12 -62H12L21 0Z', '#e3bc89', ink) +
  path('M-17 -55Q0 -97 17 -55Z', red, ink) +
  many(4, (i) =>
    g(
      0,
      -57,
      1,
      path('M0 0V-50H9V-14H0Z', '#f8f3dc', '#6f462c', 2) +
        path('M0 -44H9M0 -36H9M0 -28H9M0 -20H9', 'none', ink, 1),
      i * 90 + 35,
    ),
  ) +
  dot(0, -57, 5, gold, ink)
export const palace = many(5, (i) => {
  const ht = [55, 79, 107, 79, 55][i],
    f = [teal, red, '#d19533', red, teal][i]
  return g(
    (i - 2) * 29,
    0,
    1,
    path(`M-15 0V-${ht}H15V0Z`, '#ffc97a', '#a75b38', 2) +
      g(
        0,
        -ht,
        1,
        path('M-16 0Q-26 -14 -9 -26L0 -41L9 -26Q26 -14 16 0Z', f, '#8c4d32', 2) +
          path('M-13 -2Q-19 -12 0 -36L-6 -9Z', '#ffffff88') +
          dot(0, -41, 3, gold) +
          path('M-18 -2H18V4H-18Z', snow) +
          path('M-5 26V15Q0 4 5 15V26Z', ink, gold),
      ),
  )
}).concat(
  path('M-49 0V-33H-19L0 -51L19 -33H49V0Z', '#f69c51', '#954432', 2),
  path('M-13 0V-20Q0 -40 13 -20V0Z', ink, gold, 3),
  dot(0, -15, 3, gold),
)
const ground = `<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#78b1c4"/><stop offset=".5" stop-color="#d4ebeb"/><stop offset="1" stop-color="#98c9d6"/></linearGradient><pattern id="snow" width="103" height="98" patternUnits="userSpaceOnUse">${many(12, (i) => dot((i * i * 37) % 103, (i * 73) % 97, (i % 3) + 0.5, '#ffffff88'))}</pattern></defs>`
const hills =
  path('M0 167Q160 58 360 120T740 97T1200 104V780H0Z', '#cce7ec') +
  path('M0 299Q220 119 501 231T1160 184V740H0Z', '#e7f4f3') +
  path('M0 560Q230 427 540 558T1160 474V740H0Z', '#b9dbe4')
export function village() {
  return (
    ground +
    '<rect width="1160" height="740" fill="url(#sky)"/>' +
    hills +
    path('M-20 340Q365 467 593 338T1190 360', 'none', '#ffffffaa', 52) +
    path('M-20 340Q365 467 593 338T1190 360', 'none', '#84c3d6', 41) +
    many(52, (i) => g((i * 107) % 1160, 64 + ((i * 17) % 56), 0.44 + (i % 5) * 0.1, pine)) +
    many(28, (i) => g((i * 109) % 1160, 320 + ((i * 87) % 362), 0.54 + (i % 6) * 0.11, pine)) +
    many(14, (i) => g(i * 23, 510 + ((i * 59) % 64), 0.75 + (i % 5) * 0.13, pine)) +
    many(12, (i) => g(884 + i * 26, 451 + ((i * 29) % 55), 0.76 + (i % 4) * 0.12, pine)) +
    g(186, 315, 1.1, mill) +
    g(104, 312, 1, house) +
    g(254, 336, 0.83, house) +
    g(890, 315, 1, house) +
    g(957, 322, 1.25, house) +
    g(1016, 322, 0.78, house) +
    g(
      254,
      427,
      1,
      path('M-62 0Q0 -82 62 0H37Q0 -47 -37 0Z', '#bc8464', ink) +
        path('M-62 0Q0 -82 62 0', 'none', snow, 7) +
        many(6, (j) => path(`M${j * 10 - 30} -30l3 21l4 -21Z`, '#d1fcff')),
    ) +
    '<rect width="1160" height="740" fill="url(#snow)"/>'
  )
}
const cheese =
  path('M-32 0L-24 -72H24L32 0Z', '#ffbb43', ink, 2) +
  path('M-32 -62V-85H-18V-74H-8V-85H8V-74H18V-85H32V-62Z', gold, ink) +
  dot(-13, -49, 6, '#b4742d') +
  dot(12, -32, 6, '#b4742d') +
  path('M-10 0V-18Q0 -39 10 -18V0Z', ink)
const forest =
  g(0, 0, 1.5, pine) +
  g(-29, 0, 0.9, pine) +
  g(27, 0, 1, pine) +
  dot(-6, -10, 3, '#ff2e26') +
  dot(6, -10, 3, '#ff2e26')
const desert =
  path('M-85 4Q-30 -36 0 -15T88 4Z', '#e9b773') +
  many(3, (i) =>
    g(
      32 * i - 35,
      -10,
      1,
      dot(0, -35, 7, '#d19d66', ink) + path('M0 0V-28M-14 -31L0 -19L15 -24', 'none', '#965332', 5),
      i * 20 - 18,
    ),
  )
function tag(name: string) {
  return `<rect x="-86" y="-12" width="172" height="26" rx="13" fill="#17394b" stroke="#ffe0a4"/><text text-anchor="middle" y="6" fill="#fff4ca" font-size="16" font-family="Georgia">${name}</text>`
}
export function map(s: Game) {
  const xy = (i: number) => [60 + 40 * s.tiles[i].x, 46 + 36 * s.tiles[i].y]
  const pos = (i: number, art: string, size = 1) => g(xy(i)[0], xy(i)[1], size, art)
  const p = s.heroes[s.active]
  const roads = s.tiles
    .map((t, i) =>
      t.links
        .filter((j) => i < j)
        .map((j) => 'M' + xy(i).join(' ') + 'L' + xy(j).join(' '))
        .join(''),
    )
    .join('')
  return svg(
    village() +
      path(roads, 'none', '#9db5ba', 26) +
      path(roads, 'none', '#faf4db', 21) +
      path(roads, 'none', '#d9bd96', 3) +
      g(580, 91, 0.55, palace) +
      g(580, 90, 0.9, tag('Marzipan Palace')) +
      pos(0, path('M-53 -51H53V51H-53Z', '#f1b59466', '#bc8662', 2)) +
      s.jails
        .map((j, i) =>
          g(
            Math.min(
              1060,
              Math.max(100, xy(j)[0] + (xy(j)[1] > 500 ? (xy(j)[0] > 580 ? 95 : -95) : 0)),
            ),
            xy(j)[1] - 34,
            1,
            (i === 2 ? path('M-86 1Q-62 -42 0 -36T86 0Z', '#f6d088') : '') +
              [forest, cheese, desert][i] +
              g(0, -4, 1, tag(places[i])),
          ),
        )
        .join('') +
      s.tiles
        .map((t, i) => {
          const near =
            s.steps &&
            (s.flying || !s.units.some((u) => u.kind === 'phalanx' && u.at === p.at)) &&
            s.tiles[p.at].links.includes(i)
          const heroes = s.heroes
            .map((x, id) => ({ ...x, id }))
            .filter((x) => x.at === i)
            .sort((a, b) => Number(a.id === s.active) - Number(b.id === s.active))
          const tokens = s.tokens.filter((x) => x.at === i)
          const enemies = s.units.filter((x) => x.at === i)
          const pieces = [
            ...tokens.map((t) => icon(t.item ? 'named' : t.kind, t.id)),
            ...enemies.map((u) => icon(u.kind)),
            ...heroes.map((x) => pawn(x.color)),
          ]
          const n = pieces.length
          return `<g data-tile="${i}" role="button" aria-label="Space ${i}" style="cursor:pointer">${pos(
            i,
            dot(0, 2, 16, '#7998a5') +
              dot(
                0,
                0,
                16,
                i === 0 ? gold : '#fff9e7',
                near ? '#ed7728' : i === p.at ? '#c64e33' : '#93866c',
                near ? 4 : 1.5,
              ) +
              (near ? dot(0, 0, 20, 'none', '#ff8c34', 3) : '') +
              (i === p.at ? dot(0, 0, 21, 'none', '#b73726', 3) : '') +
              (i === 0 ? g(0, 0, 0.17, palace) : dot(0, 0, 3, near ? '#e47619' : '#d9c3a0')) +
              pieces
                .map((x, j) =>
                  g(
                    (j - (n - 1) / 2) * Math.min(15, 30 / n),
                    n === 1 ? 0 : j % 2 ? 6 : -6,
                    n === 1 ? 0.89 : n === 2 ? 0.68 : 0.59,
                    x,
                  ),
                )
                .join('') +
              (i === p.at ? g(0, -22, 1, path('M-8 -7H8L0 2Z', red, snow)) : '') +
              dot(0, 0, 18, 'transparent'),
          )}</g>`
        })
        .join(''),
    '0 0 1160 740',
  )
}
export function clock(v: number) {
  return svg(
    path('M-17 -10L-36 -27L-11 -21L0 -26L11 -21L36 -27L17 -10Z', '#985734', gold) +
      dot(0, 2, 23, '#955635', gold, 2) +
      `<circle cx="0" cy="2" r="21" pathLength="12" stroke-dasharray="${v} 12" transform="rotate(-90 0 2)" stroke="#ff7864" stroke-width="3" fill="none"/>` +
      dot(0, 2, 19, '#fff2c9') +
      many(
        12,
        (i) =>
          `<text x="${14.8 * Math.sin((i * Math.PI) / 6)}" y="${3.85 - 14.8 * Math.cos((i * Math.PI) / 6)}" font-family="Georgia" font-size="5.4" font-weight="bold" text-anchor="middle" fill="${ink}">${i || 12}</text>`,
      ) +
      g(0, 2, 1, path('M0 4V-11', 'none', red, 2.8), v * 30) +
      dot(0, 2, 2, ink) +
      path('M-10 -30L0 -25L10 -30L7 -21L0 -17L-7 -21Z', '#975539', gold) +
      dot(-4, -24, 2, gold) +
      dot(4, -24, 2, gold),
    '-38 -32 76 60',
  )
}
export function die(n: number) {
  const pts = [
    [0, 0],
    [-10, -10],
    [10, 10],
    [-10, 10],
    [10, -10],
    [-10, 0],
    [10, 0],
  ]
  return svg(
    '<rect x="-22" y="-22" width="44" height="44" rx="9" fill="currentColor" stroke="#fff3cd" stroke-width="2"/>' +
      pts
        .map(([x, y], i) =>
          i === 0
            ? n % 2
              ? dot(x, y, 3.7, snow)
              : ''
            : i <= n - (n % 2)
              ? dot(x, y, 3.7, snow)
              : '',
        )
        .join(''),
  )
}
export function ending(win: boolean) {
  const princess =
    path('M-50 45L-14 -12H14L50 45Z', '#dd668b', gold) +
    dot(0, -24, 22, '#f9bf8d', '#873e25', 5) +
    dot(-7, -25, 2, ink) +
    dot(7, -25, 2, ink) +
    path('M-7 -16Q0 -9 7 -16', 'none', red, 2) +
    g(0, -33, 1.3, crown)
  return svg(
    win
      ? g(0, 65, 1.15, palace) + g(0, 52, 0.97, princess)
      : g(0, 5, 3.7, rat + crown + path('M-7 14Q0 32 7 14Z', ink)),
    '-130 -105 260 210',
  )
}

export function cover() {
  const trees = (n: number, y: number, size: number) =>
    many(n, (i) => g((i * 193) % 1280, y + 40 * Math.cos(i / 2), size * (0.6 + (i % 7) / 10), pine))
  const mountains = many(13, (i) =>
    g(
      i * 110,
      548,
      1 + Math.cos(i) * 0.32,
      path('M-180 0L0 -180L180 0Z', '#44718a') +
        path('M-67 -113L0 -180L64 -116L21 -136L19 -119L-13 -144Z', '#8eb1bd'),
    ),
  )
  return svg(
    `<defs>
 <linearGradient id="night" x2="0" y2="1"><stop stop-color="#061a2e"/><stop offset=".47" stop-color="#194661"/><stop offset=".76" stop-color="#8abccd"/><stop offset="1" stop-color="#2e6f7c"/></linearGradient>
 <radialGradient id="halo"><stop stop-color="#ffe9ab" stop-opacity=".48"/><stop offset="1" stop-color="#ffde91" stop-opacity="0"/></radialGradient></defs>
 <rect width="1280" height="800" fill="url(#night)"/>` +
      dot(384, 455, 304, 'url(#halo)') +
      dot(384, 455, 137, '#ffeac0') +
      many(150, (i) =>
        dot((i * 151) % 1280, (i * i * 59) % 520, (i % 3) * 0.55 + 0.5, '#fff5ca96'),
      ) +
      many(26, (i) => g((i * 227) % 1280, (i * i * 61 + 49) % 445, 0.45 + (i % 5) * 0.2, star)) +
      mountains +
      trees(68, 560, 1.3) +
      path('M0 564Q300 478 754 552T1280 460V800H0Z', '#91b8c9') +
      trees(47, 626, 1.8) +
      g(384, 592, 1.83, palace) +
      path('M0 653Q390 510 776 652T1280 576V800H0Z', '#e2f2f4') +
      g(177, 606, 1.34, house) +
      g(240, 612, 1.02, house) +
      g(563, 607, 1.34, mill) +
      g(619, 632, 1.15, house) +
      path('M384 582Q260 635 413 673T294 810H539Q623 705 453 659T399 582Z', '#aad1dd') +
      path('M0 586Q121 591 335 800H0ZM1280 532Q796 585 519 800H1280Z', '#72a4b9') +
      many(13, (i) => g(i * 23 - 15, 660 + i * 13, 3 + 0.9 * Math.cos(i), pine)) +
      many(13, (i) => g(771 - i * 17, 662 + i * 14, 2 + 0.9 * Math.cos(i), pine)) +
      g(40, 806, 6, pine) +
      g(737, 825, 4.4, pine) +
      many(90, (i) => dot((i * 317) % 1280, (i * i * 57) % 800, (i % 4) * 0.7 + 0.8, '#ffffff9c')),
    '0 0 1280 800',
  )
}
export function scene(k: string) {
  const sun = k === 'Heat Wave'
  return svg(
    dot(0, 0, 23, sun ? '#fdad65' : '#5691b9') +
      dot(6, -8, 8, sun ? '#ffec79' : '#f3fcff') +
      path('M-21 8Q-5 3 21 8Q0 36 -21 8', snow) +
      g(-7, 9, 0.37, pine) +
      g(7, 12, 0.25, pine) +
      (sun ? '' : sparkle),
  )
}
