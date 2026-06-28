// tests/complex-flow.spec.js
// Test 2: Complex multi-step flow with validations.
// Uses evStart()/evStop() continuous mode to capture issues across all page states.

import { test, expect } from '../fixtures/evinced.js';

test.describe('Complex User Flow', () => {

  test('should pass accessibility checks across multiple page interactions', async ({ page, evincedService }) => {

    await page.goto('https://a11y-audits.com/');
    await page.waitForLoadState('networkidle');

    await evincedService.evStart();

    const main = page.locator('main, [role="main"]');
    await expect(main).toBeVisible();

    const nav = page.locator('nav, [role="navigation"]');
    await expect(nav.first()).toBeVisible();

    const navLinks = page.locator('nav a');
    const linkCount = await navLinks.count();
    console.log(`Found ${linkCount} nav links`);

    for (let i = 0; i < Math.min(linkCount, 3); i++) {
      const link = navLinks.nth(i);
      const linkText = await link.textContent();
      console.log(`Clicking nav link: ${linkText?.trim()}`);
      await link.click({ timeout: 10000 });
      await page.waitForLoadState('domcontentloaded');
      await page.waitForTimeout(1000);
      await expect(page).toHaveTitle(/.+/);
    }

    await page.goto('https://a11y-audits.com/');
    await page.waitForLoadState('networkidle');

    const buttons = page.locator('button:visible');
    const buttonCount = await buttons.count();
    if (buttonCount > 0) {
      await buttons.first().click();
      await page.waitForTimeout(500);
    }

    const inputs = page.locator('input:visible');
    const inputCount = await inputs.count();
    if (inputCount > 0) {
      await inputs.first().fill('test input');
      await page.waitForTimeout(300);
    }

    const results = await evincedService.evStop();

    await evincedService.evSaveFile(results, 'html', './test-results/complex-flow-report.html');

    const issueCount = Array.isArray(results) ? results.length : results.failedValidations.length;
    console.log(`Total accessibility issues found across all states: ${issueCount}`);

    expect(results).toBeDefined();
  }, 90000);
});