(() => {
'use strict';
const field=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'aggettivo',area:'parole',group:'Aggettivo',entries:[
  {title:'La mostra',prompt:'La classe prepara una piccola mostra. Due studenti scelgono pareti chiare; la loro docente osserva il progetto con grande interesse.',fields:[
   field('f1','Scrivi l’aggettivo qualificativo che accompagna «mostra»: ___.','piccola','Piccola descrive una qualità della mostra.'),
   field('f2','Scrivi l’aggettivo numerale che accompagna «studenti»: ___.','due','Due indica il numero degli studenti.'),
   field('f3','Scrivi l’aggettivo possessivo che accompagna «docente»: ___.','loro','Loro indica a chi si riferisce la docente.'),
   field('f4','Scrivi il genere dell’aggettivo riferito a «pareti»: ___.','femminile','Chiare concorda con pareti, femminile plurale.') ]},
  {title:'Una scelta in biblioteca',prompt:'Sara cerca un libro interessante. Quel volume ha molte pagine illustrate; questa guida, invece, è più breve.',fields:[
   field('f1','Scrivi l’aggettivo qualificativo che accompagna «libro»: ___.','interessante','Interessante attribuisce una qualità al libro.'),
   field('f2','Scrivi il dimostrativo che accompagna «volume»: ___.','quel','Quel accompagna il nome volume.'),
   field('f3','Scrivi l’indefinito che accompagna «pagine»: ___.','molte','Molte indica una quantità non precisa.'),
   field('f4','Scrivi il grado dell’aggettivo nella sequenza «più breve»: ___.','comparativo','Più breve esprime un confronto di maggioranza.') ]},
  {title:'Concorda le parole',prompt:'Riscrivi ogni espressione secondo la richiesta, conservando l’articolo.',fields:[
   field('f1','Metti al plurale «la scatola rossa»: ___.','le scatole rosse','Aggettivo e articolo concordano con il nome plurale.'),
   field('f2','Metti al femminile «il ragazzo curioso»: ___.','la ragazza curiosa','Articolo e aggettivo concordano con ragazza.'),
   field('f3','Metti al singolare «i fogli bianchi»: ___.','il foglio bianco','Tutte le parole passano al singolare.'),
   field('f4','Metti al plurale «un amico gentile» usando l’articolo determinativo: ___.','gli amici gentili','Gentile al plurale diventa gentili.') ]},
  {title:'Il confronto',prompt:'Nella frase «Il primo esercizio è più lungo del secondo, ma l’ultimo è facilissimo», analizza gli aggettivi.',fields:[
   field('f1','Scrivi il numerale ordinale riferito a «esercizio»: ___.','primo','Primo indica la posizione nella serie.'),
   field('f2','Scrivi il grado di «facilissimo»: ___.','superlativo','Facilissimo esprime una qualità al grado superlativo assoluto.'),
   field('f3','Scrivi il grado di «più lungo del secondo» con una sola parola: ___.','comparativo','Più lungo è un comparativo di maggioranza.'),
   field('f4','Scrivi il genere di «lungo» nella frase: ___.','maschile','Lungo concorda con esercizio, maschile singolare.') ]}
 ]},
 {key:'pronomi',area:'parole',group:'Pronomi',entries:[
  {title:'Un messaggio tra compagni',prompt:'Marta incontra Luca e gli consegna il quaderno. Lui la ringrazia; poi entrambi tornano in classe.',fields:[
   field('f1','Scrivi il pronome che nella prima frase sostituisce «a Luca»: ___.','gli','Gli sostituisce a Luca.'),
   field('f2','Scrivi il pronome soggetto che riprende Luca nella seconda frase: ___.','lui','Lui riprende Luca.'),
   field('f3','Scrivi il pronome che nella seconda frase sostituisce Marta: ___.','la','La sostituisce Marta come complemento oggetto.'),
   field('f4','Scrivi il pronome che indica insieme Marta e Luca: ___.','entrambi','Entrambi indica le due persone già nominate.') ]},
  {title:'In biblioteca',prompt:'Sara trova due libri. Questo è illustrato; quello racconta una storia. Lei li prende in prestito.',fields:[
   field('f1','Scrivi il dimostrativo che indica il libro illustrato: ___.','questo','Questo sostituisce il nome libro.'),
   field('f2','Scrivi il dimostrativo che indica il libro con la storia: ___.','quello','Quello sostituisce il nome libro.'),
   field('f3','Scrivi il pronome personale soggetto che riprende Sara: ___.','lei','Lei riprende Sara.'),
   field('f4','Scrivi il pronome che sostituisce i due libri prima del verbo prende: ___.','li','Il pronome li riprende i due libri.') ]},
  {title:'Sostituisci',prompt:'Riscrivi ogni frase sostituendo il gruppo indicato con il pronome richiesto.',fields:[
   field('f1','Riscrivi «Leggo il libro» sostituendo il complemento oggetto con un pronome: ___.','lo leggo','Lo sostituisce il libro.'),
   field('f2','Riscrivi «Cerco le matite» sostituendo il complemento oggetto con un pronome: ___.','le cerco','Le sostituisce le matite.'),
   field('f3','Riscrivi «Scrivo a Marco» sostituendo il complemento di termine con un pronome: ___.','gli scrivo','Gli sostituisce a Marco.'),
   field('f4','Riscrivi «La docente ascolta noi» sostituendo il complemento oggetto con un pronome: ___.','la docente ci ascolta','Ci sostituisce noi e precede il verbo.') ]},
  {title:'Riconosci il riferimento',prompt:'Nella frase «Chiara trova una chiave e la porta a Giulia, che la cerca da ore», considera i pronomi.',fields:[
   field('f1','Nella prima occorrenza, quale nome sostituisce il pronome che precede «porta»? ___.','chiave','Il pronome la riprende chiave.'),
   field('f2','Quale persona riprende il pronome relativo prima di «la cerca»? ___.','Giulia','Che riprende Giulia ed è soggetto di cerca.'),
   field('f3','Scrivi il pronome relativo che introduce l’ultima proposizione: ___.','che','Che riprende Giulia e collega le proposizioni.'),
   field('f4','Scrivi il pronome personale che precede «cerca»: ___.','la','La riprende la chiave.') ]}
 ]},
 {key:'soggetto-predicato',area:'frase',group:'Soggetto e predicato',entries:[
  {title:'Il progetto della classe',prompt:'La classe prepara un progetto. Le studentesse disegnano i modelli. Il docente è soddisfatto.',fields:[
   field('f1','Scrivi il soggetto della prima frase, senza articolo: ___.','classe','La classe compie l’azione di preparare.'),
   field('f2','Scrivi il predicato della seconda frase: ___.','disegnano','Disegnano indica l’azione delle studentesse.'),
   field('f3','Scrivi il soggetto della terza frase, senza articolo: ___.','docente','Il docente è il soggetto di è soddisfatto.'),
   field('f4','Scrivi il predicato completo della terza frase: ___.','è soddisfatto','È soddisfatto è un predicato nominale.') ]},
  {title:'In biblioteca',prompt:'Sara cerca un libro. Sugli scaffali riposano molti volumi. La biblioteca è silenziosa. Domani torneremo.',fields:[
   field('f1','Scrivi il soggetto della prima frase: ___.','Sara','Sara compie l’azione di cercare.'),
   field('f2','Scrivi il soggetto della seconda frase, senza determinanti: ___.','volumi','Molti volumi è il soggetto, posto dopo il verbo.'),
   field('f3','Scrivi la parte nominale del predicato della terza frase: ___.','silenziosa','Silenziosa attribuisce una qualità alla biblioteca.'),
   field('f4','Scrivi il pronome personale corrispondente al soggetto sottinteso dell’ultima frase: ___.','noi','Torneremo indica la prima persona plurale.') ]},
  {title:'Trova il nucleo',prompt:'Leggi: «Domani arriverà il treno. Nel cortile giocano i bambini. La pioggia bagna la strada. Il gatto osserva gli uccelli». Scrivi i soggetti, senza articoli o altri determinanti.',fields:[
   field('f1','Chi o che cosa è il soggetto della prima frase? ___.','treno','Il treno è il soggetto di arriverà.'),
   field('f2','Chi è il soggetto della seconda frase? ___.','bambini','I bambini sono il soggetto anche dopo il verbo.'),
   field('f3','Che cosa è il soggetto della terza frase? ___.','pioggia','La pioggia è il soggetto; la strada è oggetto.'),
   field('f4','Chi è il soggetto della quarta frase? ___.','gatto','Il gatto è il soggetto dell’azione.') ]},
  {title:'Predicato verbale o nominale',prompt:'Per ciascuna frase scrivi una sola parola: verbale oppure nominale.',fields:[
   field('f1','«La ragazza legge»: tipo di predicato? ___.','verbale','Legge esprime un’azione: predicato verbale.'),
   field('f2','«Il cielo è sereno»: tipo di predicato? ___.','nominale','È sereno unisce il verbo essere a un aggettivo.'),
   field('f3','«I ragazzi corrono»: tipo di predicato? ___.','verbale','Corrono esprime un’azione.'),
   field('f4','«Sara è una studentessa»: tipo di predicato? ___.','nominale','È una studentessa attribuisce una qualifica al soggetto.') ]}
 ]}
];
sets[0].entries[3].fields[1].answers.push('superlativo assoluto');
sets[1].entries[2].fields[2].answers.push('scrivo a lui','a lui scrivo');
sets[1].entries[2].fields[3].answers.push('ci ascolta la docente');
for(const set of sets){const base={area:set.area,topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_MULTIPART=window.ATELIER_REVIEW_BANK_MULTIPART||[];window.ATELIER_REVIEW_BANK_MULTIPART.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
