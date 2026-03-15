const puppeteer = require("puppeteer");

(async () => {
  const items = [];

  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: null,
    userDataDir: "./user_data",
  });

  const page = await browser.newPage();
  await page.goto(
    "https://www.amazon.in/s?i=computers&rh=n%3A1375458031&s=popularity-rank&fs=true&ref=lp_1375458031_sar",
    { waitUntil: "domcontentloaded" }
  );

  let pageNumber = 1;

  while (true) {
    console.log("Scraping page", pageNumber);

    // Wait for products
    await page.waitForSelector('[data-component-type="s-search-result"]');

    // Scrape products
    const data = await page.evaluate(() => {
      const results = [];
      const cards = document.querySelectorAll("div.s-result-item[data-asin]");

      cards.forEach(card => {
        results.push({
          title: card.querySelector("h2 span")?.innerText,
          price: card.querySelector(".a-price-whole")?.innerText,
          img: card.querySelector(".s-image")?.src
        });
      });

      return results;
    });

    items.push(...data);

    // Find Next button
    const nextBtn = await page.$("a.s-pagination-next");

    if (!nextBtn) {
      console.log("No more pages.");
      break;
    }

    // Click Next
    await Promise.all([
      nextBtn.click(),
      page.waitForNavigation({ waitUntil: "domcontentloaded" })
    ]);

    pageNumber++;
  }

  console.log(items);
  await browser.close()

})();
