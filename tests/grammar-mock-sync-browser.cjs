// Synthetic two-device round trip; routes intercept all network traffic.
const {launchBrowser}=require('./browser-runtime.cjs'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
(async()=>{
 const browser=await launchBrowser(),events=[],root=path.resolve(__dirname,'../autovalutazione-app/grammatica');
 const makePage=async()=>{
  const context=await browser.newContext({viewport:{width:375,height:812}}),page=await context.newPage();
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(u.hostname==='accounts.google.com')return route.fulfill({contentType:'text/javascript',body:'window.google={accounts:{}};'});
   if(u.hostname==='didattica.stradilab.org'&&u.pathname==='/stradilab-auth.js')return route.fulfill({contentType:'text/javascript',body:"window.StradilabAuth={idToken:()=> 'synthetic',init:o=>setTimeout(()=>o.onReady({email:'test@example.edu'}),0)};"});
   if(u.hostname==='deepstrad.stradilab.org'){
    const headers={'access-control-allow-origin':'https://didattica.stradilab.org','access-control-allow-headers':'Authorization,Content-Type','access-control-allow-methods':'GET,POST,OPTIONS'};
    if(route.request().method()==='OPTIONS')return route.fulfill({status:204,headers});
    let body;
    if(u.pathname.endsWith('/profile'))body={ok:true,email:'test@example.edu',authorized:true,teacher:false};
    else if(route.request().method()==='POST'){
     const event=route.request().postDataJSON();
     assert.deepEqual(Object.keys(event).sort(),['eventId','activityId','area','correct','total','durationMs','mode'].sort());
     assert.equal(event.area,'generale');assert.equal(event.mode,'closed');assert.match(event.activityId,/^simulazione-[0-9a-f-]{36}$/);
     const saved={...event,stars:0,savedAt:new Date().toISOString()};events.push(saved);body={ok:true,event:saved};
    }else body={ok:true,events,nextCursor:null};
    return route.fulfill({headers,contentType:'application/json',body:JSON.stringify(body)});
   }
   if(u.hostname!=='didattica.stradilab.org')return route.abort();
   const file=u.pathname.endsWith('/')?'index.html':u.pathname.replace(/^\/grammatica\//,''),source=path.join(root,file);
   try{return route.fulfill({contentType:file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html',body:fs.readFileSync(source)})}catch{return route.fulfill({status:404,body:''})}
  });
  await page.goto('https://didattica.stradilab.org/grammatica/');
  await page.locator('#accountStatus').filter({hasText:'Accesso verificato'}).waitFor();
  if(await page.locator('#trackChoice').isVisible())await page.locator('[data-track=moda]').click();
  return {context,page};
 };
 try{
  const first=await makePage();await first.page.locator('#mockExamButton').click();
  const count=await first.page.locator('.exercise').count();assert(count>0);
  for(let i=0;i<count;i++){
   const card=first.page.locator('.exercise.active'),radio=card.locator('input[type=radio]'),fields=card.locator('input:not([type=radio]),textarea'),tokens=card.locator('[data-token]');
   if(await radio.count())await radio.first().check();else if(await fields.count())for(let j=0;j<await fields.count();j++)await fields.nth(j).fill('prova');else if(await tokens.count())await tokens.first().click();else throw Error('Unsupported question');
   if(i<count-1)await first.page.locator('#nextExercise').click();else await first.page.locator('#checkSeriesButton').click();
  }
  await first.page.waitForFunction(()=>document.querySelector('#syncStatus').textContent.includes('Progressi confermati su Drive'));
  assert.equal(events.length,1);assert.equal(events[0].stars,0);
  const second=await makePage();await second.page.waitForFunction(()=>JSON.parse(localStorage.getItem('atelier-events-v1:test@example.edu')||'[]').some(e=>e.remote&&e.area==='generale'));
  await second.page.locator('.bottom a[href="#progress"]').click();
  const text=await second.page.locator('#progressList').innerText();assert.match(text,/Simulazione generale/);assert.match(text,/Confermato su Drive/);assert.match(text,/nessuna stellina/);
  await first.page.evaluate(()=>localStorage.setItem('atelier-events-v1:test@example.edu',''));
  await first.page.locator('.bottom a[href="#home"]').click();
  await first.page.locator('#mockExamButton').click();
  for(let i=0;i<count;i++){
   const card=first.page.locator('.exercise.active'),radio=card.locator('input[type=radio]'),fields=card.locator('input:not([type=radio]),textarea'),tokens=card.locator('[data-token]');
   if(await radio.count())await radio.first().check();else if(await fields.count())for(let j=0;j<await fields.count();j++)await fields.nth(j).fill('prova');else if(await tokens.count())await tokens.first().click();else throw Error('Unsupported question');
   if(i<count-1)await first.page.locator('#nextExercise').click();else await first.page.locator('#checkSeriesButton').click();
  }
  assert.equal(await first.page.evaluate(()=>localStorage.getItem('atelier-events-v1:test@example.edu')),'');
  assert.match(await first.page.locator('#seriesResult').innerText(),/Salvataggio non riuscito/);
  await first.page.locator('.bottom a[href="#progress"]').click();
  await first.page.evaluate(()=>{window.__capture=null;URL.createObjectURL=blob=>{window.__capture=blob.text();return 'blob:synthetic'};HTMLAnchorElement.prototype.click=function(){};});
  await first.page.locator('#exportProgress').click();const exported=JSON.parse(await first.page.evaluate(()=>window.__capture));assert.equal(exported.unreadableEventsRaw,'');assert(exported.draft);
  await first.context.close();await second.context.close();console.log('PASS synthetic mock two-device sync and corrupt storage recovery export');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
