/* Run with Playwright installed and repository served via python -m http.server 8000.
   CHROMIUM_PATH is optional for a standard Playwright installation. */
const { chromium }=require('playwright');
const fs=require('fs'),assert=require('assert/strict');
const base='http://127.0.0.1:8000/en/';
(async()=>{
 const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 const results=[];const p=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true});
 let errors=[];p.on('pageerror',e=>errors.push(String(e)));
 async function run(test,fn){errors=[];try{await fn();results.push({test,pass:true,errors:[...errors]});}catch(e){results.push({test,pass:false,error:String(e).slice(0,350),errors:[...errors]});}}
 async function go(path){await p.goto(base+path,{waitUntil:'domcontentloaded'});}
 const paths=['landings/aura-event','landings/coffee','landings/forma','landings/lumi','landings/move','landings/sayhello','landings/video-lesson','websites/heatline','websites/print-point','apps/math-trainer'];
 for(const slug of paths){
  await run(slug+' form and controls',async()=>{
   await go('projects/'+slug+'/');
   if(['forma','lumi','move','sayhello'].some(x=>slug.endsWith(x))){
    await p.locator('#plan').selectOption({index:1});await p.locator('#range').evaluate(x=>{x.value=x.max;x.dispatchEvent(new Event('input',{bubbles:true}));});
    const [plan,qty,total]=await p.evaluate(()=>[+document.querySelector('#plan').value,+document.querySelector('#range').value,document.querySelector('#total').textContent]);
    assert.equal(total,(plan*qty).toLocaleString('en-US',{style:'currency',currency:'USD'}));await p.locator('#choose').click();assert((await p.locator('#comment').inputValue()).includes(total));
   } else if(slug.endsWith('video-lesson')){
    await p.locator('#centerPlayBtn').click();assert((await p.locator('#playerStatusText').innerText()).includes('playing'));await p.locator('.chapter-btn').nth(2).click();assert((await p.locator('#playerCaption').innerText()).includes('palette'));await p.locator('#openCheckoutBtn').click();await p.locator('#buyerName').fill('');await p.locator('#checkoutForm button[type=submit]').click();assert(await p.locator('#nameError').isVisible());await p.locator('#buyerName').fill('Demo User');await p.locator('#buyerEmail').fill('demo@example.com');await p.locator('#checkoutForm button[type=submit]').click();assert(await p.locator('#deliveryScreen').isVisible());const [download]=await Promise.all([p.waitForEvent('download'),p.locator('#downloadPdfBtn').click()]);assert.equal(download.suggestedFilename(),'FrameSystem-Checklist-Guide.pdf');await p.keyboard.press('Escape');assert(!(await p.locator('#checkoutModal').isVisible()));return;
   } else if(slug.endsWith('math-trainer')){
    await p.locator('#answer-0').fill('150');await p.locator('#answer-form button[type=submit]').click();assert(await p.locator('#feedback.wrong').isVisible());await p.locator('#hint-button').click();assert.equal(await p.locator('.hint-step').count(),1);await p.locator('#answer-0').fill('300*pi');await p.locator('#answer-form button[type=submit]').click();assert(await p.locator('#feedback.correct').isVisible());await p.locator('#solution-button').click();assert(await p.locator('#solution').isVisible());await p.locator('#progress-button').click();const [dl]=await Promise.all([p.waitForEvent('download'),p.locator('#export-progress').click()]);assert.equal(dl.suggestedFilename(),'math-trainer-progress.json');await p.locator('#close-progress').click();await p.reload();assert((await p.locator('#progress-count').innerText()).includes('1 / 19'));return;
   } else if(slug.endsWith('print-point')){const old=await p.locator('#price').innerText();await p.locator('#qty').fill('1000');await p.locator('#qty').dispatchEvent('input');assert.notEqual(await p.locator('#price').innerText(),old);}
   const form=p.locator('form').last();if(await form.count()){for(const el of await form.locator('input, textarea').all()){const type=await el.getAttribute('type');if(['hidden','range','checkbox','radio','submit'].includes(type))continue;const value=type==='email'?'demo@example.com':type==='number'?'1300':type==='date'?'2027-01-01':type==='time'?'12:00':type==='tel'?'2025550100':'Demo User';await el.fill(value).catch(()=>{});}await form.locator('button[type=submit],button:not([type])').last().click();await p.waitForTimeout(200);assert((await form.innerText()).toLowerCase().includes('demo')|| (await p.locator('body').innerText()).toLowerCase().includes('no data')|| (await p.locator('body').innerText()).toLowerCase().includes('no reservation'),'demo feedback not found');}
  });
 }
 await run('Portfolio: filters, cases, mobile navigation',async()=>{await go('');await p.locator('[data-filter=wordpress]').click();assert.equal(await p.locator('.project:visible').count(),3);await p.locator('[data-filter=apps]').click();assert.equal(await p.locator('.project:visible').count(),1);await p.locator('[data-filter=all]').click();assert.equal(await p.locator('.project:visible').count(),13);await p.screenshot({path:'qa/portfolio-desktop.jpg',type:'jpeg',quality:80});await p.setViewportSize({width:390,height:844});await p.locator('.menu-toggle').click();assert(await p.locator('#site-nav').isVisible());await p.locator('.menu-toggle').click();assert(!(await p.locator('#site-nav').isVisible()));assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.screenshot({path:'qa/portfolio-mobile.jpg',type:'jpeg',quality:80});});
 fs.writeFileSync('qa/frontend-interactions.json',JSON.stringify(results,null,2));console.log(results);await browser.close();if(results.some(r=>!r.pass||r.errors.length))process.exit(1);
})().catch(e=>{console.error(e);process.exit(1)});
