(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'compagnia-unione',group:'Compagnia e unione',entries:[
  {title:'Una visita in biblioteca',prompt:'Sara arriva con Luca. Marta porta un libro insieme al quaderno. La docente parla insieme agli studenti.',fields:[
   f('f1','Scrivi il complemento di compagnia nella prima frase, con la preposizione: ___.','con Luca','Con Luca indica la persona che accompagna Sara.'),
   f('f2','Scrivi il complemento di unione nella seconda frase, includendo la locuzione: ___.','insieme al quaderno','Insieme al quaderno indica ciò che accompagna il libro.'),
   f('f3','Scrivi il complemento di compagnia nell’ultima frase, con la locuzione: ___.','insieme agli studenti','Insieme agli studenti indica le persone con cui parla.'),
   f('f4','Nella seconda frase il gruppo introdotto da insieme esprime compagnia o unione? Scrivi una parola: ___.','unione','Il quaderno accompagna il libro.') ]},
  {title:'Una giornata di studio',prompt:'Marta studia con Sara. Luca porta un racconto insieme al quaderno. Giulia arriva insieme alla docente.',fields:[
   f('f1','Scrivi il complemento di compagnia nella prima frase, con la preposizione: ___.','con Sara','Con Sara indica la persona che accompagna Marta.'),
   f('f2','Scrivi il complemento di unione nella seconda frase, includendo la locuzione: ___.','insieme al quaderno','Insieme al quaderno indica ciò che accompagna il racconto.'),
   f('f3','Scrivi il complemento di compagnia nell’ultima frase, con la locuzione: ___.','insieme alla docente','Insieme alla docente indica la persona che accompagna Giulia.'),
   f('f4','Nella seconda frase il gruppo introdotto da insieme esprime compagnia o unione? Scrivi una parola: ___.','unione','Il quaderno accompagna il racconto.') ]},
  {title:'Completa e trasforma',prompt:'Riscrivi ciascuna frase aggiungendo in fondo il gruppo indicato.',fields:[
   f('f1','Aggiungi con Luca a «Sara studia»: ___.','Sara studia con Luca','Con Luca indica compagnia.'),
   f('f2','Aggiungi insieme al quaderno a «Porto il racconto»: ___.','porto il racconto insieme al quaderno','Insieme al quaderno indica unione.'),
   f('f3','Aggiungi insieme a Marta a «Luca parte»: ___.','Luca parte insieme a Marta','Insieme a Marta indica compagnia.'),
   f('f4','Aggiungi insieme al quaderno a «Porto il libro»: ___.','porto il libro insieme al quaderno','Insieme al quaderno indica unione.') ]},
  {title:'Compagnia o unione?',prompt:'Scrivi una sola parola: compagnia oppure unione. Considera il gruppo fra parentesi.',fields:[
   f('f1','«Viaggio [con Sara]»: quale complemento è? ___.','compagnia','Sara è la persona che accompagna chi parla.'),
   f('f2','«Porto un libro [insieme al quaderno]»: quale complemento è? ___.','unione','Il quaderno accompagna il libro.'),
   f('f3','«Studio [con Luca]»: quale complemento è? ___.','compagnia','Luca è la persona che accompagna chi parla.'),
   f('f4','«Porto un libro [insieme alla penna]»: quale complemento è? ___.','unione','La penna accompagna il libro.') ]}
 ]},
 {key:'materia-qualita',group:'Materia e qualità',entries:[
  {title:'Oggetti e persone',prompt:'Sara osserva una scatola di cartone. Luca incontra una persona di grande pazienza. Marta guarda un vaso di vetro.',fields:[
   f('f1','Scrivi il complemento di materia nella prima frase, con la preposizione: ___.','di cartone','Di cartone indica la materia della scatola.'),
   f('f2','Scrivi il complemento di qualità nella seconda frase, con la preposizione: ___.','di grande pazienza','Di grande pazienza descrive una qualità della persona.'),
   f('f3','Scrivi il complemento di materia nell’ultima frase, con la preposizione: ___.','di vetro','Di vetro indica la materia del vaso.'),
   f('f4','Scrivi il nome precisato dal complemento sulla pazienza, senza articolo: ___.','persona','Il complemento descrive la persona.') ]},
  {title:'In una stanza',prompt:'Luca osserva una ciotola di ceramica. Sara conosce una ragazza dai capelli ricci. Marta nota una scatola di carta.',fields:[
   f('f1','Scrivi il complemento di materia nella prima frase, con la preposizione: ___.','di ceramica','Di ceramica indica la materia della ciotola.'),
   f('f2','Scrivi il complemento di qualità nella seconda frase, con la preposizione: ___.','dai capelli ricci','Dai capelli ricci descrive una qualità fisica.'),
   f('f3','Scrivi il complemento di materia nell’ultima frase, con la preposizione: ___.','di carta','Di carta indica la materia della scatola.'),
   f('f4','Scrivi il nome precisato dal complemento sui capelli, senza articolo: ___.','ragazza','Il complemento descrive la ragazza.') ]},
  {title:'Completa e trasforma',prompt:'Riscrivi ciascuna frase aggiungendo in fondo il gruppo indicato.',fields:[
   f('f1','Aggiungi di vetro a «Osservo il vaso»: ___.','osservo il vaso di vetro','Di vetro indica materia.'),
   f('f2','Aggiungi di grande pazienza a «Conosco una persona»: ___.','conosco una persona di grande pazienza','Di grande pazienza indica qualità.'),
   f('f3','Aggiungi di carta a «Guardo la scatola»: ___.','guardo la scatola di carta','Di carta indica materia.'),
   f('f4','Aggiungi dai capelli ricci a «Incontro una ragazza»: ___.','incontro una ragazza dai capelli ricci','Dai capelli ricci indica qualità.') ]},
  {title:'Materia o qualità?',prompt:'Scrivi una sola parola: materia oppure qualità. Considera il gruppo fra parentesi.',fields:[
   f('f1','«Un vaso [di vetro]»: quale complemento è? ___.','materia','Il vetro è il materiale del vaso.'),
   f('f2','«Una persona [di grande pazienza]»: quale complemento è? ___.','qualità','La pazienza è una qualità della persona.'),
   f('f3','«Una scatola [di carta]»: quale complemento è? ___.','materia','La carta è il materiale della scatola.'),
   f('f4','«Una ragazza [dai capelli ricci]»: quale complemento è? ___.','qualità','I capelli ricci descrivono una qualità fisica.') ]}
 ]},
 {key:'denominazione-argomento',group:'Denominazione e argomento',entries:[
  {title:'In biblioteca',prompt:'Sara visita la città di Roma. Luca legge un libro di storia. Marta racconta un episodio della città di Milano.',fields:[
   f('f1','Scrivi il complemento di denominazione nella prima frase, con la preposizione: ___.','di Roma','Di Roma specifica il nome della città.'),
   f('f2','Scrivi il complemento di argomento nella seconda frase, con la preposizione: ___.','di storia','Di storia indica l’argomento del libro.'),
   f('f3','Scrivi il complemento di denominazione nell’ultima frase, con la preposizione: ___.','di Milano','Di Milano specifica il nome della città.'),
   f('f4','Scrivi il nome comune precisato dal complemento nella prima frase, senza articolo: ___.','città','Di Roma dà il nome alla città.') ]},
  {title:'Un viaggio e una lettura',prompt:'Luca visita il lago di Garda. Sara legge un articolo sulla musica. Marta parte per la città di Napoli.',fields:[
   f('f1','Scrivi il complemento di denominazione nella prima frase, con la preposizione: ___.','di Garda','Di Garda specifica il nome del lago.'),
   f('f2','Scrivi il complemento di argomento nella seconda frase, con la preposizione: ___.','sulla musica','Sulla musica indica l’argomento dell’articolo.'),
   f('f3','Scrivi il complemento di denominazione nell’ultima frase, con la preposizione: ___.','di Napoli','Di Napoli specifica il nome della città.'),
   f('f4','Scrivi il nome comune precisato dal complemento nella prima frase, senza articolo: ___.','lago','Di Garda dà il nome al lago.') ]},
  {title:'Completa e trasforma',prompt:'Riscrivi ciascuna frase aggiungendo in fondo il gruppo indicato.',fields:[
   f('f1','Aggiungi di Roma a «Visito la città»: ___.','visito la città di Roma','Di Roma indica la denominazione della città.'),
   f('f2','Aggiungi di storia a «Leggo un libro»: ___.','leggo un libro di storia','Di storia indica l’argomento del libro.'),
   f('f3','Aggiungi di Garda a «Osservo il lago»: ___.','osservo il lago di Garda','Di Garda indica la denominazione del lago.'),
   f('f4','Aggiungi sulla musica a «Leggo un articolo»: ___.','leggo un articolo sulla musica','Sulla musica indica l’argomento dell’articolo.') ]},
  {title:'Denominazione o argomento?',prompt:'Scrivi una sola parola: denominazione oppure argomento. Considera il gruppo fra parentesi.',fields:[
   f('f1','«La città [di Roma]»: quale complemento è? ___.','denominazione','Di Roma dà il nome alla città.'),
   f('f2','«Un libro [di storia]»: quale complemento è? ___.','argomento','Di storia indica il tema del libro.'),
   f('f3','«Il lago [di Garda]»: quale complemento è? ___.','denominazione','Di Garda dà il nome al lago.'),
   f('f4','«Un articolo [sulla musica]»: quale complemento è? ___.','argomento','Sulla musica indica il tema dell’articolo.') ]}
 ]}
];
for(const set of sets)for(const field of set.entries[2].fields)field.answers.push(field.answers[0]+'.');
for(const set of sets){const base={area:'frase',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_COMPLEMENTI_2=window.ATELIER_REVIEW_BANK_COMPLEMENTI_2||[];window.ATELIER_REVIEW_BANK_COMPLEMENTI_2.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
