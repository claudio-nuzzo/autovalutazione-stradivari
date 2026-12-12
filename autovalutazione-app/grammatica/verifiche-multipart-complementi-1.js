(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'termine-specificazione',group:'Termine e specificazione',entries:[
  {title:'I libri della classe',prompt:'Sara presta il libro a Luca. Il quaderno di Marta è sul banco. La docente parla agli studenti.',fields:[
   f('f1','Scrivi il complemento di termine nella prima frase, con la preposizione: ___.','a Luca','A Luca indica il destinatario del prestito.'),
   f('f2','Scrivi il complemento di specificazione nella seconda frase, con la preposizione: ___.','di Marta','Di Marta precisa a chi appartiene il quaderno.'),
   f('f3','Scrivi il complemento di termine nell’ultima frase, con la preposizione: ___.','agli studenti','Agli studenti indica i destinatari delle parole.'),
   f('f4','Scrivi il nome precisato dal complemento di specificazione, senza articolo: ___.','quaderno','Di Marta precisa il nome quaderno.') ]},
  {title:'Un messaggio',prompt:'Luca consegna una lettera alla docente. Il fratello di Sara ascolta la risposta. Marta racconta la notizia a Giulia.',fields:[
   f('f1','Scrivi il complemento di termine nella prima frase, con la preposizione: ___.','alla docente','Alla docente indica la destinataria della lettera.'),
   f('f2','Scrivi il complemento di specificazione nella seconda frase, con la preposizione: ___.','di Sara','Di Sara precisa il nome fratello.'),
   f('f3','Scrivi il complemento di termine nell’ultima frase, con la preposizione: ___.','a Giulia','A Giulia indica la destinataria della notizia.'),
   f('f4','Scrivi il nome precisato dal complemento di specificazione, senza articolo: ___.','fratello','Di Sara precisa il nome fratello.') ]},
  {title:'Sostituisci il termine',prompt:'Riscrivi ciascuna frase sostituendo il complemento di termine indicato con il pronome richiesto.',fields:[
   f('f1','«Scrivo a Luca»: sostituisci il complemento con gli → ___.','gli scrivo','Gli sostituisce a Luca.'),
   f('f2','«Telefono a Sara»: sostituisci il complemento con le → ___.','le telefono','Le sostituisce a Sara.'),
   f('f3','«Parlo a Luca»: sostituisci il complemento con gli → ___.','gli parlo','Gli sostituisce a Luca.'),
   f('f4','«Rispondo a Sara»: sostituisci il complemento con le → ___.','le rispondo','Le sostituisce a Sara.') ]},
  {title:'Riconosci i complementi',prompt:'Scrivi una sola parola: termine oppure specificazione. Considera il gruppo fra parentesi.',fields:[
   f('f1','«Scrivo [a Marta]»: quale complemento è? ___.','termine','A Marta indica il destinatario.'),
   f('f2','«Il libro [di Luca] è qui»: quale complemento è? ___.','specificazione','Di Luca precisa il nome libro.'),
   f('f3','«Parlo [a Sara]»: quale complemento è? ___.','termine','A Sara indica il destinatario.'),
   f('f4','«La voce [di Marta] è chiara»: quale complemento è? ___.','specificazione','Di Marta precisa il nome voce.') ]}
 ]},
 {key:'attributo-apposizione',group:'Attributo e apposizione',entries:[
  {title:'Una visita in biblioteca',prompt:'La curiosa Sara incontra il bibliotecario Luca. La docente Marta sceglie un libro interessante.',fields:[
   f('f1','Scrivi l’attributo riferito a Sara nella prima frase: ___.','curiosa','Curiosa è un aggettivo che accompagna Sara.'),
   f('f2','Scrivi l’apposizione riferita a Luca, senza articolo: ___.','bibliotecario','Bibliotecario è un nome che precisa Luca.'),
   f('f3','Scrivi l’apposizione riferita a Marta, senza articolo: ___.','docente','Docente è un nome che precisa Marta.'),
   f('f4','Scrivi l’attributo riferito al libro: ___.','interessante','Interessante è un aggettivo che accompagna libro.') ]},
  {title:'Un lavoro di gruppo',prompt:'La gentile Sara aiuta il compagno Luca. Il simpatico Marco incontra la professoressa Marta.',fields:[
   f('f1','Scrivi l’attributo riferito a Sara: ___.','gentile','Gentile è un aggettivo che accompagna Sara.'),
   f('f2','Scrivi l’apposizione riferita a Luca, senza articolo: ___.','compagno','Compagno è un nome che precisa Luca.'),
   f('f3','Scrivi l’attributo riferito a Marco: ___.','simpatico','Simpatico è un aggettivo che accompagna Marco.'),
   f('f4','Scrivi l’apposizione riferita a Marta, senza articolo: ___.','professoressa','Professoressa è un nome che precisa Marta.') ]},
  {title:'Aggiungi e trasforma',prompt:'Riscrivi ogni espressione seguendo la richiesta e mantieni le altre parole.',fields:[
   f('f1','Aggiungi l’attributo attenta dopo il nome in «la ragazza»: ___.','la ragazza attenta','Attenta è un attributo del nome ragazza.'),
   f('f2','Aggiungi l’attributo interessanti dopo il nome in «i libri»: ___.','i libri interessanti','Interessanti è un attributo del nome libri.'),
   f('f3','Metti al plurale «il foglio bianco»: ___.','i fogli bianchi','L’attributo concorda con il nome plurale.'),
   f('f4','Metti al singolare «le foglie verdi»: ___.','la foglia verde','L’attributo concorda con il nome singolare.') ]},
  {title:'Attributo o apposizione?',prompt:'Scrivi una sola parola: attributo oppure apposizione. Considera la parola fra parentesi.',fields:[
   f('f1','«La [curiosa] Sara legge»: quale funzione ha la parola? ___.','attributo','Curiosa è un aggettivo riferito a Sara.'),
   f('f2','«Il [professore] Luca legge»: quale funzione ha la parola? ___.','apposizione','Professore è un nome riferito a Luca.'),
   f('f3','«Il libro [interessante] è qui»: quale funzione ha la parola? ___.','attributo','Interessante è un aggettivo riferito a libro.'),
   f('f4','«La [dottoressa] Marta arriva»: quale funzione ha la parola? ___.','apposizione','Dottoressa è un nome riferito a Marta.') ]}
 ]},
 {key:'predicativi',group:'Predicativi del soggetto e dell’oggetto',entries:[
  {title:'Un risultato inatteso',prompt:'Sara torna felice. Gli studenti eleggono Luca rappresentante. La docente considera Marta preparata.',fields:[
   f('f1','Scrivi il predicativo del soggetto nella prima frase: ___.','felice','Felice si riferisce al soggetto Sara attraverso torna.'),
   f('f2','Scrivi il predicativo dell’oggetto nella seconda frase: ___.','rappresentante','Rappresentante si riferisce all’oggetto Luca.'),
   f('f3','Scrivi il predicativo dell’oggetto nell’ultima frase: ___.','preparata','Preparata si riferisce all’oggetto Marta.'),
   f('f4','Scrivi il nome proprio che è oggetto del verbo eleggono: ___.','Luca','Luca è l’oggetto a cui si riferisce rappresentante.') ]},
  {title:'La scelta della classe',prompt:'Marta arriva stanca. I compagni nominano Sara portavoce. La docente giudica il lavoro accurato.',fields:[
   f('f1','Scrivi il predicativo del soggetto nella prima frase: ___.','stanca','Stanca si riferisce al soggetto Marta attraverso arriva.'),
   f('f2','Scrivi il predicativo dell’oggetto nella seconda frase: ___.','portavoce','Portavoce si riferisce all’oggetto Sara.'),
   f('f3','Scrivi il predicativo dell’oggetto nell’ultima frase: ___.','accurato','Accurato si riferisce all’oggetto lavoro.'),
   f('f4','Scrivi il nome proprio che è oggetto del verbo nominano: ___.','Sara','Sara è l’oggetto a cui si riferisce portavoce.') ]},
  {title:'Completa e trasforma',prompt:'Riscrivi ogni frase aggiungendo in fondo la parola indicata.',fields:[
   f('f1','Aggiungi felice a «Sara torna»: ___.','Sara torna felice','Felice si riferisce al soggetto Sara.'),
   f('f2','Aggiungi stanca a «Marta arriva»: ___.','Marta arriva stanca','Stanca si riferisce al soggetto Marta.'),
   f('f3','Aggiungi preparata a «La docente considera Marta»: ___.','la docente considera Marta preparata','Preparata si riferisce all’oggetto Marta.'),
   f('f4','Aggiungi portavoce a «I compagni nominano Sara»: ___.','i compagni nominano Sara portavoce','Portavoce si riferisce all’oggetto Sara.') ]},
  {title:'A chi si riferisce?',prompt:'Scrivi una sola parola: soggetto oppure oggetto. Considera la parola fra parentesi.',fields:[
   f('f1','«Sara torna [felice]»: a quale elemento si riferisce? ___.','soggetto','Felice si riferisce a Sara, soggetto.'),
   f('f2','«Gli studenti eleggono Luca [rappresentante]»: a quale elemento si riferisce? ___.','oggetto','Rappresentante si riferisce a Luca, oggetto.'),
   f('f3','«Marta arriva [stanca]»: a quale elemento si riferisce? ___.','soggetto','Stanca si riferisce a Marta, soggetto.'),
   f('f4','«La docente giudica il lavoro [accurato]»: a quale elemento si riferisce? ___.','oggetto','Accurato si riferisce a lavoro, oggetto.') ]}
 ]}
];
for(const set of sets)for(const field of set.entries[2].fields)field.answers.push(field.answers[0]+'.');
for(const set of sets){const base={area:'frase',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_COMPLEMENTI=window.ATELIER_REVIEW_BANK_COMPLEMENTI||[];window.ATELIER_REVIEW_BANK_COMPLEMENTI.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
