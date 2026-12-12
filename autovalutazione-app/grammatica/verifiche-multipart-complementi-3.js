(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'causa-fine-mezzo-modo',group:'Causa, fine, mezzo e modo',entries:[
  {title:'Una giornata di studio',prompt:'Sara resta a casa per la pioggia. Luca studia in vista della verifica. Marta comunica tramite messaggio e risponde con calma.',fields:[
   f('f1','Scrivi il complemento di causa, inclusa la preposizione: ___.','per la pioggia','La pioggia è la causa della permanenza a casa.'),
   f('f2','Scrivi il complemento di fine, inclusa la preposizione: ___.','in vista della verifica','La verifica è il fine dello studio.'),
   f('f3','Scrivi il complemento di mezzo, inclusa la preposizione: ___.','tramite messaggio','Il messaggio è il mezzo della comunicazione.'),
   f('f4','Scrivi il complemento di modo, inclusa la preposizione: ___.','con calma','Con calma indica il modo di rispondere.') ]},
  {title:'Il progetto della classe',prompt:'Luca trema per il freddo. Sara si prepara in vista della gara. Marta invia un avviso tramite email e parla con gentilezza.',fields:[
   f('f1','Scrivi il complemento di causa, inclusa la preposizione: ___.','per il freddo','Il freddo causa il tremore.'),
   f('f2','Scrivi il complemento di fine, inclusa la preposizione: ___.','in vista della gara','La gara è il fine della preparazione.'),
   f('f3','Scrivi il complemento di mezzo, inclusa la preposizione: ___.','tramite email','L’email è il mezzo per inviare l’avviso.'),
   f('f4','Scrivi il complemento di modo, inclusa la preposizione: ___.','con gentilezza','Con gentilezza indica il modo di parlare.') ]},
  {title:'Completa e trasforma',prompt:'Riscrivi ciascuna frase aggiungendo in fondo il gruppo indicato.',fields:[
   f('f1','Aggiungi per il freddo a «Luca trema»: ___.','Luca trema per il freddo','Il gruppo aggiunto indica causa.'),
   f('f2','Aggiungi in vista della verifica a «Sara studia»: ___.','Sara studia in vista della verifica','Il gruppo aggiunto indica fine.'),
   f('f3','Aggiungi tramite messaggio a «Marta comunica»: ___.','Marta comunica tramite messaggio','Il gruppo aggiunto indica mezzo.'),
   f('f4','Aggiungi con calma a «Luca risponde»: ___.','Luca risponde con calma','Il gruppo aggiunto indica modo.') ]},
  {title:'Riconosci il complemento',prompt:'Scrivi una sola parola: causa, fine, mezzo oppure modo. Considera il gruppo fra parentesi.',fields:[
   f('f1','«Tremo [per il freddo]»: quale complemento è? ___.','causa','Il freddo causa il tremore.'),
   f('f2','«Studio [in vista della verifica]»: quale complemento è? ___.','fine','La verifica è lo scopo dello studio.'),
   f('f3','«Comunico [tramite messaggio]»: quale complemento è? ___.','mezzo','Il messaggio è lo strumento della comunicazione.'),
   f('f4','«Rispondo [con calma]»: quale complemento è? ___.','modo','La calma indica come si risponde.') ]}
 ]},
 {key:'luogo-tempo',group:'Luogo e tempo',entries:[
  {title:'Un percorso in città',prompt:'Alle otto Sara parte da casa. Entra in biblioteca e legge per due ore. Poi torna a casa.',fields:[
   f('f1','Scrivi il complemento che indica il momento della partenza, con la preposizione: ___.','alle otto','Alle otto indica tempo determinato.'),
   f('f2','Scrivi il complemento che indica il luogo di partenza, con la preposizione: ___.','da casa','Da casa indica moto da luogo.'),
   f('f3','Scrivi il complemento che indica la destinazione dell’ingresso, con la preposizione: ___.','in biblioteca','In biblioteca indica moto a luogo con il verbo entra.'),
   f('f4','Scrivi il complemento che indica la durata della lettura, con la preposizione: ___.','per due ore','Per due ore indica tempo continuato.') ]},
  {title:'Una visita',prompt:'A mezzogiorno Luca esce dalla biblioteca. Passa attraverso il parco e raggiunge la fermata. Aspetta per dieci minuti.',fields:[
   f('f1','Scrivi il complemento che indica il momento dell’uscita, con la preposizione: ___.','a mezzogiorno','A mezzogiorno indica tempo determinato.'),
   f('f2','Scrivi il complemento che indica il luogo di uscita, con la preposizione: ___.','dalla biblioteca','Dalla biblioteca indica moto da luogo.'),
   f('f3','Scrivi il complemento che indica il luogo attraversato, con la preposizione: ___.','attraverso il parco','Attraverso il parco indica moto per luogo.'),
   f('f4','Scrivi il complemento che indica la durata dell’attesa, con la preposizione: ___.','per dieci minuti','Per dieci minuti indica tempo continuato.') ]},
  {title:'Completa e trasforma',prompt:'Riscrivi ciascuna frase aggiungendo in fondo il gruppo indicato.',fields:[
   f('f1','Aggiungi alle otto a «Sara parte»: ___.','Sara parte alle otto','Alle otto indica un momento.'),
   f('f2','Aggiungi da casa a «Luca esce»: ___.','Luca esce da casa','Da casa indica il luogo di provenienza.'),
   f('f3','Aggiungi in biblioteca a «Marta entra»: ___.','Marta entra in biblioteca','In biblioteca indica la destinazione.'),
   f('f4','Aggiungi per due ore a «Sara legge»: ___.','Sara legge per due ore','Per due ore indica una durata.') ]},
  {title:'Tempo o luogo?',prompt:'Scrivi una sola parola: tempo oppure luogo. Considera il gruppo fra parentesi.',fields:[
   f('f1','«Parto [alle otto]»: quale informazione dà il gruppo? ___.','tempo','Alle otto indica quando.'),
   f('f2','«Esco [da casa]»: quale informazione dà il gruppo? ___.','luogo','Da casa indica il luogo di partenza.'),
   f('f3','«Leggo [per due ore]»: quale informazione dà il gruppo? ___.','tempo','Per due ore indica durata.'),
   f('f4','«Passo [attraverso il parco]»: quale informazione dà il gruppo? ___.','luogo','Attraverso il parco indica il luogo attraversato.') ]}
 ]},
 {key:'limitazione-paragone',group:'Limitazione e paragone',entries:[
  {title:'Un confronto in classe',prompt:'Sara è più alta di Luca. Marta è brava in matematica. Giulia è meno veloce di Sara.',fields:[
   f('f1','Scrivi il complemento di paragone nella prima frase, con la preposizione: ___.','di Luca','Di Luca è il secondo termine del confronto.'),
   f('f2','Scrivi il complemento di limitazione nella seconda frase, con la preposizione: ___.','in matematica','In matematica delimita l’ambito della bravura.'),
   f('f3','Scrivi il complemento di paragone nell’ultima frase, con la preposizione: ___.','di Sara','Di Sara è il secondo termine del confronto.'),
   f('f4','Scrivi il nome proprio che è il primo termine nel confronto con Luca nella prima frase: ___.','Sara','Sara è il primo termine del confronto.') ]},
  {title:'Abilità e confronti',prompt:'Luca è abile nel disegno. Marta è più giovane di Sara. Giulia è esperta in storia.',fields:[
   f('f1','Scrivi il complemento di limitazione nella prima frase, con la preposizione: ___.','nel disegno','Nel disegno delimita l’ambito dell’abilità.'),
   f('f2','Scrivi il complemento di paragone nella seconda frase, con la preposizione: ___.','di Sara','Di Sara è il secondo termine del confronto.'),
   f('f3','Scrivi il complemento di limitazione nell’ultima frase, con la preposizione: ___.','in storia','In storia delimita l’ambito dell’esperienza.'),
   f('f4','Scrivi il nome proprio che è il primo termine nel confronto con Sara nella seconda frase: ___.','Marta','Marta è il primo termine del confronto.') ]},
  {title:'Completa e trasforma',prompt:'Riscrivi ciascuna frase aggiungendo in fondo il gruppo indicato.',fields:[
   f('f1','Aggiungi di Luca a «Sara è più alta»: ___.','Sara è più alta di Luca','Di Luca è il secondo termine del confronto.'),
   f('f2','Aggiungi in matematica a «Marta è brava»: ___.','Marta è brava in matematica','In matematica delimita l’ambito della bravura.'),
   f('f3','Aggiungi di Sara a «Giulia è meno veloce»: ___.','Giulia è meno veloce di Sara','Di Sara è il secondo termine del confronto.'),
   f('f4','Aggiungi nel disegno a «Luca è abile»: ___.','Luca è abile nel disegno','Nel disegno delimita l’ambito dell’abilità.') ]},
  {title:'Limitazione o paragone?',prompt:'Scrivi una sola parola: limitazione oppure paragone. Considera il gruppo fra parentesi.',fields:[
   f('f1','«Sara è più alta [di Luca]»: quale complemento è? ___.','paragone','Di Luca è il secondo termine del confronto.'),
   f('f2','«Marta è brava [in matematica]»: quale complemento è? ___.','limitazione','In matematica delimita l’ambito della bravura.'),
   f('f3','«Giulia è meno veloce [di Sara]»: quale complemento è? ___.','paragone','Di Sara è il secondo termine del confronto.'),
   f('f4','«Luca è abile [nel disegno]»: quale complemento è? ___.','limitazione','Nel disegno delimita l’ambito dell’abilità.') ]}
 ]}
];
for(const set of sets)for(const field of set.entries[2].fields)field.answers.push(field.answers[0]+'.');
for(const set of sets){const base={area:'frase',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_COMPLEMENTI_3=window.ATELIER_REVIEW_BANK_COMPLEMENTI_3||[];window.ATELIER_REVIEW_BANK_COMPLEMENTI_3.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
