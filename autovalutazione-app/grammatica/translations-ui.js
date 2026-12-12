/* UI help is additive: Italian labels, control values and event listeners remain intact. */
(() => {
  'use strict';
  const support=window.AtelierTranslation, settings=document.querySelector('.translation-settings');
  if(!support||!settings)return;
  const descriptors={
    en:{direction:'ltr',missing:'Interface help is not available yet; controls remain in Italian.',partial:'Interface help is partial; untranslated controls remain in Italian.'},
    ar:{direction:'rtl',missing:'مساعدة الواجهة غير متاحة بعد؛ تبقى عناصر التحكم بالإيطالية.',partial:'مساعدة الواجهة جزئية؛ تبقى العناصر غير المترجمة بالإيطالية.'},
    ko:{direction:'ltr',missing:'화면 도움말이 아직 없습니다. 메뉴는 이탈리아어로 표시됩니다.',partial:'화면 도움말이 일부만 제공됩니다. 번역되지 않은 메뉴는 이탈리아어로 표시됩니다.'}
  };
  // Fixed bindings avoid translating student-generated content or arbitrary page text.
  const bindings=[
    ['flow.level','#learningSteps [data-learning-go="level"]'],['flow.topic','#learningSteps [data-learning-go="topic"]'],
    ['flow.theory','#learningSteps [data-learning-go="theory"]'],['flow.review','#learningSteps [data-learning-go="review"]'],
    ['flow.practice','#learningSteps [data-learning-go="practice"]'],['flow.assessment','#learningSteps [data-learning-go="assessment"]'],
    ['setup.heading','#learningSetup h2'],['setup.description','#learningSetup > p:first-of-type'],
    ['setup.level','#level','label'],['setup.topic','#topic','label'],['setup.support','#path','label'],
    ['selection.level','#level','selection'],['selection.topic','#topic','selection'],['selection.support','#path','selection'],
    ['setup.start','#startSuggested'],['setup.diagnostic','#diagnostic'],['setup.assessment','#finalCheckButton'],
    ['track.change','#changeTrack'],['track.heading','#trackTitle'],['track.moda','#trackChoice [data-track="moda"]'],
    ['track.arredo','#trackChoice [data-track="arredo"]'],['track.liuteria','#trackChoice [data-track="liuteria"]'],
    ['area.parole','#home [data-area="parole"]'],['area.frase','#home [data-area="frase"]'],['area.periodo','#home [data-area="periodo"]'],
    ['nav.home','.bottom a[href="#home"]'],['nav.work','#workNav'],['nav.theory','.bottom a[href="#pillole"]'],['nav.progress','.bottom a[href="#progress"]'],
    ['account.open','#accountButton'],['account.close','#closeAccount'],['account.sync','#syncNow'],['account.signout','#signOut'],
    ['progress.export','#exportProgress'],['theory.heading','#theoryHeading'],['theory.search','#theorySearch','label'],
    ['theory.search.placeholder','#theorySearch','placeholder'],['theory.review','#goReview'],['review.practice','#goPractice'],
    ['work.pause','#pauseTime'],['work.previous','#previousExercise'],['work.next','#nextExercise'],
    ['work.check','#checkSeriesButton'],['work.again','#newSeries'],['work.save','#saveDraft'],
    ['exercise.choiceLegend','#work .exercise.active fieldset legend'],['exercise.tokenLabel','#work .exercise.active .tokens','aria'],
    ['exercise.gapLabel','#work .exercise.active .inline-gap','aria']
  ];
  const status=document.createElement('div');status.id='translation-ui-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');settings.append(status);
  const normalize=value=>String(value||'').replace(/\s+/g,' ').trim();
  const cleanText=node=>{
    const copy=node.cloneNode(true);
    copy.querySelectorAll('.translation-ui-help,[aria-hidden="true"],select,input,textarea').forEach(child=>child.remove());
    return normalize(copy.textContent);
  };
  let nextId=0,observer;const targetIds=new WeakMap();
  function removeHelp(){
    document.querySelectorAll('[data-ui-translation-description]').forEach(node=>{
      const own=node.dataset.uiTranslationDescription;
      const rest=(node.getAttribute('aria-describedby')||'').split(/\s+/).filter(id=>id&&id!==own);
      if(rest.length)node.setAttribute('aria-describedby',rest.join(' '));else node.removeAttribute('aria-describedby');
      delete node.dataset.uiTranslationDescription;
    });
    document.querySelectorAll('.translation-ui-help').forEach(node=>node.remove());
  }
  function textWithIsolates(node,text,lang){
    if(lang!=='ar'){node.textContent=text;return}
    for(const part of String(text).split(/(\[[^\]\r\n]+\])/g)){
      if(part.startsWith('[')&&part.endsWith(']')){const b=document.createElement('bdi');b.lang='it';b.dir='ltr';b.textContent=part;node.append(b)}
      else node.append(document.createTextNode(part));
    }
  }
  function update(){
    observer?.disconnect();removeHelp();status.replaceChildren();
    const lang=support.language(), desc=descriptors[lang];
    if(desc){
      const catalog=window.ATELIER_TRANSLATIONS?.version===1?window.ATELIER_TRANSLATIONS.languages?.[lang]?.ui:null;
      let found=0;
      for(const [key,selector,mode] of bindings){
        for(const target of document.querySelectorAll(selector)){
          const host=mode==='label'?target.closest('label'):target;
          if(!host)continue;
          const source=normalize(mode==='aria'?target.getAttribute('aria-label'):mode==='placeholder'?target.getAttribute('placeholder'):mode==='selection'?target.selectedOptions[0]?.textContent:cleanText(host));
          const list=Array.isArray(catalog?.[key])?catalog[key]:[];
          const entries=list.filter(entry=>typeof entry?.source==='string' && normalize(entry.source)===source && entry.reviewed===true && typeof entry.translation==='string' && entry.translation.trim());
          if(entries.length!==1)continue;
          const help=document.createElement('span');help.className='translation-ui-help';help.lang=lang;help.dir=desc.direction;textWithIsolates(help,entries[0].translation,lang);
          if(['aria','placeholder','selection'].includes(mode)){
            let id=targetIds.get(target);if(!id){id='translation-ui-description-'+(++nextId);targetIds.set(target,id)}help.id=id;const anchor=target.matches('input.inline-gap') ? target.closest('.prompt')||target : target;anchor.insertAdjacentElement('afterend',help);
            const previous=target.getAttribute('aria-describedby');target.setAttribute('aria-describedby',[previous,help.id].filter(Boolean).join(' '));target.dataset.uiTranslationDescription=help.id;
          }else host.append(help);
          found++;
        }
      }
      const note=document.createElement('span');note.lang=lang;note.dir=desc.direction;note.textContent=found?desc.partial:desc.missing;status.append(note);
    }
    observer?.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder']});
  }
  let scheduled=false;
  function schedule(){if(!scheduled){scheduled=true;queueMicrotask(()=>{scheduled=false;update()})}}
  observer=new MutationObserver(records=>{
    const relevant=records.some(record=>{
      const target=record.target.nodeType===1?record.target:record.target.parentElement;
      if(!target||target.closest('.translation-ui-help,#translation-ui-status'))return false;
      if(record.addedNodes.length+record.removedNodes.length>0 && [...record.addedNodes,...record.removedNodes].every(node=>node.nodeType===1 && node.classList.contains('translation-ui-help')))return false;
      if(['work','teoria','home','learningSteps'].includes(target.id))return true;
      return bindings.some(([,selector,mode])=>target.matches(selector)||target.closest(selector)||target.querySelector(selector)||(mode==='label'&&target.closest('label')?.querySelector(selector)));
    });
    if(relevant)schedule();
  });
  document.addEventListener('atelier-translation-changed',update);
  window.addEventListener('hashchange',schedule);
  document.addEventListener('change',event=>{if(event.target.matches?.('#level,#topic,#path'))schedule()});
  update();
})();
