(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'relative',group:'Relative',entries:[
  {title:'I libri della classe',prompt:'Sara sceglie un libro che racconta una storia di viaggi. Luca legge il romanzo che la docente ha consigliato. La biblioteca in cui si incontrano è aperta.',fields:[
   f('f1','Scrivi l’antecedente del relativo nella prima frase, senza articolo: ___.','libro','Il relativo si riferisce a libro.'),
   f('f2','Scrivi l’antecedente del relativo nella seconda frase, senza articolo: ___.','romanzo','Il relativo si riferisce a romanzo.'),
   f('f3','Nella prima frase il relativo è soggetto o oggetto di racconta? Scrivi una parola: ___.','soggetto','Il libro racconta una storia: il relativo è soggetto.'),
   f('f4','Nella seconda frase il relativo è soggetto o oggetto di ha consigliato? Scrivi una parola: ___.','oggetto','La docente ha consigliato il romanzo: il relativo è oggetto.') ]},
  {title:'Una mostra da visitare',prompt:'La classe incontra una guida che conosce la mostra. La sala in cui entrano è luminosa. Gli studenti osservano le fotografie che la guida descrive.',fields:[
   f('f1','Scrivi l’antecedente del relativo nella prima frase, senza articolo: ___.','guida','Il relativo si riferisce a guida.'),
   f('f2','Scrivi l’espressione relativa completa che indica il luogo nella seconda frase: ___.','in cui','In cui collega la sala alla proposizione relativa.'),
   f('f3','Scrivi l’antecedente del relativo nell’ultima frase, senza articolo: ___.','fotografie','Il relativo riprende fotografie.'),
   f('f4','Nell’ultima frase il relativo svolge la funzione di soggetto o oggetto? Scrivi una parola: ___.','oggetto','La guida descrive le fotografie: il relativo è oggetto.') ]},
  {title:'Unisci le frasi',prompt:'Unisci le due frasi con il pronome relativo che, mantenendo l’ordine indicato. Riscrivi il periodo completo senza punto finale.',fields:[
   f('f1','«Ho un libro. Il libro racconta una storia.» → ___.','ho un libro che racconta una storia','Che sostituisce il libro come soggetto.'),
   f('f2','«Vedo la ragazza. La ragazza sorride.» → ___.','vedo la ragazza che sorride','Che sostituisce la ragazza come soggetto.'),
   f('f3','«Leggo il racconto. Tu hai scelto il racconto.» → ___.','leggo il racconto che tu hai scelto','Che sostituisce il racconto come oggetto.'),
   f('f4','«Cerco la penna. Tu hai preso la penna.» → ___.','cerco la penna che tu hai preso','Che sostituisce la penna come oggetto.') ]},
  {title:'Riconosci la funzione',prompt:'Per ciascuna frase scrivi una sola parola: soggetto oppure oggetto. Considera la funzione del relativo all’interno della subordinata.',fields:[
   f('f1','«Il cane che corre è veloce»: funzione del relativo? ___.','soggetto','Il cane compie l’azione di correre.'),
   f('f2','«Il cane che vedo corre»: funzione del relativo? ___.','oggetto','Io vedo il cane: il relativo è oggetto.'),
   f('f3','«La ragazza che canta sorride»: funzione del relativo? ___.','soggetto','La ragazza compie l’azione di cantare.'),
   f('f4','«La ragazza che saluto sorride»: funzione del relativo? ___.','oggetto','Io saluto la ragazza: il relativo è oggetto.') ]}
 ]},
 {key:'causali',group:'Causali',entries:[
  {title:'Una giornata di studio',prompt:'Marta ripassa perché domani ha una verifica. Poiché il testo è difficile, Luca chiede aiuto. Sara sorride perché ha capito.',fields:[
   f('f1','Scrivi la congiunzione che introduce la ragione del ripasso di Marta: ___.','perché','Perché introduce una subordinata causale.'),
   f('f2','Scrivi la congiunzione iniziale che introduce la ragione della richiesta di Luca: ___.','poiché','Poiché introduce una causa.'),
   f('f3','Scrivi il predicato completo della subordinata che spiega il sorriso di Sara: ___.','ha capito','Ha capito è il predicato della subordinata causale.'),
   f('f4','La subordinata che spiega il sorriso di Sara è esplicita o implicita? Scrivi una parola: ___.','esplicita','Ha capito è una forma verbale di modo finito: la causale è esplicita.') ]},
  {title:'Il progetto della classe',prompt:'La classe resta in aula perché piove. Essendo stanche, le studentesse riposano. Siccome manca un foglio, Luca torna a cercarlo.',fields:[
   f('f1','Scrivi la congiunzione che introduce la pioggia come causa: ___.','perché','Perché introduce la causa.'),
   f('f2','Scrivi il verbo della subordinata implicita che spiega il riposo: ___.','essendo','Essendo è un gerundio.'),
   f('f3','La subordinata causale della seconda frase è esplicita o implicita? Scrivi una parola: ___.','implicita','Il verbo al gerundio rende la subordinata implicita.'),
   f('f4','Scrivi la congiunzione iniziale che introduce la causa nell’ultima frase: ___.','siccome','Siccome introduce una causa.') ]},
  {title:'Completa le causali',prompt:'Completa ogni frase seguendo la richiesta. Scrivi solo le parole mancanti.',fields:[
   f('f1','Scegli tra perché e affinché per indicare una causa: «Resto a casa ___ piove».','perché','Perché introduce la ragione per cui resto a casa.'),
   f('f2','Scegli tra poiché e se per indicare una causa: «___ è tardi, torniamo».','poiché','Poiché introduce una causa.'),
   f('f3','Completa con il gerundio presente di essere: «___ stanco, resto a casa».','essendo','Essendo è il gerundio presente di essere.'),
   f('f4','Scegli tra siccome e quando per indicare una causa: «___ piove, prendo l’ombrello».','siccome','Siccome introduce la ragione della scelta.') ]},
  {title:'Analizza le causali',prompt:'Per ogni frase scrivi una sola parola: esplicita oppure implicita. Considera la subordinata che indica la causa.',fields:[
   f('f1','«Esco perché ho finito»: come è la causale? ___.','esplicita','Ho finito è una forma verbale di modo finito.'),
   f('f2','«Avendo studiato, sono pronto»: come è la causale? ___.','implicita','Avendo studiato è un gerundio.'),
   f('f3','«Poiché piove, resto a casa»: come è la causale? ___.','esplicita','Piove è una forma verbale di modo finito.'),
   f('f4','«Essendo stanca, riposo»: come è la causale? ___.','implicita','Essendo è un gerundio.') ]}
 ]},
 {key:'finali',group:'Finali',entries:[
  {title:'Verso la mostra',prompt:'Marta studia per spiegare il progetto. Luca prepara un cartello affinché i visitatori capiscano il percorso. Sara disegna per chiarire un’idea.',fields:[
   f('f1','Scrivi la preposizione che introduce lo scopo dello studio di Marta: ___.','per','Per introduce una finale implicita.'),
   f('f2','Scrivi la congiunzione che introduce lo scopo del cartello: ___.','affinché','Affinché introduce una finale esplicita.'),
   f('f3','La subordinata sullo scopo dello studio di Marta è esplicita o implicita? Scrivi una parola: ___.','implicita','Spiegare è un infinito.'),
   f('f4','Scrivi l’infinito della subordinata che esprime lo scopo del disegno di Sara: ___.','chiarire','Chiarire è l’infinito della finale implicita.') ]},
  {title:'Un lavoro di gruppo',prompt:'La docente parla lentamente perché tutti comprendano. Gli studenti prendono appunti per ricordare le istruzioni. Luca prepara una domanda affinché Sara possa rispondere.',fields:[
   f('f1','Scrivi la congiunzione che introduce lo scopo nella prima frase: ___.','perché','Qui perché introduce una finale con il congiuntivo.'),
   f('f2','Scrivi l’infinito che esprime lo scopo degli appunti: ___.','ricordare','Ricordare è l’infinito della finale implicita.'),
   f('f3','Scrivi la congiunzione che introduce lo scopo della domanda di Luca: ___.','affinché','Affinché introduce una finale esplicita.'),
   f('f4','La subordinata sullo scopo degli appunti è esplicita o implicita? Scrivi una parola: ___.','implicita','L’infinito ricordare rende implicita la finale.') ]},
  {title:'Completa le finali',prompt:'Completa ogni frase seguendo la richiesta. Scrivi solo le parole mancanti.',fields:[
   f('f1','Scegli tra affinché e poiché per indicare uno scopo: «Parlo piano ___ tutti ascoltino».','affinché','Affinché introduce uno scopo con il congiuntivo.'),
   f('f2','Scegli tra per e mentre per indicare uno scopo: «Studio ___ imparare».','per','Per introduce una finale con l’infinito.'),
   f('f3','Scrivi l’infinito presente della voce verbale in «Tu comprendi»: «Studio per ___».','comprendere','Comprendere è l’infinito presente di comprendi.'),
   f('f4','Scegli tra affinché e siccome per indicare uno scopo: «Scrivo chiaro ___ tutti leggano».','affinché','Affinché introduce la finalità.') ]},
  {title:'Analizza le finali',prompt:'Per ogni frase scrivi una sola parola: esplicita oppure implicita. Considera la subordinata che indica lo scopo.',fields:[
   f('f1','«Studio per imparare»: come è la finale? ___.','implicita','Imparare è un infinito.'),
   f('f2','«Parlo affinché tu capisca»: come è la finale? ___.','esplicita','Capisca è un congiuntivo.'),
   f('f3','«Esco per passeggiare»: come è la finale? ___.','implicita','Passeggiare è un infinito.'),
   f('f4','«Scrivo perché tu legga»: come è la finale? ___.','esplicita','Legga è un congiuntivo.') ]}
 ]}
];
sets[0].entries[2].fields[2].answers.push('leggo il racconto che hai scelto');
sets[0].entries[2].fields[3].answers.push('cerco la penna che hai preso','cerco la penna che tu hai presa','cerco la penna che hai presa');
for(const set of sets){const base={area:'periodo',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_SUBORDINATE=window.ATELIER_REVIEW_BANK_SUBORDINATE||[];window.ATELIER_REVIEW_BANK_SUBORDINATE.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
