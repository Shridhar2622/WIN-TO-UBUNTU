const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({
    headless: false,
    defaultViewport: false,
    userDataDir: "./user_data"
  });

  const page = await browser.newPage();
  await page.goto("https://ums.lpu.in/lpuums/StudentDashboard.aspx", {
    waitUntil: 'networkidle2'
  });

  const data=await page.evaluate(()=>{
    return {
        userName: document.querySelector('#p_name')?.innerText,
        cgpa: document.querySelector('#cgpa')?.innerText,
        attendence: document.querySelector('#AttPercent')?.innerText
    }
  })
const {userName,cgpa,attendence}=data;

  console.log(userName);
  console.log(cgpa);
  console.log(attendence);
 
  
})();
