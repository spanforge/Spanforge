import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const guide = '/knowledge/regulations/eu-ai-act'
const course = '/learn/ai-governance-practitioner'
const lesson = course + '/inventory'
const routes = [
  ['knowledge-centre', '/knowledge'], ['regulatory-guide', guide],
  ['standard-guide', '/knowledge/standards/iso-42001'], ['framework-guide', '/knowledge/standards/nist-ai-rmf'],
  ['comparison', '/research/governance-evidence-across-frameworks'], ['jurisdiction-profile'],
  ['course-landing', course], ['lesson', lesson], ['research-paper', '/research/eu-ai-act-high-risk-timeline'],
  ['risk-profile'], ['incident-case'], ['industry-playbook'],
  ['practitioner-resource', '/resources/ai-inventory'], ['advisory-service', '/advisory'], ['glossary', '/knowledge/glossary'],
]

for (const [template, route] of routes) {
  test(template + ' renders and reflows', async ({ page }) => {
    const result = await page.goto(route || 'http://localhost:3002/template-preview/' + template)
    expect(result.status()).toBe(200)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('h1')).toBeVisible()
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
    if (!route) await expect(page.getByRole('figure', { name: 'Synthetic process' })).toBeVisible()
    const analysis = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21aa','wcag22aa']).analyze()
    expect(analysis.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(node => node.target) }))).toEqual([])
  })
}

test('search, facets and shareable query', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.goto('/search?q=human%20oversight')
  await expect(page.getByRole('link', { name: 'Human oversight', exact: true })).toBeVisible()
  await expect(page.locator('.result-list mark').first()).toBeVisible()
  await page.getByRole('button', { name: 'Clear search and filters' }).click()
  const toggle = page.getByRole('button', { name: 'Filters', exact: true })
  if (await toggle.isVisible()) await toggle.click()
  await page.getByLabel('Jurisdiction').selectOption('European Union')
  await page.getByLabel('Document type').selectOption('Regulatory guide')
  await expect(page).toHaveURL(/jurisdiction=European\+Union.*type=Regulatory\+guide/)
  await expect(page.locator('.search-status [role=status]')).toHaveText('2 results')
  await page.reload()
  await expect(page.locator('.search-status [role=status]')).toHaveText('2 results')
})

test('keyboard navigation, reading, bookmark, lesson and print', async ({ page }) => {
  await page.goto(guide)
  await page.keyboard.press('Tab')
  await expect(page.getByText('Skip to content')).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main-content')).toBeFocused()
  const menu = page.locator('.mobile-nav .menu-button')
  if (await menu.isVisible()) {
    await menu.focus()
    await page.keyboard.press('Enter')
    await expect(menu).toHaveAttribute('aria-expanded', 'true')
    await expect(page.getByRole('navigation', { name: 'Mobile primary' }).getByRole('link', { name: 'Knowledge' })).toHaveAttribute('aria-current', 'true')
    await page.keyboard.press('Escape')
    await expect(menu).toBeFocused()
  } else {
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Knowledge' })).toHaveAttribute('aria-current', 'true')
  }
  const cite = page.locator('.inline-citation').first()
  await cite.click()
  await expect(page).toHaveURL(/#cite-source-/)
  await page.getByRole('link', { name: 'Return to citation (Articles 2 and 3)' }).click()
  await expect(page).toHaveURL(/#cite-back-/)
  await page.getByRole('button', { name: 'Reading mode' }).click()
  await expect(page.locator('html')).toHaveClass(/reading-mode/)
  await page.getByRole('button', { name: 'Exit reading mode' }).click()
  await page.getByRole('button', { name: 'Save bookmark' }).click()
  await page.goto('/saved')
  await expect(page.getByRole('link', { name: 'EU AI Act', exact: true })).toBeVisible()
  await page.goto(lesson)
  await page.getByRole('button', { name: 'Mark complete' }).click()
  await page.goto(course)
  await expect(page.getByText(/1 of 3 complete/)).toBeVisible()
  await page.getByRole('button', { name: /Reset progress/ }).click()
  await expect(page.getByText(/0 of 3 complete/)).toBeVisible()
  await page.goto(guide)
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.site-header')).toBeHidden()
  await expect(page.locator('#references')).toBeVisible()
})

test('download, access protection and retired routes', async ({ page, request, baseURL }) => {
  await page.goto('/resources/ai-inventory')
  const downloaded = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download completed example' }).click()
  expect((await downloaded).suggestedFilename()).toBe('ai-inventory-example.csv')
  expect((await request.get('/pricing')).status()).toBe(404)
  expect((await request.get('/template-preview/risk-profile')).status()).toBe(404)
  const blocked = await request.get(baseURL + '/downloads/ai-inventory.csv', { headers: { Host: 'editorial-preview.invalid' } })
  expect(blocked.status()).toBe(403)
})

test('trusted Markdown goes through classification, citations and preview access', async ({ page }) => {
  const dev = 'http://localhost:3002'
  await page.goto(dev + '/knowledge/risks')
  await expect(page.getByRole('link', { name: 'Synthetic editorial incident' })).toBeVisible()
  await page.getByRole('link', { name: 'Synthetic editorial incident' }).click()
  await expect(page.locator('h1')).toHaveText('Synthetic editorial incident')
  await page.getByRole('link', { name: 'Source · Section A' }).click()
  await expect(page).toHaveURL(/#cite-fixture-source/)
  await page.getByRole('link', { name: 'Return to citation 1' }).click()
  await expect(page).toHaveURL(/#cite-back-fixture-source-1/)
  await expect(page.getByRole('link', { name: 'Synthetic cross-reference' })).toBeVisible()
})
