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
    await page.locator('#topic').selectOption('frase|Soggetto, predicato e oggetto');
    await page.locator('#finalCheckButton').click();
    for(let i=0;i<3;i++){
      const card=page.locator('.exercise.active');
      assert.equal(await card.locator('[data-part]').count(),4);
      for(const field of await card.locator('[data-part]').all())await field.fill('prova');
      await page.locator('#nextExercise').click();
    }
    let card=page.locator('.exercise.active');
    assert.match(await card.innerText(),/Oggetto espresso/);
    assert.equal(await card.locator('[data-part]').count(),4);
    assert.doesNotMatch(await card.innerText(),/_{2,}/,'nessun segnaposto residuo');
    await card.locator('[data-part=f1]').fill('provenienza');
    await page.reload();
    await page.locator('#workNav').click();
    card=page.locator('.exercise.active');
    assert.equal(await card.locator('[data-part=f1]').inputValue(),'provenienza');
    assert.equal(await card.locator('[data-part=f2]').inputValue(),'');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
    // Simula una bozza della precedente banca (formato corrente), con indice
    // ormai diverso ma etichetta della risposta conservata dal browser.
    const previousDraft=await page.evaluate(()=>{
      const key='atelier-draft-v1:ospite', saved=JSON.parse(localStorage.getItem(key));
      const id='ver-soggetto-predicato-oggetto-quiz-01';
      const old=window.ATELIER_REVIEW_BANK.find(item=>item.id===id);
      if(!saved||!old)throw new Error('Bozza o item precedente assente');
      saved.exerciseIds=[id]; saved.index=0; saved.answers={[id]:(old.answer+1)%old.options.length};
      saved.answerLabels={[id]:old.solution}; saved.assessment=true; saved.assessmentVersion=2; saved.format='atelier-draft-v2';
      return saved;
    });
    // L'handler di uscita salva la serie corrente. Inseriamo la bozza
    // precedente dopo quell'handler e prima dell'avvio della pagina ricaricata.
    await page.addInitScript(saved=>localStorage.setItem('atelier-draft-v1:ospite',JSON.stringify(saved)),previousDraft);
    await page.reload();
    await page.locator('#workNav').click();
    card=page.locator('.exercise.active');
    assert.match(await card.innerText(),/gruppo|frase/i);
    const restored=await page.evaluate(()=>{
      const old=window.ATELIER_REVIEW_BANK.find(item=>item.id==='ver-soggetto-predicato-oggetto-quiz-01');
      const checked=document.querySelector('.exercise.active input[type=radio]:checked');
      return {checked:checked?.value,expected:String(old.answer)};
    });
    assert.equal(restored.checked,restored.expected,'la risposta precedente è ricostruita dalla sua etichetta');
    assert.deepEqual(errors,[]);
    await page.close();
    console.log(`PASS soggetto v2: ${track}, ${width}px, campi inline e ripresa.`);
  }
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1});
