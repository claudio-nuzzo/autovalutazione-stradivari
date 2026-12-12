(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'condizionali',group:'Condizionali e periodo ipotetico',entries:[
  {title:'Un programma per domani',prompt:'Se domani piove, Sara resta in aula. Se splende il sole, Luca esce. Se la classe finisce il progetto, la docente lo osserva.',fields:[
   f('f1','Scrivi la congiunzione che introduce la condizione nella prima frase: ___.','se','Se introduce la condizione.'),
   f('f2','Scrivi il verbo completo della condizione che riguarda il sole: ___.','splende','Splende è il predicato della condizione.'),
   f('f3','Scrivi il verbo completo della conseguenza che riguarda Sara: ___.','resta','Resta è il predicato della frase che esprime la conseguenza.'),
   f('f4','La condizione sull’eventuale pioggia è esplicita o implicita? Scrivi una parola: ___.','esplicita','Piove è un verbo di modo finito.') ]},
  {title:'Ipotesi sul progetto',prompt:'Se avessi più tempo, leggerei il libro. Se fossimo arrivati prima, avremmo incontrato la docente. Se studi, impari.',fields:[
   f('f1','Scrivi il verbo completo della condizione nella prima frase: ___.','avessi','Avessi è congiuntivo imperfetto.'),
   f('f2','Scrivi il verbo completo della conseguenza nella prima frase: ___.','leggerei','Leggerei è condizionale presente.'),
   f('f3','Scrivi il verbo completo della condizione nella seconda frase: ___.','fossimo arrivati','Fossimo arrivati è congiuntivo trapassato.'),
   f('f4','Scrivi il verbo completo della conseguenza nella seconda frase: ___.','avremmo incontrato','Avremmo incontrato è condizionale passato.') ]},
  {title:'Completa le ipotesi',prompt:'Completa ogni frase seguendo la richiesta.',fields:[
   f('f1','Scegli tra se e perché per indicare una condizione: «___ piove, resto a casa».','se','Se introduce una condizione.'),
   f('f2','Usa il congiuntivo imperfetto di avere, prima persona singolare: «Se ___ tempo, leggerei».','avessi','Avessi è congiuntivo imperfetto.'),
   f('f3','Usa il condizionale presente di uscire, prima persona singolare: «Se avessi tempo, ___».','uscirei','Uscirei è condizionale presente.'),
   f('f4','Riscrivi «Se studio, imparo» sostituendo la condizione con studiando; conserva la conseguenza: ___.','studiando imparo','Studiando esprime una condizione in forma implicita.') ]},
  {title:'Analizza le ipotesi',prompt:'Scrivi una sola parola: esplicita oppure implicita. Considera la subordinata condizionale.',fields:[
   f('f1','«Se studi, impari»: come è la condizionale? ___.','esplicita','Studi è indicativo.'),
   f('f2','«Studiando, impari»: come è la condizionale? ___.','implicita','Studiando è gerundio.'),
   f('f3','«Se avessi tempo, leggerei»: come è la condizionale? ___.','esplicita','Avessi è congiuntivo.'),
   f('f4','«Impegnandoti, riuscirai»: come è la condizionale? ___.','implicita','Impegnandoti è gerundio.') ]}
 ]},
 {key:'interrogative',group:'Interrogative indirette',entries:[
  {title:'Domande in biblioteca',prompt:'Sara chiede dove si trovi il libro. Luca domanda se la biblioteca sia aperta. Marta vuole sapere quando arriverà la docente.',fields:[
   f('f1','Scrivi la parola che introduce la domanda sul luogo: ___.','dove','Dove introduce un’interrogativa indiretta.'),
   f('f2','Scrivi la parola che introduce la domanda sulla biblioteca aperta: ___.','se','Se introduce una domanda indiretta totale.'),
   f('f3','Scrivi la parola che introduce la domanda sul momento dell’arrivo: ___.','quando','Quando introduce una domanda indiretta.'),
   f('f4','Scrivi il verbo completo della domanda indiretta di Sara: ___.','si trovi','Si trovi è il predicato della subordinata.') ]},
  {title:'Una scelta da fare',prompt:'La docente domanda chi abbia finito. Sara si chiede quale libro scegliere. Luca vuole sapere perché Marta sia assente.',fields:[
   f('f1','Scrivi la parola che introduce la domanda sulla persona: ___.','chi','Chi introduce la domanda indiretta.'),
   f('f2','Scrivi l’infinito della domanda indiretta di Sara: ___.','scegliere','Scegliere è l’infinito della subordinata.'),
   f('f3','Scrivi la parola che introduce la domanda sulla ragione dell’assenza: ___.','perché','Perché introduce un’interrogativa indiretta.'),
   f('f4','La domanda indiretta di Sara è esplicita o implicita? Scrivi una parola: ___.','implicita','Scegliere è un infinito.') ]},
  {title:'Dalla domanda diretta',prompt:'Trasforma ciascuna domanda diretta in indiretta, mantenendo il verbo, le parole e l’ordine della domanda. Scrivi l’intera frase.',fields:[
   f('f1','«Dove abita Luca?» → «Non so ...» → ___.','non so dove abita Luca','Dove introduce la domanda indiretta.'),
   f('f2','«Quando parte Sara?» → «Mi chiedo ...» → ___.','mi chiedo quando parte Sara','Quando introduce la domanda indiretta.'),
   f('f3','«Chi arriva?» → «Domando ...» → ___.','domando chi arriva','Chi introduce la domanda indiretta.'),
   f('f4','«Piove?» → «Non so ...». Usa se → ___.','non so se piove','Se introduce una domanda indiretta totale.') ]},
  {title:'Analizza le domande',prompt:'Scrivi una sola parola: esplicita oppure implicita. Considera la domanda indiretta.',fields:[
   f('f1','«Non so dove andare»: come è la subordinata? ___.','implicita','Andare è un infinito.'),
   f('f2','«Non so dove sia»: come è la subordinata? ___.','esplicita','Sia è un congiuntivo.'),
   f('f3','«Mi chiedo cosa fare»: come è la subordinata? ___.','implicita','Fare è un infinito.'),
   f('f4','«Domando chi arrivi»: come è la subordinata? ___.','esplicita','Arrivi è un congiuntivo.') ]}
 ]},
 {key:'dichiarative',group:'Dichiarative',entries:[
  {title:'Un’idea per la classe',prompt:'Sara ha un desiderio: che tutti partecipino. Luca ha la certezza che il progetto funzioni. Marta esprime la speranza di finire presto.',fields:[
   f('f1','Scrivi il nome che la subordinata della prima frase chiarisce, senza articolo: ___.','desiderio','La subordinata chiarisce il desiderio.'),
   f('f2','Scrivi il nome che la subordinata della seconda frase chiarisce, senza articolo: ___.','certezza','La subordinata precisa il contenuto della certezza.'),
   f('f3','Scrivi l’infinito della subordinata che chiarisce la speranza di Marta: ___.','finire','Finire è l’infinito della subordinata.'),
   f('f4','La subordinata che chiarisce la speranza è esplicita o implicita? Scrivi una parola: ___.','implicita','Finire è un infinito.') ]},
  {title:'Le decisioni del gruppo',prompt:'La docente comunica una notizia: che la biblioteca riaprirà. Gli studenti hanno un obiettivo: completare il progetto. Luca esprime il dubbio che manchi tempo.',fields:[
   f('f1','Scrivi il nome chiarito dalla subordinata della prima frase, senza articolo: ___.','notizia','La subordinata precisa la notizia.'),
   f('f2','Scrivi l’infinito che chiarisce l’obiettivo degli studenti: ___.','completare','Completare è un infinito.'),
   f('f3','Scrivi il nome chiarito dalla subordinata su Luca, senza articolo: ___.','dubbio','La subordinata precisa il contenuto del dubbio.'),
   f('f4','La subordinata che chiarisce l’obiettivo è esplicita o implicita? Scrivi una parola: ___.','implicita','Completare è un infinito.') ]},
  {title:'Trasforma le dichiarative',prompt:'Riscrivi ogni espressione secondo la richiesta. Mantieni le altre parole.',fields:[
   f('f1','Trasforma «Ho la speranza che io finisca presto» usando di e l’infinito: ___.','ho la speranza di finire presto','Di finire è una dichiarativa implicita.'),
   f('f2','Trasforma «Ho il desiderio che io parta» usando di e l’infinito: ___.','ho il desiderio di partire','Di partire chiarisce il desiderio.'),
   f('f3','Scegli tra che e quando: «Ho la certezza ___ Luca arrivi».','che','Che introduce il contenuto della certezza.'),
   f('f4','Scegli tra di e mentre: «Ho il desiderio ___ imparare».','di','Di introduce un infinito che chiarisce il desiderio.') ]},
  {title:'Analizza le dichiarative',prompt:'Scrivi una sola parola: esplicita oppure implicita. Considera la subordinata che chiarisce il nome.',fields:[
   f('f1','«Ho il desiderio di partire»: come è la subordinata? ___.','implicita','Partire è un infinito.'),
   f('f2','«Ho la speranza che tu venga»: come è la subordinata? ___.','esplicita','Venga è un congiuntivo.'),
   f('f3','«Ho la certezza di riuscire»: come è la subordinata? ___.','implicita','Riuscire è un infinito.'),
   f('f4','«Ho il dubbio che piova»: come è la subordinata? ___.','esplicita','Piova è un congiuntivo.') ]}
 ]}
];
sets[0].entries[2].fields[3].answers.push('studiando, imparo','studiando imparo.','studiando, imparo.');
for(const field of sets[1].entries[2].fields)field.answers.push(field.answers[0]+'.');
for(const field of sets[2].entries[2].fields.slice(0,2))field.answers.push(field.answers[0]+'.');
for(const set of sets){const base={area:'periodo',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_IPOTESI=window.ATELIER_REVIEW_BANK_IPOTESI||[];window.ATELIER_REVIEW_BANK_IPOTESI.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
