const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const context = vm.createContext({window:{}});
const base = path.join(__dirname, '../autovalutazione-app/grammatica');
for (const name of ['engine', 'assessments', 'verifica-modali-pilota']) {
  vm.runInContext(fs.readFileSync(path.join(base, `${name}.js`), 'utf8'), context);
}
const {ATELIER_ENGINE:E, ATELIER_ASSESSMENTS:A, ATELIER_VERIFICA_MODALI:quiz, ATELIER_VERIFICA_MODALI_MULTIPART:multi} = context.window;
assert.equal(quiz.length,20);
assert.equal(multi.length,4);
E.balanceChoices(quiz);
for (const item of [...quiz,...multi]) {
  assert.ok(A.isGradable(item),item.id);
  assert.ok(A.isIndependent(item),item.id);
  const correct = item.kind === 'choice' ? item.answer : Object.fromEntries(item.fields.map(field => [field.id,field.answers[0]]));
  assert.equal(E.grade(item,correct).status,'correct',item.id);
  if (item.kind === 'choice') {
    assert.equal(item.options[item.answer],item.solution,item.id);
    assert.equal(E.grade(item,(item.answer+1)%item.options.length).status,'review',item.id);
  } else {
    const first = item.fields[0];
    const wrong = {...correct,[first.id]:'risposta non valida'};
    assert.equal(E.grade(item,wrong).status,'review',item.id);
    for (const field of item.fields) for (const accepted of field.answers) {
      assert.equal(E.grade(item,{...correct,[field.id]:accepted}).status,'correct',`${item.id}/${field.id}: ${accepted}`);
    }
  }
}
for (const track of ['moda','arredo','liuteria']) {
  const result = A.select({bank:[...quiz,...multi],area:'periodo',topicGroup:'Modali',track});
  assert.equal(result.items.length,24,track);
  assert.equal(result.items.filter(x=>x.kind==='multipart').length,4,track);
  assert.equal(result.suggestedMinutes,30);
}
for (const path of ['dsa','l2','pei']) {
  assert.ok(A.select({bank:[...quiz,...multi],area:'periodo',topicGroup:'Modali',path}).items.every(x=>x.kind!=='multipart'));
}
assert.ok(A.select({bank:[...quiz,...multi],area:'periodo',topicGroup:'Modali',curated:false}).items.every(x=>x.kind!=='multipart'));
console.log('PASS modali: selezione, correzione, varianti, tre indirizzi, inclusione e gare');
