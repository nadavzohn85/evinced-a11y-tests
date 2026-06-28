// global-setup.js
// Runs once before all tests to authenticate with Evinced

async function globalSetup() {
  const pkg = await import('@evinced/js-playwright-sdk');
  const setCredentials = pkg.default ? pkg.default.setCredentials : pkg.setCredentials;
  try {
    await setCredentials({
      serviceId: process.env.EVINCED_SERVICE_ID,
      secret: process.env.EVINCED_API_KEY,
    });
  } catch (error) {
    throw new Error('Evinced SDK authorization failure: ' + error.message);
  }
}

export default globalSetup;
