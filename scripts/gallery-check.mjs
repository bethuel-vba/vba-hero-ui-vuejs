import { chromium } from 'playwright'
const b = await chromium.launch(); const p = await b.newPage()
const errors = []
p.on('pageerror', (e) => errors.push('PAGEERROR: ' + e.message))
p.on('console', (m) => { if (m.type() === 'error') errors.push('CONSOLE: ' + m.text().slice(0, 160)) })
await p.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await p.waitForTimeout(1000)
const navButtons = p.locator('aside nav button')
const count = await navButtons.count()
const names = []
for (let i = 0; i < count; i++) names.push((await navButtons.nth(i).innerText()).trim())
const broken = []
for (const name of names) {
  const before = errors.length
  await p.getByRole('button', { name, exact: true }).first().click()
  await p.waitForTimeout(150)
  if (errors.length > before) broken.push({ name, errs: errors.slice(before) })
}
console.log('total demos:', count, '| demos with errors:', broken.length)
if (broken.length) console.log(JSON.stringify(broken.slice(0, 20), null, 2))
console.log('total runtime errors:', errors.length)
await b.close()
