const {chromium}=require('@playwright/test');const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch(require('./browser-options.cjs').browserOptions());const page=await browser.newPage({viewport:{width:1440,height:900}});await page.goto('http://127.0.0.1:3000');await page.waitForTimeout(500);await page.locator('.talk-link').click();await page.waitForTimeout(250);
 for(const [i,x,y] of [[0,30,110],[1,1410,110],[2,80,850],[3,1410,870]]){await page.mouse.move(x,y);await page.waitForTimeout(400);assert.ok(await page.locator(`.corner-${i} canvas`).isVisible(),`corner ${i}`);await page.screenshot({path:`artifacts/browser/corner-${i}.png`});}
 await page.locator('#contact h2').hover();assert.equal(await page.locator('.corner-object').isVisible(),false);console.log('PASS four corners and heading exclusion');
 await page.goto('http://127.0.0.1:3000');await page.waitForTimeout(500);for(const p of [.1,.7,.3,.9,.1]){await page.locator('.journey-stage').evaluate((el,p)=>scrollTo(0,el.offsetTop+innerHeight*(3+11*p)),p);await page.waitForTimeout(300);}assert.ok((await page.locator('.work-copy').innerText()).includes('DARSI Nurse'));await page.mouse.wheel(0,150);await page.waitForTimeout(200);await page.locator('.talk-link').click();assert.ok(Math.abs(await page.locator('#contact').evaluate(el=>el.getBoundingClientRect().top))<3);
 await page.goto('http://127.0.0.1:3000/#about');await page.goto('http://127.0.0.1:3000/#skills');await page.goBack();assert.equal(new URL(page.url()).hash,'#about');console.log('PASS reverse scroll, wheel, anchor, browser history');
 const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:1440,height:900}});await nojs.goto('http://127.0.0.1:3000');assert.equal(await nojs.locator('.toolkit-grid article').count(),6);assert.equal(await nojs.locator('.scene-enabled').count(),0);console.log('PASS no-JavaScript content fallback');await browser.close();})().catch(e=>{console.error(e);process.exit(1)});



