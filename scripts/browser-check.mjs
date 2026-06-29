import { chromium } from 'playwright'
const browser = await chromium.launch()
const page = await browser.newPage()
const errs = []
page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()) })
page.on('pageerror', (e) => errs.push('PAGEERROR: ' + e.message))
await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' })
await page.waitForTimeout(1200)
const r = {}

// Dropdown
await page.getByText('Open menu', { exact: false }).first().click(); await page.waitForTimeout(300)
r.dropdown = (await page.getByText('Profile', { exact: true }).isVisible().catch(() => false)) ? 'OPENS ✓' : '✗'
await page.keyboard.press('Escape'); await page.waitForTimeout(150)

// Popover
await page.getByText('Open popover', { exact: false }).first().click(); await page.waitForTimeout(300)
r.popover = (await page.getByText('Popover title').isVisible().catch(() => false)) ? 'OPENS ✓' : '✗'
await page.keyboard.press('Escape'); await page.waitForTimeout(150)

// Select open + pick
await page.locator('[data-slot="select-trigger"]').first().click(); await page.waitForTimeout(300)
const itemH = await page.locator('[data-slot="list-box-item"]').first().evaluate((el) => getComputedStyle(el).minHeight).catch(() => '?')
await page.getByText('Svelte', { exact: true }).first().click().catch(() => {}); await page.waitForTimeout(250)
r.select = `styled(minH=${itemH}) picked=${await page.locator('[data-slot="select-trigger"]').first().innerText()}`

// Tabs indicator moves
const ind = page.locator('.tabs__indicator').first()
const pos0 = await ind.evaluate((el) => getComputedStyle(el).getPropertyValue('--reka-tabs-indicator-position').trim())
await page.getByRole('tab', { name: /Settings/i }).first().click(); await page.waitForTimeout(300)
const pos1 = await ind.evaluate((el) => getComputedStyle(el).getPropertyValue('--reka-tabs-indicator-position').trim())
r.tabsIndicator = pos0 !== pos1 ? `SLIDES ✓ (${pos0}→${pos1})` : `stuck ✗ (${pos0})`

// DatePicker open + select day
await page.locator('[data-slot="date-picker-trigger"]').first().click(); await page.waitForTimeout(400)
const day = page.locator('[data-slot="calendar-cell"]:not([data-outside-view])').nth(8)
await day.click(); await page.waitForTimeout(250)
r.datePicker = (await day.getAttribute('data-selected')) === 'true' ? 'OPEN+SELECT ✓' : '✗'

console.log(JSON.stringify(r, null, 2))
console.log('console errors:', errs.length, errs.slice(0, 4).join(' | '))
await browser.close()
