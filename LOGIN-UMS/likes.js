const puppeteer = require("puppeteer");

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: false,
    userDataDir: "./user_data"
  });

  const page = await browser.newPage();
  await page.goto("https://www.youtube.com/watch?v=eSQZ_eO6gwA", {
    waitUntil: "networkidle2"
  });

  await page.waitForTimeout(4000);

  await page.evaluate(() => {
    // Step 1: go into like-button-view-model
    const likeVM = document.querySelector("like-button-view-model");
    if (!likeVM) return console.log("No like VM");

    const likeShadow = likeVM.shadowRoot;

    // Step 2: go into toggle-button-view-model
    const toggleVM = likeShadow.querySelector("toggle-button-view-model");
    const toggleShadow = toggleVM.shadowRoot;

    // Step 3: go into button-view-model
    const buttonVM = toggleShadow.querySelector("button-view-model");
    const buttonShadow = buttonVM.shadowRoot;

    // Step 4: finally reach the text
    const text = buttonShadow.querySelector(".yt-spec-button-shape-next__button-text-content");

    if (text) {
      text.innerText = "120";
      console.log("Changed 😈");
    } else {
      console.log("Text not found");
    }
  });

})();
