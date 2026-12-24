import assert from 'node:assert/strict'
import { create, rules } from './engine.ts'
import { board, distances } from './board.ts'
import {
  colors,
  nut,
  key,
  bonbon,
  armor,
  buckler,
  vest,
  wings,
  boots,
  musket,
  cannon,
  cane,
  bread,
  dove,
  taffy,
  sugar,
} from './data.ts'
const fresh = (seed = 5) => create(seed, colors.slice(0, 3))
function game(fn, seed = 5) {
  const s = fresh(seed)
  fn(s, rules(s), s.heroes[0], s.tiles[0].links[0])
}
const finish = (s, r) => {
  for (let i = 0; i < 100 && s.q.length && !s.result; i++)
    r.respond(s.q[0].type === 'offer' ? 'take' : '')
  assert.ok(!s.q.length || s.result)
}
const signatures = new Set()
for (let i = 0; i < 1000; i++) {
  const seed = i * 135791
  const b = board(seed),
    { tiles, jails } = b
  assert.deepEqual(b, board(seed))
  signatures.add(JSON.stringify(b))
  const d = distances(tiles, 0)
  assert(d.every(Number.isFinite))
  assert.equal(tiles.filter((t) => t.links.length === 1).length, 3)
  for (const j of jails) {
    assert(d[j] >= 13 && d[j] <= 16)
    let cur = j
    for (let n = 0; n < 8; n++) {
      assert.equal(tiles[cur].links.length, n === 0 ? 1 : 2)
      cur = tiles[cur].links.find((i) => d[i] < d[cur])
    }
    assert(tiles[cur].links.length >= 3)
  }
  for (const [a, t] of tiles.entries()) {
    for (const n of t.links) assert(tiles[n].links.includes(a))
    for (let j = 0; j < a; j++) assert((tiles[j].x - t.x) ** 2 + (tiles[j].y - t.y) ** 2 >= 0.99)
  }
}
assert(signatures.size > 100)
console.log('1,000 generated boards •', signatures.size, 'distinct layouts')
game((s, r, p) => {
  r.setup()
  assert.equal(s.tokens.length, 6)
  assert(s.tokens.every((t) => t.at !== 0 && (t.kind === 'threat' || t.at >= s.tiles.length - 24)))
  r.respond()
  r.end()
  r.end()
  r.end()
  finish(s, r)
  assert.equal(s.round, 2)
  assert.equal(s.active, 0)
  assert.equal(s.tokens.length, 12)
})
game((s, r, p, a) => {
  s.melt = 11
  r.add('threat', a)
  r.add('event', a)
  r.add('frost', a)
  s.decks.event = ['Sugar Trail']
  s.decks.enemy = ['fencer']
  s.steps = 3
  s.actions = 0
  r.step(a)
  assert.equal(s.melt, 10)
  assert.equal(s.q[0].type, 'event')
  assert.equal(s.units.length, 0)
  finish(s, r)
  assert.equal(s.units.length, 1)
  assert.equal(s.steps, 2)
  assert.equal(s.actions, 0)
})
game((s, r, p, a) => {
  r.add('threat', a)
  r.add('event', a)
  r.add('item', a)
  s.decks.event = ['Cold Snap']
  s.decks.items = [bonbon]
  p.hp = 1
  s.actions = 2
  s.steps = 5
  r.step(a)
  assert.equal(s.q[0].type, 'offer')
  const copy = JSON.parse(JSON.stringify(s))
  const rr = rules(copy)
  rr.respond('take')
  assert.equal(copy.q[0].type, 'event')
  copy.random = 1
  finish(copy, rr)
  assert.equal(copy.steps, 0)
  assert.equal(copy.actions, 2)
  assert.equal(rr.h().at, copy.jails[0])
  assert.equal(rr.h().hp, 2)
  assert.deepEqual(rr.h().hand, [bonbon])
  assert.equal(copy.tokens[0].kind, 'threat')
  rr.move()
  assert(copy.steps > 0)
})
for (const full of [true, false])
  game((s, r, p, a) => {
    if (full) p.hand = Array(5).fill(boots)
    s.steps = 7
    r.add('item', a)
    s.decks.items = [bread]
    r.step(a)
    r.respond()
    assert.equal(s.tokens[0].item, bread)
    r.step(0)
    r.step(a)
    assert(!s.q.length)
    assert.equal(s.steps, 4)
    r.step(0)
    r.add('threat', a)
    s.decks.enemy = ['wolf']
    r.step(a)
    finish(s, r)
    assert.equal(s.tokens.length, 1)
    assert.equal(s.units.length, 1)
  })
