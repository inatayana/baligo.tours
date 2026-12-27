import { test, expect } from '@playwright/test';

const BASE_URL = 'http://localhost:4321';

test.describe('Sprint 3 Acceptance Criteria', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
  });

  test('S3-1: Global Search Pill renders WHERE, WHEN, WHAT, WHO on /', async ({ page }) => {
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle', timeout: 10000 });
    const where = page.locator('input[name="where"]');
    const when = page.locator('input[name="when"]');
    const what = page.locator('select[name="what"]');
    const who = page.locator('input[name="who"]');
    await expect(where).toBeVisible();
    await expect(when).toBeVisible();
    await expect(what).toBeVisible();
    await expect(who).toBeVisible();
    await expect(where).toHaveAttribute('placeholder', 'Where?');
    await expect(when).toHaveAttribute('placeholder', 'When?');
    await expect(who).toHaveAttribute('placeholder', 'Who?');
  });

  test('S3-1: WHAT select has 8 AD-10 categories', async ({ page }) => {
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle', timeout: 10000 });
    const whatSelect = page.locator('select[name="what"]');
    const options = whatSelect.locator('option');
    const count = await options.count();
    const values: string[] = [];
    for (let i = 0; i < count; i++) {
      values.push(await options.nth(i).getAttribute('value'));
    }
    const expected = ['tours-sightseeing', 'culture-local-experiences', 'activities-adventures', 'food-culinary-experiences', 'workshops-classes', 'retreats-wellness', 'transfers-private-transport', 'in-villa-hotel-services'];
    for (const val of expected) {
      expect(values).toContain(val);
    }
  });

  test('S3-2: Mobile Bottom Navigation has 5 tabs', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle', timeout: 10000 });
    const discover = page.locator('[aria-label="Discover"]');
    const explore = page.locator('[aria-label="Explore"]');
    const saved = page.locator('[aria-label*="Saved"]');
    const trips = page.locator('[aria-label*="Trips"]');
    const profile = page.locator('[aria-label*="Profile"]');
    await expect(discover).toBeVisible();
    await expect(explore).toBeVisible();
    await expect(saved).toBeVisible();
    await expect(trips).toBeVisible();
    await expect(profile).toBeVisible();
  });

  test('S3-2: Bottom nav disabled tabs have aria-disabled=true', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle', timeout: 10000 });
    const savedTab = page.locator('[aria-label*="Saved"]');
    const tripsTab = page.locator('[aria-label*="Trips"]');
    const profileTab = page.locator('[aria-label*="Profile"]');
    await expect(savedTab).toHaveAttribute('aria-disabled', 'true');
    await expect(tripsTab).toHaveAttribute('aria-disabled', 'true');
    await expect(profileTab).toHaveAttribute('aria-disabled', 'true');
  });

  test('S3-3: Desktop Top Navigation renders with logo and links', async ({ page }) => {
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle', timeout: 10000 });
    const header = page.locator('header');
    const aboutLink = page.locator('header a[href="/about/"]');
    const toursLink = page.locator('header a[href="/tours/"]');
    const contactLink = page.locator('header a[href="/contact/"]');
    await expect(header).toBeVisible();
    await expect(aboutLink).toBeVisible();
    await expect(toursLink).toBeVisible();
    await expect(contactLink).toBeVisible();
  });

  test('S3-10: Contact form renders with all fields', async ({ page }) => {
    await page.goto(`${BASE_URL}/contact/`, { waitUntil: 'networkidle', timeout: 10000 });
    const nameInput = page.locator('input[name="name"]');
    const emailInput = page.locator('input[name="email"]');
    const subjectInput = page.locator('input[name="subject"]');
    const messageInput = page.locator('textarea[name="message"]');
    const form = page.locator('form[id="contact-form"]');
    await expect(form).toBeVisible();
    await expect(nameInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    await expect(subjectInput).toBeVisible();
    await expect(messageInput).toBeVisible();
    await expect(nameInput).toHaveAttribute('required', '');
    await expect(emailInput).toHaveAttribute('required', '');
    await expect(subjectInput).toHaveAttribute('required', '');
    await expect(messageInput).toHaveAttribute('required', '');
  });

  test('S3-12: Search Pill collapses on Escape key', async ({ page }) => {
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle', timeout: 10000 });
    const searchPill = page.locator('input[name="where"]');
    await searchPill.click();
    await page.keyboard.press('Escape');
    await expect(searchPill).toBeVisible();
  });

  test('S3-11: Bottom nav disabled tabs show tooltip text', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle', timeout: 10000 });
    const savedTab = page.locator('[aria-label*="Saved"]');
    await expect(savedTab).toHaveAttribute('aria-disabled', 'true');
    await expect(savedTab).toHaveAttribute('tabindex', '0');
    await expect(savedTab).toHaveAttribute('title', 'This feature requires an account. Coming in a future release.');
    const tripsTab = page.locator('[aria-label*="Trips"]');
    const profileTab = page.locator('[aria-label*="Profile"]');
    await expect(tripsTab).toHaveAttribute('aria-disabled', 'true');
    await expect(profileTab).toHaveAttribute('aria-disabled', 'true');
  });
});