import { expect, test } from '@playwright/test'
import { CONTACT_EMAIL, COURSE_IDS, MAILING_LIST, REGISTER, ROUTES } from './routes'
import { expectNoOverflow, scrollThrough, trackErrors } from './helpers'

for (const route of ROUTES) {
  test.describe(`page contract ${route.path}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(route.path)
    })

    test('has the expected title', async ({ page }) => {
      await expect(page).toHaveTitle(route.title)
    })

    test('never claims in-person classes or class-size facts', async ({ page }) => {
      const text = (await page.locator('body').textContent()) ?? ''
      expect(text).not.toMatch(/in person|in-person|up to 20 (kids|students)|one instructor per/i)
    })

    test('has exactly one h1 and main#main', async ({ page }) => {
      await expect(page.locator('h1')).toHaveCount(1)
      await expect(page.locator('main#main')).toHaveCount(1)
    })

    test('skip link is the first tab stop', async ({ page }) => {
      await page.keyboard.press('Tab')
      const skip = page.locator(':focus')
      await expect(skip).toHaveAttribute('href', '#main')
      await expect(skip).toBeVisible()
    })

    test('header has navigation', async ({ page }) => {
      await expect(page.locator('header nav').first()).toBeAttached()
    })

    test('footer has contact email and current year', async ({ page }) => {
      const footer = page.locator('footer')
      await expect(footer.locator(`a[href="mailto:${CONTACT_EMAIL}"]`).first()).toBeAttached()
      await expect(footer).toContainText(String(new Date().getFullYear()))
    })

    test('links to the mailing list safely', async ({ page }) => {
      const links = page.locator(`a[href="${MAILING_LIST}"]`)
      expect(await links.count()).toBeGreaterThan(0)
      for (const rel of await links.evaluateAll((els) => els.map((e) => e.getAttribute('rel') ?? ''))) {
        expect(rel).toContain('noopener')
      }
    })

    test('has no horizontal overflow', async ({ page }) => {
      await expectNoOverflow(page)
    })

    test('images have alt text and load', async ({ page }) => {
      await page.evaluate(() =>
        document.querySelectorAll('img[loading="lazy"]').forEach((i) => ((i as HTMLImageElement).loading = 'eager')),
      )
      const imgs = await page
        .locator('img')
        .evaluateAll((els) => (els as HTMLImageElement[]).map((i) => ({ src: i.currentSrc || i.src, alt: i.getAttribute('alt') })))
      for (const i of imgs) expect(i.alt, `alt for ${i.src}`).not.toBeNull()
      await expect
        .poll(() =>
          page.locator('img').evaluateAll((els) => (els as HTMLImageElement[]).every((i) => i.complete && i.naturalWidth > 0)),
        )
        .toBe(true)
    })

    test('has no console or page errors while scrolling', async ({ page, isMobile }) => {
      test.skip(isMobile, 'wheel scrolling is a desktop interaction')
      const errors = trackErrors(page)
      await page.reload()
      await scrollThrough(page)
      expect(errors.list).toEqual([])
    })
  })
}

test.describe('navigation', () => {
  test.describe('desktop', () => {
    test.skip(({ isMobile }) => isMobile)

    for (const [name, path] of [
      ['Courses', '/courses'],
      ['Members', '/members'],
      ['About', '/about'],
      ['Coding competition', '/competition'],
    ] as const) {
      test(`${name} link goes to ${path} and is aria-current`, async ({ page }) => {
        await page.goto('/')
        await page.locator('header nav').getByRole('link', { name }).first().click()
        await expect(page).toHaveURL(path)
        await expect(page.locator('header nav a[aria-current="page"]').first()).toBeVisible()
      })
    }

    test('nav and footer list the four links in order', async ({ page }) => {
      await page.goto('/')
      for (const root of ['header nav', 'footer']) {
        const hrefs = await page.locator(`${root} a[href^="/"]`).evaluateAll((els) => els.map((e) => e.getAttribute('href')))
        const want = ['/courses', '/members', '/about', '/competition']
        expect(hrefs.filter((h) => want.includes(h!))).toEqual(want)
      }
    })
  })

  test.describe('mobile menu', () => {
    test.skip(({ isMobile }) => !isMobile)

    test('Escape closes the menu and returns focus to the toggle', async ({ page }) => {
      await page.goto('/')
      const toggle = page.locator('header button[aria-expanded]').first()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await toggle.click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'true')
      const menu = page.locator(`#${await toggle.getAttribute('aria-controls')}`)
      await expect(menu).toBeVisible()
      await page.keyboard.press('Escape')
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(menu).toBeHidden()
      await expect(toggle).toBeFocused()
    })

    test('choosing Courses navigates and closes the menu', async ({ page }) => {
      await page.goto('/')
      const toggle = page.locator('header button[aria-expanded]').first()
      await toggle.click()
      const menu = page.locator(`#${await toggle.getAttribute('aria-controls')}`)
      await menu.getByRole('link', { name: 'Courses' }).click()
      await expect(page).toHaveURL(/\/courses$/)
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(menu).toBeHidden()
    })
  })
})

