import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readdir,readFile} from 'node:fs/promises';
import {join} from 'node:path';
async function pages(dir){const out=[];for(const e of await readdir(dir,{withFileTypes:true})){if(e.isDirectory())out.push(...await pages(join(dir,e.name)));else if(e.name.endsWith('.html'))out.push(join(dir,e.name));}return out}
test('le pagine caricano Titillium locale',async()=>{
 for(const path of await pages('autovalutazione-app')){const html=await readFile(path,'utf8');assert.match(html,/assets\/fonts\/titillium-local\.css\?v=20261213/,path);assert.doesNotMatch(html,/fonts\.(?:googleapis|gstatic)\.com/,path)}
 const course=await readFile('autovalutazione-app/corsi/corso-contenuti.css','utf8');assert.doesNotMatch(course,/fonts\.(?:googleapis|gstatic)\.com/);
 for(const dir of ['autovalutazione-app/assets/fonts','autovalutazione-app/grammatica/assets/fonts'])for(const name of ['Light','Regular','SemiBold','Bold','Italic','SemiBoldItalic','BoldItalic'])assert.ok((await readFile(`${dir}/TitilliumWeb-${name}.ttf`)).length>1000);
});
