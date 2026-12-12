(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'completive',group:'Completive',entries:[
  {title:'Un programma per la classe',prompt:'Sara pensa che il progetto sia interessante. È utile che tutti partecipino. Luca spera di finire presto.',fields:[
   f('f1','Scrivi il verbo completo della subordinata che dipende da pensa: ___.','sia','Sia è il verbo della subordinata oggettiva.'),
   f('f2','La subordinata che dipende da pensa è soggettiva o oggettiva? Scrivi una parola: ___.','oggettiva','La subordinata completa il significato di pensa.'),
   f('f3','La subordinata che dipende da è utile è soggettiva o oggettiva? Scrivi una parola: ___.','soggettiva','La subordinata svolge la funzione di soggetto.'),
   f('f4','Scrivi l’infinito della subordinata che dipende da spera: ___.','finire','Finire è l’infinito della completiva implicita.') ]},
  {title:'Un lavoro di gruppo',prompt:'È importante rispettare i turni. Marta crede che Luca abbia ragione. Sara desidera leggere il racconto.',fields:[
   f('f1','Scrivi l’infinito della subordinata che dipende da è importante: ___.','rispettare','Rispettare è l’infinito della soggettiva implicita.'),
   f('f2','La subordinata che dipende da crede è soggettiva o oggettiva? Scrivi una parola: ___.','oggettiva','La subordinata completa il significato di crede.'),
   f('f3','Scrivi il verbo completo della subordinata che dipende da crede: ___.','abbia','Abbia è il verbo della subordinata.'),
   f('f4','La subordinata che dipende da desidera è esplicita o implicita? Scrivi una parola: ___.','implicita','Leggere è un infinito.') ]},
  {title:'Trasforma le completive',prompt:'Trasforma ogni frase secondo la richiesta, conservando il significato.',fields:[
   f('f1','Riscrivi «Spero che io finisca presto» usando di e l’infinito: ___.','spero di finire presto','Di finire è una completiva implicita.'),
   f('f2','Riscrivi «Credo che io possa riuscire» usando di e l’infinito: ___.','credo di poter riuscire','Di poter riuscire è una completiva implicita.'),
   f('f3','Scegli che o mentre: «Penso ___ Luca abbia ragione».','che','Che introduce la completiva.'),
   f('f4','Scegli di o quando: «Spero ___ partire presto».','di','Di introduce l’infinito.') ]},
  {title:'Analizza le completive',prompt:'Scrivi una sola parola: soggettiva oppure oggettiva. Considera la subordinata completiva.',fields:[
   f('f1','«È utile che tu studi»: come è la subordinata? ___.','soggettiva','La subordinata svolge la funzione di soggetto.'),
   f('f2','«Credo che tu studi»: come è la subordinata? ___.','oggettiva','La subordinata completa il verbo credo.'),
   f('f3','«È importante riposare»: come è la subordinata? ___.','soggettiva','Riposare svolge la funzione di soggetto.'),
   f('f4','«Desidero riposare»: come è la subordinata? ___.','oggettiva','Riposare completa il verbo desidero.') ]}
 ]},
 {key:'principale-coordinate',group:'Principale, coordinate e subordinate',entries:[
  {title:'In biblioteca',prompt:'Sara arriva e cerca un libro. Luca legge mentre Marta prende appunti. Quando la docente entra, gli studenti ascoltano.',fields:[
   f('f1','Scrivi la congiunzione che coordina le due azioni di Sara: ___.','e','E collega due proposizioni coordinate.'),
   f('f2','Scrivi la congiunzione che introduce la subordinata sull’azione di Marta: ___.','mentre','Mentre introduce una subordinata temporale.'),
   f('f3','Scrivi la congiunzione che introduce la subordinata sull’ingresso della docente: ___.','quando','Quando introduce una subordinata temporale.'),
   f('f4','Scrivi il verbo completo della principale nell’ultimo periodo: ___.','ascoltano','Ascoltano è il verbo della principale.') ]},
  {title:'Un progetto comune',prompt:'La classe studia perché vuole capire. Sara disegna ma Luca scrive. Se il lavoro finisce, la docente osserva il risultato.',fields:[
   f('f1','Scrivi la congiunzione che introduce la causa dello studio: ___.','perché','Perché introduce una subordinata causale.'),
   f('f2','Scrivi la congiunzione che coordina le azioni di Sara e Luca: ___.','ma','Ma collega due proposizioni coordinate.'),
   f('f3','Scrivi la congiunzione che introduce la condizione nell’ultimo periodo: ___.','se','Se introduce una subordinata condizionale.'),
   f('f4','Scrivi il verbo completo della principale nel primo periodo: ___.','studia','Studia è il verbo della principale.') ]},
  {title:'Unisci le frasi',prompt:'Unisci le frasi nell’ordine indicato, conservando le parole date. Scrivi l’intero periodo.',fields:[
   f('f1','Unisci «Sara legge. Luca scrive» con e: ___.','Sara legge e Luca scrive','E collega due proposizioni coordinate.'),
   f('f2','Unisci «Studio. Voglio capire» con perché: ___.','studio perché voglio capire','Perché introduce una subordinata causale.'),
   f('f3','Unisci «Piove. Resto a casa» usando se all’inizio: ___.','se piove resto a casa','Se introduce una subordinata condizionale.'),
   f('f4','Unisci «Leggo. Prendo appunti» con mentre: ___.','leggo mentre prendo appunti','Mentre introduce una subordinata temporale.') ]},
  {title:'Riconosci il legame',prompt:'Scrivi una parola: coordinata oppure subordinata. Considera la proposizione introdotta dalla congiunzione.',fields:[
   f('f1','«Studio e leggo»: come è la proposizione introdotta da e? ___.','coordinata','E collega proposizioni sullo stesso piano.'),
   f('f2','«Studio perché voglio capire»: come è la proposizione introdotta da perché? ___.','subordinata','Perché introduce una proposizione dipendente.'),
   f('f3','«Leggo ma non scrivo»: come è la proposizione introdotta da ma? ___.','coordinata','Ma coordina proposizioni.'),
   f('f4','«Quando arrivo, saluto»: come è la proposizione introdotta da quando? ___.','subordinata','Quando introduce una proposizione dipendente.') ]}
 ]},
 {key:'altre-subordinate',group:'Altre subordinate',entries:[
  {title:'Il luogo e il modo',prompt:'Sara ripone il libro dove lo trova facilmente. Luca scrive come la docente ha spiegato. Marta appoggia i fogli dove non disturbano.',fields:[
   f('f1','Scrivi la parola che introduce il luogo nella prima frase: ___.','dove','Dove introduce una subordinata locale.'),
   f('f2','Scrivi la parola che introduce il modo nella seconda frase: ___.','come','Come introduce una subordinata modale.'),
   f('f3','Scrivi il solo verbo della subordinata locale nell’ultima frase: ___.','disturbano','Disturbano è il verbo della subordinata.'),
   f('f4','La subordinata sul modo di scrivere è esplicita o implicita? Scrivi una parola: ___.','esplicita','Ha spiegato è una forma verbale di modo finito.') ]},
  {title:'Un confronto',prompt:'Sara legge più di quanto Luca scriva. Marta studia senza ascoltare musica. Luca risolve il problema come gli hanno insegnato.',fields:[
   f('f1','Scrivi la locuzione che introduce il confronto nella prima frase: ___.','di quanto','Di quanto introduce una subordinata comparativa.'),
   f('f2','Scrivi l’infinito della subordinata che dipende da studia: ___.','ascoltare','Ascoltare è un infinito.'),
   f('f3','Scrivi la parola che introduce il modo nella terza frase: ___.','come','Come introduce una subordinata modale.'),
   f('f4','La subordinata nella seconda frase è esplicita o implicita? Scrivi una parola: ___.','implicita','Ascoltare è un infinito.') ]},
  {title:'Completa e trasforma',prompt:'Completa o riscrivi le frasi come richiesto.',fields:[
   f('f1','Scegli dove o perché per indicare il luogo: «Metti il libro ___ non disturba».','dove','Dove introduce una subordinata locale.'),
   f('f2','Scegli come o affinché: «Fai ___ ti ho mostrato».','come','Come introduce una subordinata modale.'),
   f('f3','Riscrivi «Leggo e non ascolto musica» usando senza e l’infinito, mantenendo le altre parole: ___.','leggo senza ascoltare musica','Senza ascoltare è una subordinata implicita.'),
   f('f4','Scegli quanto o perché: «Scrivo più di ___ tu legga».','quanto','Di quanto introduce una comparativa.') ]},
  {title:'Analizza le subordinate',prompt:'Scrivi una parola: esplicita oppure implicita. Considera la subordinata.',fields:[
   f('f1','«Metto il libro dove non disturba»: come è la subordinata? ___.','esplicita','Disturba è un verbo di modo finito.'),
   f('f2','«Leggo senza ascoltare musica»: come è la subordinata? ___.','implicita','Ascoltare è un infinito.'),
   f('f3','«Fai come ti ho mostrato»: come è la subordinata? ___.','esplicita','Ho mostrato è una forma verbale di modo finito.'),
   f('f4','«Lavora senza fermarsi»: come è la subordinata? ___.','implicita','Fermarsi è un infinito.') ]}
 ]}
];
sets[0].entries[0].fields[0].answers.push('sia interessante');
sets[0].entries[1].fields[2].answers.push('abbia ragione');
sets[1].entries[2].fields[0].answers.push('sara legge, e luca scrive','sara legge, e luca scrive.');
sets[1].entries[2].fields[3].answers.push('prendo appunti mentre leggo','prendo appunti mentre leggo.');
sets[2].entries[0].fields[2].answers.push('non disturbano');
for(const field of sets[0].entries[2].fields.slice(0,2))field.answers.push(field.answers[0]+'.');
for(const field of sets[1].entries[2].fields)field.answers.push(field.answers[0]+'.');
sets[1].entries[2].fields[2].answers.push('se piove, resto a casa','se piove, resto a casa.');
sets[2].entries[2].fields[2].answers.push('leggo senza ascoltare musica.');
for(const set of sets){const base={area:'periodo',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_COMPLETIVE=window.ATELIER_REVIEW_BANK_COMPLETIVE||[];window.ATELIER_REVIEW_BANK_COMPLETIVE.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
