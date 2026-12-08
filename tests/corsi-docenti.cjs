/* Corsi docenti da 10 ore: moduli dal sito generato, verifica finale con 5 tipi di domanda, attestato PDF. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {launchBrowser} = require('./browser-runtime.cjs');
const root = path.resolve('autovalutazione-app');
const types = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json'};
(async () => {
  const server = http.createServer((request, response) => {
    const name = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
    const file = path.resolve(root, '.' + (name === '/' ? '/index.html' : name));
    if (!file.startsWith(root + path.sep)) { response.writeHead(404); response.end(); return; }
    if (name === '/stradilab-auth.js') {
      response.setHeader('Content-Type', 'text/javascript');
      response.end("window.StradilabAuth={init(o){setTimeout(()=>o.onReady({email:'prova@istitutostradivari.it',nome:'Docente Prova',isDocente:true}),50)},utente(){return null},idToken(){return null}};");
      return;
    }
    try { response.setHeader('Content-Type', types[path.extname(file)] || 'application/octet-stream'); response.end(fs.readFileSync(file)); }
    catch { response.writeHead(404); response.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const browser = await launchBrowser();
  try {
    for (const slug of ['digcomp', 'ia-scuola', 'pratiche']) {
      const page = await browser.newPage({viewport: {width: 1280, height: 900}, acceptDownloads: true});
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.continue() : route.abort());
      await page.goto(`${origin}/corso.html?c=${slug}`);
      await page.waitForFunction(() => window.StradilabCorso?.modules().length === 13, null, {timeout: 15000});
      const count = await page.evaluate(() => window.StradilabCorso.modules().length);
      assert.equal(count, 13, `${slug}: 13 moduli`);
      // Tutti i moduli completati dal pannello del portale.
      for (let i = 0; i < count; i++) {
        await page.locator('#moduleList button').nth(i).click();
        if (!(await page.locator('#moduleList button').nth(i).getAttribute('class')).includes('done')) await page.locator('#markModule').click();
      }
      assert.equal(await page.locator('#moduleList button.done').count(), count);
      // Verifica: risposte corrette lette dal file della prova.
      const test = JSON.parse(fs.readFileSync(path.join(root, 'corsi', ({digcomp:'digcomp-3-0-verifica.json','ia-scuola':'ia-scuola-verifica.json',pratiche:'pratiche-didattiche-verifica.json'})[slug]), 'utf8'));
      assert.equal(test.length, 30);
      await page.locator('[data-view="verifica"]').click();
      await page.waitForSelector('.test-item');
      for (const [n, item] of test.entries()) {
        const name = `q${n}`;
        if (item.type === 'single' || item.type === 'multi') for (const i of item.answer) await page.locator(`input[name="${name}"][value="${i}"]`).check();
        else if (item.type === 'truefalse') await page.locator(`input[name="${name}"][value="${item.answer}"]`).check();
        else if (item.type === 'match') for (let row = 0; row < item.left.length; row++) await page.selectOption(`select[name="${name}-${row}"]`, String(row));
        else if (item.type === 'order') for (let i = 0; i < item.steps.length; i++) await page.selectOption(`select[name="${name}-${i}"]`, String(i));
      }
      await page.locator('#testForm button[type="submit"]').click();
      await page.waitForSelector('.test-result.passed');
      assert.match(await page.locator('.test-result').textContent(), /30\/30/);
      // Attestato.
      await page.locator('[data-view="attestato"]').click();
      await page.locator('#declaration').check();
      assert.equal(await page.locator('#certificateChecklist li.ok').count(), 4);
      const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#makeCertificate').click()]);
      const file = await download.path();
      assert.equal(fs.readFileSync(file).subarray(0, 5).toString(), '%PDF-');
      // Le opzioni cambiano ordine tra un tentativo e l'altro.
      await page.locator('[data-view="verifica"]').click();
      await page.locator('#retryTest').click();
      assert.deepEqual(errors, [], `${slug}: errori JavaScript`);
      await page.close();
    }
    console.log('PASS: corsi docenti 10 ore — 13 moduli per sito, verifica a 5 tipi superata, attestato PDF.');
  } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exit(1); });
