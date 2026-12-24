import { chromium, webkit } from 'playwright'
import { readFileSync } from 'node:fs'
import { create, rules } from './engine.ts'
import { colors, key, nut, bonbon } from './data.ts'
import { createServer } from 'node:http'
import assert from 'node:assert/strict'
const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html')
  res.end(readFileSync('docs/index.html'))
})
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve))
const url = 'http://127.0.0.1:' + server.address().port + '/nutcracker/'
try {
  for (const engine of [chromium, webkit]) {
    const browser = await engine.launch(engine === chromium ? { channel: 'msedge' } : {})
    try {
      const page = await browser.newPage({
        viewport: { width: 1024, height: 768 },
        hasTouch: true,
        isMobile: true,
      })
      page.setDefaultTimeout(4000)
      const errors = []
      page.on('pageerror', (e) => {
        errors.push(e.message)
        console.log(e.message)
      })
      const tap = (cmd) =>
        page
          .locator('[data-cmd="' + cmd + '"]')
          .first()
          .tap()
      const tile = (i) => page.locator('[data-tile="' + i + '"]').tap()
      const save = () => page.evaluate(() => JSON.parse(localStorage.getItem('nutcracker.v1')))
      const load = async (s) => {
        await page.evaluate((obj) => localStorage.setItem('nutcracker.v1', JSON.stringify(obj)), s)
        await page.reload()
      }
      const shot = async (label) =>
        page.screenshot({
          path: 'test-results/' + engine.name() + '-' + label + '.png',
          animations: 'disabled',
        })
      await page.goto(process.env.GAME_URL || url)
      await tap('color:3')
      await tap('start')
      await tap('respond')
      await tap('options')
      await tap('guide')
      await tap('eventList')
      assert.equal(await page.locator('.dialog .miniature').count(), 16)
      await shot('event-guide')
      assert.match(await page.locator('.dialog').innerText(), /The Royal Ledger/)
      await tap('guide')
      await tap('foeList')
      assert.equal(await page.locator('.dialog .miniature').count(), 21)
      assert.match(await page.locator('.dialog').innerText(), /Old Man Hoarfrost/)
      await tap('guide')
      await tap('itemList')
      assert.equal(await page.locator('.dialog .miniature').count(), 16)
      await tap('guide')
      await tap('weatherList')
      assert.equal(await page.locator('.dialog .miniature').count(), 4)
      await tap('close')
      // Isolate movement from Blizzard penalties and random threats beside the palace.
      const opening = await save()
      opening.sky = 'Snowfall'
      await load(opening)
      await tap('move')
      const s = await save(),
        a = s.tiles[0].links.find((i) => !s.tokens.some((t) => t.at === i))
      assert.equal(s.heroes[0].color, colors[3])
      await tile(a)
      assert.equal((await save()).steps, s.steps - 1)
      await tap('zoom')
      await tap('zoom')
      await tap('end')
      await tap('pass')
      assert.equal((await save()).active, 1)
      await tap('hand:2')
      await tap('close')
      await page.setViewportSize({ width: 768, height: 1024 })
      await shot('portrait')
      await tap('move')
      await tile(a)
      const g = create(39, colors.slice(0, 3)),
        r = rules(g)
      g.round = 2
      g.sky = 'Snowfall'
      g.melt = 7
      g.steps = 5
      g.actions = 2
      g.decks.items = [bonbon]
      g.decks.event = ['Cold Snap']
      g.heroes[0].hp = 1
      r.add('threat', a)
      r.add('event', a)
      r.add('item', a)
      await load(g)
      await tile(a)
      assert.equal((await save()).q[0].type, 'offer')
      await page.reload()
      await tap('respond:take')
      const after = await save()
      assert.equal(after.q[0].type, 'event')
      assert.deepEqual(after.heroes[0].hand, [bonbon])
      after.random = 1
      await load(after)
      await tap('respond')
      await tap('respond')
      await tap('respond')
      const jail = await save()
      assert.equal(jail.heroes[0].hp, 2)
      assert.equal(jail.actions, 2)
      assert.equal(jail.steps, 0)
      await tap('hand:0')
      await tap('item:0')
      await tap('medicineUse:0')
      assert.equal((await save()).heroes[0].hp, 3)
      await page.setViewportSize({ width: 1180, height: 820 })
      g.heroes[0].hand = [key]
      g.heroes[1].hand = [nut]
      g.heroes[1].at = a
      g.tokens = []
      g.heroes[0].at = a
      g.heroes[0].hp = 3
      g.stage = 2
      await load(g)
      await tap('trade')
      await tap('partner:1:-1')
      await tap('receive:0')
      await tile(0)
      assert.equal((await save()).result, 'win')
      await shot('win')
      await tap('finish')
      g.melt = 11
      g.active = 2
      g.decks.sky = ['Heat Wave']
      g.actions = 0
      g.steps = 0
      await load(g)
      await tap('end')
      await tap('respond')
      assert.equal((await save()).result, 'loss')
      await shot('loss')
      await tap('finish')
      await page.setViewportSize({ width: 768, height: 1024 })
      await shot('welcome')
      assert.deepEqual(errors, [])
      console.log(engine.name(), 'passed touch, reload, inventory, trade, jail and both endings')
    } finally {
      await browser.close()
    }
  }
} finally {
  server.close()
}
