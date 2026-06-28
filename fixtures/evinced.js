// fixtures/evinced.js
// Shared fixture — import { test, expect } from here in any test file
// to automatically get evincedService in every test. This is the scale answer (Q5).

import { test as base, expect } from '@playwright/test';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { EvincedSDK } = require('@evinced/js-playwright-sdk');

export const test = base.extend({
  evincedService: async ({ page }, use) => {
    const evincedService = new EvincedSDK(page);
    await use(evincedService);
  },
});

export { expect };
