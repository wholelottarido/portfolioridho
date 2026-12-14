const { chromium } = require('@playwright/test');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch(require('./browser-options.cjs').browserOptions());
 const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const [width,height] of [[1440,900],[1130,672],[1024,768],[390,844],[360,800]]){
  await page.setViewportSize({width,height});await page.goto('http://127.0.0.1:3000');await page.waitForTimeout(600);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`overflow ${width}`);
  assert.equal(await page.locator('.scene-enabled').count(),width>900?2:0);
  await page.locator('.talk-link').click();await page.waitForTimeout(180);
  assert.ok(Math.abs(await page.locator('#contact').evaluate(el=>el.getBoundingClientRect().top))<3,'instant contact');
  assert.ok((await page.locator('header').getAttribute('class')).includes('on-dark'));
  await page.screenshot({path:`artifacts/browser/contact-${width}.png`});
  if(width<900){await page.getByRole('button',{name:'Open menu',exact:true}).click();await page.locator('#mobile-nav a').first().click();assert.equal(await page.locator('.menu-toggle').getAttribute('aria-expanded'),'false');}
  console.log(`PASS viewport ${width}x${height}`);
 }
 await page.setViewportSize({width:1440,height:900});await page.goto('http://127.0.0.1:3000/#skills');await page.waitForTimeout(900);
 assert.ok(Math.abs(await page.locator('#skills').evaluate(el=>el.getBoundingClientRect().top))<3,'hash reload');
 for(let i=0;i<6;i++) {await page.getByRole('button',{name:`Chapter ${i+1}:`,exact:false}).last().click();await page.waitForTimeout(400);await page.screenshot({path:`artifacts/browser/toolkit-${i+1}.png`});}
 await page.locator('.toolkit-stage').getByRole('button',{name:'Pause 3D',exact:true}).click();assert.equal(await page.locator('.toolkit-stage').getByRole('button',{name:'Resume 3D'}).getAttribute('aria-pressed'),'true');
 await page.locator('.toolkit-stage canvas').evaluate(c=>c.dispatchEvent(new Event('webglcontextlost',{cancelable:true})));await page.waitForTimeout(300);assert.equal(await page.locator('.toolkit-grid article').count(),6);console.log('PASS context loss fallback');
 await page.emulateMedia({reducedMotion:'reduce'});await page.waitForTimeout(200);assert.equal(await page.locator('.scene-enabled').count(),0);assert.equal(await page.locator('.toolkit-grid article').count(),6);
 for(const slug of ['darsi-nurse','sapadarsi-sapabidan','abadi-jaya-film','calmify','kaki-lima']){const response=await page.goto(`http://127.0.0.1:3000/projects/${slug}`);assert.equal(response.status(),200);assert.ok(await page.getByText('Back to Home').first().isVisible());}
 assert.equal((await page.request.get('http://127.0.0.1:3000/cv.pdf')).status(),200);
 assert.deepEqual(errors,[]);console.log('PASS deep links, six chapters, pause, reduced motion, five routes, CV, no JS errors');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});



