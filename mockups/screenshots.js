const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.join(__dirname, 'screenshots');
const PAGES = ['index.html', 'explore.html', 'product-detail.html', 'contact.html'];

async function takeScreenshots() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  const browser = await chromium.launch();
  
  const viewports = [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 375, height: 812 }
  ];

  const themes = ['light', 'dark'];

  for (const page of PAGES) {
    const pageName = page.replace('.html', '');
    
    for (const viewport of viewports) {
      for (const theme of themes) {
        const context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          deviceScaleFactor: 2
        });

        const pageObj = await context.newPage();
        
        // Set theme via localStorage and data-theme attribute before page loads
        await pageObj.addInitScript((t) => {
          localStorage.setItem('baligo-theme-preference', t);
          document.documentElement.setAttribute('data-theme', t);
        }, theme);

        const filePath = path.join(__dirname, page);
        await pageObj.goto(`file:///${filePath.replace(/\\/g, '/')}`);
        await pageObj.waitForTimeout(1500); // Wait for images/fonts to load

        const screenshotPath = path.join(OUTPUT_DIR, `${pageName}-${viewport.name}-${theme}.png`);
        await pageObj.screenshot({ path: screenshotPath, fullPage: true });
        console.log(`Captured: ${screenshotPath}`);

        await context.close();
      }
    }
  }

  // Capture mega menu open state (desktop, light)
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2
  });
  const pageObj = await context.newPage();
  await pageObj.goto(`file:///${path.join(__dirname, 'index.html').replace(/\\/g, '/')}`);
  await pageObj.waitForTimeout(500);
  
  // Click "Places to See" to open mega menu
  const megaMenuTrigger = pageObj.locator('text=Places to See').first();
  if (await megaMenuTrigger.count() > 0) {
    await megaMenuTrigger.click();
    await pageObj.waitForTimeout(300);
    await pageObj.screenshot({ path: path.join(OUTPUT_DIR, 'mega-menu-open.png'), fullPage: false });
    console.log('Captured: mega-menu-open.png');
  }

  await context.close();
  await browser.close();
  console.log('\nAll screenshots saved to:', OUTPUT_DIR);
}

takeScreenshots().catch(console.error);
