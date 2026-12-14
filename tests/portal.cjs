const {chromium}=require('@playwright/test');
const assert=require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch(require('./browser-options.cjs').browserOptions());
  const page=await browser.newPage({viewport:{width:1440,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.TEST_URL||'http://127.0.0.1:3000');
  await page.locator('.journey-stage canvas').waitFor();
  const canvas=await page.locator('.journey-stage canvas').elementHandle();
  for(const height of [900,672]){
    await page.setViewportSize({width:height===900?1440:1130,height});
    for(const progress of [.6,.84,.96,.999,1.04,1.15,.999,.84,.6]){
      await page.evaluate(p=>scrollTo(0,innerHeight*3*p),progress);
      await page.waitForTimeout(1200);
      assert.ok(Math.abs(await page.locator('.journey-stage .stage-sticky').evaluate(el=>el.getBoundingClientRect().top))<1,'shared viewport stays pinned');
      assert.ok(await canvas.evaluate(el=>el.isConnected),'renderer canvas is reused across boundary');
      assert.equal(await page.locator('.journey-stage .showing-works').count(),progress>1?1:0);
      if(progress>=.96)assert.ok((await page.locator('header').getAttribute('class')).includes('on-dark'),'portal header contrast');
    }
  }
  await page.locator('.talk-link').click();await page.waitForTimeout(100);
  assert.ok(Math.abs(await page.locator('#contact').evaluate(el=>el.getBoundingClientRect().top))<3);
  await page.goto((process.env.TEST_URL||'http://127.0.0.1:3000')+'/#selected-works');await page.waitForTimeout(1200);
  assert.ok(Math.abs(await page.locator('#selected-works').evaluate(el=>el.getBoundingClientRect().top))<3,'direct works anchor');
  assert.deepEqual(errors,[]);await browser.close();console.log('PASS shared pinned portal, renderer reuse, reverse scroll, header contrast, direct contact and Works anchors');
})().catch(e=>{console.error(e);process.exit(1)});

