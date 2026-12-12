(() => {
'use strict';
const base={area:'parole',topicGroup:'Nome',topic:'Nome',level:2,pei:false,assessmentOnly:true,assessmentSet:'nome-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};
const entries=[
 {title:'Una giornata di progetto',prompt:'In laboratorio, la classe prepara un progetto per una mostra. Le ragazze disegnano i modelli; poi Marco raccoglie i fogli e ascolta i consigli della docente.',fields:[
  {id:'f1',prompt:'Scrivi il nome proprio di persona presente nel brano: ___.',answers:['Marco'],solution:'Marco',feedback:'Marco identifica una persona con il suo nome proprio.'},
  {id:'f2',prompt:'Scrivi il nome collettivo che indica un gruppo di studenti: ___.',answers:['classe'],solution:'classe',feedback:'Classe, al singolare, indica un insieme di studenti.'},
  {id:'f3',prompt:'Scrivi il nome femminile plurale che indica le persone impegnate a disegnare: ___.',answers:['ragazze'],solution:'ragazze',feedback:'Ragazze è femminile plurale e indica più persone.'},
  {id:'f4',prompt:'Scrivi il singolare del nome «fogli»: ___.',answers:['foglio'],solution:'foglio',feedback:'Fogli è il plurale di foglio.'}
 ]},
 {title:'Un pomeriggio in biblioteca',prompt:'Sara visita una biblioteca con il fratello. Cercano libri sulle città italiane e trovano una guida piena di fotografie. La curiosità li accompagna fino a sera.',fields:[
  {id:'f1',prompt:'Scrivi il nome proprio di persona presente nel brano: ___.',answers:['Sara'],solution:'Sara',feedback:'Sara è un nome proprio di persona.'},
  {id:'f2',prompt:'Scrivi il nome astratto che indica il desiderio di conoscere: ___.',answers:['curiosità'],solution:'curiosità',feedback:'Curiosità indica una qualità o disposizione astratta.'},
  {id:'f3',prompt:'Scrivi il plurale del nome «biblioteca»: ___.',answers:['biblioteche'],solution:'biblioteche',feedback:'La h mantiene il suono duro di c davanti a e.'},
  {id:'f4',prompt:'Scrivi il plurale del nome «guida»: ___.',answers:['guide'],solution:'guide',feedback:'Guida al plurale diventa guide.'}
 ]},
 {title:'Cambia numero',prompt:'Riscrivi ogni espressione al plurale, includendo l’articolo.',fields:[
  {id:'f1',prompt:'«il problema» → ___.',answers:['i problemi'],solution:'i problemi',feedback:'Problema è maschile e al plurale diventa problemi.'},
  {id:'f2',prompt:'«la camicia» → ___.',answers:['le camicie'],solution:'le camicie',feedback:'In camicie la i si conserva perché la c è preceduta da vocale.'},
  {id:'f3',prompt:'«il braccio» → ___ (le parti del corpo).',answers:['le braccia'],solution:'le braccia',feedback:'Per le parti del corpo, braccio ha il plurale femminile braccia.'},
  {id:'f4',prompt:'«l’uovo» → ___.',answers:['le uova'],solution:'le uova',feedback:'Uovo ha il plurale femminile irregolare uova.'}
 ]},
 {title:'Analizza i nomi',prompt:'Considera la frase «La maestra legge un racconto sulla libertà ai bambini». Per ciascuna domanda rispondi con una parola.',fields:[
  {id:'f1',prompt:'Qual è il genere di «maestra»? ___.',answers:['femminile'],solution:'femminile',feedback:'Maestra è un nome femminile.'},
  {id:'f2',prompt:'Qual è il numero di «bambini»? ___.',answers:['plurale'],solution:'plurale',feedback:'Bambini indica più persone: è plurale.'},
  {id:'f3',prompt:'«Libertà» è un nome concreto o astratto? ___.',answers:['astratto'],solution:'astratto',feedback:'Libertà indica un concetto, non un oggetto percepibile con i sensi.'},
  {id:'f4',prompt:'«Maestra» è un nome comune o proprio? ___.',answers:['comune'],solution:'comune',feedback:'Maestra indica una persona attraverso il suo ruolo, non il suo nome proprio.'}
 ]}
];
window.ATELIER_VERIFICA_NOME_MULTIPART=entries.map((item,index)=>({...base,...item,id:`ver-nome-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1}));
})();
