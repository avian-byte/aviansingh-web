import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = [
  '/', '/start-here', '/about', '/track-record', '/writing', '/writing/pipeline-is-not-revenue', '/writing/the-minimum-effective-week', '/writing/every-party-has-to-say-yes',
  '/playbooks', '/playbooks/building-a-sales-team-from-zero', '/playbooks/the-owners-exit-playbook', '/media', '/speaking', '/coaching', '/life', '/reading', '/work-with-avian', '/contact', '/now',
  '/topics/deals', '/topics/systems', '/topics/performance', '/topics/media', '/topics/life', '/topics/tag/sales-leadership', '/privacy', '/terms', '/accessibility',
  '/thanks?form=playbook&playbook=the-big-deal-playbook', '/newsletter/confirmed?status=confirmed', '/newsletter/unsubscribe',
];

for (const path of PAGES) {
  test(`${path} renders, has one h1, a canonical, and no serious axe violations`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    const bad = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(bad.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`)).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test('404 page is branded and returns 404', async ({ page }) => {
  const res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Reading list' }).first()).toBeVisible();
});

test('home: one-page card with numbers only, giving back, who I am, contact; no businesses listed', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('Avian Singh');
  await expect(page.locator('img[alt^="Avian Singh"]').first()).toBeVisible();
  await expect(page.locator('body')).not.toContainText(/CA\$40|retail plaza|public REIT|list your property|listing alert/i);
  await expect(page.locator('body')).not.toContainText(/HUCON|Billion|Tricity|Crosslinx|Eglinton|Ashbridges|Hot Foot|G\+D|Giesecke|(?<!Benjamin )Graham|CBRE|Brookfield/);
  for (const n of ['Since 2020', '100+', '$3B+', '$1.2B', '13', '0 → 10+']) await expect(page.locator('#numbers .num', { hasText: n }).first()).toBeVisible();
  for (const id of ['numbers', 'giving-back', 'who', 'contact']) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.getByTestId('contact-deals')).toHaveAttribute('href', /westridge.*utm_source=aviansingh\.com.*#contact$/);
  await expect(page.getByTestId('contact-speaking')).toHaveAttribute('href', '/speaking#request');
  await expect(page.getByTestId('contact-alpha')).toHaveAttribute('href', '/coaching#enquire');
  await expect(page.getByTestId('contact-linkedin')).toHaveAttribute('href', 'https://www.linkedin.com/in/aviansingh');
  await expect(page.locator('#who a[href="/reading"]')).toBeVisible();
  const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
  const person = ld.map((t) => JSON.parse(t)).flat().find((x) => x['@type'] === 'Person');
  expect(person.sameAs).toContain('https://www.linkedin.com/in/aviansingh');
  expect(person.jobTitle).toBe('Founder & CEO');
});

test('card scope: secondary pages stay reachable but are noindex and out of the sitemap', async ({ page, request }) => {
  for (const path of ['/writing', '/coaching', '/life', '/about', '/work-with-avian']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  }
  for (const path of ['/', '/reading', '/speaking']) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
  }
  const sm = await (await request.get('/sitemap.xml')).text();
  expect(sm).toContain('/reading');
  expect(sm).not.toContain('/writing');
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  for (const name of ['Writing', 'Playbooks', 'Coaching', 'Life']) await expect(nav.getByRole('link', { name, exact: true })).toHaveCount(0);
});

test('newsletter: The Close is on hold; every sign-up points to the Westridge Letter', async ({ page, request }) => {
  const r = await request.get('/newsletter', { maxRedirects: 0 });
  expect(r.status()).toBe(307);
  expect(r.headers()['location']).toMatch(/\/insights\?utm_source=aviansingh\.com.*#letter-title$/);
  for (const path of ['/', '/life', '/writing', '/writing/pipeline-is-not-revenue', '/start-here']) {
    await page.goto(path);
    await expect(page.locator('body')).not.toContainText('The Close');
    await expect(page.locator('body')).not.toContainText('every other Sunday');
    await expect(page.locator('form[action="/api/newsletter"]')).toHaveCount(0);
  }
  await page.goto('/writing');
  await expect(page.getByTestId('letter-writing-index')).toHaveAttribute('href', /\/insights\?utm_source=aviansingh\.com&utm_medium=referral&utm_campaign=letter-writing-index#letter-title$/);
  await page.goto('/coaching');
  await expect(page.getByRole('checkbox', { name: /The Close/ })).toHaveCount(0);
});

test('reading: shelf grouped by category with the two musts first, Book ItemList JSON-LD', async ({ page }) => {
  await page.goto('/reading');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('books');
  const shelf = page.getByTestId('shelf');
  await expect(shelf.getByRole('heading', { level: 2 }).first()).toHaveText('Strategy');
  await expect(shelf.locator('li').first()).toContainText('The Art of War');
  await expect(shelf).toContainText('The Bible');
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((t) => JSON.parse(t));
  const list = ld.find((x) => x['@type'] === 'ItemList');
  expect(list.itemListElement.length).toBeGreaterThanOrEqual(25);
  expect(list.itemListElement[0].item['@type']).toBe('Book');
  await page.goto('/life');
  await expect(page.getByRole('link', { name: 'Why each one is on the shelf' })).toHaveAttribute('href', '/reading');
  await expect(page.locator('footer').getByRole('link', { name: 'Reading list' })).toHaveAttribute('href', '/reading');
});

test('speaking request routes and confirms', async ({ page }) => {
  await page.goto('/speaking');
  const f = page.getByTestId('speaking-form');
  await f.getByLabel('Your name', { exact: true }).fill('E2E Organiser');
  await f.getByLabel('Email', { exact: true }).fill('organiser@example.com');
  await f.getByLabel('Organisation or show', { exact: true }).fill('Test Summit');
  await f.getByLabel('Format', { exact: true }).selectOption('Panel');
  await f.getByLabel('What should they leave with?', { exact: true }).fill('A system for building a sales team.');
  await f.getByRole('checkbox', { name: /I agree/ }).check();
  await f.getByRole('button', { name: 'Send the request' }).click();
  await expect(page.getByTestId('speaking-done')).toBeVisible();
});

test('playbook form redirects to the download, and the PDF is served', async ({ page, request }) => {
  await page.goto('/playbooks/the-big-deal-playbook');
  const f = page.getByTestId('playbook-form');
  await f.getByLabel('First name', { exact: true }).fill('E2E');
  await f.getByLabel('Email', { exact: true }).fill('reader@example.com');
  await f.getByRole('checkbox', { name: /Email me this playbook/ }).check();
  await f.getByRole('button', { name: 'Get the playbook' }).click();
  await expect(page).toHaveURL(/\/thanks\?form=playbook&playbook=the-big-deal-playbook/);
  await expect(page.getByTestId('thanks-pdf')).toBeVisible();
  const pdf = await request.get('/playbooks/the-big-deal-playbook/pdf');
  expect(pdf.headers()['content-type']).toBe('application/pdf');
  expect((await pdf.body()).subarray(0, 4).toString()).toBe('%PDF');
});

test('forms work without JavaScript (303 to /thanks)', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/contact');
  const f = page.getByTestId('contact-form');
  await f.getByLabel('Your name', { exact: true }).fill('No JS');
  await f.getByLabel('Email', { exact: true }).fill('nojs@example.com');
  await f.getByLabel('About', { exact: true }).selectOption('Media');
  await f.getByLabel('Message', { exact: true }).fill('Hello without JavaScript.');
  await f.getByRole('checkbox', { name: /I agree/ }).check();
  await f.getByRole('button', { name: 'Send' }).click();
  await expect(page).toHaveURL(/\/thanks\?form=contact/);
  await ctx.close();
});

test('work-with router: deals go to Westridge, others to their forms', async ({ page }) => {
  await page.goto('/work-with-avian');
  await expect(page.getByTestId('route-deals')).toHaveAttribute('href', /westridge.*\/\?utm_source=aviansingh\.com.*#contact$/);
  await expect(page.getByTestId('route-speaking')).toHaveAttribute('href', '/speaking#request');
  await expect(page.getByTestId('route-coaching')).toHaveAttribute('href', '/coaching#enquire');
  await expect(page.getByTestId('consulting-form')).toBeVisible();
  await expect(page.getByTestId('partnership-form')).toBeVisible();
});

test('machine endpoints: feed, sitemap, robots, OG, framework image, one-sheet', async ({ request }) => {
  const feed = await request.get('/writing/feed.xml');
  expect(feed.headers()['content-type']).toContain('rss+xml');
  expect(await feed.text()).toContain('<item>');
  const sm = await request.get('/sitemap.xml');
  expect(await sm.text()).toContain('/speaking');
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:');
  for (const u of ['/opengraph-image', '/writing/pipeline-is-not-revenue/opengraph-image', '/playbooks/the-big-deal-playbook/opengraph-image', '/writing/pipeline-is-not-revenue/framework.png', '/apple-icon']) {
    const r = await request.get(u);
    expect(r.status(), u).toBe(200);
    expect(r.headers()['content-type'], u).toContain('image/png');
  }
  const os = await request.get('/speaking/one-sheet.pdf');
  expect(os.headers()['content-type']).toBe('application/pdf');
});

test('security headers are set', async ({ request }) => {
  const r = await request.get('/');
  const h = r.headers();
  expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
  expect(h['strict-transport-security']).toContain('max-age=');
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['x-powered-by']).toBeUndefined();
});

test('mobile menu opens and lists the main pages', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  await page.getByText('Menu', { exact: true }).click();
  await expect(page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Speaking' })).toBeVisible();
});

test('coaching: clip has a poster, controls and a pause button; reduced motion never autoplays', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/coaching');
  const v = page.locator('video');
  await expect(v).toHaveAttribute('poster', /alpha-training-session-poster\.jpg/);
  await expect(v).toHaveAttribute('controls', '');
  await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
  await v.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  expect(await v.evaluate((el: HTMLVideoElement) => el.paused)).toBe(true);
  await ctx.close();
});

test('family photo appears once, on the card, captioned only "Family first."; never on other pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('img[src*="family-first"]')).toHaveCount(1);
  await expect(page.locator('figcaption', { hasText: 'Family first.' })).toHaveText('Family first.');
  for (const path of ['/about', '/life', '/speaking', '/coaching', '/reading']) {
    await page.goto(path);
    await expect(page.locator('img[src*="family-first"]')).toHaveCount(0);
  }
});

test('privacy: no athlete identifiable anywhere; Hot Foot Coffee hidden from the card; media hub hidden', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('venture-hot-foot')).toHaveCount(0);
  await expect(page.locator('img[src*="hot-foot-coffee-booth"]')).toHaveCount(0);
  await expect(page.locator('video source[src*="alpha-training-session"]').first()).toHaveCount(1);
  await expect(page.locator('footer').getByRole('link', { name: 'Media', exact: true })).toHaveCount(0);
  for (const path of ['/', '/coaching', '/about', '/life']) {
    await page.goto(path);
    await expect(page.locator('img[src*="alpha-training-field"]')).toHaveCount(0);
    await expect(page.locator('video source[src*="alpha-training-garage"]')).toHaveCount(0);
  }
  await page.goto('/media');
  await expect(page.locator('body')).not.toContainText('Eusébio');
});
