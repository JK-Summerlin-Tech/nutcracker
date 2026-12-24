import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
const browser = await chromium.launch({ channel: 'msedge' })
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 }, hasTouch: true })
  page.on('pageerror', console.error)
  await page.goto(pathToFileURL('docs/index.html').href)
  const shot = async (name) => {
    await page.waitForTimeout(400)
    await page.screenshot({ path: 'test-results/' + name + '.png' })
  }
  await shot('start')
  await page.getByText('Begin adventure', { exact: false }).tap({ timeout: 3000 })
  await page.getByText('Start round').tap({ timeout: 3000 })
  await page.locator('[data-cmd=move]').tap({ timeout: 3000 })
  await shot('board')
} finally {
  await browser.close()
}
