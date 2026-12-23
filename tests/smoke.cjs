const { chromium }=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium',headless:true,args:['--no-sandbox']});
 const ctx=await browser.newContext({viewport:{width:1440,height:1000}});
 const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const base=process.env.TEST_URL||'http://127.0.0.1:8765/samara/';
 await page.goto(base);await page.locator('.tile').first().waitFor();
 assert.equal(await page.locator('.tile').count(),9);
 await page.screenshot({path:'/tmp/samara-desktop.png',fullPage:true});
 await page.getByRole('button',{name:'Ver más trabajos'}).click();assert.equal(await page.locator('.tile').count(),17);
 await page.locator('#filters button').filter({hasText:'Gran formato'}).click();assert.equal(await page.locator('.tile').count(),2);
 await page.locator('.tile').last().click();assert(await page.locator('#photo-dialog').isVisible());await page.locator('#next').click();assert.equal(await page.locator('#photo-count').textContent(),'2 / 4');await page.keyboard.press('Escape');
 await page.locator('#filters button').filter({hasText:'Todos'}).click();await page.locator('#search').fill('cristal floral');assert.equal(await page.locator('.tile').count(),0);
 await page.locator('#search').fill('ornamental');assert(await page.locator('.tile').count()>0);await page.locator('#search').fill('');
 await page.locator('#language').click();assert.equal(await page.locator('html').getAttribute('lang'),'en');assert((await page.locator('#whatsapp').getAttribute('href')).includes('Hello'));
 await page.locator('#help').click();assert(await page.locator('#help-dialog').isVisible());await page.locator('#close-help').click();
 await page.locator('#language').click();
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
 const keys=await page.evaluate(async()=>{let x=await caches.keys();return Promise.all(x.map(async k=>(await (await caches.open(k)).keys()).length))});assert(keys.some(n=>n>50));
 await ctx.setOffline(true);await page.reload();await page.locator('.tile').first().waitFor();assert(await page.locator('#offline').isVisible());await page.locator('.tile').first().click();await page.waitForFunction(()=>document.querySelector('#photo-full').naturalWidth>0);await page.keyboard.press('Escape');await ctx.setOffline(false);
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 mobile.on('pageerror',e=>errors.push(e.message));await mobile.goto(base);await mobile.locator('.tile').first().waitFor();await mobile.screenshot({path:'/tmp/samara-mobile.png',fullPage:true});
 // Regression: actual image boxes must keep their natural ratios, at every mobile width.
 for(const width of [320,390,430]){
  await mobile.setViewportSize({width,height:844});
  const selectors=['.work-grid img','.timeline img','.history-intro img'];
  for(const selector of selectors){
   const photos=mobile.locator(selector);
   for(const photo of await photos.all()){
    await photo.scrollIntoViewIfNeeded();
    await photo.evaluate(img=>img.decode());
    const geometry=await photo.evaluate(img=>({ratio:img.naturalWidth/img.naturalHeight,box:img.getBoundingClientRect().width/img.getBoundingClientRect().height,fit:getComputedStyle(img).objectFit,height:img.height,width:img.width,parent:img.parentElement.clientWidth}));
    assert(Math.abs(geometry.ratio/geometry.box-1)<.015,JSON.stringify(geometry));
    assert(geometry.width<=geometry.parent+.5);
    assert.equal(geometry.fit,'contain');
    if(selector!=='.history-intro img')assert(geometry.height<=421);
   }
  }
  assert(await mobile.evaluate(()=>['.work-grid','.timeline'].every(selector=>getComputedStyle(document.querySelector(selector)).gridTemplateColumns.split(' ').length===1)));
 }
 assert(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await mobile.locator('#menu-button').click();assert(await mobile.locator('#nav').isVisible());await mobile.locator('#nav a').first().click();assert.equal(await mobile.locator('#menu-button').getAttribute('aria-expanded'),'false');assert.equal(errors.length,0,errors.join('; '));
 console.log('PASS: desktop/mobile, catalogue, filters, search, images, multiple views, Spanish/English, WhatsApp URL, privacy dialog, service worker precache, offline reload and image, mobile menu; no JS runtime errors.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
