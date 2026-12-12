(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'misura',area:'frase',group:'Complementi di misura',entries:[
  {title:'Misure in biblioteca',prompt:'Il corridoio è lungo dieci metri. Il pannello è largo due metri. Il pacco pesa tre chili.',fields:[
   f('f1','Scrivi l’espressione che indica la lunghezza del corridoio: ___.','dieci metri','Dieci metri indica la misura della lunghezza.'),
   f('f2','Scrivi l’espressione che indica la larghezza del pannello: ___.','due metri','Due metri indica la misura della larghezza.'),
   f('f3','Scrivi l’espressione che indica il peso del pacco nell’uso comune: ___.','tre chili','Tre chili indica il peso nell’uso comune.'),
   f('f4','Scrivi la parola del testo che indica l’unità nella misura della larghezza: ___.','metri','Metri è l’unità usata nella misura.') ]},
  {title:'Tre misurazioni',prompt:'Il percorso è lungo cinque chilometri. La scatola è alta trenta centimetri. Il pacco pesa quattro chili.',fields:[
   f('f1','Scrivi l’espressione che indica la lunghezza del percorso: ___.','cinque chilometri','Cinque chilometri indica la misura della lunghezza.'),
   f('f2','Scrivi l’espressione che indica l’altezza della scatola: ___.','trenta centimetri','Trenta centimetri indica la misura dell’altezza.'),
   f('f3','Scrivi l’espressione che indica il peso del pacco nell’uso comune: ___.','quattro chili','Quattro chili indica il peso nell’uso comune.'),
   f('f4','Scrivi la parola del testo che indica l’unità nella misura dell’altezza: ___.','centimetri','Centimetri è l’unità usata nella misura.') ]},
  {title:'Completa e trasforma',prompt:'Riscrivi ciascuna frase aggiungendo in fondo il gruppo indicato.',fields:[
   f('f1','Aggiungi dieci metri a «Il corridoio è lungo»: ___.','il corridoio è lungo dieci metri','Dieci metri misura la lunghezza.'),
   f('f2','Aggiungi due metri a «Il pannello è largo»: ___.','il pannello è largo due metri','Due metri misura la larghezza.'),
   f('f3','Aggiungi cinque chilometri a «Il percorso misura»: ___.','il percorso misura cinque chilometri','Cinque chilometri misura la lunghezza.'),
   f('f4','Aggiungi trenta centimetri a «La scatola è alta»: ___.','la scatola è alta trenta centimetri','Trenta centimetri misura l’altezza.') ]},
  {title:'Quale misura?',prompt:'Scrivi una sola parola: lunghezza, altezza, larghezza oppure peso. Considera il gruppo fra parentesi.',fields:[
   f('f1','«Il corridoio è lungo [dieci metri]»: quale grandezza è indicata? ___.','lunghezza','Dieci metri misura la lunghezza.'),
   f('f2','«La scatola è alta [trenta centimetri]»: quale grandezza è indicata? ___.','altezza','Trenta centimetri misura l’altezza.'),
   f('f3','«Il pannello è largo [due metri]»: quale grandezza è indicata? ___.','larghezza','Due metri misura la larghezza.'),
   f('f4','«Il pacco pesa [tre chili]»: quale misura è indicata nell’uso comune? ___.','peso','Nell’uso comune si dice che il pacco pesa tre chili.') ]}
 ]},
 {key:'modi-verbali',area:'parole',group:'Modi verbali',entries:[
  {title:'Un programma per la classe',prompt:'Sara legge il racconto. Marta spera che Luca arrivi presto. La docente dice: «Leggete con attenzione!».',fields:[
   f('f1','Scrivi il modo del verbo della prima frase: ___.','indicativo','Legge è indicativo presente.'),
   f('f2','Scrivi il modo del verbo che esprime l’arrivo di Luca: ___.','congiuntivo','Arrivi è congiuntivo presente.'),
   f('f3','Scrivi il modo del verbo che esprime l’invito della docente: ___.','imperativo','Leggete è imperativo.'),
   f('f4','Scrivi l’infinito del verbo della prima frase: ___.','leggere','Leggere è l’infinito di legge.') ]},
  {title:'Ipotesi e azioni',prompt:'Se Luca studiasse, capirebbe meglio. Sara vuole leggere; Marta ascolta sorridendo.',fields:[
   f('f1','Scrivi il modo del verbo che esprime la condizione su Luca: ___.','congiuntivo','Studiasse è congiuntivo imperfetto.'),
   f('f2','Scrivi il modo del verbo che esprime la conseguenza per Luca: ___.','condizionale','Capirebbe è condizionale presente.'),
   f('f3','Scrivi il modo di leggere nella seconda frase: ___.','infinito','Leggere è un infinito.'),
   f('f4','Scrivi il modo di sorridendo nell’ultima frase: ___.','gerundio','Sorridendo è un gerundio.') ]},
  {title:'Trasforma i verbi',prompt:'Completa usando la persona e il modo richiesti. Scrivi solo la voce verbale.',fields:[
   f('f1','Indicativo presente di leggere, prima persona singolare: ___.','leggo','Leggo è indicativo presente.'),
   f('f2','Congiuntivo presente di leggere, prima persona singolare: ___.','legga','Legga è congiuntivo presente.'),
   f('f3','Condizionale presente di leggere, prima persona singolare: ___.','leggerei','Leggerei è condizionale presente.'),
   f('f4','Gerundio presente di leggere: ___.','leggendo','Leggendo è gerundio presente.') ]},
  {title:'Riconosci i modi',prompt:'Scrivi il modo della forma verbale fra parentesi.',fields:[
   f('f1','«Io [scrivo]»: quale modo? ___.','indicativo','Scrivo è indicativo.'),
   f('f2','«Che io [scriva]»: quale modo? ___.','congiuntivo','Scriva è congiuntivo.'),
   f('f3','«Io [scriverei]»: quale modo? ___.','condizionale','Scriverei è condizionale.'),
   f('f4','«[Scrivendo] imparo»: quale modo? ___.','gerundio','Scrivendo è gerundio.') ]}
 ]}
];
for(const field of sets[0].entries[2].fields)field.answers.push(field.answers[0]+'.');
for(const set of sets){const base={area:set.area,topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_MISURA_MODI=window.ATELIER_REVIEW_BANK_MISURA_MODI||[];window.ATELIER_REVIEW_BANK_MISURA_MODI.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
const quiz=[
 ['Quale voce è all’indicativo?',['io leggo','che io legga','io leggerei','leggendo'],0],
 ['Quale voce è al congiuntivo?',['che io scriva','io scrivo','io scriverei','scrivendo'],0],
 ['Quale voce è al condizionale?',['io partirei','io parto','che io parta','partendo'],0],
 ['Quale voce esprime un ordine?',['leggete!','leggerete','leggevate','leggereste'],0],
 ['Quale voce è all’infinito?',['cantare','canto','cantando','cantato'],0],
 ['Quale voce è al gerundio?',['dormendo','dormire','dormito','dormo'],0],
 ['Quale voce è al participio passato?',['letto','leggere','leggendo','leggo'],0],
 ['Quale modo ha «che io parta»?',['congiuntivo','indicativo','condizionale','gerundio'],0],
 ['Quale modo ha «noi partiremmo»?',['condizionale','indicativo','congiuntivo','infinito'],0],
 ['Quale modo ha «voi partite!» come ordine?',['imperativo','condizionale','congiuntivo','participio'],0],
 ['Quale modo ha «io partirò»?',['indicativo','congiuntivo','condizionale','gerundio'],0],
 ['Quale forma è un modo indefinito?',['scrivendo','io scrivo','che io scriva','io scriverei'],0],
 ['Quale forma verbale è di modo finito?',['io scrivo','scrivendo','scrivere','scritto'],0],
 ['In «Spero che tu venga», quale modo ha venga?',['congiuntivo','indicativo','condizionale','imperativo'],0],
 ['In «Se potessi, partirei», quale modo ha partirei?',['condizionale','congiuntivo','indicativo','gerundio'],0],
 ['In «Studiando imparo», quale modo ha studiando?',['gerundio','infinito','indicativo','participio'],0],
 ['Quale forma è un infinito passato?',['aver letto','leggere','leggendo','ho letto'],0],
 ['Quale forma è un gerundio passato?',['avendo letto','leggendo','aver letto','ho letto'],0],
 ['Nell’espressione «avente diritto», quale parola è un participio presente?',['avente','avendo','avere','avuto'],0],
 ['Quale modo ha «che noi avessimo letto»?',['congiuntivo','condizionale','indicativo','imperativo'],0]
];
window.ATELIER_VERIFICA_MODI=quiz.map(([prompt,options,answer],index)=>({id:`ver-modi-libro-${String(index+1).padStart(2,'0')}`,area:'parole',topicGroup:'Modi verbali',topic:'Modi verbali',level:2,pei:false,assessmentOnly:true,assessmentSet:'modi-verbali-pilota',assessmentOrder:index+1,kind:'choice',minutes:1.5,title:'Riconosci il modo',prompt,options,answer,solution:options[answer],feedback:'La risposta corretta è «'+options[answer]+'». Osserva la forma e il contesto della voce verbale.'}));
})();
