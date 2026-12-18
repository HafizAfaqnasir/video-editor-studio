// Playwright that starts our Chrome in cache/puppeteer (PLAYWRIGHT_CHROME) instead of needing its own browser download.
const pw = require('../../../repos/pdf-skills/node/node_modules/playwright');
const launch = pw.chromium.launch.bind(pw.chromium);
pw.chromium.launch = (o = {}) =>
  launch(o.executablePath || o.channel || !process.env.PLAYWRIGHT_CHROME ? o : { ...o, executablePath: process.env.PLAYWRIGHT_CHROME });
module.exports = pw;