game((s, r, p, a) => {
  r.add('item', a)
  r.add('item', a)
  r.add('item', a)
  for (let i = 3; i < 50; i++) assert(r.add('item'))
  assert(!r.add('item'))
  assert(!r.add('frost', a))
  s.steps = 2
  r.step(a)
  r.respond()
  assert.equal(s.tokens.length, 50)
  finish(s, r)
  assert(r.add('item'))
  for (let i = 0; i < 5; i++) assert(r.add('frost'))
  assert(!r.add('frost'))
})
game((s, r, p, a) => {
  for (const [k, n, hp, jail] of [
    [armor, 3, 3, false],
    [buckler, 2, 2, true],
    [vest, 2, 1, false],
  ]) {
    p.hp = 1
    p.at = a
    p.hand = [k]
    s.q = [{ type: 'hurt', value: n, hero: 0, id: 2 }]
    r.pump()
    r.respond(k)
    finish(s, r)
    assert.equal(p.hp, hp)
    assert.equal(p.at, jail ? s.jails[2] : a)
  }
  p.at = 0
  p.hand = [wings, taffy, boots, sugar]
  r.use(wings)
  r.move()
  const n = s.steps
  r.use(taffy)
  r.use(sugar)
  r.add('event', a)
  r.step(a)
  assert.equal(s.steps, n + 3)
  assert(!s.q.length)
  assert.equal(s.actions, 3)
  s.heroes[1].at = s.jails[1]
  s.heroes[1].hp = 1
  p.hand = [cane, dove, bread]
  r.use(cane, 1)
  r.use(dove, 1, bread)
  assert.equal(s.heroes[1].hp, 2)
  assert.deepEqual(s.heroes[1].hand, [bread])
})
game((s, r, p) => {
  r.spawn('king')
  assert(!r.spawn('king'))
  s.units = []
  assert(!rules(JSON.parse(JSON.stringify(s))).spawn('king'))
  for (let i = 0; i < 10; i++) assert(r.spawn('wolf'))
  assert(!r.spawn('queen'))
  s.units.pop()
  assert(r.spawn('queen'))
})
game((s, r, p) => {
  r.spawn('queen')
  r.spawn('bandit')
  r.spawn('bear')
  const q = s.units[0]
  q.at = s.jails[1]
  r.activate(q, true)
  assert.equal(s.melt, 1)
  assert.equal(q.at, s.jails[1])
  s.units[1].loot = [nut]
  s.stage = 1
  p.at = q.at
  q.hp = 2
  p.hand = [cannon]
  r.attack(q.id, cannon)
  finish(s, r)
  assert.equal(s.units.length, 1)
  assert.equal(s.units[0].kind, 'bear')
  assert.equal(p.hand.length, 4)
  assert(p.hand.includes(nut))
})
for (const seed of [2, 10])
  game((s, r, p) => {
    r.spawn('fencer')
    const u = s.units[0]
    u.at = s.jails[0]
    const d = distances(s.tiles, u.at)
    let i = u.at
    for (let n = 0; n < 3; n++) i = s.tiles[i].links.find((x) => d[x] > d[i])
    p.at = i
    p.hp = 1
    s.random = seed
    r.activate(u, true)
    finish(s, r)
    assert.equal(d[u.at], 2)
    assert.equal(s.heroes[1].hp, 3)
    assert.equal(p.at, seed === 2 ? s.jails[1] : i)
  })
game((s, r, p, a) => {
  let maxSeed = 0
  for (; ; maxSeed++) {
    s.random = maxSeed
    s.steps = 2
    s.actions = 3
    s.agility = 0
    s.steps = 0
    r.move()
    if (s.steps === 12) break
  }
  assert.equal(s.agility, 0)
  for (const v of [0, -3, -2, -1, 0]) {
    const first = s.stage === 0
    s.clues = v
    r.add('item', a)
    s.steps = 2
    s.random = maxSeed
    while (true) {
      const copy = structuredClone(s)
      rules(copy).step(a)
      if (copy.dice.every((x) => x === 6)) break
      s.random++
    }
    r.step(a)
    assert.equal(s.q[0].item === key, !first && v === 0)
    if (first) assert.equal(s.clues, -3)
    r.respond('take')
    p.hand = p.hand.filter((k) => k === key || k === nut)
    r.step(0)
  }
  assert.equal(s.result, 'win')
})
game((s, r, p, a) => {
  p.hand = [nut]
  s.heroes[1].hand = [key]
  p.at = a
  s.steps = 1
  r.step(0)
  assert.equal(s.result, 'win')
})
for (const sky of ['Heat Wave', 'Snowfall'])
  game((s, r) => {
    s.decks.sky = [sky]
    s.melt = 11
    r.setup()
    assert.equal(s.result, 'loss')
    assert.equal(s.melt, 12)
  })
