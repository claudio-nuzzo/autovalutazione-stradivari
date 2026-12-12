const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({window: {}});
const root = path.join(__dirname, '../autovalutazione-app/grammatica');
for (const name of ['verifiche-multipart-gradi-registro', 'engine', 'assessments']) {
  vm.runInContext(fs.readFileSync(path.join(root, name + '.js'), 'utf8'), context, {filename: name + '.js'});
}
const W = context.window;
const bank = [...W.ATELIER_REVIEW_BANK_GRADI_REGISTRO, ...W.ATELIER_VERIFICA_GRADI_REGISTRO];
const patterns = {
  moda: /\b(sart[ae]|sarta|modellista|tessut[oi]|stoff[ae]|abit[oi]|asola|orlo|ag[oh]i?|cucire|cuce|cucito)\b/i,
  arredo: /\b(mobil[ei]|armadi[oi]|tavol[oi]|sedi[ae]|ripian[oi]|cornic[ei]|falegnam[ei]|cassetti?|cassetto)\b/i,
  liuteria: /\b(liutai[oa]|liut[oi]|violin[oi]|violoncell[oi]|archett[oi]|scalpell[oi])\b/i
};
const fits = (item, track) => {
  if (item.track) return item.track === track;
  const text = item.prompt + ' ' + (item.options || []).join(' ');
  return !Object.entries(patterns).some(([key, regex]) => key !== track && regex.test(text));
};

for (const track of Object.keys(patterns)) {
  const selection = W.ATELIER_ASSESSMENTS.select({bank, area:'frase', topicGroup:'Altri complementi', path:'standard', track, eligible:item => fits(item, track)});
  assert.equal(selection.items.length, 24, track + ': verifica nuova completa');
  assert.equal(selection.items.filter(x => x.kind === 'multipart').length, 4);
  assert.equal(selection.items.filter(x => x.kind === 'choice').length, 20);
  assert.ok(selection.items.every(x => x.id.startsWith('ver-altri-complementi-v2-')));
  for (const item of selection.items) {
    assert.ok(W.ATELIER_ASSESSMENTS.isGradable(item));
    assert.ok(W.ATELIER_ASSESSMENTS.isIndependent(item));
    const value = item.kind === 'choice' ? item.answer : Object.fromEntries(item.fields.map(f => [f.id, f.answers[0]]));
    assert.equal(W.ATELIER_ENGINE.grade(item, value).correct, true, item.id);
    assert.equal(W.ATELIER_ENGINE.grade(item, item.kind === 'choice' ? undefined : {}).correct, false, item.id);
  }
}
console.log('PASS altri complementi: 24 attività per tre indirizzi.');
