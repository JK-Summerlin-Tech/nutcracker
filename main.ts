import './style.css'
import { illustration } from './illustrations.ts'
import { create, rules, type Game, type Unit } from './engine.ts'
import {
  colors,
  places,
  items,
  quests,
  guards,
  mint,
  extraEvents,
  enemyOrders,
  foes,
  events,
  weather,
  boots,
  cannon,
  musket,
  wings,
  sugar,
  taffy,
  dove,
  bonbon,
  cane,
  bread,
} from './data.ts'
import { svg, cover, pawn, heart, icon, clock, die, map, ending, scene } from './art.ts'

const root = document.querySelector('main')!
const slot = 'nutcracker.v1'
let s: Game
let saved = false
try {
  const raw = localStorage.getItem(slot)
  if (raw) {
    s = JSON.parse(raw)
    saved = !!s.heroes
  }
} catch {}
let chosen = [0, 1, 2],
  select = 0,
  menu = '',
  param = 0,
  sub = 0,
  zoom = false,
  saveError = false
const btn = (cmd: string, label: string, disabled = false, cls = '') =>
  `<button class="${cls}" data-cmd="${cmd}" ${disabled ? 'disabled' : ''}>${label}</button>`
const art = (name: string) => svg(icon(name))
const title = (top: string, text: string) => `<small>${top}</small><h2>${text}</h2>`
const name = (i: number) => 'Hero ' + (i + 1)
const actions = ['Move', 'Attack', 'Heal', 'Trade']
const signs = [
  'M4 20V10L11 3L18 10V20L11 13Z',
  'M3 21L10 14M4 11L13 20M8 12L17 3L21 3L21 7L12 16',
  'M9 3H15V9H21V15H15V21H9V15H3V9H9Z',
  'M3 7H21L16 2M21 17H3L8 22',
]
function setup() {
  const names = [
    'Ruby',
    'Spruce',
    'Violet',
    'Amber',
    'Sapphire',
    'Moss',
    'Rose',
    'Cocoa',
    'Slate',
    'Emerald',
    'Honey',
    'Plum',
  ]
  root.innerHTML = `<div class="welcome"><div class="scene">${cover().replace('<svg', '<svg preserveAspectRatio="none"')}</div><div class="brand">
 <small>✦　 A winter adventure 　✦</small><h1>Nutcracker</h1><em>The Marzipan Palace</em></div>
 <section class="sheet"><div class="orn">❄</div>${title('Three heroes • One iPad', 'Choose your colors')}
 <div class="pawns">${chosen.map((c, i) => btn('select:' + i, svg(pawn(colors[c])) + name(i), false, i === select ? 'selected' : '')).join('')}</div>
 <div class="swatches">${colors.map((c, i) => `<button aria-label="${names[i]}" title="${names[i]}" style="--color:${c}" data-cmd="color:${i}" ${chosen.includes(i) && chosen[select] !== i ? 'disabled' : ''}><span>${chosen[select] === i ? '✓' : ''}</span></button>`).join('')}</div>
 <p>Find the Krakatuk nut and the palace key. Bring both to the palace before the clock strikes twelve.</p>
 ${btn('start', 'Begin adventure　→', false, 'primary wide')}
 ${saved ? btn('resume', 'Return to game', false, 'wide plain') : ''}</section></div>`
}
function start() {
  s = create(
    crypto.getRandomValues(new Uint32Array(1))[0] & 0x7fffffff,
    chosen.map((i) => colors[i]),
  )
  rules(s).setup()
  zoom = false
  menu = ''
  save()
}
function save() {
  try {
    localStorage.setItem(slot, JSON.stringify(s))
    saved = true
    saveError = false
  } catch {
    saveError = true
  }
  render()
}
let lastRoll: number[] | undefined
const dice = (d = s.dice, type = s.rollType) =>
  `<div class="dice ${type} ${d === lastRoll ? '' : 'rolling'}">${d.length ? d.map(die).join('') : '<small>Dice tray</small>'}</div>`
