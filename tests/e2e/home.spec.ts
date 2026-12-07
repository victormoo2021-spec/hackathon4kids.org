import { expect, test, type Page } from '@playwright/test'
import { CONTACT_EMAIL, COURSE_IDS, MAILING_LIST, REGISTER } from './routes'

const STATEMENT = 'Started in 2018 by two high-school students. Still taught by high-school students. Still free, in the Bay Area.'
const DONATE = `mailto:${CONTACT_EMAIL}?subject=Helping%20Hackathon4Kids`

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test.describe('home sections', () => {
  for (const id of ['hero', 'statement', 'courses', 'competition', 'faq', 'join']) {
    test(`#${id} exists`, async ({ page }) => {
      await expect(page.locator(`section#${id}`)).toBeAttached()
    })
  }

  test('#statement is the exact D7.2 sentence', async ({ page }) => {
    const text = ((await page.locator('section#statement').textContent()) ?? '').replace(/\s+/g, ' ').trim()
    expect(text).toBe(STATEMENT)
    expect(await page.locator('section#statement .w').count()).toBe(18)
  })

  test('section order', async ({ page }) => {
    const ids = await page.locator('main > section[id]').evaluateAll((els) => els.map((e) => e.id))
    expect(ids).toEqual(['hero', 'statement', 'courses', 'competition', 'faq', 'join'])
  })

  test('no class-size section or crowd canvas', async ({ page }) => {
    await expect(page.locator('#class-size, [data-crowd-n]')).toHaveCount(0)
  })

  test('course tiles: exactly four, linking to course anchors', async ({ page }) => {
    const hrefs = await page.locator('section#courses a[href^="/courses#"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')))
    expect(hrefs).toEqual(COURSE_IDS.map((id) => `/courses#${id}`))
  })

  test('#competition: heading, register, how it works, poster', async ({ page }) => {
    const c = page.locator('section#competition')
    await expect(c.getByRole('heading', { level: 2, name: '2027 Winter Coding Competition' })).toBeAttached()
    const reg = c.getByRole('link', { name: /Register/ }).first()
    await expect(reg).toHaveAttribute('href', REGISTER)
    await expect(reg).toHaveAttribute('target', '_blank')
    await expect(c.getByRole('link', { name: 'How it works' })).toHaveAttribute('href', '/competition')
    await expect(c.locator('img[alt^="Poster:"]').first()).toBeAttached()
  })

  test('hero contains the h1', async ({ page }) => {
    await expect(page.locator('section#hero h1')).toBeVisible()
    await expect(page.locator('h1')).toHaveCount(1)
  })

  test('join section has the mailing-list CTA', async ({ page }) => {
    await expect(page.locator(`section#join a[href="${MAILING_LIST}"]`).first()).toBeAttached()
  })

  test('donate mailto is present', async ({ page }) => {
    await expect(page.locator(`a[href="${DONATE}"]`).first()).toBeAttached()
  })
})

test('mailing-list CTA sits fully inside the first viewport', async ({ page }) => {
  const cta = page.locator(`section#hero a[href="${MAILING_LIST}"]`).first()
  await expect(cta).toBeVisible()
  await expect
    .poll(async () => {
      const box = await cta.boundingBox()
      const vp = page.viewportSize()!
      return !!box && box.x >= 0 && box.y >= 0 && box.x + box.width <= vp.width && box.y + box.height <= vp.height
    })
    .toBe(true)
})

test('mailing-list CTA is inside the first viewport at 390x844', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const box = await page.locator(`section#hero a[href="${MAILING_LIST}"]`).first().boundingBox()
  expect(box).not.toBeNull()
  expect(box!.x).toBeGreaterThanOrEqual(0)
  expect(box!.y + box!.height).toBeLessThanOrEqual(844)
  expect(box!.x + box!.width).toBeLessThanOrEqual(390)
})

test.describe('FAQ', () => {
  const faq = (page: Page) => page.locator('section#faq')

  test('has the parent-facing heading', async ({ page }) => {
    const h = faq(page).getByRole('heading', { level: 2, name: 'Questions parents ask' })
    await h.scrollIntoViewIfNeeded()
    await expect(h).toBeVisible()
  })

  test('uses native details/summary', async ({ page }) => {
    expect(await faq(page).locator('details > summary').count()).toBeGreaterThan(0)
  })

  test('toggles on click', async ({ page }) => {
    const item = faq(page).locator('details').first()
    const summary = item.locator('summary')
    await summary.scrollIntoViewIfNeeded()
    await summary.click()
    await expect(item).toHaveAttribute('open', '')
    await summary.click()
    await expect(item).not.toHaveAttribute('open', '')
  })

  test('toggles with the keyboard', async ({ page }) => {
    const item = faq(page).locator('details').first()
    await item.locator('summary').scrollIntoViewIfNeeded()
    await item.locator('summary').focus()
    await page.keyboard.press('Enter')
    await expect(item).toHaveAttribute('open', '')
    await page.keyboard.press('Space')
    await expect(item).not.toHaveAttribute('open', '')
  })

  test('answers: free, grades, online, no class-size question', async ({ page }) => {
    await faq(page)
      .locator('details')
      .evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)))
    // content check: textContent ignores the ::details-content open animation (innerText raced it)
    const text = (await faq(page).textContent()) ?? ''
    expect(text.toLowerCase()).toContain('free')
    expect(text).toContain('grades 3 to 8')
    expect(text).toContain('K to 5')
    expect(text).toContain('All classes are online.')
    expect(text).not.toContain('How big are the classes?')
  })
})
