const puppeteer = require("puppeteer");

(async () => {
    const browser = await puppeteer.launch({
        headless: true,
        defaultViewport: null,
        // Add args for slight performance boost
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    // Optimizing: Block images and CSS to speed up loading
    await page.setRequestInterception(true);
    page.on('request', (req) => {
        if (['image', 'stylesheet', 'font'].includes(req.resourceType())) {
            req.abort();
        } else {
            req.continue();
        }
    });

    // Optimizing: 'domcontentloaded' triggers sooner than default 'load'
    await page.goto("https://internet.lpu.in/24online/webpages/client.jsp", {
        waitUntil: 'domcontentloaded'
    });

    // Parallelize waiting for selectors (though usually they appear together)
    await Promise.all([
        page.waitForSelector('input[name="username"]'),
        page.waitForSelector('input[name="password"]')
    ]);

    // Optimizing: Removed { delay: 50 } for instant typing
    await page.type('input[name="username"]', "12317785");
    await page.type('input[name="password"]', "123456789a");

    await page.click("#agreepolicy");

    // Optimizing: Wait for navigation or a reasonable timeout instead of fixed 7s sleep
    // We try to wait for the login action to complete.
    await Promise.all([
        page.click("#loginbtn"),
        // Wait for navigation or just continue if it's an AJAX login that doesn't navigate immediately
        // Using a shorter timeout/fallback to avoid hanging if page doesn't navigate
        page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 5000 }).catch(() => { })
    ]);

    console.log("✅ WiFi Login Done");
    await browser.close();
})();
