const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

(async () => {
  const url = process.env.URL || 'http://localhost:5173';
  const outPath = path.resolve(__dirname, '..', 'screenshot.png');

  try {
    const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    page.setViewport({ width: 1280, height: 900 });
    await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
    await page.screenshot({ path: outPath, fullPage: true });
    console.log('Screenshot saved to', outPath);
    await browser.close();
    process.exit(0);
  } catch (err) {
    console.error('Screenshot failed:', err.message || err);
    process.exit(1);
  }
})();
