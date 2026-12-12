const {launchBrowser}=require('./browser-runtime.cjs');
const http=require('node:http'), fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../autovalutazione-app/grammatica');
const server=http.createServer((req,res)=>{const pathname=new URL(req.url,'http://localhost').pathname;const file=path.join(root,pathname==='/'?'index.html':pathname);if(!file.startsWith(root+path.sep))return res.writeHead(403).end();try{res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');res.end(fs.readFileSync(file))}catch{res.writeHead(404).end()}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await launchBrowser();try{
  for(const width of [375,768])for(const track of ['moda','arredo','liuteria']){
    const page=await browser.newPage({viewport:{width,height:812}}),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.route('**/*',route=>{const url=route.request().url();return url.startsWith(`http://127.0.0.1:${server.address().port}/`)?route.continue():route.abort()});
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    await page.locator(`[data-track=${track}]`).click();
    await page.locator('#topic').selectOption('periodo|Principale, coordinate e subordinate');
    await page.locator('#finalCheckButton').click();
    for(let i=0;i<3;i++){
      const card=page.locator('.exercise.active');
      assert.equal(await card.locator('[data-part]').count(),4);
      for(const field of await card.locator('[data-part]').all())await field.fill('prova');
      await page.locator('#nextExercise').click();
    }
    let card=page.locator('.exercise.active');
    assert.match(await card.innerText(),/Riconosci il legame/);
    assert.equal(await card.locator('[data-part]').count(),4);
    assert.doesNotMatch(await card.innerText(),/_{2,}/,'nessun segnaposto residuo');
    await card.locator('[data-part=f1]').fill('coordinata');
    await page.reload();
    await page.locator('#workNav').click();
    card=page.locator('.exercise.active');
    assert.equal(await card.locator('[data-part=f1]').inputValue(),'coordinata');
    assert.equal(await card.locator('[data-part=f2]').inputValue(),'');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    assert.deepEqual(errors,[]);
    await page.close();
    console.log(`PASS struttura periodo: ${track}, ${width}px, campi inline e ripresa.`);
  }
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
