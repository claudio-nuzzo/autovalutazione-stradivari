/* No credentials or student data are embedded. The service checks authorisation. */
(() => {
'use strict';
const origin='https://deepstrad.stradilab.org/api/grammatica';
let session=null,epoch=0,flushing=false,flushRequested=false;
const listeners=[];
const notify=()=>listeners.forEach(fn=>fn(session));
const prefix=email=>'atelier-events-v1:'+email;
function local(email){const raw=localStorage.getItem(prefix(email));if(raw===null)return [];try{const events=JSON.parse(raw);if(!Array.isArray(events))throw Error();return events}catch{throw Error('Impossibile leggere i progressi locali. I dati non sono stati sovrascritti: chiedi assistenza al docente.')}}
function save(email,events){localStorage.setItem(prefix(email),JSON.stringify(events))}
const token=()=>window.StradilabAuth?.idToken()||'';
async function request(path,options={}){const generation=epoch,identity=session?.email,bearer=token();if(!identity||!bearer)throw Error('Accedi di nuovo con l’account scolastico.');const response=await fetch(origin+path,{...options,headers:{'Content-Type':'application/json',Authorization:'Bearer '+bearer,...options.headers},cache:'no-store'});if(generation!==epoch||identity!==session?.email)throw Error('L’account è cambiato: ripeti l’operazione.');const data=await response.json();if(generation!==epoch||identity!==session?.email)throw Error('L’account è cambiato: ripeti l’operazione.');if(!response.ok||!data.ok){const error=Error(data.error||'Il servizio non conferma l’operazione.');error.status=response.status;throw error}return data}
async function profile(user){const generation=++epoch;session=null;notify();try{const bearer=token();if(!bearer)throw Error('Accesso Google non disponibile.');const response=await fetch(origin+'/profile',{headers:{Authorization:'Bearer '+bearer},cache:'no-store'});const data=await response.json();if(generation!==epoch)return;if(!response.ok||!data.ok||data.email?.toLowerCase()!==user.email?.toLowerCase())throw Error(data.error||'Impossibile verificare il tuo accesso.');session={email:data.email.toLowerCase(),authorized:data.authorized===true,teacher:data.teacher===true};notify();document.dispatchEvent(new CustomEvent('atelier-access',{detail:session}));if(session.authorized||session.teacher)await flush()}catch(e){document.dispatchEvent(new CustomEvent('atelier-sync-status',{detail:e.message}));}}
async function flush({retryRejected=false}={}){
  if(flushing){flushRequested=true;if(retryRejected)document.dispatchEvent(new CustomEvent('atelier-sync-status',{detail:'Sincronizzazione in corso: riprova al termine.'}));return}
  if(!session||(!session.authorized&&!session.teacher))return;
  flushing=true;
  const email=session.email,generation=epoch;
  const sameSession=()=>generation===epoch&&session?.email===email;
  const keys=['eventId','activityId','area','correct','total','durationMs','mode'];
  const payloadOf=item=>Object.fromEntries(keys.map(k=>[k,item[k]]));
  const fingerprint=item=>JSON.stringify(payloadOf(item));
  const rejected=()=>local(email).filter(e=>!e.remote&&!e.localOnly&&e.syncRejectedFingerprint===fingerprint(e));
  const outbox=()=>local(email).filter(e=>!e.remote&&!e.localOnly&&e.syncRejectedFingerprint!==fingerprint(e));
  try{
    if(retryRejected){const events=local(email);for(const item of events)delete item.syncRejectedFingerprint;save(email,events)}
    // Each pass reads the current outbox. Events created during a POST or GET
    // stay local and are drained on the next pass before any success message.
    while(sameSession()){
      flushRequested=false;
      for(const item of outbox()){
        const payload=payloadOf(item),sentFingerprint=JSON.stringify(payload);
        let result;
        try{result=await request('/events',{method:'POST',body:sentFingerprint})}
        catch(error){
          if(error.status!==400||!sameSession())throw error;
          const latest=local(email),target=latest.find(e=>e.eventId===item.eventId);
          if(target&&fingerprint(target)===sentFingerprint){target.syncRejectedFingerprint=sentFingerprint;save(email,latest)}
          continue;
        }
        if(!sameSession())return;
        const latest=local(email),target=latest.find(e=>e.eventId===item.eventId);
        if(!result.event||fingerprint(result.event)!==sentFingerprint)throw Error('Conferma del servizio non coerente.');
        if(target){if(fingerprint(target)!==sentFingerprint)throw Error('Il risultato locale è cambiato durante la sincronizzazione.');delete target.syncRejectedFingerprint;Object.assign(target,result.event,{remote:true});save(email,latest)}
      }
      const all=[],cursors=new Set();let cursor='';
      do{
        const data=await request('/events'+(cursor?'?cursor='+encodeURIComponent(cursor):''));
        if(!sameSession())return;
        if(!Array.isArray(data.events)||(data.nextCursor!=null && typeof data.nextCursor!=='string'))throw Error('Paginazione dei progressi non valida.');
        all.push(...data.events);cursor=data.nextCursor||'';
        if(cursor&&(cursors.has(cursor)||cursors.size>=500))throw Error('Paginazione dei progressi non valida.');
        if(cursor)cursors.add(cursor);
      }while(cursor);
      const merged=new Map(local(email).map(e=>[e.eventId,e]));
      for(const e of all){const existing=merged.get(e.eventId);if(existing&&fingerprint(existing)!==fingerprint(e))throw Error('Un risultato locale differisce dalla copia su Drive.');merged.set(e.eventId,{...existing,...e,remote:true})}
      save(email,[...merged.values()]);
      document.dispatchEvent(new CustomEvent('atelier-events-restored'));
      if(!sameSession())return;
      if(outbox().length===0){
        document.dispatchEvent(new CustomEvent('atelier-sync-status',{detail:rejected().length?'Alcuni progressi restano su questo browser. Puoi esportarli e riprovare la sincronizzazione.':'Progressi confermati su Drive.'}));
        break;
      }
      document.dispatchEvent(new CustomEvent('atelier-sync-status',{detail:'Sincronizzazione delle nuove attività in corso…'}));
    }
  }catch(e){
    if(sameSession())document.dispatchEvent(new CustomEvent('atelier-sync-status',{detail:e.message+' I progressi restano su questo browser.'}));
  }finally{
    flushing=false;
    // A login to another account can request a flush while the old request is
    // still settling. Only restart automatically for that new session; network
    // failures retain the outbox for an explicit later retry.
    const restart=flushRequested&&!sameSession()&&session&&(session.authorized||session.teacher);
    flushRequested=false;
    if(restart)void flush();
  }
}
async function logout(){++epoch;session=null;notify();await window.StradilabAuth?.esci?.();location.reload()}
function init(){if(location.hostname!=='didattica.stradilab.org')return;const load=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)});(async()=>{try{if(!window.google?.accounts)await load('https://accounts.google.com/gsi/client');if(!window.StradilabAuth)await load('/stradilab-auth.js?v=2');StradilabAuth.init({progetto:'',minimo:'nessuno',mount:'sl-login',onReady:profile,onDenied:()=>document.dispatchEvent(new CustomEvent('atelier-sync-status',{detail:'Account non abilitato. Chiedi al docente.'})),onError:()=>document.dispatchEvent(new CustomEvent('atelier-sync-status',{detail:'Accesso temporaneamente non disponibile.'}))});}catch{document.dispatchEvent(new CustomEvent('atelier-sync-status',{detail:'Servizio di accesso non disponibile.'}))}})()}
window.AtelierAdapter={get session(){return session},get enabled(){return location.hostname==='didattica.stradilab.org'},subscribe(fn){listeners.push(fn)},flush,request,init,logout};
})();
