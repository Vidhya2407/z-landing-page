const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    await page.goto('http://localhost:5173', { waitUntil: 'networkidle', timeout: 30000 });
    
    // Check Light Mode
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'light');
    });
    // Wait a bit for transition
    await page.waitForTimeout(500);
    const lightBg = await page.evaluate(() => window.getComputedStyle(document.body).backgroundColor);
    
    // Check Dark Mode
    await page.evaluate(() => {
      document.documentElement.setAttribute('data-theme', 'dark');
    });
    await page.waitForTimeout(500);
    const darkBg = await page.evaluate(() => window.getComputedStyle(document.body).backgroundColor);
    
    console.log('---BG_RESULTS_START---');
    console.log('LIGHT_BG:' + lightBg);
    console.log('DARK_BG:' + darkBg);
    console.log('---BG_RESULTS_END---');
  } catch (e) {
    console.error('Error:' + e.message);
  } finally {
    await browser.close();
  }
})();
