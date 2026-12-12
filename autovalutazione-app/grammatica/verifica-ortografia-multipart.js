(() => {
'use strict';
const base={area:'parole',topicGroup:'Ortografia',topic:'Ortografia',level:2,pei:false,assessmentOnly:true,assessmentSet:'ortografia-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};
const entries=[
 {title:'Un avviso da sistemare',prompt:'La classe prepara un avviso. Nel testo ci sono quattro errori: «Domani ce una mostra. E aperta dalle tre. Qual è lorario? Un amica lo sa».',fields:[
  {id:'f1',prompt:'Riscrivi correttamente «ce» per indicare che la mostra esiste: ___.',answers:["c'è","c’è"],solution:'c’è',feedback:'C’è unisce la particella ci elisa e la voce è.'},
  {id:'f2',prompt:'Riscrivi correttamente la voce del verbo essere in «E aperta»: ___.',answers:['è'],solution:'è',feedback:'La voce del verbo essere richiede l’accento.'},
  {id:'f3',prompt:'Riscrivi correttamente «lorario»: ___.',answers:["l'orario","l’orario"],solution:'l’orario',feedback:'L’articolo lo davanti a vocale si elide in l’: l’orario.'},
  {id:'f4',prompt:'Riscrivi con l’articolo corretto «Un amica»: ___.',answers:["un'amica","un’amica"],solution:'un’amica',feedback:'L’articolo femminile una si elide davanti a vocale: un’amica.'}
 ]},
 {title:'Il messaggio della classe',prompt:'Leggi il messaggio: «Chiara ha già scelto un disegno. Se vuole, può mostrarlo ai compagni. Luca non l’ha visto perché era assente».',fields:[
  {id:'f1',prompt:'Scrivi la forma del verbo avere riferita a Chiara, presente nella prima frase: ___.',answers:['ha'],solution:'ha',feedback:'Ha è una voce del verbo avere e si scrive con h.'},
  {id:'f2',prompt:'Scrivi la congiunzione della seconda frase che introduce una condizione: ___.',answers:['se'],solution:'se',feedback:'La congiunzione se non vuole l’accento.'},
  {id:'f3',prompt:'Scrivi la parola accentata che introduce la causa dell’assenza di Luca nel racconto: ___.',answers:['perché'],solution:'perché',feedback:'Perché richiede l’accento acuto sulla e.'},
  {id:'f4',prompt:'Scrivi la forma elisa che precede «visto»: ___.',answers:["l'ha","l’ha"],solution:'l’ha',feedback:'L’ha si scrive con apostrofo e h nella voce del verbo avere.'}
 ]},
 {title:'Scegli e completa',prompt:'Completa le frasi con la forma corretta indicata dalla consegna.',fields:[
  {id:'f1',prompt:'Inserisci la terza persona plurale del presente del verbo avere: «I ragazzi ___ preparato i materiali».',answers:['hanno'],solution:'hanno',feedback:'Hanno è una voce del verbo avere.'},
  {id:'f2',prompt:'Inserisci il nome che indica dodici mesi: «Un ___ passa in fretta».',answers:['anno'],solution:'anno',feedback:'Anno è un nome e si scrive senza h.'},
  {id:'f3',prompt:'Inserisci il contrario di laggiù, con accento: «Vieni ___ vicino a me».',answers:['quassù','quaggiù'],solution:'quassù / quaggiù',feedback:'Quassù e quaggiù indicano vicinanza a chi parla e si scrivono con accento finale.'},
  {id:'f4',prompt:'Inserisci l’avverbio di luogo accentato, contrario di qui: «Il quaderno è ___, sul tavolo lontano».',answers:['lì','là'],solution:'lì / là',feedback:'Lì e là sono avverbi di luogo accentati.'}
 ]},
 {title:'Correggi le forme',prompt:'Riscrivi ogni espressione seguendo la richiesta.',fields:[
  {id:'f1',prompt:'Correggi «qual\'è» eliminando l’apostrofo superfluo: ___.',answers:['qual è'],solution:'qual è',feedback:'Qual è un troncamento e si scrive senza apostrofo.'},
  {id:'f2',prompt:'Correggi «un pò» usando il segno giusto: ___.',answers:["un po'","un po’"],solution:'un po’',feedback:'Po’ è il troncamento di poco e richiede l’apostrofo.'},
  {id:'f3',prompt:'Correggi «perchè» usando l’accento corretto: ___.',answers:['perché'],solution:'perché',feedback:'Perché si scrive con accento acuto.'},
  {id:'f4',prompt:'Correggi «scenza» inserendo la lettera mancante: ___.',answers:['scienza'],solution:'scienza',feedback:'Scienza si scrive con il gruppo scie.'}
 ]}
];
window.ATELIER_VERIFICA_ORTOGRAFIA_MULTIPART=entries.map((item,index)=>({...base,...item,id:`ver-ortografia-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1}));
})();
