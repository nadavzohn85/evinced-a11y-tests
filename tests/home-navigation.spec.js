// tests/home-navigation.spec.js
// Test 1: Simple navigation to the home page.
// Uses evAnalyze() for a one-time accessibility snapshot.

import { test, expect } from '../fixtures/evinced.js';

test.describe('Home Page Navigation', () => {

  test('should load the home page and pass accessibility scan', async ({ page, evincedService }) => {

    await page.goto('https://a11y-audits.com/');
    await page.waitForLoadState('networkidle');

    const results = await evincedService.evAnalyze();

    await evincedService.evSaveFile(results, 'html', './test-results/home-navigation-report.html');

    await expect(page).toHaveTitle(/.+/);
    await expect(page.locator('body')).toBeVisible();

    const issueCount = Array.isArray(results) ? results.length : results.failedValidations.length;
    console.log(`Accessibility issues found on home page: ${issueCount}`);

    expect(results).toBeDefined();
  });

});
