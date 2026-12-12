/* Translation support never changes the Italian question, options, answers or grading. */
(() => {
  'use strict';
  const root = document.querySelector('#main');
  if (!root) return;
  const supported = {
    en: {name:'English', direction:'ltr', heading:'Language support', instruction:'Instructions', feedback:'Explanation', title:'Activity title', option:'Answer option', token:'Word', solution:'Suggested solution', theory:'Theory in English', missing:'Translation is not yet available. Continue with the Italian text.', partial:'The following passages have language support; other passages remain in Italian.', exercisePartial:'Some help is unavailable. Continue with the Italian text.'},
    ar: {name:'العربية', direction:'rtl', heading:'المساعدة اللغوية', instruction:'التعليمات', feedback:'الشرح', title:'عنوان النشاط', option:'خيار الإجابة', token:'كلمة', solution:'الحل المقترح', theory:'النظرية بالعربية', missing:'الترجمة غير متاحة بعد. تابع باستخدام النص الإيطالي.', partial:'تجد المساعدة اللغوية في المقاطع التالية؛ وتبقى المقاطع الأخرى بالإيطالية.', exercisePartial:'بعض المساعدة غير متاحة. تابع باستخدام النص الإيطالي.'},
    ko: {name:'한국어', direction:'ltr', heading:'언어 도움말', instruction:'문제 안내', feedback:'설명', title:'활동 제목', option:'답변 선택지', token:'단어', solution:'제시 답안', theory:'한국어 이론', missing:'번역이 아직 제공되지 않습니다. 이탈리아어 원문으로 계속하세요.', partial:'아래 내용에 언어 도움말이 제공됩니다. 나머지는 이탈리아어로 표시됩니다.', exercisePartial:'일부 도움말이 없습니다. 이탈리아어 원문으로 계속하세요.'}
  };
  const storageKey='atelier-translation-language-v1';
  const data=()=>window.ATELIER_TRANSLATIONS?.version===1 ? window.ATELIER_TRANSLATIONS.languages||{} : {};
  let selected='it';
  try { const saved=localStorage.getItem(storageKey); if (saved==='it'||supported[saved]) selected=saved; } catch (_) {}
  const box=document.createElement('div'); box.className='translation-settings';
  const label=document.createElement('label'); label.htmlFor='translation-language'; label.textContent='Lingua per teoria ed esercizi / Study support language / لغة مساعدة الدراسة / 학습 도움말 언어';
  const select=document.createElement('select'); select.id='translation-language';
  const options=[['it','Italiano'],...Object.entries(supported).map(([key,value])=>[key,value.name+(['ar','ko'].includes(key)?' · in sviluppo':'')])];
  for(const [code,name] of options){const option=document.createElement('option');option.value=code;option.textContent=name;option.lang=code;select.append(option)}
  select.value=selected;const description=document.createElement('p');description.id='translation-settings-description';description.textContent='Questa scelta riguarda teoria ed esercizi. Il glossario ha una scelta di lingua separata.';select.setAttribute('aria-describedby',description.id);box.append(label,select,description);root.prepend(box);
  const el=(tag,text,lang)=>{const n=document.createElement(tag);if(lang==='ar'){const parts=String(text).split(/(\[[^\]\r\n]+\])/g);for(const part of parts){if(part.startsWith('[')&&part.endsWith(']')){const b=document.createElement('bdi');b.lang='it';b.dir='ltr';b.textContent=part;n.append(b)}else n.append(document.createTextNode(part))}}else n.textContent=text;if(lang){n.lang=lang;n.dir=supported[lang]?.direction || 'ltr'}return n};
  function wrap(text,lang,label){const node=document.createElement('aside');node.className='translation-assistance';node.lang=lang;node.dir=supported[lang].direction;node.append(el('strong',label,lang),el('p',text,lang));return node}
  function pathValue(object,path){if(typeof path!=='string'||!/^\.[A-Za-z0-9_.]+$/.test(path))return undefined;return path.slice(1).split('.').reduce((value,key)=>value != null && Object.hasOwn(value,key) ? value[key] : undefined,object)}
  function translatedEntry(entry,source){return typeof source==='string' && source.length>0 && entry?.reviewed===true && typeof entry.translation==='string' && entry.translation.trim() && entry.source===source ? entry.translation : null}
  let exerciseSources=new Map();
  function setExerciseSources(items){exerciseSources=new Map(items.map(item=>[item.id,{prompt:item.prompt,feedback:item.feedback,title:item.title,solution:item.solution,options:item.options||[],tokens:item.tokens||[],parts:(item.kind==='multipart'&&Array.isArray(item.fields)?item.fields.map(field=>({id:field.id,prompt:field.prompt,feedback:field.feedback,solution:field.solution})):[])}]))}
  function exerciseTranslation(id,field,optionIndex,partId){
    const item=exerciseSources.get(id), translationData=data()[selected]?.exercises?.[id];
    if(['part-prompt','part-feedback','part-solution'].includes(field)){
      const name=field.slice(5), matches=item?.parts?.filter(part=>part.id===partId)||[];
      if(matches.length!==1)return null;
      const source=matches[0][name];
      return translatedEntry(translationData?.parts?.[partId]?.[name],source);
    }
    if(field==='option'){
      const source=Number.isInteger(optionIndex)?item?.options?.[optionIndex]:undefined;
      const entries=Array.isArray(translationData?.options)?translationData.options.filter(entry=>entry?.source===source):[];
      // Choices can be shuffled: match uniquely by exact original text.
      return translatedEntry(entries.length===1?entries[0]:null,source);
    }
    if(field==='token'){
      const block=translationData?.tokens, actual=item?.tokens;
      // Tokens are not shuffled: protect index by binding the entire sequence and its prompt.
      if(!Number.isInteger(optionIndex)||!Array.isArray(actual)||!Array.isArray(block?.source)||block.promptSource!==item.prompt||block.source.length!==actual.length||!actual.every((word,i)=>word===block.source[i]))return null;
      const source=actual[optionIndex];
      const entries=Array.isArray(block.entries)?block.entries.filter(entry=>entry?.index===optionIndex && entry?.source===source):[];
      return translatedEntry(entries.length===1?entries[0]:null,source);
    }
    return translatedEntry(translationData?.[field],item?.[field]);
  }
  function updateExercise(host){
    host.querySelectorAll('[data-translation-item]').forEach(slot=>{
      slot.replaceChildren();if(!supported[selected])return;
      const id=slot.dataset.translationItem, field=slot.dataset.translationField;
      const item=exerciseSources.get(id), dict=supported[selected];
      if(field==='availability'){
        if(!item)return;
        const lookups=['title','prompt','feedback','solution'].filter(name=>typeof item[name]==='string' && item[name].length>0).map(name=>exerciseTranslation(id,name));
        item.options.forEach((_,i)=>lookups.push(exerciseTranslation(id,'option',i)));
        item.tokens.forEach((_,i)=>lookups.push(exerciseTranslation(id,'token',i)));
        item.parts.forEach(part=>['part-prompt','part-feedback','part-solution'].forEach(name=>lookups.push(exerciseTranslation(id,name,undefined,part.id))));
        const found=lookups.filter(Boolean).length;
        if(found<lookups.length)slot.append(el('span',found?dict.exercisePartial:dict.missing,selected));
        return;
      }
      const optionIndex=Number(slot.dataset.translationOptionIndex);
      const translation=exerciseTranslation(id,field,optionIndex,slot.dataset.translationPart);
      if(!translation)return;
      // Some multipart prompts are Italian passages intentionally kept unchanged.
      // Their original is already visible; the verified record still counts as covered.
      if(field==='prompt' && item?.parts.length && translation===item.prompt)return;
      if(['option','token'].includes(field)){
        const help=el('span',translation,selected);help.className=field==='token'?'translation-token':'translation-option';slot.append(help);
      }else{
        const labels={prompt:dict.instruction,feedback:dict.feedback,title:dict.title,solution:dict.solution,'part-prompt':dict.instruction,'part-feedback':dict.feedback,'part-solution':dict.solution};
        slot.append(wrap(translation,selected,labels[field]||dict.instruction));
      }
    });
  }
  // A translated answer is subject to exactly the same visibility as its source.
  function visibleTheoryPath(host,lesson,path){
    const review=host.querySelector('.theory-review');
    if(review){
      if(/^\.(recap|diagram)\./.test(path))return true;
      const match=path.match(/^\.review\.(\d+)\.(question|answer)$/);
      if(!match)return false;
      const detail=review.querySelectorAll('.review-questions details')[Number(match[1])];
      return !!detail && (match[2]==='question'||detail.open);
    }
    if(!host.querySelector('.theory-lesson'))return false;
    const state=window.ATELIER_LEARNING_BRIDGE?.state?.()||{};
    if(/^\.(anchor|diagram)\./.test(path))return true;
    if(/^\.pei\./.test(path))return state.path==='pei';
    if(/^\.simplified\./.test(path))return ['l2','dsa'].includes(state.path);
    if(/^\.levels\./.test(path)){const key={1:'base',2:'consolidamento',3:'avanzato'}[state.level];return !!key && path.startsWith('.levels.'+key+'.')}
    const full=host.querySelector('#fullTheory');
    if(!full||full.hidden)return false;
    if(/^\.trackExamples\./.test(path))return path.startsWith('.trackExamples.'+(state.track||'moda')+'.');
    return /^\.(lead|objectives|sections|pitfalls)(?:\.|$)/.test(path);
  }
  function updateTheory(host,lesson){
    host.querySelector('.translation-theory')?.remove();if(!supported[selected]||!lesson)return;
    const dict=supported[selected],topic=lesson.area+'|'+lesson.topic;
    const entries=data()[selected]?.theory?.[topic];
    const verified=Array.isArray(entries)?entries.filter(entry=>visibleTheoryPath(host,lesson,entry.path) && translatedEntry(entry,pathValue(lesson,entry.path))):[];
    const aside=document.createElement('aside');aside.className='translation-theory';aside.setAttribute('aria-label',dict.theory);
    const h=el('h3',dict.theory,selected);aside.append(h);
    if(!verified.length) aside.append(el('p',dict.missing,selected));
    else { aside.append(el('p',dict.partial,selected)); for(const entry of verified){const section=document.createElement('section');section.className='translation-theory-entry';const original=el('p',entry.source,'it');original.dir='ltr';section.append(original,el('p',entry.translation,selected));aside.append(section)} }
    host.querySelector('.theory-lesson, .theory-review')?.prepend(aside);
  }
  function refresh(){updateExercise(document);document.dispatchEvent(new Event('atelier-translation-changed'))}
  select.addEventListener('change',()=>{selected=Object.hasOwn(supported,select.value)?select.value:'it';try{localStorage.setItem(storageKey,selected)}catch(_){}refresh()});
  window.AtelierTranslation={ setExerciseSources, updateExercise, updateTheory, language:()=>selected };
})();