function story(win: boolean) {
  const particles = Array.from(
    { length: 64 },
    (_, i) =>
      `<i style="left:${(i * 79) % 100}%;--n:${(i % 5) + 3}s;animation-delay:-${(i % 8) + 0.25}s;background:${i % 2 ? 'white' : colors[i % 12]}"></i>`,
  ).join('')
  return `<div class="ending ${win ? 'win' : 'loss'}">${win ? particles + '<div class="burst"></div><div class="burst right"></div>' : '<div class="flash"></div>'}
 <small>Round ${s.round} · ${s.melt}/12 melt</small><h1>${win ? 'Congratulations, you win!' : 'You lose'}</h1>${ending(win)}
 <h2>${win ? 'Princess Petunia is free.' : 'The clock struck twelve.'}</h2>${btn('finish', 'End game', false, 'primary')}</div>`
}
function render() {
  if (s.result) {
    root.innerHTML = story(s.result === 'win')
    return
  }
  const r = rules(s),
    p = r.h(),
    [n, m] = r.moveDice(),
    hint = r.blocked()
      ? 'Rat Phalanx blocks this space. Attack or use Wings.'
      : s.steps
        ? 'Tap a glowing neighbor.'
        : s.actions
          ? 'Roll to move or choose an action.'
          : 'Use a free item or end your turn.'
  const old = document.querySelector('.board')
  const scroll = [old?.scrollLeft || 0, old?.scrollTop || 0]
  root.innerHTML = `<div class="game">
 <header>${btn('options', '☰', false, 'round')}<strong>Nutcracker</strong>
 <button data-cmd="log" class="sky">${scene(s.sky)}<span>Round ${s.round}<b>${s.sky}</b></span></button>
 ${btn('quest', quests.map((k) => `<span class="${s.heroes.some((p) => p.hand.includes(k)) ? 'found' : 'missing'}">${art(k)}</span>`).join('') + 'Clues ' + s.clues, false, 'quest')}
 ${btn('quest', clock(s.melt) + '<b>' + s.melt + '/12</b>', false, 'clock')}${btn('help', '?', false, 'round')}</header>
 <div class="play"><div class="frame"><div class="board ${zoom ? 'zoom' : ''}">${map(s)}</div>
 ${btn('zoom', zoom ? '−' : '+', false, 'zoomBtn')}
 <div class="legend">${['frost', 'item', 'event', 'threat', 'named'].map((k) => btn('help', art(k) + k)).join('')}</div></div>
 <aside><small>${s.phase === 'Enemies' ? 'Enemy phase' : 'Hero ' + (s.active + 1) + ' · Your turn'}</small>
 <h2>${s.steps ? s.steps + ' steps left' : s.actions + ' action' + (s.actions === 1 ? '' : 's') + ' left'}</h2>
 <div class="dots">${[1, 2, 3].map((i) => `<i class="${i <= s.actions ? 'on' : ''}"></i>`).join('')}</div>
 <p>${s.flying ? 'Wings active. ' : ''}${hint}</p>
 <div class="actions">${actions.map((a, i) => btn(i === 0 && s.steps ? 'stop' : a.toLowerCase(), svg(`<path d="${signs[i]}" stroke="currentColor" fill="none" stroke-width="2" stroke-linejoin="round"/>`, '0 0 24 24') + (i === 0 ? (s.steps ? 'Stop' : 'Move ' + n + 'd6' + (m ? (m > 0 ? '+' : '') + m : '')) : a), (i !== 3 && !s.actions && !(i === 0 && s.steps)) || (i === 0 && r.blocked() && !s.steps), i === 0 ? 'primary' : '')).join('')}</div>
 <div class="tray">${dice()}${btn('log', saveError ? 'Save unavailable' : s.log[0] || 'View history', false, 'log')}</div>
 <small class="next">Next · ${s.active < 2 ? name(s.active + 1) : 'Enemies, then upkeep'}</small>
 ${btn('end', 'End turn　→', false, 'end wide')}</aside></div>
 <footer>${s.heroes.map((p, i) => btn('hand:' + i, svg(pawn(p.color)) + `<span><b>${name(i)} ${s.active === i ? '✦' : ''}</b><span class="hearts" style="color:${p.color}">${heart.repeat(p.hp)}</span></span><span class="count">${p.hand.length}/5　⌃</span>`, false, i === s.active ? 'active' : '')).join('')}</footer></div>`
  root.querySelector('.game')!.toggleAttribute('inert', !!menu || !!s.q.length)
  const board = document.querySelector('.board')!
  if (zoom) {
    board.scrollLeft = scroll[0]
    board.scrollTop = scroll[1]
  }
  const body = panel()
  if (body)
    root.insertAdjacentHTML(
      'beforeend',
      `<div class="veil"><section class="sheet dialog ${menu === 'hand' ? 'drawer' : ''}" role="dialog" aria-modal="true">${menu ? btn('close', '×', false, 'close') : ''}${body}</section></div>`,
    )
  lastRoll = s.dice
}
function panel() {
  const r = rules(s),
    p = r.h(),
    t = s.q[0],
    hand = p.hand
  const card = (k: string) =>
    `<div class="card">${illustration(k)}<div><b>${k}</b><p>${items[k]}</p></div></div>`
  const heroes = (option: (i: number) => string) => s.heroes.map((_, i) => option(i)).join('')
  const pickHero = (i: number) =>
    svg(pawn(s.heroes[i].color)) + name(i) + ' · ' + s.heroes[i].hp + ' HP'
  const enemy = (u: Unit, weapon = '', catalog = false) => {
    const f = foes[u.kind],
      d = r.dist(p.at, u.at)
    const special =
      u.kind === 'phalanx'
        ? 'Blocks passage until beaten. Wings let you pass.'
        : u.kind === 'queen'
          ? 'Adds 1 melt each enemy phase. Returns to the dungeon. Defeat her to clear every rat.'
          : f.thief
            ? 'Steals a quest item on a hit and runs to jail.'
            : u.kind === 'king'
              ? 'Hunts quest carriers.'
              : 'Pursues the nearest hero.'
    const once = f.unique
      ? '<small>Once per game' + (s.seen.includes(u.kind) ? ' · Appeared' : '') + '</small>'
      : ''
    const reward =
      (f.bonusClues ? ' Gain ' + (1 + f.bonusClues) + ' clues in total.' : '') +
      (f.meltOnDefeat ? ' Defeat to remove ' + -f.meltOnDefeat + ' melt.' : '')
    return (
      `<div class="card">${illustration(u.kind)}<div>${once}<b>${f.name} · ${u.hp} HP</b><p>${f.family} · ATK ${f.atk + (!catalog && ['Winter Patrol', 'Belligerent Blizzard'].includes(s.sky) ? 2 : 0)} · DEF ${f.def} · Range ${f.range ?? 1} · Speed ${f.speed} · Damage ${f.damage}<br>${special}${reward} ${u.loot.join(', ')}</p></div></div>` +
      (catalog
        ? ''
        : btn(
            'strike:' + u.id + ':' + (weapon ? hand.indexOf(weapon) : -1),
            'Attack · ' + d + ' spaces away',
            !s.actions || d > (weapon ? 4 : 1),
            'wide',
          ))
    )
  }
  if (t) {
    if (t.type === 'offer')
      return (
        (t.dice ? dice(t.dice, t.rollType) + '<p>' + t.text + '</p>' : '') +
        title('Item revealed', hand.length === 5 ? 'Hand full' : 'A discovery!') +
        card(t.item!) +
        btn('respond:take', 'Take item', hand.length === 5, 'primary wide') +
        btn('respond', 'Leave on board', false, 'plain wide')
      )
    if (t.type === 'hurt')
      return (
        title(name(t.hero!) + ' · ' + t.value + ' damage', 'Use protection?') +
        r
          .guardOptions(t)
          .map((k) => btn('respond:' + k, card(k), false, 'wide'))
          .join('') +
        btn('respond', 'Take damage', false, 'wide')
      )
    const event = t.type === 'event',
      label = t.title!,
      sky = !!weather[label],
      foe = Object.keys(foes).find((k) => label.startsWith(foes[k].name))
    return (
      `<div class="badge">${illustration(foe || label)}</div>` +
      title(
        event
          ? extraEvents[label]?.unique
            ? 'Event · Once per game'
            : 'Event'
          : sky
            ? 'Environment · Round ' + s.round
            : foe && foes[foe].unique
              ? 'Unique enemy'
              : s.phase === 'Enemies'
                ? 'Enemy phase'
                : 'Adventure',
        label,
      ) +
      (t.dice ? dice(t.dice, t.rollType) : '') +
      `<p>${event ? events[label] : t.text}</p>` +
      btn(
        'respond',
        event ? 'Resolve event' : sky ? 'Start round' : 'Continue',
        false,
        'primary wide',
      )
    )
  }
  switch (menu) {
    case 'options':
      return (
        title('Board ' + s.seed, 'Game menu') +
        `<p>${saveError ? 'Saving is unavailable. Keep this tab open.' : 'Saved automatically in this browser.'}</p>` +
        btn('close', 'Resume', false, 'primary wide') +
        btn('help', 'How to play', false, 'wide') +
        btn('guide', 'Card guide', false, 'wide') +
        btn('restart', 'New game', false, 'wide')
      )
    case 'guide':
      return (
        title('Card guide', 'Land of Sweets') +
        btn('eventList', Object.keys(events).length + ' events', false, 'wide') +
        btn('foeList', Object.keys(foes).length + ' enemies & orders', false, 'wide') +
        btn('itemList', Object.keys(items).length + ' items', false, 'wide') +
        btn('weatherList', '4 environments', false, 'wide')
      )
    case 'weatherList':
      return (
        title('Card guide', 'Environments') +
        btn('guide', 'Go back') +
        Object.entries(weather)
          .map(
            ([id, [v, text]]) =>
              '<div class="card">' +
              illustration(id) +
              '<div><b>' +
              id +
              '</b><p>+' +
              v +
              ' melt. ' +
              text +
              '</p></div></div>',
          )
          .join('')
      )
    case 'eventList':
      return (
        title('Card guide', 'Events') +
        btn('guide', 'Go back') +
        Object.entries(events)
          .map(
            ([id, text]) =>
              `<div class="card">${illustration(id)}<div>${extraEvents[id]?.unique ? '<small>Once per game' + (s.seen.includes('event:' + id) ? ' · Drawn' : '') + '</small>' : ''}<b>${id}</b><p>${text}</p></div></div>`,
          )
          .join('')
      )
    case 'foeList':
      return (
        title('Card guide', 'Enemy orders') +
        btn('guide', 'Go back') +
        [
          { name: 'Marching Orders', text: 'Activate up to three enemies immediately.' },
          ...Object.values(enemyOrders),
        ]
          .map(
            (x) =>
              '<div class="card">' +
              illustration(x.name) +
              '<div><b>' +
              x.name +
              '</b><p>' +
              x.text +
              '</p></div></div>',
          )
          .join('') +
        title('Base stats', 'Enemies') +
        Object.entries(foes)
          .map(([kind, f]) => enemy({ kind, id: 0, at: 0, hp: f.hp, loot: [] }, '', true))
          .join('')
      )
    case 'itemList':
      return (
        title('Card guide', 'Items') +
        btn('guide', 'Go back') +
        Object.keys(items).map(card).join('')
      )
    case 'restart':
      return (
        title('Start over', 'Replace this game?') +
        '<p>Your current game will be replaced when you begin the next adventure.</p>' +
        btn('setup', 'Choose new colors', false, 'wide')
      )
    case 'log':
      return (
        title('Round ' + s.round, s.sky) +
        '<p>' +
        weather[s.sky][1] +
        '</p>' +
        s.log.map((x) => '<div class="entry">' + x + '</div>').join('')
      )
    case 'quest':
      return (
        '<div class="bigclock">' +
        clock(s.melt) +
        '</div>' +
        title('Melt ' + s.melt + '/12 · Clues ' + s.clues, 'Save the princess') +
        quests
          .map((k) => {
            const i = s.heroes.findIndex((x) => x.hand.includes(k)),
              u = s.units.find((x) => x.loot.includes(k)),
              tok = s.tokens.find((x) => x.item === k)
            const at = i >= 0 ? s.heroes[i].at : (u?.at ?? tok?.at)
            return (
              card(k) +
              (at === undefined
                ? 'Unrevealed'
                : btn(
                    'locate:' + at,
                    (i >= 0 ? name(i) : u ? foes[u.kind].name : 'On the board') + ' · Locate',
                    false,
                    'wide',
                  ))
            )
          })
          .join('') +
        '<p>Beat enemies to gain clues. With room in hand, reveal an item and roll 3d6 + clues. Reach 18 for the nut, then clues reset to −3. Reach 18 again for the key.</p>'
      )
    case 'help':
      return (
        title('How to play', 'Return to the palace') +
        `<p>Find the nut and key, then bring both to the central gold space. Two heroes can share the job. Tap Clues for progress.</p>
 <p>Each hero gets three actions. Roll to move, then tap highlighted neighbors. Stop early or spend another action to attack or heal within one space. Doubles keep your next movement roll at 2d6.</p>
 ${['Frost turns back the clock by one. At 12 the game ends.', 'Reveal an item. Take it or leave it face up.', 'Resolve an event immediately.', 'Draw an enemy card.', 'Inspect a revealed item. Pick it up for free here.'].map((x, i) => '<div class="card">' + art(['frost', 'item', 'event', 'threat', 'named'][i]) + x + '</div>').join('')}
 <p>Tap a hero below for items. Trade on the same square. After Hero 3, enemies act, upkeep adds tokens and a new environment begins. Block attacks by getting in the way. At zero HP, go to jail with 2 HP. You keep your hand and unused actions.</p>` +
        btn('close', 'Got it', false, 'primary wide')
      )
    case 'hand': {
      const a = s.heroes[param].hand
      return (
        title(name(param) + ' · ' + (5 - a.length) + ' free slots', 'Inventory') +
        a
          .map(
            (k, j) =>
              card(k) +
              (param === s.active
                ? (guards.includes(k) || quests.includes(k) || k === boots
                    ? ''
                    : btn(
                        'item:' + j,
                        'Use',
                        (k === taffy && !s.steps) ||
                          (k === wings && s.flying) ||
                          (k === mint && !s.melt) ||
                          (k === sugar && s.actions === 3) ||
                          ([musket, cannon].includes(k) && !s.actions),
                        'primary',
                      )) + btn('drop:' + j, 'Drop')
                : ''),
          )
          .join('') +
        (a.length ? '' : '<p>Collect items by moving onto their tokens.</p>') +
        btn('trade', 'Trade', false, 'wide')
      )
    }
    case 'tile':
      return (
        title(
          r.dist(p.at, param) + ' steps away',
          param === 0 ? 'Marzipan Palace' : places[s.jails.indexOf(param)] || 'Space ' + param,
        ) +
        heroes((i) =>
          s.heroes[i].at === param ? btn('hand:' + i, pickHero(i), false, 'wide') : '',
        ) +
        s.tokens
          .filter((x) => x.at === param)
          .map((x) =>
            x.item
              ? card(x.item) +
                btn('take:' + x.id, 'Pick up', hand.length === 5 || param !== p.at, 'wide')
              : '<div class="card">' + svg(icon(x.kind, x.id)) + x.kind + '</div>',
          )
          .join('') +
        s.units
          .filter((x) => x.at === param)
          .map((x) => enemy(x))
          .join('') +
        btn('close', 'Back to board', false, 'wide')
      )
    case 'attack':
    case 'weapon':
      return (
        title(menu === 'attack' ? 'Range 1 · 3d6' : hand[param], 'Choose an enemy') +
        (s.steps ? '<p>Attacking ends your move.</p>' : '') +
        (s.units.length
          ? [...s.units]
              .sort((a, b) => r.dist(a.at, p.at) - r.dist(b.at, p.at))
              .map((u) => enemy(u, menu === 'weapon' ? hand[param] : ''))
              .join('')
          : '<p>No enemies on the board yet.</p>')
      )
    case 'heal':
    case 'medicine':
      return (
        title(menu === 'heal' ? 'One action · Ends movement' : hand[param], 'Heal a hero') +
        heroes((i) =>
          btn(
            (menu === 'heal' ? 'restore:' : 'medicineUse:') + i,
            pickHero(i),
            s.heroes[i].hp >= 3 ||
              ((menu === 'heal' || hand[param] !== cane) && r.dist(p.at, s.heroes[i].at) > 1),
            'wide',
          ),
        )
      )
    case 'trade':
    case 'send':
      return (
        title('Free action', menu === 'trade' ? 'Trade here' : 'Send an item') +
        heroes((i) =>
          i === s.active
            ? ''
            : btn(
                'partner:' + i + ':' + (menu === 'trade' ? -1 : param),
                pickHero(i),
                menu === 'trade' ? s.heroes[i].at !== p.at : s.heroes[i].hand.length >= 5,
                'wide',
              ),
        ) +
        '<p>Trade with a hero on your square or use a Turtle-Dove to send an item anywhere.</p>'
      )
    case 'partner': {
      const a = s.heroes[param].hand
      return (
        title(name(param), 'Choose an item') +
        hand
          .map((k, i) => (i === sub ? '' : btn('give:' + i, 'Give ' + k, a.length >= 5, 'wide')))
          .join('') +
        (sub < 0
          ? a
              .map((k, i) => btn('receive:' + i, 'Receive ' + k, hand.length >= 5, 'wide'))
              .join('') +
            (hand.length && a.length ? btn('swap', 'Swap two cards', false, 'primary wide') : '')
          : '')
      )
    }
    case 'swap':
      return (
        title('Give', 'Select your card') +
        hand.map((k, i) => btn('swapFor:' + i, k, false, 'wide')).join('')
      )
    case 'swapFor':
      return (
        title('Receive', 'Select their card') +
        s.heroes[param].hand.map((k, i) => btn('exchange:' + i, k, false, 'wide')).join('')
      )
    case 'end':
      return (
        title(s.actions + ' unused actions', 'End your turn?') +
        btn('pass', 'End turn', false, 'primary wide') +
        btn('close', 'Keep playing', false, 'wide')
      )
  }
  return ''
}
function command(cmd: string) {
  const [action, value, arg] = cmd.split(':'),
    a = Number(value),
    b = Number(arg)
  if (action === 'select') {
    select = a
    setup()
    return
  }
  if (action === 'color') {
    chosen[select] = a
    select = (select + 1) % 3
    setup()
    return
  }
  if (action === 'start') {
    start()
    return
  }
  if (action === 'finish') {
    try {
      localStorage.removeItem(slot)
    } catch {}
    saved = false
    setup()
    return
  }
  if (action === 'setup') {
    chosen = s.heroes.map((p) => colors.indexOf(p.color))
    select = 0
    setup()
    return
  }
  const r = rules(s),
    p = r.h(),
    hand = p.hand,
    other = s.heroes[param]?.hand
  const prev = menu
  menu = ''
  switch (action) {
    case 'respond':
      r.respond(value)
      break
    case 'move':
      r.move()
      break
    case 'stop':
      r.stop()
      break
    case 'end':
      if (s.actions || s.steps) menu = 'end'
      else r.end()
      break
    case 'pass':
      r.end()
      break
    case 'restore':
      r.heal(a)
      break
    case 'medicineUse':
      r.use(hand[param], a)
      break
    case 'strike':
      r.attack(a, hand[b])
      break
    case 'step':
      if (s.steps && !r.blocked() && s.tiles[p.at].links.includes(a)) r.step(a)
      else {
        menu = 'tile'
        param = a
      }
      break
    case 'item': {
      const k = hand[a]
      param = a
      if ([bonbon, cane, bread].includes(k)) menu = 'medicine'
      else if ([musket, cannon].includes(k)) menu = 'weapon'
      else if (k === dove) menu = 'send'
      else r.use(k)
      break
    }
    case 'drop':
      if (r.add('item', p.at, hand[a])) hand.splice(a, 1)
      else r.log('No space to drop an item here.')
      break
    case 'take': {
      const t = s.tokens.find((x) => x.id === a)
      if (t?.item && t.at === p.at && hand.length < 5) {
        hand.push(t.item)
        s.tokens = s.tokens.filter((x) => x !== t)
      }
      break
    }
    case 'give':
      if (sub >= 0) r.use(dove, param, hand[a])
      else other.push(hand.splice(a, 1)[0])
      break
    case 'receive':
      hand.push(other.splice(a, 1)[0])
      break
    case 'exchange':
      ;[hand[sub], other[a]] = [other[a], hand[sub]]
      break
    case 'swapFor':
      sub = a
      menu = action
      break
    case 'partner':
      param = a
      sub = b
      menu = action
      break
    case 'locate':
    case 'zoom': {
      zoom = action === 'locate' || !zoom
      render()
      const center = action === 'locate' ? a : p.at
      const space = document.querySelector('[data-tile="' + center + '"]')!
      space.scrollIntoView({ block: 'center', inline: 'center' })
      space.classList.add('focus')
      return
    }
    case 'close':
    case 'resume':
      break
    default:
      menu = action
      if (value) param = a
  }
  if (!s.q.length) r.victory()
  if (prev === 'options' && menu === 'restart') zoom = false
  save()
  if (zoom && !menu && !s.result && ['step', 'pass', 'end', 'respond'].includes(action)) {
    document
      .querySelector('[data-tile="' + r.h().at + '"]')
      ?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
}
root.addEventListener('click', (e) => {
  const el = e.target as Element
  const cmd = el.closest<HTMLElement>('[data-cmd]')?.dataset.cmd
  const tile = el.closest<SVGElement>('[data-tile]')?.dataset.tile
  if (cmd) command(cmd)
  else if (tile !== undefined && !menu && !s.q.length) command('step:' + tile)
  else if (el.classList.contains('veil') && menu) command('close')
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu) command('close')
})
if (saved) render()
else setup()
