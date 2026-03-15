const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: false,
    userDataDir: "./user_data"
  });

  const page = await browser.newPage();
  await page.goto("https://www.flipkart.com/all/~cs-fcd986f0a357ac4dbc7f91b70631e4b1/pr?sid=zlw,79s,by3&marketplace=FLIPKART&restrictLocale=true");

  // Get all product cards
  const products = await page.$$('.nZIRY7');

  for (let product of products) {
    const title = await page.evaluate(el => {
      return el.querySelector('a.pIpigb')?.innerText;
    }, product);

    console.log(title);
  }
})();
