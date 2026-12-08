/* I progressi dei corsi da 10 ore entrano nella sincronizzazione Drive, compatibile con i salvataggi a sei chiavi. */
const {launchBrowser} = require('./browser-runtime.cjs');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
  const root = path.resolve('autovalutazione-app');
  const server = http.createServer((req, res) => {
    const name = new URL(req.url, 'http://localhost').pathname;
    const f = path.resolve(root, '.' + (name === '/' ? '/index.html' : name));
    if (!f.startsWith(root + path.sep)) { res.writeHead(404); return res.end(); }
    try { res.setHeader('content-type', f.endsWith('.js') ? 'text/javascript' : f.endsWith('.css') ? 'text/css' : f.endsWith('.json') ? 'application/json' : 'text/html'); res.end(fs.readFileSync(f)); }
    catch { res.writeHead(404); res.end(); }
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await launchBrowser();
  const files = []; let next = 0;
  const email = 'docente@istitutostradivari.it';
  const courseKey = `stradilab-corso:v1:${email}:digcomp`;
  const courseValue = JSON.stringify({modules: {'home-intro': true, teoria: true}, test: {attempts: 1, best: 24, lastScore: 24, passed: true}, declared: true});
  async function pageFor(setup) {
    const context = await browser.newContext({viewport: {width: 1280, height: 900}}); const page = await context.newPage();
    await page.addInitScript(()=>{const original=window.setTimeout;window.setTimeout=(fn,ms,...args)=>original(fn,ms===15000?100:ms,...args);});
    await page.route('**/*', async route => {
      const req = route.request(), u = new URL(req.url());
      if (u.origin === origin) return route.continue();
      if (u.hostname === 'www.googleapis.com' && u.pathname === '/drive/v3/about') return route.fulfill({json: {user: {emailAddress: email}}});
      if (u.hostname === 'www.googleapis.com' && u.pathname === '/drive/v3/changes/startPageToken') return route.fulfill({json: {startPageToken: String(next)}});
      if (u.hostname === 'www.googleapis.com' && u.pathname === '/drive/v3/changes') { const cursor = Number(u.searchParams.get('pageToken')); return route.fulfill({json: {changes: files.filter(f => f.seq > cursor).map(f => ({fileId: f.id, file: f})), newStartPageToken: String(next)}}); }
      if (u.hostname === 'www.googleapis.com' && u.pathname === '/drive/v3/files') return route.fulfill({json: {files}});
      if (u.hostname === 'www.googleapis.com' && /^\/drive\/v3\/files\//.test(u.pathname)) { const file = files.find(f => f.id === u.pathname.split('/').at(-1)); return route.fulfill({json: file.body}); }
      if (u.hostname === 'www.googleapis.com' && u.pathname === '/upload/drive/v3/files') {
        const text = req.postData(); const matches = [...text.matchAll(/\{[^\r\n]+\}/g)].map(x => JSON.parse(x[0]));
        const file = {id: `file${++next}`, seq: next, name: matches[0].name, appProperties: matches[0].appProperties, body: matches[1], modifiedTime: new Date().toISOString()}; files.push(file); return route.fulfill({json: {id: file.id}});
      }
      return route.abort();
    });
    await page.addInitScript(setup || (() => {}));
    await page.goto(origin); await page.waitForFunction(() => window.StradivariAppReady === true);
    await page.evaluate(email => { window.StradivariUser = {email}; window.StradilabAuth.idToken = () => 'test'; window.google = {accounts: {oauth2: {initTokenClient: ({callback}) => ({requestAccessToken: () => callback({access_token: 'synthetic', expires_in: 3600})})}}}; }, email);
    return {context, page};
  }
  try {
    // 1. Primo dispositivo: i progressi del corso salgono su Drive.
    const first = await pageFor(new Function(`localStorage.setItem(${JSON.stringify(courseKey)}, ${JSON.stringify(courseValue)});`));
    await first.page.click('#driveSyncConnect');
    await first.page.getByText('Progressi sincronizzati su Drive.').waitFor();
    assert.equal(files.length, 1);
    assert.equal(files[0].body.progress.courseDigcomp, courseValue, 'il corso DigComp 10 ore è nel salvataggio Drive');
    assert.equal(files[0].body.progress.courseIa, null);
    await first.context.close();
    // 2. Secondo dispositivo vuoto: il corso viene ripristinato da Drive.
    const second = await pageFor();
    await second.page.click('#driveSyncConnect');
    await second.page.waitForFunction(key => localStorage.getItem(key) !== null, courseKey, {timeout: 10000});
    assert.equal(await second.page.evaluate(key => localStorage.getItem(key), courseKey), courseValue);
    await second.context.close();
    // 3. Un salvataggio precedente con sole sei chiavi resta valido.
    files.splice(0);
    files.push({id: 'old1', seq: ++next, name: 'stradilab-didattica-progress-v1', appProperties: {parents: '[]'}, modifiedTime: new Date().toISOString(),
      body: {version: 1, progress: {study: null, teaching: JSON.stringify({x: 1}), digStudent: null, digTeacher: null, assessmentStudent: null, assessmentTeacher: null}}});
    const third = await pageFor();
    await third.page.click('#driveSyncConnect');
    await third.page.waitForFunction(e => localStorage.getItem(`stradivari-teaching-v1:${e}`) !== null, email, {timeout: 10000});
    assert.doesNotMatch(await third.page.locator('#driveSyncStatus').textContent(), /non è valido/);
    await third.context.close();
    console.log('PASS: corsi 10 ore sincronizzati su Drive, ripristinati su un altro dispositivo; vecchi salvataggi compatibili.');
  } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); process.exit(1); });
