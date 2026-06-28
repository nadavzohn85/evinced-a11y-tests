// global-setup.js
// Runs once before all tests to authenticate with Evinced

async function globalSetup() {
  const pkg = await import('@evinced/js-playwright-sdk');
  const setCredentials = pkg.default ? pkg.default.setCredentials : pkg.setCredentials;
  try {
    await setCredentials({
      serviceId: '922eff48-df42-cd03-0d83-8f1b7efc2f5a',
      secret: 'dLLkcxp0gVIh90XlCsmLQs3Zo6Pp4Oz7',
    });
  } catch (error) {
    throw new Error('Evinced SDK authorization failure: ' + error.message);
  }
}

export default globalSetup;
