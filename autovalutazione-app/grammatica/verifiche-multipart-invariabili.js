(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'preposizioni',group:'Preposizioni',entries:[
  {title:'Una visita in biblioteca',prompt:'Sara va in biblioteca con Luca. Sullo scaffale trova un libro di storia; poi lo mette nella borsa.',fields:[
   f('f1','Scrivi la preposizione semplice che indica con chi va Sara: ___.','con','Con introduce la persona che accompagna Sara.'),
   f('f2','Scrivi la preposizione semplice che collega il libro alla storia: ___.','di','Di collega libro e storia.'),
   f('f3','Scrivi la preposizione articolata che introduce lo scaffale: ___.','sullo','Sullo unisce su e lo.'),
   f('f4','Scrivi la preposizione articolata che introduce la borsa: ___.','nella','Nella unisce in e la.') ]},
  {title:'Il progetto della classe',prompt:'Gli studenti parlano del progetto alla docente. Dopo la pausa entrano nel laboratorio e lavorano per la mostra.',fields:[
   f('f1','Scrivi la preposizione articolata che introduce il progetto: ___.','del','Del unisce di e il.'),
   f('f2','Scrivi la preposizione articolata che introduce la docente: ___.','alla','Alla unisce a e la.'),
   f('f3','Scrivi la preposizione articolata che introduce il laboratorio: ___.','nel','Nel unisce in e il.'),
   f('f4','Scrivi la preposizione semplice che introduce lo scopo del lavoro: ___.','per','Per collega il lavoro alla mostra come scopo.') ]},
  {title:'Unisci le parole',prompt:'Riscrivi per intero ciascuna espressione, unendo preposizione e articolo nella forma corretta.',fields:[
   f('f1','«di + il libro» → ___.','del libro','Di e il formano del.'),
   f('f2','«a + le amiche» → ___.','alle amiche','A e le formano alle.'),
   f('f3','«in + gli scaffali» → ___.','negli scaffali','In e gli formano negli.'),
   f('f4','«su + la parete» → ___.','sulla parete','Su e la formano sulla.') ]},
  {title:'Scomponi le forme',prompt:'Scomponi ogni preposizione articolata scrivendo prima la preposizione semplice e poi l’articolo, separati da uno spazio, senza simboli.',fields:[
   f('f1','Quali parole formano «dello»? ___.','di lo','Dello deriva da di e lo.'),
   f('f2','Quali parole formano «agli»? ___.','a gli','Agli deriva da a e gli.'),
   f('f3','Quali parole formano «nelle»? ___.','in le','Nelle deriva da in e le.'),
   f('f4','Quali parole formano «sui»? ___.','su i','Sui deriva da su e i.') ]}
 ]},
 {key:'avverbi',group:'Avverbi',entries:[
  {title:'Prima della mostra',prompt:'Oggi la classe arriva presto. Sara sistema accuratamente i fogli; Luca aspetta fuori e poi entra.',fields:[
   f('f1','Scrivi l’avverbio che indica il giorno presente: ___.','oggi','Oggi indica il tempo.'),
   f('f2','Scrivi l’avverbio che indica che la classe arriva in anticipo: ___.','presto','Presto indica il momento dell’arrivo.'),
   f('f3','Scrivi l’avverbio che indica come Sara sistema i fogli: ___.','accuratamente','Accuratamente indica il modo.'),
   f('f4','Scrivi l’avverbio che indica dove aspetta Luca: ___.','fuori','Fuori indica il luogo.') ]},
  {title:'Una scelta in biblioteca',prompt:'Giulia cerca un libro molto interessante. Forse lo prenderà domani; intanto legge tranquillamente alcune pagine.',fields:[
   f('f1','Scrivi l’avverbio che modifica l’aggettivo interessante: ___.','molto','Molto intensifica l’aggettivo interessante.'),
   f('f2','Scrivi l’avverbio che esprime dubbio: ___.','forse','Forse segnala una possibilità non certa.'),
   f('f3','Scrivi l’avverbio che indica il giorno successivo: ___.','domani','Domani indica il tempo.'),
   f('f4','Scrivi l’avverbio che indica come Giulia legge: ___.','tranquillamente','Tranquillamente indica il modo.') ]},
  {title:'Trasforma in avverbio',prompt:'Trasforma l’aggettivo in un avverbio di modo in -mente, al grado positivo.',fields:[
   f('f1','«rapido» → ___.','rapidamente','Si aggiunge -mente alla forma femminile rapida.'),
   f('f2','«gentile» → ___.','gentilmente','La e finale cade prima di -mente.'),
   f('f3','«attento» → ___.','attentamente','Si aggiunge -mente alla forma femminile attenta.'),
   f('f4','«facile» → ___.','facilmente','La e finale cade prima di -mente.') ]},
  {title:'Analizza gli avverbi',prompt:'Per ogni frase scrivi una sola parola: tempo, luogo, modo oppure dubbio.',fields:[
   f('f1','«Domani partiremo»: che tipo di avverbio è la prima parola? ___.','tempo','Domani indica quando.'),
   f('f2','«Il libro è qui»: che tipo di avverbio è l’ultima parola? ___.','luogo','Qui indica dove.'),
   f('f3','«Forse arriverà»: che tipo di avverbio è la prima parola? ___.','dubbio','Forse esprime incertezza.'),
   f('f4','«Cammina lentamente»: che tipo di avverbio è l’ultima parola? ___.','modo','Lentamente indica come.') ]}
 ]},
 {key:'congiunzioni',group:'Congiunzioni',entries:[
  {title:'Un pomeriggio di studio',prompt:'Marta studia perché domani ha una prova. Luca legge e prende appunti, ma non ha ancora finito.',fields:[
   f('f1','Scrivi la congiunzione che introduce la causa dello studio: ___.','perché','Perché introduce una causa.'),
   f('f2','Scrivi la congiunzione che unisce le due azioni di Luca: ___.','e','E collega due azioni.'),
   f('f3','Scrivi la congiunzione che introduce il contrasto nell’ultima parte: ___.','ma','Ma introduce un contrasto.'),
   f('f4','La congiunzione che unisce le due azioni di Luca è coordinante o subordinante? Scrivi una parola: ___.','coordinante','La congiunzione e coordina le due azioni.') ]},
  {title:'Una decisione insieme',prompt:'Se la classe finisce il progetto, potrà esporlo. Sara chiede se la docente è disponibile; poi aspetta mentre Luca prepara i materiali.',fields:[
   f('f1','Scrivi la congiunzione che introduce la condizione nella prima frase: ___.','se','Se introduce una condizione.'),
   f('f2','Scrivi la congiunzione che introduce la domanda indiretta di Sara: ___.','se','Se introduce un’interrogativa indiretta.'),
   f('f3','Scrivi la congiunzione che introduce l’azione contemporanea a quella di Sara: ___.','mentre','Mentre collega azioni contemporanee.'),
   f('f4','La congiunzione che introduce l’azione contemporanea a quella di Sara è coordinante o subordinante? Scrivi una parola: ___.','subordinante','Mentre introduce una proposizione subordinata temporale.') ]},
  {title:'Collega le frasi',prompt:'Completa ogni frase scegliendo la congiunzione richiesta; scrivi una sola parola.',fields:[
   f('f1','Scegli perché o mentre per indicare una causa: «Esco con l’ombrello ___ piove».','perché','Perché introduce la causa.'),
   f('f2','Scegli ma o perché per indicare un contrasto: «Vorrei uscire, ___ piove».','ma','Ma introduce un contrasto.'),
   f('f3','Scegli se o ma per indicare una condizione: «___ piove, resto a casa».','se','Se introduce una condizione.'),
   f('f4','Scegli tra o e perché per indicare un’alternativa: «Preferisci leggere ___ disegnare?».','o','O presenta un’alternativa.') ]},
  {title:'Riconosci il legame',prompt:'Per ogni frase scrivi una sola parola: causa, condizione, contrasto oppure alternativa.',fields:[
   f('f1','«La strada è bagnata perché ha piovuto»: quale legame esprime la congiunzione? ___.','causa','Perché introduce la causa.'),
   f('f2','«Se studi, impari»: quale legame esprime la congiunzione? ___.','condizione','Se introduce la condizione.'),
   f('f3','«Siamo stanchi, ma continuiamo»: quale legame esprime la congiunzione? ___.','contrasto','Ma introduce un contrasto.'),
   f('f4','«Partiamo oggi o domani?»: quale legame esprime la congiunzione? ___.','alternativa','O presenta una scelta tra possibilità.') ]}
 ]}
];
sets[2].entries[2].fields[0].answers.push('poiché');
sets[2].entries[2].fields[1].answers.push('però','tuttavia','eppure');
sets[2].entries[2].fields[3].answers.push('oppure');
sets[2].entries[3].fields[2].answers.push('opposizione');
sets[2].entries[3].fields[3].answers.push('scelta','disgiunzione');
for(const set of sets){const base={area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_INVARIABILI=window.ATELIER_REVIEW_BANK_INVARIABILI||[];window.ATELIER_REVIEW_BANK_INVARIABILI.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