console.log('Passed rules, save replay, combat, items, token order, quest, victory and melt tests')

game((s, r, p, a) => {
  r.spawn('phalanx')
  s.units[0].at = a
  p.hand = [wings]
  s.steps = 3
  r.step(a)
  r.step(0)
  assert.equal(p.at, a)
  assert.equal(s.steps, 2)
  r.use(wings)
  r.step(0)
  assert.equal(p.at, 0)
})
game((s, r, p, a) => {
  r.spawn('bandit')
  const u = s.units[0]
  u.at = a
  p.hand = [nut]
  s.stage = 1
  s.random = 2
  r.activate(u, true)
  finish(s, r)
  assert.equal(p.hp, 3)
  assert.deepEqual(u.loot, [nut])
  assert.equal(p.hand.length, 0)
  for (let i = 0; i < 6; i++) r.activate(u, true)
  assert.equal(u.at, s.jails[1])
  p.at = u.at
  p.hand = [musket]
  s.random = 1
  r.attack(u.id, musket)
  finish(s, r)
  assert(p.hand.includes(nut))
  assert.equal(s.units.length, 0)
})
console.log('Passed phalanx blocking, Wings and stolen nut recovery')

import { foes, extraEvents, events, mint, enemyOrders } from './data.ts'
// Play through two event decks. Saving on the reveal must not return the card to the deck.
game((s, r, p, a) => {
  const once = Object.keys(extraEvents).filter((id) => extraEvents[id].unique)
  const drawn = []
  for (let i = 0; i < 2 * Object.keys(events).length - once.length; i++) {
    s.heroes[0].at = 0
    s.heroes[0].hp = 3
    s.steps = 1
    s.melt = 5
    s.tokens = []
    s.units = []
    r.add('event', a)
    r.step(a)
    const event = s.q[0].title
    drawn.push(event)
    const copy = JSON.parse(JSON.stringify(s)),
      rr = rules(copy)
    assert.equal(copy.q[0].title, event)
    finish(copy, rr)
    Object.assign(s, copy)
  }
  for (const event of Object.keys(events))
    assert.equal(drawn.filter((k) => k === event).length, once.includes(event) ? 1 : 2, event)
})
for (const kind of Object.keys(foes).filter((k) => foes[k].unique))
  game((s, r) => {
    assert(r.spawn(kind))
    s.units = []
    const copy = structuredClone(s),
      rr = rules(copy)
    copy.decks.enemy = [kind, 'fencer']
    copy.q.push({ type: 'enemyCard' })
    rr.pump()
    assert.equal(copy.units[0].kind, 'fencer')
    assert(!rr.spawn(kind))
    assert(rules(fresh()).spawn(kind))
  })
game((s, r, p, a) => {
  s.melt = 4
  p.hand = [mint]
  r.use(mint)
  assert.equal(s.melt, 3)
  assert(!p.hand.length)
  r.spawn('yeti')
  s.units[0].at = a
  s.units[0].hp = 1
  s.random = 3
  r.attack(s.units[0].id)
  assert.equal(s.melt, 1)
})
game((s, r, p, a) => {
  r.spawn('bones')
  s.units[0].hp = 1
  for (let i = 1; i < 10; i++) r.spawn('gnome')
  assert.equal(s.units.length, 10)
  for (const k of Object.keys(enemyOrders)) {
    s.decks.enemy = [k]
    s.q.push({ type: 'enemyCard' })
    r.pump()
    if (k === 'howl') assert.equal(s.q.filter((x) => x.type === 'act').length, 3)
    finish(s, r)
  }
  assert.equal(s.units[0].hp, 2)
  assert.equal(s.tokens.filter((t) => t.kind === 'threat').length, 2)
})
console.log('Verified all unique events, all unique enemies, enemy orders and Midnight Mint')
