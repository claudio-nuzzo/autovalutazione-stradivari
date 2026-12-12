// Fixture storica: non include tutte le banche attuali e le aspettative sui set sono superate.
// Per il controllo strutturale sulla banca effettiva usare grammar-assessments-live-browser.cjs.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
// Carica le stesse banche e lo stesso ordine dichiarati dalla pagina. Il browser
// viene verificato separatamente da grammar-assessments-live-browser.cjs.
const dir = path.join(__dirname, '../autovalutazione-app/grammatica');
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script src="([^"?]+)(?:\?[^"]*)?"/g)].map(m => m[1]);
const context = vm.createContext({window: {AtelierAdapter: {enabled: false}}});
for (const name of scripts.filter(n => /^(content|extra-data|topic-data|learning-extra|periodo-extra|verbi-extra|track-data|nuovi-|pei-|verifica-|verifiche-|engine\.js|assessments\.js)/.test(n))) {
  vm.runInContext(fs.readFileSync(path.join(dir, name), 'utf8'), context, {filename: name});
}
const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8');
const prefix = app.slice(0, app.indexOf('if(!A.enabled)window.ATELIER_REVIEW_BANK=bank;'));
const fitLine = app.match(/^function fitsTrack\([^\n]+/m)[0];
vm.runInContext(prefix + '\n' + fitLine + '\nfunction defaultTopic(x){return window.ATELIER_ASSESSMENTS.defaultTopic(x)}\nwindow.testBank=bank; })();', context);
const W = context.window, A = W.ATELIER_ASSESSMENTS, E = W.ATELIER_ENGINE, bank = W.testBank;
const tracks = ['moda', 'arredo', 'liuteria'];
const patterns = {
  moda: /\b(sart[ae]|sarta|modellista|tessut[oi]|stoff[ae]|abit[oi]|asola|orlo|ag[oh]i?|cucire|cuce|cucito)\b/i,
  arredo: /\b(mobil[ei]|armadi[oi]|tavol[oi]|sedi[ae]|ripian[oi]|cornic[ei]|falegnam[ei]|cassetti?|cassetto)\b/i,
  liuteria: /\b(liutai[oa]|liut[oi]|violin[oi]|violoncell[oi]|archett[oi]|scalpell[oi])\b/i
};
const fits = (item, track) => {
  if (item.custom) return true;
  if (item.track) return item.track === track;
  const text = item.prompt + ' ' + (item.kind === 'tokens' ? item.tokens.join(' ') : (item.options || []).join(' '));
  return !Object.entries(patterns).some(([key, re]) => key !== track && re.test(text));
};
const topics = new Map(bank.filter(item => !item.pei).map(item => [[item.area, item.topicGroup || A.defaultTopic(item)].join('|'), {area: item.area, topicGroup: item.topicGroup || A.defaultTopic(item)}]));
assert.equal(topics.size, 82, 'The complete source bank contains 82 topics');
const frozen = JSON.stringify(bank);
let combinations = 0, graded = 0;
const ids = result => Array.from(result.items, item => item.id);
for (const topic of topics.values()) for (const track of tracks) for (const selectedPath of ['standard', 'l2', 'dsa', 'pei']) {
  const eligible = item => fits(item, track);
  const args = {bank, ...topic, track, path: selectedPath, eligible};
  const result = A.select(args);
  assert.ok(result.items.length > 0 && result.items.length <= (selectedPath === 'pei' ? 3 : selectedPath === 'standard' ? 24 : 6), `${topic.topicGroup}: unexpected length ${result.items.length}`);
  assert.equal(new Set(ids(result)).size, result.items.length);
  assert.deepEqual(ids(result), ids(A.select(args)), 'selection is deterministic');
  assert.deepEqual(ids(result), ids(A.select({...args, bank: [...bank].reverse()})), 'selection does not depend on bank order');
  assert.ok(result.suggestedMinutes >= 3 && result.suggestedMinutes <= (selectedPath === 'standard' ? 30 : 20));
  assert.match(result.label, /Verifica finale/);
  for (const item of result.items) {
    assert.ok(A.isGradable(item) && !item.custom && item.kind !== 'open');
    assert.equal(item.area, topic.area);
    assert.equal(item.topicGroup || A.defaultTopic(item), topic.topicGroup);
    assert.equal(Boolean(item.pei), selectedPath === 'pei');
    assert.ok(eligible(item));
    const value = item.kind === 'multipart' ? Object.fromEntries(item.fields.map(field => [field.id, field.answers[0]])) : item.kind === 'exact' ? item.answers[0] : item.answer;
    assert.equal(E.grade(item, value).status, 'correct', item.id);
    assert.equal(E.grade(item, item.kind === 'tokens' ? [] : undefined).status, 'empty', item.id);
    assert.equal(E.grade(item, item.kind === 'multipart' ? Object.fromEntries(item.fields.map(field => [field.id, '__errata__'])) : item.kind === 'tokens' ? [item.tokens.length] : item.kind === 'choice' ? item.options.length : '__risposta errata__').status, 'review', item.id);
    graded++;
  }
  // Curated sets must be complete, in their declared order and from the same set.
  const curated = result.items.filter(item => item.assessmentSet);
  if (selectedPath === 'standard' && curated.length) {
    assert.equal(curated.length, result.items.length);
    const sets = new Set(curated.map(item => item.assessmentSet));
    assert.ok(sets.size <= 2);
    for (const set of sets) {
      const orders = Array.from(curated.filter(item => item.assessmentSet === set), item => item.assessmentOrder);
      assert.deepEqual(orders, [...orders].sort((a,b)=>a-b));
    }
  }
  combinations++;
}
assert.equal(JSON.stringify(bank), frozen, 'selector does not mutate the bank');
assert.equal(A.select({bank, area: 'parole', topicGroup: 'Nome', eligible: () => false}).items.length, 0);

const raceArticle = A.select({bank, area:'parole', topicGroup:'Articolo', path:'standard', track:'moda', curated:false});
assert.ok(raceArticle.items.length <= 8 && raceArticle.items.every(item => !item.assessmentSet));
const base = {id: 'valid', area: 'parole', level: 1, kind: 'choice', prompt: 'Una domanda?', options: ['sì', 'no'], answer: 0, minutes: 1};
const invalid = [
  {...base, id: 'open', kind: 'open'}, {...base, id: 'custom', custom: true},
  {...base, id: 'bad-choice', answer: 8}, {...base, id: 'same-choice', options: ['sì', 'SÌ']},
  {...base, id: 'empty-exact', kind: 'exact', answers: []}, {...base, id: 'blank-exact', kind: 'exact', answers: [' ']},
  {...base, id: 'bad-tokens', kind: 'tokens', tokens: ['uno'], answer: [1]},
  {...base, id: 'duplicate-tokens', kind: 'tokens', tokens: ['uno'], answer: [0, 0]}
];
for (const item of invalid) assert.equal(A.isGradable(item), false, item.id);
const synthetic = [base, ...invalid, {...base}, {...base, id: 'copy'}, {...base, id: 'track', track: 'moda', prompt: 'Domanda di moda?'}, {...base, id: 'wrong-track', track: 'arredo', prompt: 'Arredo?'}, {...base, id: 'blocked', prompt: 'Contesto escluso?', blocked: true}, {...base, id: 'pei', pei: true, prompt: 'PEI?'}];
const revealed = {...base, id:'revealed', kind:'exact', prompt:'Completa con «orchestra»: Un’___ suona.', answers:['orchestra']};
const independent = {...base, id:'independent', kind:'exact', prompt:'Scrivi il plurale di «tavolo»: due ___.', answers:['tavoli']};
const copied = {...base, id:'copied', kind:'exact', prompt:'«La sarta stira la gonna». Completa: «La sarta stira la ___».', answers:['gonna']};
assert.deepEqual(ids(A.select({bank:[revealed,copied,independent],area:'parole'})), ['independent']);
assert.deepEqual(ids(A.select({bank: synthetic, area: 'parole', eligible: item => !item.blocked})).sort(), ['track', 'valid']);
assert.deepEqual(ids(A.select({bank: synthetic, area: 'parole', path: 'pei'})), []);
const peiCheck=[0,1,2].map(i=>({...base,id:'pei-test-'+i,pei:true,assessmentOnly:true,prompt:'Domanda '+i+'?',options:['prima','seconda'],answer:0}));
assert.equal(A.select({bank:peiCheck,area:'parole',path:'pei'}).items.length,3);
assert.equal(A.select({bank:peiCheck.slice(0,2),area:'parole',path:'pei'}).items.length,0);
assert.equal(A.select({bank: [base], area: 'parole'}).suggestedMinutes, 3);
assert.equal(A.select({bank: [{...base, minutes: 90}], area: 'parole'}).suggestedMinutes, 20);
for (const [area, topicGroup] of [['frase', 'Soggetto, predicato e oggetto'], ['periodo', 'Principale, coordinate e subordinate']]) {
  assert.equal(A.select({bank: [{...base, area}], area, topicGroup}).items.length, 1);
}
const verbs = A.select({bank, area:'parole', topicGroup:'Verbi · indicativo presente', path:'standard', track:'moda', eligible:item=>fits(item,'moda')}).items;
assert.ok(verbs.length >= 16 && verbs.every(item=>A.isGradable(item)), 'La verifica del presente è completa e correggibile');
console.log(`PASS: ${topics.size} argomenti × 3 indirizzi × 4 percorsi = ${combinations} verifiche; ${graded} quesiti corretti/errati/vuoti verificati con engine.grade; filtri, PEI, determinismo, deduplicazione, tempi e varietà verbale.`);
