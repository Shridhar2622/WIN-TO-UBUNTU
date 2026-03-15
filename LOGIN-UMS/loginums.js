const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: false,
  });

  const page = await browser.newPage();

  await page.goto("https://ums.lpu.in/lpuums/", {
    waitUntil: "networkidle2",
  });

  await page.waitForSelector("#txtU");

  await page.evaluate(() => {
    // REAL DOM here
    const user = document.querySelector("#txtU");
    const pass = document.querySelector("#TxtpwdAutoId_8767");

    user.value = "12317785";
    pass.value = "Pshridhar@2622";
  });

})();
