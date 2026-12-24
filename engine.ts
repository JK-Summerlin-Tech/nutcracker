import { board, distances } from './board.ts'
import {
  foes,
  enemyDeck,
  enemyOrders,
  extraEvents,
  mint,
  events,
  weather,
  quests,
  guards,
  itemDeck,
  places,
  boots,
  wings,
  dove,
  armor,
  buckler,
  vest,
  cane,
  bread,
  bonbon,
  musket,
  cannon,
  sugar,
  taffy,
} from './data.ts'
export type Token = { id: number; kind: string; at: number; item?: string }
export type Unit = { id: number; kind: string; at: number; hp: number; loot: string[] }
type Hero = { color: string; hp: number; at: number; hand: string[] }
export type Task = {
  type: string
  id?: number
  hero?: number
  item?: string
  value?: number
  title?: string
  text?: string
  at?: number
  dice?: number[]
  rollType?: string
}
export const caps: Record<string, number> = { frost: 5, item: 50, event: 10, threat: 12 }
export function create(seed: number, colors: string[]) {
  const { tiles, jails } = board(seed)
  const s = {
    tiles,
    jails,
    seed,
    random: seed,
    uid: 0,
    round: 0,
    active: 0,
    actions: 3,
    steps: 0,
    agility: 0,
    flying: false,
    heroes: colors.map((color) => ({ color, hp: 3, at: 0, hand: [] }) as Hero),
    units: [] as Unit[],
    tokens: [] as Token[],
    seen: [] as string[],
    q: [] as Task[],
    decks: {} as Record<string, string[]>,
    stage: 0,
    clues: 0,
    melt: 0,
    sky: '',
    result: '',
    log: [] as string[],
    dice: [] as number[],
    rollType: '',
    phase: 'Heroes',
  }
  return s
}
export type Game = ReturnType<typeof create>
export function rules(s: Game) {
  const h = () => s.heroes[s.active]
  function rand(n: number) {
    s.random = (Math.imul(s.random, 1664525) + 1013904223) >>> 0
    return Math.floor((s.random / 4294967296) * n)
  }
  function pick<T>(a: T[]) {
    return a[rand(a.length)]
  }
  function draw(name: string, deck: string[]) {
    // A draw may resume a saved deck or refill it. Retire unique cards in both cases.
    const eligible = (id: string) =>
      name === 'event' ? !s.seen.includes('event:' + id) : name !== 'enemy' || !s.seen.includes(id)
    s.decks[name] = (s.decks[name] ?? []).filter(eligible)
    if (!s.decks[name].length) s.decks[name] = deck.filter(eligible)
    const a = s.decks[name]
    const id = a.splice(rand(a.length), 1)[0]
    if (name === 'event' && extraEvents[id]?.unique) s.seen.push('event:' + id)
    return id
  }
  function log(t: string) {
    s.log.unshift(t)
    s.log.length = Math.min(s.log.length, 30)
  }
  function note(title: string, text: string) {
    log(title + ' · ' + text)
    s.q.unshift({ type: 'note', title, text })
  }
  function roll(type: string, n = 3, mod = 0) {
    s.rollType = type
    s.dice = Array.from({ length: n }, () => rand(6) + 1)
    const total = s.dice.reduce((a, b) => a + b, mod)
    log(
      type +
        ' · ' +
        s.dice.join(' + ') +
        (mod ? ' (' + (mod > 0 ? '+' : '') + mod + ')' : '') +
        ' = ' +
        total,
    )
    return total
  }
  const dist = (a: number, b: number) => distances(s.tiles, a)[b]
  function victory() {
    if (!s.result && quests.every((k) => s.heroes.some((p) => p.at === 0 && p.hand.includes(k))))
      s.result = 'win'
  }
  function melt(v: number) {
    s.melt = Math.min(12, Math.max(0, s.melt + v))
    if (s.melt === 12) s.result = 'loss'
  }
  function add(kind: string, at?: number, item?: string, outer = false) {
    if (s.tokens.filter((t) => t.kind === kind).length >= caps[kind]) return false
    const legal = (i: number) => s.tokens.filter((t) => t.at === i).length < 3
    if (at === undefined)
      at = pick(
        s.tiles
          .map((_, i) => i)
          .filter((i) => legal(i) && !occupied(i) && (!outer || i >= s.tiles.length - 24)),
      )
    if (at === undefined || !legal(at)) return false
    s.tokens.push({ kind, at, item, id: ++s.uid })
    return true
  }
  const occupied = (i: number) =>
    s.heroes.some((p) => p.at === i) || s.units.some((u) => u.at === i)
  function setup() {
    for (let i = 0; i < 2; i++) {
      add('item', undefined, undefined, true)
      add('event', undefined, undefined, true)
      add('threat')
    }
    startRound()
  }
  function startRound() {
    s.round++
    s.active = 0
    s.phase = 'Heroes'
    reset()
    s.sky = draw('sky', Object.keys(weather))
    const [v, t] = weather[s.sky]
    melt(v)
    note(s.sky, t + ' Melt +' + v + '.')
  }
  function reset() {
    s.steps = 0
    s.actions = 3
    s.agility = 0
    s.flying = false
  }
  function stop() {
    s.steps = 0
    s.flying = false
  }
  function end() {
    stop()
    if (s.active < 2) {
      s.active++
      reset()
      log('Hero ' + (s.active + 1) + ' takes the lead.')
      return
    }
    s.phase = 'Enemies'
    s.q.push({ type: 'enemyCard' }, { type: 'enemyPhase' }, { type: 'upkeep' })
    pump()
  }
  function jail(i: number, j: number) {
    const p = s.heroes[i]
    p.at = s.jails[j]
    if (p.hp <= 0) p.hp = 2
    if (i === s.active) stop()
    note(
      'Hero ' + (i + 1) + ' • ' + places[j],
      'Movement ends. Items and unused actions are kept. ' + p.hp + ' HP.',
    )
  }
  function hurt(i: number, v: number, j: number) {
    s.q.unshift({ type: 'hurt', hero: i, value: v, id: j })
  }
  function guardOptions(t: Task) {
    const p = s.heroes[t.hero!]
    return guards.filter((k) => p.hand.includes(k) && (k !== armor || p.hp <= t.value!))
  }
  function defend(k: string) {
    const t = s.q.shift()!,
      p = s.heroes[t.hero!]
    if (k) p.hand.splice(p.hand.indexOf(k), 1)
    if (k === armor) p.hp = 3
    else if (k !== vest) p.hp -= Math.max(0, t.value! - (k === buckler ? 1 : 0))
    if (!p.hp || p.hp < 0) jail(t.hero!, t.id!)
    else log('Hero ' + (t.hero! + 1) + ' • ' + p.hp + ' HP left.')
  }
  const moveDice = () => [
    s.agility === 0 ? 2 : 1,
    [0, 1, -1][s.agility] +
      (h().hand.includes(boots) ? 2 : 0) -
      (s.sky === 'Belligerent Blizzard' ? 2 : 0),
  ]
  function move() {
    if (!s.actions || s.steps) return
    const [n, m] = moveDice()
    s.actions--
    s.steps = Math.max(0, roll('Move', n, m))
    if (n !== 2 || s.dice[0] !== s.dice[1]) s.agility = Math.min(2, s.agility + 1)
    if (!s.steps) stop()
  }
  const blocked = () => !s.flying && s.units.some((u) => u.at === h().at && u.kind === 'phalanx')
  function step(at: number) {
    if (!s.steps || blocked() || !s.tiles[h().at].links.includes(at)) return
    h().at = at
    s.steps--
    if (!s.flying)
      for (const kind of Object.keys(caps))
        for (const t of s.tokens.filter((t) => t.at === at && t.kind === kind && !t.item))
          s.q.push({ type: 'token', id: t.id, at })
    if (!s.steps) stop()
    s.q.push({ type: 'checkWin' })
    pump()
  }
  function reveal(t?: Token, forced?: string) {
    let item = forced
    const check = !item && s.stage < 2 && h().hand.length < 5
    const total = check ? roll('Clue', 3, s.clues) : 0
    if (check && total >= 18) {
      item = quests[s.stage++]
      if (s.stage === 1) s.clues = -3
    }
    item ??= draw('items', itemDeck)
    if (t) t.item = item
    s.q.unshift({
      type: 'offer',
      item,
      id: t?.id,
      text: check ? 'Clue check • ' + total + ' / 18' : '',
      dice: check ? s.dice : undefined,
      rollType: 'Clue',
    })
  }
  function offer(take: boolean) {
    const t = s.q.shift()!,
      item = t.item!
    if (take && h().hand.length < 5) {
      h().hand.push(item)
      s.tokens = s.tokens.filter((x) => x.id !== t.id)
    } else if (!t.id && !add('item', h().at, item)) {
      if (quests.includes(item)) {
        const free = s.heroes.find((p) => p.hand.length < 5)
        if (free) free.hand.push(item)
        else {
          const old = h().hand.find((x) => !quests.includes(x))!
          h().hand[h().hand.indexOf(old)] = item
          log('Quest rescue • replaced ' + old)
        }
        note('Quest rescue', 'Board full. The quest item went directly into a hand.')
      } else log('No space to leave ' + item + '.')
    }
  }
  function event(title: string) {
    const before = s.dice
    let msg = ''
    const [n, m] = moveDice()
    const card = extraEvents[title]
    if (card) {
      const total = card.minimum === undefined ? undefined : roll('Event')
      const passed = total === undefined || total >= card.minimum!
      const messages: string[] = []
      const pending: Task[] = []
      for (const { type, amount } of passed ? card.pass : (card.fail ?? [])) {
        const signed = amount > 0 ? '+' + amount : String(amount)
        switch (type) {
          case 'clues':
            s.clues += amount
            messages.push('Clues ' + signed)
            break
          case 'melt':
            melt(amount)
            messages.push('Clock ' + s.melt + '/12')
            break
          case 'steps':
            s.steps = Math.max(0, s.steps + amount)
            messages.push(s.steps + ' steps left')
            break
          case 'healAll':
            for (const hero of s.heroes) hero.hp = Math.min(3, hero.hp + amount)
            messages.push('Everyone heals up to ' + amount + ' HP')
            break
          case 'threat':
          case 'frost': {
            let added = 0
            for (let i = 0; i < amount; i++) if (add(type)) added++
            messages.push(added + ' new ' + type + ' token' + (added === 1 ? '' : 's'))
            break
          }
          case 'damage':
            pending.push({ type: 'hurt', value: amount, hero: s.active, id: 2 })
            messages.push('Incoming damage • ' + amount)
            break
          case 'reward':
          case 'enemyCard':
            for (let i = 0; i < amount; i++) pending.push({ type })
            messages.push(type === 'reward' ? 'Draw an item' : 'Draw an enemy card')
            break
        }
        if (s.result) break
      }
      s.q.unshift(...pending)
      msg =
        (total === undefined ? '' : total + ' against ' + card.minimum + ' • ') +
        messages.join('. ') +
        '.'
    } else if (title === 'Thin Ice') {
      if (roll('Event', n, m) >= 3) {
        msg = 'Safe crossing! Draw an item.'
        s.q.unshift({ type: 'reward' })
      } else {
        msg = 'The ice breaks! Lose 1 HP.'
        hurt(s.active, 1, 1)
      }
    } else if (title === 'Mouse Maid') {
      if (roll('Event') >= 10) {
        s.clues++
        msg = 'Gain one clue and an item.'
        s.q.unshift({ type: 'reward' })
      } else msg = 'The maid hurries away.'
    } else if (title === 'Sugar Trail') {
      s.clues++
      msg = add('threat') ? 'Gain a clue. A threat appears.' : 'Gain a clue.'
    } else if (title === 'Cold Snap') {
      if (roll('Event') < 11) {
        hurt(s.active, 1, 0)
        msg = 'Lose 1 HP.'
      } else msg = 'You stay warm.'
    } else if (title === 'Toy Trap') {
      if (roll('Event') < 10) {
        jail(s.active, 2)
        msg = 'Trapped!'
      } else msg = 'You slip past.'
    } else {
      s.clues--
      msg = 'Lose one clue.'
    }
    note(title, msg)
    if (s.dice !== before) Object.assign(s.q[0], { dice: s.dice, rollType: 'Event' })
  }
  function spawn(kind: string) {
    const f = foes[kind]
    if (!f || s.units.length >= 10 || (f.unique && s.seen.includes(kind))) return false
    const at = pick(
      s.tiles.map((_, i) => i).filter((i) => !occupied(i) && !s.tokens.some((t) => t.at === i)),
    )
    if (at === undefined) return false
    s.units.push({ kind, id: ++s.uid, at, hp: f.hp, loot: [] })
    if (f.unique) s.seen.push(kind)
    return true
  }
  function enemyCard() {
    const k = draw('enemy', enemyDeck)
    const order = enemyOrders[k]
    if (order) {
      if (order.family)
        s.q.unshift(
          ...s.units
            .filter((u) => foes[u.kind].family === order.family)
            .slice(0, 3)
            .map((u) => ({ type: 'act', id: u.id })),
        )
      if (order.heal)
        for (const u of s.units)
          if (foes[u.kind].family === 'Doll') u.hp = Math.min(foes[u.kind].hp, u.hp + order.heal)
      for (let i = 0; i < (order.threats ?? 0); i++) add('threat')
      note(order.name, order.text)
    } else if (k === 'march') {
      s.q.unshift(...s.units.slice(0, 3).map((u) => ({ type: 'act', id: u.id })))
      note('Marching Orders', 'Up to three enemies activate immediately.')
    } else note(foes[k].name, spawn(k) ? 'A new enemy enters the board.' : 'No new unit can enter.')
  }
  function activate(u: Unit, regular: boolean) {
    const f = foes[u.kind],
      queen = u.kind === 'queen',
      home = u.kind === 'puppet' ? 2 : 1
    if (queen && regular) {
      melt(1)
      log('Mouserinks • +1 melt')
      if (s.result) return
    }
    const retreat = queen || u.loot.length > 0
    if (retreat && u.at === s.jails[home]) return
    const carriers = s.heroes.filter((p) => p.hand.some((x) => quests.includes(x)))
    const goals = (f.thief || u.kind === 'king') && carriers.length ? carriers : s.heroes
    const near = (a: Hero, b: Hero) => dist(u.at, a.at) - dist(u.at, b.at)
    const target = retreat ? s.jails[home] : [...goals].sort(near)[0].at
    const d = distances(s.tiles, target)
    for (let i = 0; i <= f.speed; i++) {
      const p = [...s.heroes].sort(near)[0]
      const hero = s.heroes.indexOf(p)
      if (!u.loot.length && dist(u.at, p.at) <= (f.range ?? 1)) {
        const atk = f.atk + (['Belligerent Blizzard', 'Winter Patrol'].includes(s.sky) ? 2 : 0)
        const total = roll('Defend')
        let msg = 'Safe!'
        if (total < atk) {
          const k = p.hand.find((x) => quests.includes(x))
          if (f.thief && k) {
            u.loot.push(k)
            p.hand.splice(p.hand.indexOf(k), 1)
            msg = 'Stole ' + k + '!'
          } else {
            hurt(hero, f.damage, placesIndex(f.family))
            msg = 'Incoming damage • ' + f.damage
          }
        }
        note(f.name + ' vs Hero ' + (hero + 1), 'Defense ' + total + ' against ' + atk + '. ' + msg)
        Object.assign(s.q[0], { dice: s.dice, rollType: 'Defend' })
        return
      }
      if (i === f.speed || u.at === target) return
      u.at = s.tiles[u.at].links.find((j) => d[j] < d[u.at])!
      if (retreat && u.at === target) return
    }
  }
  function placesIndex(f: string) {
    return ['Frost', 'Rat', 'Doll'].indexOf(f)
  }
  function attack(id: number, k = '') {
    const u = s.units.find((u) => u.id === id)
    if (!u || !s.actions || dist(u.at, h().at) > (k ? 4 : 1)) return
    stop()
    s.actions--
    const f = foes[u.kind],
      total = roll('Attack', 3, k === musket ? 3 : k === cannon ? 5 : 0)
    if (k) consume(k)
    if (total < f.def) {
      log('Miss • ' + total + ' against ' + f.def)
      return
    }
    u.hp -= k === cannon ? 2 : 1
    if (u.hp > 0) {
      log(f.name + ' • hit ' + total + ' • ' + u.hp + ' HP left')
      return
    }
    const gain = 1 + (f.bonusClues ?? 0)
    s.clues += gain
    if (f.meltOnDefeat) melt(f.meltOnDefeat)
    const dead = s.units.filter(
      (x) => x === u || (u.kind === 'queen' && foes[x.kind].family === 'Rat'),
    )
    s.units = s.units.filter((x) => !dead.includes(x))
    for (const x of dead) for (const loot of x.loot) s.q.push({ type: 'reward', item: loot })
    if (dead.length > 1) s.q.push({ type: 'reward' }, { type: 'reward' })
    if (u.at === h().at) s.q.push({ type: 'reward' })
    else add('item', u.at)
    note(
      f.name + ' beaten',
      'Attack ' +
        total +
        ' against ' +
        f.def +
        '. +' +
        gain +
        ' clue' +
        (gain === 1 ? '' : 's') +
        '. ' +
        (f.meltOnDefeat ? 'Melt ' + f.meltOnDefeat + '.' : '') +
        (dead.length > 1 ? ' All rats removed. Two bonus draws!' : ''),
    )
    Object.assign(s.q[0], { dice: s.dice, rollType: 'Attack' })
  }
  function consume(k: string) {
    const a = h().hand
    a.splice(a.indexOf(k), 1)
  }
  function use(k: string, i = s.active, other = '') {
    if (!h().hand.includes(k)) return
    const p = s.heroes[i]
    if (k === sugar && s.actions < 3) s.actions++
    else if (k === mint && s.melt > 0) melt(-1)
    else if (k === taffy && s.steps) s.steps += 4
    else if (k === wings) s.flying = true
    else if (
      k === dove &&
      other !== k &&
      h().hand.includes(other) &&
      p !== h() &&
      p.hand.length < 5
    ) {
      consume(other)
      p.hand.push(other)
    } else if (
      [cane, bread, bonbon].includes(k) &&
      p.hp < 3 &&
      (k === cane || dist(h().at, p.at) <= 1)
    )
      p.hp = Math.min(3, p.hp + (k === bread ? 2 : 1))
    else return
    consume(k)
    log('Used ' + k)
    victory()
  }
  function heal(i: number) {
    const p = s.heroes[i]
    if (s.actions && p.hp < 3 && dist(h().at, p.at) <= 1) {
      stop()
      s.actions--
      p.hp++
    }
  }
  function pump() {
    while (s.q.length && !s.result) {
      const t = s.q[0]
      if (['note', 'offer', 'event'].includes(t.type)) break
      if (t.type === 'hurt') {
        if (guardOptions(t).length) break
        defend('')
        continue
      }
      s.q.shift()
      if (t.type === 'token' && h().at === t.at) {
        const token = s.tokens.find((x) => x.id === t.id)
        if (!token || token.item) continue
        if (token.kind === 'item') {
          reveal(token)
          continue
        }
        s.tokens = s.tokens.filter((x) => x !== token)
        if (token.kind === 'frost') {
          melt(-1)
          log('Frost • clock ' + s.melt + '/12')
        }
        if (token.kind === 'event')
          s.q.unshift({ type: 'event', title: draw('event', Object.keys(events)) })
        if (token.kind === 'threat') enemyCard()
      }
      if (t.type === 'enemyCard') enemyCard()
      if (t.type === 'enemyPhase')
        s.q.unshift(...s.units.map((u) => ({ type: 'act', id: u.id, value: 1 })))
      if (t.type === 'act') {
        const u = s.units.find((u) => u.id === t.id)
        if (u) activate(u, !!t.value)
      }
      if (t.type === 'upkeep') {
        for (const k of ['item', 'event', 'item', 'event', 'threat', 'frost']) add(k)
        startRound()
      }
      if (t.type === 'reward') reveal(undefined, t.item)
      if (t.type === 'checkWin') victory()
    }
    if (!s.q.length) victory()
  }
  function respond(value = '') {
    const t = s.q[0]
    if (t.type === 'offer') offer(value === 'take')
    else if (t.type === 'hurt') defend(value)
    else {
      s.q.shift()
      if (t.type === 'event') event(t.title!)
    }
    pump()
  }
  return {
    move,
    step,
    attack,
    end,
    heal,
    use,
    setup,
    add,
    spawn,
    pump,
    respond,
    h,
    dist,
    guardOptions,
    moveDice,
    stop,
    log,
    activate,
    victory,
    blocked,
  }
}
