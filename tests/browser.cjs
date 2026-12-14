const { chromium } = require('@playwright/test');
const fs = require('node:fs');
(async()=>{
 const browser=await chromium.launch(require('./browser-options.cjs').browserOptions());
 const page=await browser.newPage({viewport:{width:1440,height:900}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});await page.waitForTimeout(1500);
 fs.mkdirSync('artifacts/browser',{recursive:true});
 await page.screenshot({path:'artifacts/browser/hero.png'});
 console.log('Scenes',await page.locator('.scene-enabled').count());
 for(const [name,selector,p] of [['coffee','.hero-stage',.74],['darsi','.journey-stage',.1],['sapa','.journey-stage',.43],['abadi','.journey-stage',.78],['toolkit','.toolkit-stage',.04]]){
  await page.locator(selector).evaluate((el,{p,name})=>scrollTo(0,el.getBoundingClientRect().top+scrollY+(name==="coffee"?innerHeight*3*p:name==="toolkit"?(el.offsetHeight-innerHeight)*p:innerHeight*(3+11*p))),{p,name});await page.waitForTimeout(900);await page.screenshot({path:`artifacts/browser/${name}.png`});
 }
 await page.locator('.talk-link').click();await page.waitForTimeout(100);console.log('Contact jump',await page.locator('#contact').evaluate(el=>el.getBoundingClientRect().top));await page.screenshot({path:'artifacts/browser/contact.png'});
 console.log('Header dark',await page.locator('header').getAttribute('class'));
 console.log('Overflow desktop',await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
 await page.setViewportSize({width:390,height:844});await page.goto('http://127.0.0.1:3000');await page.waitForTimeout(500);await page.screenshot({path:'artifacts/browser/mobile.png'});
 await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.keyboard.press('Escape');console.log('Escape',await page.locator('.menu-toggle').getAttribute('aria-expanded'));
 console.log('Mobile scenes',await page.locator('.scene-enabled').count(),'overflow',await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
 await page.emulateMedia({reducedMotion:'reduce'});await page.setViewportSize({width:1440,height:900});await page.waitForTimeout(500);console.log('Reduced scenes',await page.locator('.scene-enabled').count(),'skill groups',await page.locator('.toolkit-grid article').count());
 console.log('Errors',JSON.stringify(errors));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});