test.describe('page content', () => {
  test('legacy URLs redirect permanently', async ({ request }) => {
    for (const [from, to] of [['/programs', '/courses'], ['/code.org', '/competition']]) {
      const res = await request.get(from, { maxRedirects: 0 })
      expect(res.status()).toBe(308)
      expect(res.headers().location).toMatch(new RegExp(`${to}$`))
    }
  })

  test('courses page: heading, facts, anchors, one flier, no stale claims', async ({ page }) => {
    await page.goto('/courses')
    await expect(page.getByRole('heading', { level: 1, name: 'Courses' })).toBeVisible()
    const main = page.locator('main')
    await expect(main).toContainText("Courses change each year. Here's what we offered last year:")
    for (const t of ['Grades 3\u20138', 'Free', 'Online']) await expect(main).toContainText(t)
    for (const id of COURSE_IDS) await expect(page.locator(`#${id}`)).toBeAttached()
    const fliers = page.locator('main figure a[href="/flyer-summer-2026.jpg"]')
    await expect(fliers).toHaveCount(1)
    expect((await main.textContent()) ?? '').not.toMatch(/in person|up to 20|one instructor|contest/i)
  })

  test('competition page: facts, register, poster, Code.org steps', async ({ page }) => {
    await page.goto('/competition')
    await expect(page.getByRole('heading', { level: 1, name: 'Coding competition' })).toBeVisible()
    const main = page.locator('main')
    for (const t of ['Grades K\u20135', 'January 4\u201310, 2027', 'Free']) await expect(main).toContainText(t)
    await expect(main.getByRole('link', { name: /Register/ }).first()).toHaveAttribute('href', REGISTER)
    await expect(main.locator('a[href="/competition-winter-2027.jpg"]').first()).toBeAttached()
    const steps = main.locator('ol')
    await expect(steps.locator('> li')).toHaveCount(3)
    await expect(steps.locator('a[href="https://studio.code.org/"]').first()).toBeAttached()
  })

  test('about page: student-run story, link to members, no grade facts', async ({ page }) => {
    await page.goto('/about')
    await expect(page.getByRole('heading', { level: 1, name: 'Built and run by students' })).toBeVisible()
    const main = page.locator('main')
    await expect(main).toContainText('founded in 2018 by two high-school students')
    await expect(main.getByRole('link', { name: 'Meet the members' })).toHaveAttribute('href', '/members')
    expect((await main.textContent()) ?? '').not.toContain('Grades 3')
  })

  test('members page: current and past teams with photos', async ({ page }) => {
    await page.goto('/members')
    await expect(page.getByRole('heading', { level: 1, name: 'Members' })).toBeVisible()
    const team = (name: string) =>
      page.locator('section').filter({ has: page.getByRole('heading', { level: 2, name }) })
    const current = team('Current team')
    const past = team('Past team')
    for (const n of ['Aydin', 'Victor', 'Ryan', 'Aarav', 'Oliver', 'Minkyul']) await expect(current.first()).toContainText(n)
    for (const n of ['Johnny', 'Ojus']) await expect(past.first()).toContainText(n)
    expect(await page.locator('img[alt^="Photo of "]').count()).toBeGreaterThanOrEqual(10)
  })
})

test.describe('SEO and system routes', () => {
  test('robots.txt mentions the sitemap', async ({ request }) => {
    const res = await request.get('/robots.txt')
    expect(res.status()).toBe(200)
    expect((await res.text()).toLowerCase()).toContain('sitemap')
  })

  test('sitemap.xml lists all five routes', async ({ request }) => {
    const res = await request.get('/sitemap.xml')
    expect(res.status()).toBe(200)
    const xml = await res.text()
    for (const p of ['/courses', '/members', '/about', '/competition']) expect(xml).toContain(p)
    expect((xml.match(/<loc>/g) ?? []).length).toBe(5)
  })

  test('opengraph image is a png', async ({ request }) => {
    const res = await request.get('/opengraph-image')
    expect(res.status()).toBe(200)
    expect(res.headers()['content-type']).toContain('image/png')
  })

  test('unknown route is a branded 404 linking home', async ({ page }) => {
    const res = await page.goto('/nope')
    expect(res?.status()).toBe(404)
    await expect(page.locator('h1')).toHaveCount(1)
    await expect(page.locator('main a[href="/"]').first()).toBeVisible()
    await expect(page.locator('main').getByRole('link', { name: 'Courses' })).toBeVisible()
  })
})
