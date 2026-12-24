// Deterministic solo smoke test. This simple policy chases items and fights nearby foes.
import { create, rules } from './engine.ts'
import { colors, quests, guards, cane, bonbon, bread, sugar, boots, taffy } from './data.ts'
import { distances } from './board.ts'
import assert from 'node:assert/strict'
const results = []
for (let i = 1; i <= 60; i++) {
  const s = create(i * 26947, colors.slice(0, 3)),
    r = rules(s)
  r.setup()
  const stats = { seed: s.seed, nut: null, key: null }
  for (let j = 0; j < 5000 && !s.result; j++) {
    if (s.stage > 0) stats.nut ??= s.round
    if (s.stage === 2) stats.key ??= s.round
    const p = r.h(),
      front = s.q[0]
    if (front) {
      r.respond(front.type === 'hurt' ? r.guardOptions(front)[0] || '' : 'take')
      continue
    }
    assert(s.heroes.every((p) => p.hand.length <= 5 && p.hp > 0 && p.hp <= 3))
    assert(s.units.length <= 10)
    const named = s.tokens.find((t) => t.at === p.at && quests.includes(t.item))
    if (p.hand.length === 5) {
      const discard =
        p.hand.find((k) => !quests.includes(k) && k !== boots && !guards.includes(k)) ||
        p.hand.find((k) => !quests.includes(k))
      if (r.add('item', p.at, discard)) p.hand.splice(p.hand.indexOf(discard), 1)
    }
    if (named && p.hand.length < 5) {
      s.tokens.splice(s.tokens.indexOf(named), 1)
      p.hand.push(named.item)
      r.victory()
      continue
    }
    if (p.hp < 3) {
      const heal = p.hand.find((x) => [cane, bread, bonbon].includes(x))
      if (heal) r.use(heal)
    }
    if (p.hand.includes(sugar) && s.actions < 3) r.use(sugar)
    if (!s.actions && !s.steps) {
      r.end()
      continue
    }
    if (r.blocked()) {
      if (s.actions) r.attack(s.units.find((u) => u.kind === 'phalanx' && u.at === p.at).id)
      else r.end()
      continue
    }
    if (s.steps && p.hand.includes(taffy)) r.use(taffy)
    const d = distances(s.tiles, p.at)
    const sorted = (arr) => [...arr].sort((a, b) => d[a.at] - d[b.at])
    const foe = sorted(s.units).find((x) => d[x.at] <= 1)
    if (foe && s.actions && (!s.steps || foe.loot.length)) {
      r.attack(foe.id)
      continue
    }
    const stolen = s.units.find((u) => u.loot.length)
    const dropped = sorted(s.tokens).find((t) => quests.includes(t.item))
    const prize = sorted(s.tokens).find((t) => t.kind === 'item' && !t.item)
    const monster = sorted(s.units)[0]
    const returnHome = s.stage === 2 && p.hand.some((k) => quests.includes(k))
    let dest = returnHome
      ? 0
      : (stolen?.at ?? dropped?.at ?? (monster && (s.clues < 4 || !prize) ? monster.at : prize?.at))
    if (dest === undefined || dest === p.at) {
      r.end()
      continue
    }
    if (!s.steps) {
      r.move()
      continue
    }
    const path = distances(s.tiles, dest)
    r.step(s.tiles[p.at].links.find((k) => path[k] < path[p.at]))
  }
  assert(s.result, 'did not finish ' + s.seed)
  results.push({ ...stats, result: s.result, round: s.round, clues: s.clues })
}
console.log(
  results.filter((x) => x.result === 'win').slice(0, 2),
  results.filter((x) => x.result === 'loss').slice(0, 2),
)
console.log(
  results.length,
  'games completed;',
  results.filter((x) => x.result === 'win').length,
  'wins',
)
assert(results.some((x) => x.result === 'win') && results.some((x) => x.result === 'loss'))
