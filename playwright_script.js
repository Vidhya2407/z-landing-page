const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  try {
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle', timeout: 30000 });
    const title = await page.title();
    console.log('PAGE_TITLE: ' + title);
    const text = await page.evaluate(() => document.body.innerText.substring(0, 1000));
    console.log('PAGE_CONTENT_START: ' + text);
    await page.screenshot({ path: 'c:/Users/vidhy/OneDrive/Desktop/New folder 1/.zencoder/screenshot.png', fullPage: true });
    console.log('SCREENSHOT_SAVED');
  } catch (err) {
    console.error('ERROR: ' + err.message);
  } finally {
    process.exit(0);
  }
})();
