(() => {
'use strict';
const field=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'subordinate-gradi',area:'periodo',group:'Subordinate e gradi',texts:[
 ['Una notizia','Sara pensa che Luca studi. Marta crede che Sara dica che Luca legga.',[
 ['Nel primo periodo, quale grado ha la subordinata dipendente dalla principale? Scrivi solo la cifra.','1','La subordinata dipende direttamente dalla principale.'],['Nel secondo periodo, quale grado ha la subordinata introdotta dal primo che? Scrivi solo la cifra.','1','La subordinata dipende direttamente dalla principale.'],['Nel secondo periodo, quale grado ha la subordinata introdotta dal secondo che? Scrivi solo la cifra.','2','La subordinata dipende da una subordinata di primo grado.'],['Scrivi il verbo della principale del secondo periodo.','crede','Crede è il verbo della principale.']]],
 ['Un progetto','Luca pensa che Marta studi. Sara crede che Luca dica che Marta legga.',[
 ['Nel primo periodo, quale grado ha la subordinata dipendente dalla principale? Scrivi solo la cifra.','1','La subordinata dipende direttamente dalla principale.'],['Nel secondo periodo, quale grado ha la subordinata introdotta dal primo che? Scrivi solo la cifra.','1','La subordinata dipende direttamente dalla principale.'],['Nel secondo periodo, quale grado ha la subordinata introdotta dal secondo che? Scrivi solo la cifra.','2','La subordinata dipende da una subordinata di primo grado.'],['Scrivi il verbo della principale del secondo periodo.','crede','Crede è il verbo della principale.']]]],
 transform:[['Aggiungi in fondo «che Luca studi» a «Sara pensa». Riscrivi il periodo.','Sara pensa che Luca studi'],['Aggiungi in fondo «che Marta legga» a «Luca crede». Riscrivi il periodo.','Luca crede che Marta legga'],['Aggiungi in fondo «che Sara scriva» a «Marta pensa». Riscrivi il periodo.','Marta pensa che Sara scriva'],['Aggiungi in fondo «che Luca arrivi» a «Sara crede». Riscrivi il periodo.','Sara crede che Luca arrivi']],
 analysis:[['«Penso che Sara legga»: quale grado ha la subordinata? Scrivi solo la cifra.','1'],['«Credo che Sara dica che Luca legga»: quale grado ha la subordinata introdotta dal secondo che? Scrivi solo la cifra.','2'],['«Spero che Luca studi»: quale grado ha la subordinata? Scrivi solo la cifra.','1'],['«Penso che Luca dica che Sara studi»: quale grado ha la subordinata introdotta dal secondo che? Scrivi solo la cifra.','2']],
 quiz:[['Penso che Sara legga','1'],['Credo che Sara dica che Luca legga','2'],['Spero che Luca studi','1'],['Penso che Luca dica che Sara studi','2'],['Credo che Marta scriva','1'],['Spero che Luca dica che Marta scriva','2'],['Penso che Sara arrivi','1'],['Credo che Sara dica che Luca arrivi','2'],['Spero che Marta legga','1'],['Penso che Marta dica che Sara legga','2'],['Credo che Luca studi','1'],['Spero che Sara dica che Luca studi','2'],['Penso che Marta parli','1'],['Credo che Luca dica che Marta parli','2'],['Spero che Sara scriva','1'],['Penso che Marta dica che Sara scriva','2'],['Credo che Luca arrivi','1'],['Spero che Sara dica che Luca arrivi','2'],['Penso che Marta legga','1'],['Credo che Luca dica che Marta legga','2']]},
 {key:'esplicite-implicite',area:'periodo',group:'Esplicite e implicite',texts:[
 ['Un programma','Quando Sara arriva, Luca legge. Prima di uscire, Marta scrive. Poiché piove, Sara resta.',[
 ['La subordinata introdotta da quando è esplicita o implicita?','esplicita','Arriva è un verbo di modo finito.'],['La subordinata introdotta da prima di è esplicita o implicita?','implicita','Uscire è un infinito.'],['La subordinata introdotta da poiché è esplicita o implicita?','esplicita','Piove è un verbo di modo finito.'],['Scrivi il verbo della subordinata introdotta da prima di.','uscire','Uscire è un infinito.']]],
 ['Un pomeriggio','Quando Luca arriva, Sara legge. Prima di uscire, Marta studia. Poiché nevica, Luca resta.',[
 ['La subordinata introdotta da quando è esplicita o implicita?','esplicita','Arriva è un verbo di modo finito.'],['La subordinata introdotta da prima di è esplicita o implicita?','implicita','Uscire è un infinito.'],['La subordinata introdotta da poiché è esplicita o implicita?','esplicita','Nevica è un verbo di modo finito.'],['Scrivi il verbo della subordinata introdotta da prima di.','uscire','Uscire è un infinito.']]]],
 transform:[['Trasforma con prima di e l’infinito: «Prima che io esca, chiudo la porta».','prima di uscire chiudo la porta'],['Trasforma con prima di e l’infinito: «Prima che io parta, saluto».','prima di partire saluto'],['Trasforma con dopo aver e il participio: «Dopo che ho letto, esco».','dopo aver letto esco'],['Trasforma con dopo aver e il participio: «Dopo che ho scritto, parto».','dopo aver scritto parto']],
 analysis:[['«Quando arrivo, saluto»: scrivi esplicita o implicita.','esplicita'],['«Prima di uscire, saluto»: scrivi esplicita o implicita.','implicita'],['«Poiché piove, resto»: scrivi esplicita o implicita.','esplicita'],['«Dopo aver letto, esco»: scrivi esplicita o implicita.','implicita']],
 quiz:[['Quando arrivo, saluto','esplicita'],['Prima di uscire, saluto','implicita'],['Poiché piove, resto','esplicita'],['Dopo aver letto, esco','implicita'],['Quando leggo, studio','esplicita'],['Prima di partire, saluto','implicita'],['Se piove, resto','esplicita'],['Dopo aver scritto, parto','implicita'],['Quando Sara arriva, leggo','esplicita'],['Prima di leggere, studio','implicita'],['Poiché nevica, resto','esplicita'],['Dopo aver studiato, riposo','implicita'],['Quando Luca arriva, scrivo','esplicita'],['Prima di dormire, leggo','implicita'],['Se nevica, resto','esplicita'],['Dopo aver lavorato, riposo','implicita'],['Quando Marta parla, ascolto','esplicita'],['Prima di parlare, ascolto','implicita'],['Poiché studio, imparo','esplicita'],['Dopo aver mangiato, esco','implicita']]},
 {key:'significato-registro',area:'parole',group:'Significato e registro',texts:[
 ['Due messaggi','Sara scrive alla docente: «Gentile professoressa, potrebbe aiutarmi?». A Luca scrive: «Ciao! Mi dai una mano?».',[
 ['Il primo messaggio usa un registro formale o informale?','formale','Il messaggio alla docente usa formule di cortesia.'],['Il secondo messaggio usa un registro formale o informale?','informale','Il messaggio all’amico usa formule colloquiali.'],['Scrivi il saluto iniziale nel messaggio a Luca, senza punteggiatura.','ciao','Ciao è un saluto informale.'],['Scrivi il nome della persona a cui Sara scrive il secondo messaggio.','Luca','Luca riceve il messaggio informale.']]],
 ['Una richiesta','Luca scrive alla docente: «Gentile professoressa, potrebbe rispondermi?». A Sara scrive: «Ciao! Mi rispondi?».',[
 ['Il primo messaggio usa un registro formale o informale?','formale','Il messaggio alla docente usa formule di cortesia.'],['Il secondo messaggio usa un registro formale o informale?','informale','Il messaggio all’amica usa formule colloquiali.'],['Scrivi il saluto iniziale nel messaggio a Sara, senza punteggiatura.','ciao','Ciao è un saluto informale.'],['Scrivi il nome della persona a cui Luca scrive il secondo messaggio.','Sara','Sara riceve il messaggio informale.']]]],
 transform:[['Completa la richiesta formale con potrebbe o puoi: «Gentile professoressa, ___ aiutarmi?».','potrebbe'],['Completa la richiesta informale con potrebbe o puoi: «Ciao Luca, ___ aiutarmi?».','puoi'],['Completa il saluto formale con buongiorno o ciao: «___, professoressa».','buongiorno'],['Completa il saluto informale con buongiorno o ciao: «___, amico mio!».','ciao']],
 analysis:[['«Gentile professoressa, potrebbe aiutarmi?»: scrivi formale o informale.','formale'],['«Ciao Luca, mi aiuti?»: scrivi formale o informale.','informale'],['«Buongiorno, professoressa»: scrivi formale o informale.','formale'],['«Ciao amico mio!»: scrivi formale o informale.','informale']],
 quiz:[['Gentile professoressa, potrebbe aiutarmi?','formale'],['Ciao Luca, mi aiuti?','informale'],['Buongiorno, professoressa','formale'],['Ciao amico mio!','informale'],['Gentile docente, potrebbe rispondermi?','formale'],['Ciao Sara, mi rispondi?','informale'],['Gentile professoressa, la ringrazio','formale'],['Ciao Luca, grazie!','informale'],['Buongiorno, potrebbe aiutarmi?','formale'],['Ciao Marta, mi dai una mano?','informale'],['Gentile docente, le scrivo per una domanda','formale'],['Ciao amico, volevo chiederti una cosa','informale'],['Buongiorno, potrebbe ripetere?','formale'],['Ciao Sara, puoi ripetere?','informale'],['Gentile professoressa, le chiedo un chiarimento','formale'],['Ciao Luca, mi chiarisci una cosa?','informale'],['Buongiorno, la ringrazio per la risposta','formale'],['Ciao Marta, grazie per la risposta!','informale'],['Gentile docente, potrebbe spiegarmi?','formale'],['Ciao Sara, mi spieghi?','informale']]}
];
sets[2].transform=[['Scegli il sinonimo di rapido tra veloce e lento.','veloce'],['Scegli il sinonimo di felice tra contento e triste.','contento'],['Scegli il sinonimo di iniziare tra cominciare e finire.','cominciare'],['Scegli il sinonimo di terminare tra finire e iniziare.','finire']];
sets[2].quiz.splice(10,10,...[['rapido','veloce','lento','triste'],['felice','contento','triste','lento'],['iniziare','cominciare','finire','dormire'],['terminare','finire','iniziare','partire'],['veloce','rapido','lento','triste'],['contento','felice','triste','lento'],['cominciare','iniziare','finire','dormire'],['finire','terminare','iniziare','partire'],['silenzioso','quieto','rumoroso','veloce'],['coraggioso','audace','timoroso','lento']]);
for(const set of sets){const base={area:set.area,topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};const entries=set.texts.map(([title,prompt,rows])=>({title,prompt,fields:rows.map(([p,a,h],i)=>field('f'+(i+1),p+' ___',a,h))}));for(const [title,rows] of [['Trasforma le forme',set.transform],['Analizza nel contesto',set.analysis]])entries.push({title,prompt:'Rispondi a ciascuna richiesta.',fields:rows.map(([p,a],i)=>{const x=field('f'+(i+1),p+' ___',a,`La risposta richiesta è «${a}».`);if(title==='Trasforma le forme'&&set.key==='subordinate-gradi')x.answers.push(a+'.');if(title==='Trasforma le forme'&&set.key==='esplicite-implicite'){const reverse=['chiudo la porta prima di uscire','saluto prima di partire','esco dopo aver letto','parto dopo aver scritto'][i];x.answers.push(reverse,reverse+'.');x.answers.push(a+'.');const z=a.replace(' chiudo',', chiudo').replace(' saluto',', saluto').replace(' esco',', esco').replace(' parto',', parto');if(z!==a)x.answers.push(z,z+'.')}return x})});window.ATELIER_REVIEW_BANK_GRADI_REGISTRO=window.ATELIER_REVIEW_BANK_GRADI_REGISTRO||[];window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));window.ATELIER_VERIFICA_GRADI_REGISTRO=window.ATELIER_VERIFICA_GRADI_REGISTRO||[];window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...set.quiz.map(([example,answer,...wrong],index)=>{const possible=set.key==='subordinate-gradi'?['1','2','3']:set.key==='esplicite-implicite'?['esplicita','implicita']:['formale','informale'];return {id:`ver-${set.key}-quiz-${String(index+1).padStart(2,'0')}`,area:set.area,topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-pilota',assessmentOrder:index+1,kind:'choice',minutes:1.5,title:'Analizza il testo',prompt:set.key==='significato-registro'&&wrong.length?`Quale parola è sinonimo di «${example}»?`:set.key==='subordinate-gradi'?`Nel periodo «${example}», quale grado ha la subordinata ${answer==='2'?'introdotta dal secondo che':'dipendente dalla principale'}?`:set.key==='esplicite-implicite'?`Nel periodo «${example}», la subordinata è esplicita o implicita?`:`Quale registro usa il messaggio «${example}»?`,options:wrong.length?[answer,...wrong]:[answer,...possible.filter(x=>x!==answer)],answer:0,solution:answer,feedback:`In questa frase la risposta è «${answer}».`}}));}

// V2 lascia disponibili i vecchi ID per chi deve riprendere una verifica iniziata.
const v2meta={area:'parole',topicGroup:'Significato e registro',topic:'Significato e registro',level:2,pei:false,assessmentOnly:true};
const v2fields=(rows)=>rows.map(([prompt,answers,feedback],index)=>({id:'f'+(index+1),prompt:/_{2,}/.test(prompt)?prompt:prompt+' ___',answers:Array.isArray(answers)?answers:[answers],solution:Array.isArray(answers)?answers[0]:answers,feedback}));
const v2texts=[
  ['Due messaggi','Sara scrive alla docente: «Gentile professoressa, potrebbe aiutarmi?». A Luca scrive: «Ciao! Mi dai una mano?».',[
    ['Il primo messaggio usa un registro formale o informale?','formale','La richiesta alla docente usa formule di cortesia.'],
    ['Il secondo messaggio usa un registro formale o informale?','informale','Il messaggio all’amico usa formule colloquiali.'],
    ['Nel primo messaggio Sara usa il tu o il lei?','lei','Potrebbe è qui una forma di cortesia riferita alla docente.'],
    ['A chi scrive Sara il secondo messaggio? Scrivi solo il nome proprio.','Luca','Luca riceve il messaggio informale.']]],
  ['Una parola, più contesti','Il collo di Marta è coperto. Il collo della bottiglia è stretto. Nel bosco una volpe attraversa il sentiero. A scacchi, Luca è una volpe.',[
    ['Quale oggetto ha un collo nella seconda frase? Scrivi solo il nome.',['bottiglia','la bottiglia','della bottiglia'],'Il contesto indica la parte stretta della bottiglia.'],
    ['I significati di collo nelle prime due frasi sono collegati o indipendenti?',['collegati','connessi'],'Il significato riferito alla bottiglia è collegato a quello della parte del corpo.'],
    ['Nella frase sul bosco, volpe è usato in senso letterale o figurato?','letterale','Nel bosco volpe indica l’animale.'],
    ['Nella frase sugli scacchi, volpe è usato in senso letterale o figurato?','figurato','La parola suggerisce una qualità di Luca, non indica l’animale.']]],
  ['Relazioni fra parole','Rispondi alle quattro richieste: considera sempre la relazione indicata.',[
    ['Rispetto a «capo di abbigliamento», «gonna» è un iponimo o un iperonimo?','iponimo','Gonna indica un tipo particolare della categoria più ampia.'],
    ['Tra «caldo» e «freddo» c’è sinonimia o contrarietà?','contrarietà','I due termini esprimono proprietà opposte.'],
    ['In «una montagna di compiti», montagna è letterale o figurato?','figurato','Montagna suggerisce una grande quantità.'],
    ['In «una volpe attraversa il prato», volpe è letterale o figurato?','letterale','Qui volpe indica l’animale.']]],
  ['Scegli nel contesto','Completa ogni frase scegliendo tra le due parole indicate nella richiesta.',[
    ['Il messaggio all’ufficio è ___ e cortese. Scegli tra formale e scortese.','formale','Formale è compatibile con una richiesta cortese a un ufficio.'],
    ['Il contrario di «stabile» è ___. Scegli tra fermo e instabile.','instabile','Instabile esprime il contrario di stabile.'],
    ['Una tromba è uno strumento ___. Scegli tra musicale e alimentare.','musicale','La tromba è un tipo di strumento musicale.'],
    ['Nella frase «L’intervento è rapido», un sinonimo adatto è ___. Scegli tra veloce e tardivo.','veloce','In questa frase veloce conserva il significato di rapido.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...v2texts.map(([title,prompt,rows],index)=>({...v2meta,id:`ver-significato-registro-v2-multipart-${String(index+1).padStart(2,'0')}`,assessmentSet:'significato-registro-v2-multipart',assessmentOrder:index+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Leggi le spiegazioni e rivedi i punti da correggere.'})));
const v2quiz=[
 ['In «una montagna di compiti», che cosa indica «montagna»?','Una grande quantità di compiti.',['Un rilievo geografico.','Una parte del quaderno.','Un luogo dove studiare.'],'Il termine è figurato e suggerisce una grande quantità.'],
 ['In quale frase «volpe» indica l’animale?','Una volpe attraversa il prato.',['Luca è una volpe negli scacchi.','Marta è una volpe quando contratta.','Quel compagno è una volpe nel risolvere enigmi.'],'«Una volpe attraversa il prato» parla dell’animale; negli altri esempi si attribuisce una qualità a una persona.'],
 ['Quale caratteristica rende «collo» una parola polisemica negli usi «collo del corpo» e «collo della bottiglia»?','Ha significati diversi ma collegati.',['Ha sempre un solo significato.','È un verbo in entrambe le frasi.','Indica soltanto oggetti di vetro.'],'Il significato riferito alla bottiglia è collegato a quello della parte del corpo.'],
 ['In «Il riso è pronto» e «Il suo riso è contagioso», che cosa indicano le due parole?','Un alimento e l’atto del ridere.',['Due modi di cucinare.','Due tipi di alimento.','Due parti del corpo.'],'Il contesto distingue il cereale dall’atto del ridere: i termini sono omonimi.'],
 ['Quale parola è più generale di «gonna»?','capo di abbigliamento',['manica','cintura','bottone'],'Una gonna è un tipo di capo di abbigliamento.'],
 ['Quale parola è un esempio più specifico della categoria «frutta»?','mela',['sapore','dolcezza','coltivazione'],'La mela è un tipo di frutta; le altre parole non indicano tipi di frutta.'],
 ['Nella frase «L’intervento è rapido», quale sostituzione conserva il senso?','L’intervento è veloce.',['L’intervento è tardivo.','L’intervento è impossibile.','L’intervento è silenzioso.'],'Nel contesto veloce può sostituire rapido senza cambiare il senso essenziale.'],
 ['Qual è il contrario di «stabile» nella frase «Lo scaffale è stabile»?','instabile',['sicuro','solido','fermo'],'Instabile esprime l’opposto di stabile in questa frase.'],
 ['Quale gruppo forma un campo semantico legato alla musica?','melodia, ritmo, nota',['melodia, matita, nuvola','nota, zuppa, foresta','ritmo, cielo, cucchiaio'],'Melodia, ritmo e nota sono legate all’ambito della musica.'],
 ['Quale affermazione sui sinonimi è corretta?','La sostituzione va controllata nella frase.',['Si possono scambiare sempre.','Hanno sempre significati opposti.','Sono sempre parole tecniche.'],'Parole vicine possono differire per tono o per uso: il contesto guida la scelta.'],
 ['Quale richiesta usa un registro formale?','Buongiorno, potrebbe inviarmi il modulo?',['Ehi, passami subito il modulo!','Oh, dammi quel foglio!','Dai, muoviti con il modulo!'],'«Buongiorno, potrebbe inviarmi il modulo?» usa un saluto e una richiesta cortese adatti a un ufficio.'],
 ['Quale messaggio è più adatto a un amico in una chat informale?','Ciao, mi mandi il file?',['Spettabile ufficio, chiedo riscontro.','Con la presente si richiede copia.','Alla cortese attenzione del dirigente.'],'«Ciao, mi mandi il file?» è una formula diretta e colloquiale.'],
 ['Per scegliere il registro, che cosa occorre considerare?','Destinatario, scopo e situazione.',['Solo il numero di parole.','Solo la lunghezza delle frasi.','Soltanto la presenza di parole straniere.'],'Il registro dipende dal rapporto con il destinatario e dalla situazione comunicativa.'],
 ['Quale frase usa un’espressione figurata?','Ho una montagna di compiti.',['La montagna è coperta di neve.','La collina è più bassa della montagna.','La montagna compare sulla carta geografica.'],'Qui montagna indica una grande quantità di compiti.'],
 ['Nella frase «Il pane è fresco», che cosa indica più probabilmente «fresco»?','Che è recente o appena preparato.',['Che è una persona gentile.','Che è un oggetto pesante.','Che è dipinto di blu.'],'Il contesto del pane orienta verso il significato di prodotto recente.'],
 ['In «L’aria è fresca», a che cosa si riferisce «fresca»?','A una temperatura piacevolmente bassa.',['Al fatto che l’aria sia appena sfornata.','Al suo costo.','Al numero di persone presenti.'],'Riferito all’aria, fresco riguarda la temperatura.'],
 ['Quale parola è un contrario di «rumoroso»?','silenzioso',['chiassoso','sonoro','assordante'],'Silenzioso esprime il contrasto richiesto rispetto a rumoroso.'],
 ['Che cosa indica un iperonimo?','Una categoria di significato più ampia.',['Una parola di significato sempre opposto.','Una forma verbale al plurale.','Una parola usata soltanto in modo figurato.'],'Un iperonimo comprende significati più specifici, come frutta rispetto a mela.'],
 ['Quale frase usa un termine tecnico per una parte dello strumento?','Il ponticello sostiene le corde.',['Il messaggio è arrivato oggi.','La parete è molto chiara.','La giornata è iniziata presto.'],'Ponticello indica qui una parte dello strumento musicale.'],
 ['Che cosa può aggiungere una connotazione al significato descrittivo?','Una sfumatura affettiva o valutativa.',['Una sillaba obbligatoria.','Sempre un significato opposto.','Un cambio automatico di genere.'],'La connotazione può aggiungere una valutazione o un’associazione legata al contesto.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...v2quiz.map(([prompt,answer,wrong,feedback],index)=>({...v2meta,id:`ver-significato-registro-v2-quiz-${String(index+1).padStart(2,'0')}`,assessmentSet:'significato-registro-v2-pilota',assessmentOrder:index+1,kind:'choice',minutes:1.5,title:'Significato e contesto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Verifica originale: gli identificativi precedenti restano disponibili per le bozze.
const otherMeta={area:'frase',topicGroup:'Altri complementi',topic:'Altri complementi',level:2,pei:false,assessmentOnly:true};
const otherTexts=[
 ['Presenza e mancanza','Il contenitore è pieno di matite e privo di righelli. La scatola dei colori è qui.',[
 ['«Di matite» indica abbondanza o privazione?','abbondanza','Le matite riempiono il contenitore.'],['«Di righelli» indica abbondanza o privazione?','privazione','I righelli mancano.'],['Scrivi il nome che indica ciò che manca.',['righelli','i righelli'],'Mancano i righelli.'],['In «la scatola dei colori», «dei colori» è specificazione o privazione?','specificazione','Il gruppo precisa la scatola.']]],
 ['Partenza e distacco','Lia esce dalla biblioteca e separa le carte nuove da quelle usate. Ada discende da una famiglia di insegnanti.',[
 ['«Dalla biblioteca» indica moto da luogo o origine familiare?','moto da luogo','Indica il luogo di partenza.'],['«Da quelle usate» indica separazione o pena?','separazione','Indica da quali carte vengono separate le altre.'],['«Da una famiglia di insegnanti» indica origine o svantaggio?','origine','Indica l’origine familiare.'],['Scrivi il nome della persona che esce.','Lia','È Lia a uscire.']]],
 ['La raccolta','La classe raccoglie fondi a favore del museo. Una decisione va a danno dei partecipanti.',[
 ['Il primo gruppo indica vantaggio o svantaggio?','vantaggio','Il museo beneficia della raccolta.'],['Il secondo gruppo indica vantaggio o svantaggio?','svantaggio','I partecipanti subiscono il danno.'],['Scrivi il nome del beneficiario.',['museo','il museo'],'Il beneficiario è il museo.'],['Chi subisce il danno? Scrivi solo il nome plurale.',['partecipanti','i partecipanti'],'I partecipanti subiscono il danno.']]],
 ['Contestazione e sanzione','Il concorrente è accusato di frode ed è punito con una squalifica.',[
 ['«Di frode» indica colpa o pena?','colpa','La frode è il fatto contestato.'],['«Con una squalifica» indica colpa o pena?','pena','La squalifica è la sanzione.'],['Scrivi il nome del fatto contestato.',['frode','la frode'],'La frode è contestata al concorrente.'],['Scrivi il nome della sanzione.',['squalifica','la squalifica'],'La sanzione è la squalifica.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...otherTexts.map(([title,prompt,rows],i)=>({...otherMeta,id:`ver-altri-complementi-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'altri-complementi-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const otherQuiz=[
 ['In «Il vaso è colmo di fiori», «di fiori» indica…','abbondanza',['privazione','pena'],'I fiori riempiono il vaso.'],
 ['In «La stanza è priva di finestre», il gruppo finale indica…','privazione',['abbondanza','origine'],'Le finestre mancano.'],
 ['In «Lina separa i fogli bianchi da quelli colorati», il gruppo finale indica…','separazione',['moto da luogo','pena'],'Indica da quali fogli sono separati quelli bianchi.'],
 ['In «Ada discende da una famiglia di insegnanti», il gruppo finale indica…','origine',['separazione','colpa'],'Indica l’origine familiare.'],
 ['In «Ada esce dalla biblioteca», «dalla biblioteca» indica…','moto da luogo',['origine familiare','pena'],'È il luogo di partenza di uno spostamento.'],
 ['In «Raccogliamo fondi a favore del museo», il gruppo finale indica…','vantaggio',['svantaggio','privazione'],'Il museo beneficia della raccolta.'],
 ['In «La decisione va a danno dei partecipanti», il gruppo finale indica…','svantaggio',['vantaggio','colpa'],'I partecipanti subiscono il danno.'],
 ['In «L’atleta è accusato di frode», «di frode» indica…','colpa',['pena','origine'],'Indica il fatto contestato.'],
 ['In «L’atleta è punito con una squalifica», il gruppo finale indica…','pena',['colpa','origine'],'Indica la sanzione inflitta.'],
 ['Quale frase esprime privazione?','Il contenitore è privo di matite.',['Il contenitore è pieno di matite.','Il colore delle matite è chiaro.'],'Le matite mancano al contenitore.'],
 ['Quale frase esprime abbondanza?','Il giardino è ricco di fiori.',['Il giardino è privo di fiori.','Il colore dei fiori è vivace.'],'I fiori sono presenti in abbondanza.'],
 ['Quale frase esprime un distacco figurato?','Lia si libera dalle cattive abitudini.',['Lia esce dalla biblioteca.','Lia entra nella biblioteca.'],'Le abitudini sono ciò da cui Lia si libera.'],
 ['Quale frase presenta un’origine familiare?','Nora discende da una famiglia di musicisti.',['Nora esce dalla sala.','Nora arriva alla sala.'],'La famiglia indica l’origine, non il tragitto.'],
 ['Quale gruppo indica il beneficiario in «La classe raccoglie fondi per il museo»?','per il museo',['la classe','fondi'],'Il museo beneficia della raccolta.'],
 ['Quale coppia distingue colpa e pena, nell’ordine?','frode; squalifica',['squalifica; frode','museo; raccolta'],'La frode è contestata; la squalifica è la sanzione.'],
 ['In «La scatola dei colori è piena di matite», «dei colori» è…','specificazione',['abbondanza','privazione'],'Il gruppo precisa la scatola.'],
 ['Nella stessa frase «La scatola dei colori è piena di matite», «di matite» è…','abbondanza',['specificazione','pena'],'Il gruppo indica ciò che riempie la scatola.'],
 ['In «Lia risparmia per il viaggio», «per il viaggio» indica soprattutto…','fine',['svantaggio','colpa'],'Il viaggio è lo scopo del risparmio.'],
 ['In «Il nome deriva da una parola latina», il gruppo finale indica…','origine',['pena','vantaggio'],'Il gruppo indica da quale parola deriva il nome.'],
 ['Quale frase presenta una sanzione?','Il concorrente è punito con una sospensione.',['Il concorrente è accusato di frode.','Il concorrente partecipa alla gara.'],'La sospensione è la sanzione inflitta.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...otherQuiz.map(([prompt,answer,wrong,feedback],i)=>({...otherMeta,id:`ver-altri-complementi-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'altri-complementi-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci la relazione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova serie: le attività precedenti restano disponibili per riprendere le bozze.
const otherV2Texts=[otherTexts[0],otherTexts[1],
 ['Una raccolta per il quartiere','Durante una raccolta la classe mette da parte libri per la biblioteca. Un cambio di sede danneggia alcuni partecipanti.',[
 ['Completa con favore o danno: La raccolta è a ___ della biblioteca.','favore','La biblioteca riceve il beneficio.'],
 ['Completa con favore o danno: Il cambio è a ___ dei partecipanti.','danno','I partecipanti subiscono uno svantaggio.'],
 ['Nella prima frase completata, il gruppo introdotto da «a favore» indica vantaggio o svantaggio?','vantaggio','Indica il beneficiario della raccolta.'],
 ['Nella seconda frase completata, il gruppo introdotto da «a danno» indica vantaggio o svantaggio?','svantaggio','Indica chi subisce un danno.']]],
 ['Una decisione sportiva','Una squadra ha violato il regolamento. La commissione contesta il fatto e dispone una sospensione.',[
 ['Completa con di o con: La squadra è accusata ___ una violazione del regolamento.','di','Di introduce qui il fatto contestato.'],
 ['Completa con di o con: La squadra è punita ___ una sospensione.','con','Con introduce qui la sanzione.'],
 ['Nel primo completamento, il gruppo introdotto dalla preposizione indica colpa o pena?','colpa','Il fatto contestato è la violazione.'],
 ['Nel secondo completamento, il gruppo introdotto dalla preposizione indica colpa o pena?','pena','La sospensione è la sanzione.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...otherV2Texts.map(([title,prompt,rows],i)=>({...otherMeta,id:`ver-altri-complementi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'altri-complementi-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const otherV2Quiz=otherQuiz.slice();
otherV2Quiz.splice(9,8,
 ['Per dire che un contenitore non ha coperchio, quale frase scegli?','Il contenitore è privo di coperchio.',['Il contenitore è colmo di coperchi.','Il coperchio del contenitore è blu.'],'Privo di coperchio esprime una mancanza.'],
 ['Completa: «Il giardino è ___ di fiori» per esprimere abbondanza.','ricco',['privo','sprovvisto'],'Ricco di fiori indica abbondanza.'],
 ['Quale riscrittura conserva il distacco figurato di «Lia si libera dalle cattive abitudini»?','Lia abbandona le cattive abitudini.',['Lia entra nella biblioteca.','Lia adotta nuove abitudini dannose.'],'Abbandonare rende il distacco dalle abitudini.'],
 ['Una persona racconta la propria origine familiare. Quale frase è coerente?','Discende da una famiglia di insegnanti.',['Esce da una stanza.','Entra in una stanza.'],'Discendere da una famiglia indica origine familiare.'],
 ['«La classe aiuta il museo»: quale riscrittura indica esplicitamente il beneficiario?','La classe agisce a favore del museo.',['La classe parla del museo.','La classe esce dal museo.'],'A favore del museo indica chi riceve il beneficio.'],
 ['Completa: «La decisione è a ___ dei partecipanti» per esprimere uno svantaggio.','danno',['favore','causa'],'A danno dei partecipanti esprime svantaggio.'],
 ['In «Il colore dei fiori è vivace», quale gruppo precisa il nome colore?','dei fiori',['è vivace','il colore'],'Dei fiori specifica il nome colore.'],
 ['Per dire che il contenitore ha molte matite, quale frase scegli?','Il contenitore è pieno di matite.',['Il contenitore è privo di matite.','Il colore delle matite è scuro.'],'Pieno di matite indica abbondanza.']
);
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...otherV2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...otherMeta,id:`ver-altri-complementi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'altri-complementi-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci e usa la relazione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Prova originale sulle strumentali; non modifica le attività né le bozze precedenti.
const strMeta={area:'periodo',topicGroup:'Strumentali',topic:'Strumentali',level:2,pei:false,assessmentOnly:true};
const strTexts=[
 ['Un calcolo','Per ottenere la media di tre valori, Ada somma i valori e divide la somma per tre. Poi spiega il procedimento parlando lentamente.',[
 ['Completa con il gerundio di dividere: Ada ottiene la media ___ la somma per tre.','dividendo','Dividendo introduce il procedimento del calcolo.'],
 ['La subordinata del completamento indica soprattutto mezzo o causa?','mezzo','L’operazione è il mezzo per ottenere la media.'],
 ['Nella frase del testo, parlando lentamente descrive il modo o il luogo?','modo','Descrive la maniera di spiegare.'],
 ['Scrivi il verbo al gerundio della frase finale.','parlando','Parlando è la forma al gerundio.']]],
 ['Una scoperta','Lia confronta due misure e così trova una differenza. Prima aveva perso un foglio e per questo aveva ripetuto il calcolo.',[
 ['Completa con il gerundio di confrontare: Lia trova la differenza ___ le misure.','confrontando','Il confronto è il procedimento della scoperta.'],
 ['Il confronto esprime qui soprattutto mezzo o causa?','mezzo','È il procedimento usato per trovare la differenza.'],
 ['La perdita del foglio motiva o realizza la ripetizione del calcolo?','motiva','La perdita è il motivo della ripetizione.'],
 ['Scrivi il nome della persona che confronta le misure.','Lia','È Lia a confrontare le misure.']]],
 ['Uno strumento o un’azione?','Ada misura il pezzo con il calibro e verifica il risultato confrontando i dati.',[
 ['Con il calibro contiene un verbo? Scrivi sì o no.',['no'],'È un gruppo nominale senza verbo.'],
 ['Confrontando è un gerundio o un indicativo?','gerundio','Confrontando è una forma del gerundio.'],
 ['Il confronto indica soprattutto mezzo o luogo?','mezzo','È il procedimento usato nella verifica.'],
 ['Scrivi il nome dello strumento usato per misurare.',['calibro','il calibro'],'Lo strumento è il calibro.']]],
 ['Un risultato','Per ridurre i rifiuti, il gruppo riutilizza i materiali. Poi presenta il progetto con voce calma.',[
 ['Completa con il gerundio di riutilizzare: Il gruppo riduce i rifiuti ___ i materiali.','riutilizzando','Il riutilizzo è il procedimento che riduce i rifiuti.'],
 ['La subordinata completata è esplicita o implicita?','implicita','Il gerundio è un modo indefinito.'],
 ['Con voce calma indica soprattutto modo o causa?','modo','Indica la maniera della presentazione.'],
 ['Scrivi il nome plurale delle cose riutilizzate.',['materiali','i materiali'],'Il gruppo riutilizza i materiali.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...strTexts.map(([title,prompt,rows],i)=>({...strMeta,id:`ver-strumentali-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'strumentali-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const strQuiz=[
 ['In «Abbiamo trovato la differenza confrontando i risultati», quale procedimento permette la scoperta?','confrontare i risultati',['nascondere i risultati','interrompere il confronto'],'Il confronto permette di individuare la differenza.'],
 ['Quale frase esprime chiaramente un procedimento per calcolare la media?','Calcoliamo la media dividendo la somma per tre.',['Calcoliamo la media perché è richiesta.','Calcoliamo la media quando arriviamo.'],'Dividere la somma è il procedimento del calcolo.'],
 ['In «Ada spiega parlando lentamente», il gerundio descrive soprattutto…','il modo di spiegare',['la causa della spiegazione','il luogo della spiegazione'],'Parlando lentamente descrive la maniera di spiegare.'],
 ['In «Avendo perso il foglio, Lia ripete il calcolo», la subordinata esprime soprattutto…','la causa',['il mezzo','il luogo'],'La perdita è il motivo della ripetizione.'],
 ['Quale gruppo contiene un predicato e può essere una subordinata?','confrontando i dati',['con il righello','con attenzione'],'Confrontando è una forma verbale.'],
 ['In «Misuro con il calibro», il gruppo finale è…','un complemento di mezzo',['una subordinata con verbo','una proposizione principale'],'Con il calibro non contiene un verbo.'],
 ['In «Verifico il risultato confrontando i dati», il gerundio indica soprattutto…','il procedimento usato',['un ostacolo','un luogo'],'Il confronto è il procedimento della verifica.'],
 ['Quale forma verbale compare spesso nella strumentale implicita?','il gerundio',['l’imperativo','il congiuntivo finito'],'Il gerundio può esprimere il procedimento.'],
 ['Completa: «Troviamo la media ___ la somma per tre».','dividendo',['diviso','divide'],'Dividendo esprime l’operazione usata per ottenere la media.'],
 ['Completa: «Troviamo la differenza ___ le misure».','confrontando',['confrontato','confronta'],'Confrontando introduce il procedimento.'],
 ['Quale riscrittura presenta il confronto come mezzo della scoperta?','Troviamo la differenza confrontando i dati.',['Troviamo la differenza perché mancano i dati.','Troviamo la differenza quando arriviamo.'],'Il confronto è il procedimento impiegato.'],
 ['Quale frase descrive soprattutto la maniera di parlare?','La guida spiega parlando piano.',['La guida scopre un errore confrontando i dati.','La guida parte perché è tardi.'],'Parlando piano descrive il modo di spiegare.'],
 ['Quale frase nomina uno strumento senza introdurre una subordinata?','Misuro il pezzo con il calibro.',['Verifico i dati confrontando i risultati.','Verifico i dati perché sono pronti.'],'Con il calibro non contiene un predicato.'],
 ['Qual è il risultato in «Calcoliamo la media dividendo la somma per tre»?','la media',['la divisione della somma','il numero tre isolato'],'La media è il risultato; la divisione è il procedimento.'],
 ['Qual è il procedimento in «Calcoliamo la media dividendo la somma per tre»?','dividere la somma per tre',['ottenere la media','scrivere un titolo'],'La divisione è l’operazione che permette il calcolo.'],
 ['In «Il gruppo riduce i rifiuti riutilizzando i materiali», la subordinata è…','implicita',['esplicita','una frase senza verbo'],'Riutilizzando è una forma di modo indefinito.'],
 ['Che cosa distingue una subordinata da un complemento nominale?','La subordinata contiene un predicato.',['La subordinata non contiene mai verbi.','Il complemento contiene sempre un gerundio.'],'La subordinata ha un nucleo verbale; un complemento nominale non lo ha.'],
 ['Per distinguere modo e mezzo, quale domanda aiuta?','La parte considerata descrive la maniera o il procedimento che produce il risultato?',['C’è sempre una virgola?','La frase contiene almeno tre parole?'],'Bisogna interpretare il rapporto nel contesto.'],
 ['In «Lia corregge l’errore usando un confronto», chi usa il confronto?','Lia',['l’errore','un soggetto necessariamente diverso'],'Il soggetto sottinteso di usando coincide qui con Lia.'],
 ['Quale affermazione sul gerundio è corretta?','Il suo valore dipende dal contesto.',['Esprime sempre uno strumento.','Esprime sempre una causa.'],'Un gerundio può indicare rapporti diversi secondo il contesto.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...strQuiz.map(([prompt,answer,wrong,feedback],i)=>({...strMeta,id:i===17?'ver-strumentali-quiz-18-corretto':`ver-strumentali-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'strumentali-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci e usa il procedimento',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Banca originale: conserva le attività precedenti per eventuali bozze.
const limMeta={area:'periodo',topicGroup:'Limitative',topic:'Limitative',level:2,pei:false,assessmentOnly:true};
const limTexts=[
 ['Una notizia','Ada non conosce tutti i dettagli. Ada comunica che, secondo le sue informazioni, la mostra apre venerdì.',[
 ['La frase delimita le conoscenze o indica uno scopo?',['conoscenze','le conoscenze'],'Il parlante precisa il limite delle proprie informazioni.'],['Completa con la prima persona singolare dell’indicativo presente di sapere: Per quanto ne ___, la mostra apre venerdì.','so','So è una forma finita di sapere.'],['La subordinata completata al punto precedente è esplicita o implicita?','esplicita','So è un verbo di modo finito.'],['Scrivi il nome della persona che parla.','Ada','È Ada a comunicare la notizia.']]],
 ['Dati e previsione','Un gruppo osserva i dati disponibili e formula una previsione positiva sulla base di quelle informazioni.',[
 ['La previsione si basa sui dati o su un ordine?',['dati','i dati','sui dati'],'I dati costituiscono la base della previsione.'],['Trasforma giudichiamo all’infinito: A ___ dai dati, il risultato è positivo.','giudicare','Giudicare è l’infinito della costruzione.'],['La subordinata completata al punto precedente è esplicita o implicita?','implicita','Giudicare è un infinito.'],['Scrivi il nome plurale delle informazioni osservate.',['dati','i dati'],'Il gruppo osserva i dati.']]],
 ['Limite o ostacolo','Lia dice: «Per quanto ne so, la biblioteca è aperta». Omar dice: «Per quanto sia tardi, continuo a leggere».',[
 ['Nel primo periodo, per quanto introduce limitazione o concessione?','limitazione','Lia circoscrive ciò che sa.'],['Nel secondo periodo, per quanto introduce limitazione o concessione?','concessione','L’ora tarda è un ostacolo che non impedisce la lettura.'],['Scrivi il nome della persona che continua a leggere.','Omar','È Omar a continuare.'],['Scrivi il verbo della subordinata nel primo periodo.','so','So è il verbo della limitativa.']]],
 ['Una valutazione','Nora giudica il colore di un progetto. Non esprime ancora un giudizio sugli altri aspetti.',[
 ['Completa con riguarda o impedisce: Per quanto ___ il colore, il progetto è convincente.','riguarda','Riguarda introduce l’aspetto considerato.'],['La frase completata delimita un ambito o esprime una causa?',['ambito','un ambito'],'Il giudizio è circoscritto al colore.'],['La subordinata completata è esplicita o implicita?','esplicita','Riguarda è una forma finita.'],['Scrivi il nome dell’aspetto valutato.',['colore','il colore'],'Il giudizio riguarda il colore.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...limTexts.map(([title,prompt,rows],i)=>({...limMeta,id:`ver-limitative-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'limitative-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const limQuiz=[
 ['In «Per quanto ne so, la mostra apre venerdì», la subordinata delimita…','le conoscenze del parlante',['una causa','uno scopo'],'Il parlante indica il limite delle informazioni disponibili.'],
 ['In «Per quanto sia tardi, continuo a leggere», il rapporto è…','concessione',['limitazione della conoscenza','scopo'],'L’ora tarda non impedisce la lettura.'],
 ['In «A giudicare dai dati, il risultato è positivo», i dati sono…','la base della valutazione',['un ostacolo','lo scopo del risultato'],'Il giudizio si basa sui dati.'],
 ['Quale frase circoscrive l’affermazione alle conoscenze del parlante?','Che io sappia, la biblioteca è aperta.',['La biblioteca è aperta perché è lunedì.','Se la biblioteca apre, entro.'],'Che io sappia esplicita il limite della conoscenza.'],
 ['In «Che io sappia, la biblioteca è aperta», sappia è…','un congiuntivo',['un infinito','un gerundio'],'Sappia è una forma di modo finito.'],
 ['In «A giudicare dai dati, il risultato è positivo», la limitativa è…','implicita',['esplicita','senza verbo'],'Giudicare è un infinito.'],
 ['Quale gruppo contiene un predicato?','per quanto ne so',['nel disegno','con attenzione'],'So è una forma verbale.'],
 ['In «Brava nel disegno», «nel disegno» è…','un complemento di limitazione',['una subordinata con verbo','una principale'],'Il gruppo non contiene un predicato.'],
 ['Completa: «Per quanto ne ___, la mostra è aperta».','so',['sia','sono'],'La forma richiesta è so.'],
 ['Completa: «Che io ___, la mostra è aperta».','sappia',['so','sapendo'],'Che io sappia usa il congiuntivo.'],
 ['Quale frase esprime un limite di conoscenza?','Per quello che so, la mostra è aperta.',['La mostra è aperta perché lo dico.','La mostra è aperta anche se è tardi.'],'Per quello che so mantiene il limite delle informazioni.'],
 ['Quale frase presenta un ostacolo non decisivo?','Per quanto sia tardi, continuo a leggere.',['Per quanto ne so, la biblioteca è aperta.','A giudicare dai dati, il risultato è buono.'],'L’ora tarda non impedisce la lettura.'],
 ['In «Per quanto riguarda il colore, il progetto convince», il giudizio riguarda…','il colore',['ogni aspetto necessariamente','il motivo del progetto'],'La valutazione è delimitata all’aspetto del colore.'],
 ['Che cosa indica la limitativa?','L’ambito entro cui vale il giudizio.',['Una condizione sempre necessaria.','Il luogo fisico in ogni frase.'],'La limitativa circoscrive l’affermazione.'],
 ['Quale frase contiene una condizione?','Se la biblioteca apre, entro.',['Per quanto ne so, la biblioteca apre.','A giudicare dai dati, aprirà.'],'Se la biblioteca apre pone una condizione.'],
 ['In «Secondo quanto risulta dal registro, il campione è stato consegnato», il registro indica…','la fonte della notizia',['il destinatario della consegna','uno scopo della consegna'],'L’affermazione è riferita alla fonte indicata.'],
 ['Quale forma contiene un infinito?','a giudicare dai dati',['per quanto ne so','che io sappia'],'Giudicare è all’infinito.'],
 ['In «Per quanto ne so, il corso è confermato», il parlante…','delimita l’informazione a ciò che conosce',['garantisce ogni dettaglio','esprime una causa del corso'],'La frase esplicita la base limitata della notizia.'],
 ['Quale frase delimita esplicitamente l’ambito del giudizio?','Per quanto riguarda il colore, il progetto convince.',['Il progetto convince perché è colorato.','Se il progetto convince, lo presento.'],'La prima frase delimita il giudizio al colore.'],
 ['Per distinguere limitativa e concessiva con per quanto occorre…','interpretare il rapporto nel contesto',['leggere solo le prime due parole','contare le sillabe'],'La stessa locuzione può introdurre rapporti diversi.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...limQuiz.map(([prompt,answer,wrong,feedback],i)=>({...limMeta,id:`ver-limitative-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'limitative-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci il limite',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica originale, senza modificare gli ID precedenti.
const eccMeta={area:'periodo',topicGroup:'Eccettuative',topic:'Eccettuative',level:2,pei:false,assessmentOnly:true};
const eccTexts=[
 ['La visita','La classe prevede una visita all’aperto. In caso di pioggia la visita non si svolgerà.',[
 ['Completa con il congiuntivo presente di piovere: La visita si terrà, a meno che ___.','piova','La pioggia è il caso eccettuato.'],['Quale evento costituisce l’eccezione?',['pioggia','la pioggia'],'È la pioggia a impedire la visita.'],['La subordinata completata è esplicita o implicita?','esplicita','Piova è un congiuntivo.'],['La regola prevede una visita al chiuso o all’aperto?',["all’aperto",'aperto'],'La visita prevista è all’aperto.']]],
 ['La corrente','La prova si terrà se non manca la corrente. La mancanza di corrente impedirebbe la prova.',[
 ['Completa con il congiuntivo presente di mancare: La prova si terrà, salvo che ___ la corrente.','manchi','La mancanza di corrente è l’eccezione.'],['Quale cosa potrebbe mancare?',['corrente','la corrente'],'La prova dipende dalla presenza della corrente.'],['La subordinata completata è esplicita o implicita?','esplicita','Manchi è un congiuntivo.'],['La mancanza di corrente è regola o eccezione?','eccezione','È il caso che impedirebbe la prova.']]],
 ['Una riserva','Lia farà qualsiasi cosa per il progetto, ma ha deciso di non arrendersi.',[
 ['Trasforma rinunciamo all’infinito: Lia farà tutto tranne che ___.','rinunciare','L’infinito indica l’azione eccettuata.'],['La subordinata completata è esplicita o implicita?','implicita','Rinunciare è un infinito.'],['Scrivi il nome della persona che pone la riserva.','Lia','È Lia a escludere la rinuncia.'],['La rinuncia è inclusa o esclusa dalle possibilità?','esclusa','È l’unica eventualità esclusa.']]],
 ['Un’azione mancata','Omar esce e non saluta. In un altro periodo: «Tutti partecipano tranne Ada».',[
 ['Completa con l’infinito di salutiamo: Omar esce senza ___.','salutare','Senza salutare indica l’azione non compiuta.'],['La subordinata completata è esclusiva o eccettuativa?','esclusiva','L’uscita avviene senza il saluto.'],['Tranne Ada contiene un verbo? Scrivi sì o no.','no','È un gruppo nominale senza predicato.'],['Scrivi il nome della persona che non partecipa.','Ada','Ada è esclusa dal gruppo dei partecipanti.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...eccTexts.map(([title,prompt,rows],i)=>({...eccMeta,id:`ver-eccettuative-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'eccettuative-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const eccQuiz=[
 ['In «La visita si terrà, a meno che piova», qual è il caso eccettuato?','la pioggia',['il bel tempo','la visita'],'La pioggia può impedire la visita.'],
 ['In «Usciremo, a meno che non piova», il non è normalmente…','espletivo',['una negazione necessaria della pioggia','un divieto'],'La pioggia è l’eccezione prevista.'],
 ['Quale frase pone una riserva rispetto alla decisione?','La visita si farà, salvo che piova.',['La visita si farà perché non piove.','La visita si farà quando arriveremo.'],'La pioggia è il caso eccettuato.'],
 ['Quale gruppo contiene un predicato?','tranne che rinunciare',['tranne Ada','con Ada'],'Rinunciare è un infinito.'],
 ['In «Tutti partecipano tranne Ada», tranne Ada è…','un gruppo nominale senza predicato',['una subordinata con verbo','una principale'],'Il gruppo non contiene un verbo.'],
 ['In «Omar uscì senza salutare», la subordinata è soprattutto…','esclusiva',['eccettuativa','causale'],'Il saluto non accompagna l’uscita.'],
 ['In «Farò tutto tranne che rinunciare», la subordinata è…','eccettuativa',['temporale','causale'],'La rinuncia è sottratta alla disponibilità generale.'],
 ['Quale forma contiene un infinito?','tranne che rinunciare',['a meno che piova','salvo che manchi la corrente'],'Rinunciare è un infinito.'],
 ['In «A meno che piova», piova è…','congiuntivo',['infinito','gerundio'],'Piova è una forma finita del congiuntivo.'],
 ['Quale parafrasi esprime la riserva in «La visita si farà, a meno che piova»?','La visita si farà tranne nel caso in cui piova.',['La visita si farà perché piove.','La visita si farà soltanto se piove.'],'La pioggia è il caso che fa eccezione.'],
 ['Completa: «La visita si farà, a meno che ___».','piova',['piovendo','piovuto'],'Piova è il congiuntivo richiesto dalla costruzione.'],
 ['Completa: «Farò tutto tranne che ___».','rinunciare',['rinuncia','rinunciando'],'L’infinito completa la costruzione implicita.'],
 ['Quale frase indica un’azione che non accompagna l’uscita?','Ada esce senza salutare.',['Ada esce salvo che piova.','Ada esce perché è tardi.'],'Senza salutare esprime l’azione non compiuta.'],
 ['Quale frase contiene un’eccezione espressa da una subordinata?','Partiremo, salvo che il treno sia cancellato.',['Partiremo con Ada.','Partiremo domani.'],'La cancellazione è il caso eccettuato e sia cancellato è un predicato.'],
 ['Quale frase presenta un’eccezione senza una subordinata?','Tutti partecipano tranne Ada.',['Parteciperemo salvo che piova.','Farò tutto tranne che rinunciare.'],'Tranne Ada non contiene un predicato.'],
 ['La prova si terrà salvo che manchi la corrente: quando non si terrà?','se manca la corrente',['se la corrente funziona','sempre'],'La mancanza di corrente è la riserva.'],
 ['Che cosa distingue l’eccettuativa dall’esclusiva?','La prima presenta una riserva; la seconda un’azione non compiuta insieme alla reggente.',['La prima non contiene verbi; la seconda sempre due soggetti.','La prima indica sempre un luogo.'],'Occorre osservare il rapporto tra le proposizioni.'],
 ['Quale frase è una subordinata eccettuativa implicita nel periodo «Farò tutto tranne che rinunciare»?','tranne che rinunciare',['farò tutto','tutto'],'Rinunciare è un infinito che presenta l’eccezione.'],
 ['In «Partiremo, salvo che il treno sia cancellato», la subordinata è…','esplicita',['implicita','senza verbo'],'Sia cancellato è una forma finita del congiuntivo.'],
 ['Per classificare una proposizione introdotta da salvo che, che cosa conviene controllare?','Il rapporto nel periodo e la presenza di un predicato.',['Soltanto la lunghezza della frase.','Solo la punteggiatura.'],'La locuzione va interpretata nel contesto.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...eccQuiz.map(([prompt,answer,wrong,feedback],i)=>({...eccMeta,id:`ver-eccettuative-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'eccettuative-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Individua la riserva',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica originale, con ID separati dalle attività precedenti.
const esclMeta={area:'periodo',topicGroup:'Esclusive',topic:'Esclusive',level:2,pei:false,assessmentOnly:true};
const esclTexts=[
 ['Un’uscita','Lia lascia la stanza e non rivolge un saluto ai presenti.',[
 ['Trasforma salutiamo all’infinito: Lia esce senza ___.','salutare','La partenza non è accompagnata dal saluto.'],['La subordinata completata è esplicita o implicita?','implicita','Salutare è un infinito.'],['Chi compie l’uscita?','Lia','È Lia a uscire.'],['L’azione del saluto accompagna l’uscita? Scrivi sì o no.','no','Il saluto non avviene.']]],
 ['Una consegna','Ada consegna il foglio e non appone la propria firma.',[
 ['Trasforma firmiamo all’infinito: Ada consegna il foglio senza ___.',['firmare','firmarlo'],'La consegna avviene senza la firma.'],['Chi avrebbe potuto apporre la firma?','Ada','La persona che consegna è Ada.'],['La subordinata completata esprime esclusione o causa?','esclusione','L’azione di firmare non accompagna la consegna.'],['La subordinata completata contiene un infinito o un indicativo?','infinito','Firmare è un infinito.']]],
 ['Due persone','Omar esce. Lia non vede la sua uscita.',[
 ['Completa con il congiuntivo presente, terza persona singolare, di vedere: Omar esce senza che Lia lo ___.','veda','La subordinata esprime ciò che Lia non fa.'],['Chi esce?','Omar','È Omar a uscire.'],['Chi non vede l’uscita?','Lia','Lia è il soggetto della subordinata.'],['La subordinata completata è esplicita o implicita?','esplicita','Veda è un congiuntivo.']]],
 ['Un confronto','Luca ha fatto ogni tentativo, ma ha escluso la rinuncia. Ada invece è partita e non ha salutato.',[
 ['Trasforma rinunciamo all’infinito: Luca ha fatto tutto tranne che ___.','rinunciare','La rinuncia è l’eccezione alla disponibilità generale.'],['La subordinata completata è eccettuativa o esclusiva?','eccettuativa','Presenta una riserva rispetto alla regola.'],['Trasforma salutiamo all’infinito: Ada è partita senza ___.','salutare','Il saluto non accompagna la partenza.'],['La seconda subordinata completata è eccettuativa o esclusiva?','esclusiva','Presenta un’azione che non accompagna il fatto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...esclTexts.map(([title,prompt,rows],i)=>({...esclMeta,id:`ver-esclusive-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'esclusive-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const esclQuiz=[
 ['In «Ada uscì senza salutare», quale azione non accompagna l’uscita?','salutare',['uscire','arrivare'],'Ada esce ma non saluta.'],
 ['In «Omar uscì senza che Lia lo vedesse», chi non vede Omar?','Lia',['Omar','un soggetto non indicato'],'Lia è il soggetto della subordinata.'],
 ['Quale frase contiene una subordinata esclusiva?','Lia esce senza salutare.',['Lia esce perché è tardi.','Lia esce quando arriva Ada.'],'Senza salutare indica l’azione non compiuta.'],
 ['Quale gruppo contiene un predicato?','senza firmare',['senza firma','con attenzione'],'Firmare è un infinito.'],
 ['In «Il foglio è senza firma», senza firma è…','un gruppo nominale senza predicato',['una subordinata con verbo','una principale'],'Firma è un nome: il gruppo non contiene un verbo.'],
 ['In «Farò tutto tranne che rinunciare», la subordinata è soprattutto…','eccettuativa',['esclusiva','causale'],'La rinuncia è l’eccezione alla disponibilità generale.'],
 ['In «Lia uscì senza salutare», la subordinata è…','implicita',['esplicita','senza verbo'],'Salutare è un infinito.'],
 ['In «Lia uscì senza che Ada la vedesse», la subordinata è…','esplicita',['implicita','senza verbo'],'Vedesse è un congiuntivo.'],
 ['Completa: «Lia parte senza ___».','salutare',['salutando','saluta'],'Senza seguito dall’infinito introduce qui l’esclusiva implicita.'],
 ['Completa: «Omar esce senza che Lia lo ___».','veda',['vedere','vedendo'],'Senza che introduce qui il congiuntivo.'],
 ['Quale frase mantiene soggetti distinti?','Omar esce senza che Lia lo veda.',['Omar esce senza vedere Lia.','Omar e Lia escono salutando.'],'Omar esce; Lia è il soggetto di veda e non vede la sua uscita.'],
 ['Quale riscrittura mantiene lo stesso soggetto di «Lia uscì e non salutò»?','Lia uscì senza salutare.',['Lia uscì senza che Ada salutasse.','Ada uscì e Lia salutò.'],'Lia compie l’uscita e non compie il saluto.'],
 ['Quale frase esprime una riserva rispetto a una regola?','Farò tutto tranne che rinunciare.',['Uscirò senza salutare.','Uscirò perché è tardi.'],'La rinuncia è l’eccezione alla disponibilità generale.'],
 ['In «Ada consegna il foglio senza averlo firmato», la firma…','non è avvenuta prima della consegna',['avviene certamente dopo','è avvenuta prima'],'L’infinito passato presenta la firma precedente come non avvenuta.'],
 ['Quale gruppo introduce un congiuntivo?','senza che Ada lo veda',['senza firmare','senza firma'],'Veda è una forma finita del congiuntivo.'],
 ['Che cosa esprime l’esclusiva?','Un fatto che avviene senza un’altra azione o circostanza.',['Sempre una causa.','Sempre un luogo.'],'L’esclusiva presenta ciò che non accompagna il fatto.'],
 ['In «Lia legge senza parlare», chi non parla?','Lia',['un soggetto necessariamente diverso','nessuno è indicato o ricostruibile'],'Il soggetto sottinteso dell’infinito è normalmente Lia.'],
 ['Quale frase presenta una subordinata esplicita con soggetto diverso dalla reggente?','Lia parte senza che Omar la saluti.',['Lia parte senza salutare.','Lia parte senza bagaglio.'],'Parte Lia; il soggetto di saluti è Omar.'],
 ['Quale trasformazione potrebbe cambiare il soggetto della subordinata?','Da «Lia parte senza che Omar saluti» a «Lia parte senza salutare».',['Da «Lia parte e non saluta» a «Lia parte senza salutare».','Da «Lia legge e non parla» a «Lia legge senza parlare».'],'Nella prima trasformazione la persona che non saluta passa da Omar a Lia.'],
 ['Prima di chiamare subordinata un gruppo con senza, che cosa controlli?','Se contiene un predicato.',['Se contiene almeno tre parole.','Se contiene una virgola.'],'Senza può introdurre un nome oppure una proposizione con verbo.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...esclQuiz.map(([prompt,answer,wrong,feedback],i)=>({...esclMeta,id:`ver-esclusive-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'esclusive-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci l’azione esclusa',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica sul passivo: le banche precedenti rimangono disponibili alle bozze.
const pasMeta={area:'parole',topicGroup:'Verbi · Passivo',topic:'Verbi · Passivo',level:2,pei:false,assessmentOnly:true};
const pasTexts=[
 ['Una revisione','Lia controlla due fogli. Nella frase attiva i fogli ricevono l’azione e Lia la compie.',[
 ['Completa con la terza persona plurale dell’indicativo presente di essere: I fogli ___ controllati da Lia.','sono','L’ausiliare concorda con il soggetto plurale.'],['Completa con il participio di controllare concordato: I fogli sono ___ da Lia.','controllati','Il participio concorda con fogli, maschile plurale.'],['Nella frase completata, chi compie l’azione?','Lia','Da Lia indica l’agente.'],['Nella frase completata, quale gruppo è soggetto?',['i fogli','fogli'],'I fogli sono il soggetto della passiva.']]],
 ['Una consegna','Ada ha chiuso una porta. Il fatto è già avvenuto.',[
 ['Completa con la terza persona singolare dell’indicativo presente di essere: La porta ___ stata chiusa da Ada.','è','È stata chiusa è passato prossimo passivo.'],['Nella frase completata, quale parola indica l’agente?','Ada','Da Ada indica chi ha chiuso la porta.'],['La forma passiva completata è presente o passato prossimo?','passato prossimo','È stata chiusa conserva il passato prossimo dell’attiva.'],['Il soggetto della passiva è maschile o femminile?','femminile','Porta è femminile singolare.']]],
 ['Due forme','Un avviso spiega che i libri sono venduti. In un altro avviso si richiede la firma del modulo.',[
 ['Completa con la terza persona plurale dell’indicativo presente di vendere: Si ___ libri.','vendono','Il verbo concorda con libri, soggetto plurale.'],['Nella frase completata, il si è passivante o impersonale?','passivante','I libri sono venduti: il soggetto plurale concorda.'],['Completa con il participio di firmare, maschile singolare: Il modulo va ___.','firmato','Va firmato indica necessità di apporre la firma.'],['Il modulo va firmato esprime necessità o un’azione già conclusa?','necessità','La costruzione esprime ciò che deve essere fatto.']]],
 ['Agente e causa','Lia rompe un vaso. In un altro episodio il vento spezza un ramo.',[
 ['Completa con il participio di rompere, maschile singolare: Il vaso è ___ da Lia.','rotto','Rotto concorda con vaso.'],['Da Lia indica agente o causa efficiente?','agente','Lia è la persona che compie l’azione.'],['Completa con il participio di spezzare, maschile singolare: Il ramo è ___ dal vento.','spezzato','Spezzato concorda con ramo.'],['Dal vento indica agente o causa efficiente?','causa efficiente','Il vento è una forza non animata.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...pasTexts.map(([title,prompt,rows],i)=>({...pasMeta,id:`ver-passivo-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'passivo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const pasQuiz=[
 ['Quale passivo conserva tempo e significato di «Lia controlla i fogli»?','I fogli sono controllati da Lia.',['I fogli erano controllati da Lia.','Lia è controllata dai fogli.'],'I fogli diventano soggetto; sono controllati mantiene il presente.'],
 ['Quale passivo conserva il tempo di «Ada ha chiuso la porta»?','La porta è stata chiusa da Ada.',['La porta è chiusa da Ada.','La porta era chiusa da Ada.'],'È stata chiusa è passato prossimo passivo.'],
 ['Quale forma concorda con «le prove»?','sono state corrette',['è stato corretto','sono state corretto'],'Corrette concorda con prove al femminile plurale.'],
 ['In «Il ramo fu spezzato dal vento», «dal vento» è…','causa efficiente',['complemento d’agente','moto da luogo'],'Il vento è una forza non animata che produce l’azione.'],
 ['In «La porta è aperta da Lia», chi compie l’azione?','Lia',['la porta','nessuno'],'Da Lia indica l’agente.'],
 ['In «La porta è aperta da Lia», il soggetto è…','la porta',['Lia','da Lia'],'La porta concorda con la forma passiva.'],
 ['In «Si vendono libri», quale gruppo concorda con vendono?','libri',['si','un soggetto necessariamente singolare'],'Libri è il soggetto plurale del si passivante.'],
 ['In «Qui si lavora con calma», il si è…','impersonale',['passivante con soggetto plurale','un complemento d’agente'],'Il verbo intransitivo lavora è usato impersonalmente.'],
 ['In «Il modulo va firmato», va firmato indica soprattutto…','necessità',['un’azione già conclusa','un luogo'],'La costruzione esprime che il modulo deve essere firmato.'],
 ['Quale forma con venire è passiva al presente?','I fogli vengono controllati.',['I fogli sono stati controllati.','Lia controlla i fogli.'],'Vengono più participio forma qui un passivo al presente.'],
 ['Quale frase è passiva e non indica chi compie l’azione?','La porta è stata chiusa.',['La porta è stata chiusa da Lia.','Lia ha chiuso la porta.'],'L’agente non è espresso.'],
 ['Quale trasformazione conserva il futuro di «Lia controllerà i fogli»?','I fogli saranno controllati da Lia.',['I fogli sono controllati da Lia.','I fogli erano controllati da Lia.'],'Saranno controllati conserva il futuro semplice.'],
 ['Quale trasformazione conserva l’imperfetto di «Lia controllava i fogli»?','I fogli erano controllati da Lia.',['I fogli sono controllati da Lia.','I fogli saranno controllati da Lia.'],'Erano controllati conserva l’imperfetto.'],
 ['Quale frase contiene un complemento d’agente?','Il vaso è rotto da Lia.',['Il ramo è spezzato dal vento.','Lia esce dalla stanza.'],'Da Lia indica la persona che compie l’azione passiva.'],
 ['Quale frase contiene una causa efficiente?','Il ramo è spezzato dal vento.',['Il vaso è rotto da Lia.','Lia esce dalla stanza.'],'Il vento è la forza non animata che produce l’azione.'],
 ['In «Lia esce dalla stanza», dalla stanza indica…','luogo di partenza',['agente della frase passiva','causa efficiente'],'La frase indica uno spostamento dalla stanza.'],
 ['Quale frase contiene il si passivante?','Si vendono libri.',['Qui si lavora.','Lia si lava le mani.'],'Libri è il soggetto plurale di vendono.'],
 ['Quale passivo concorda correttamente?','Le porte sono state chiuse.',['Le porte è stato chiuso.','Le porte sono state chiuso.'],'Sono e chiuse concordano con porte, femminile plurale.'],
 ['Quale trasformazione cambia chi compie l’azione?','Lia controlla i fogli → Lia è controllata dai fogli.',['Lia controlla i fogli → I fogli sono controllati da Lia.','Ada chiude la porta → La porta è chiusa da Ada.'],'La prima frase passiva attribuisce il controllo ai fogli: non conserva il rapporto.'],
 ['Per trasformare un’attiva transitiva in passiva, che cosa controlli?','Soggetto, agente, tempo e concordanza.',['Solo il numero delle parole.','Soltanto la punteggiatura.'],'La trasformazione deve conservare il fatto e il tempo, con concordanze corrette.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...pasQuiz.map(([prompt,answer,wrong,feedback],i)=>({...pasMeta,id:`ver-passivo-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'passivo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci e trasforma il passivo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica sul riflessivo: le banche precedenti rimangono disponibili alle bozze.
const rifMeta={area:'parole',topicGroup:'Verbi · Riflessivo',topic:'Verbi · Riflessivo',level:2,pei:false,assessmentOnly:true};
const rifTexts=[
 ['Un gesto','Lia pettina se stessa prima di uscire.',[
 ['Completa con il pronome riflessivo di terza persona: Lia ___ pettina.','si','Si riprende Lia come oggetto dell’azione.'],['Nella frase completata, si è oggetto o termine?',['oggetto','oggetto diretto','complemento oggetto','complemento oggetto diretto'],'Lia pettina se stessa.'],['La costruzione è riflessiva propria o reciproca?',['propria','riflessiva propria','riflessivo proprio'],'Una persona compie l’azione su se stessa.'],['Scrivi il nome della persona che compie il gesto.','Lia','È Lia a pettinarsi.']]],
 ['Le mani','Ada lava le proprie mani prima di mangiare.',[
 ['Completa con il pronome riflessivo di terza persona: Ada ___ lava le mani.','si','Si indica a se stessa.'],['Quale gruppo è complemento oggetto?',['le mani','mani','le proprie mani','proprie mani'],'Le mani è ciò che Ada lava.'],['Si indica oggetto o termine?',['termine','complemento di termine'],'Si equivale qui ad a se stessa.'],['Il riflessivo è proprio o indiretto?','indiretto','L’oggetto è le mani; il pronome indica il destinatario.']]],
 ['Un incontro','Lia saluta Ada e Ada saluta Lia.',[
 ['Completa con il pronome riflessivo di terza persona plurale: Lia e Ada ___ salutano a vicenda.','si','Si indica l’azione reciproca.'],['Il valore è reciproco o impersonale?','reciproco','Ciascuna saluta l’altra.'],['Il soggetto è singolare o plurale?','plurale','Il soggetto comprende Lia e Ada.'],['Quante persone partecipano allo scambio? Scrivi il numero.',['due','2'],'Sono due persone: Lia e Ada.']]],
 ['Altri usi','In un avviso si indica che dei libri sono venduti. In un altro si dice che in quel luogo si lavora bene.',[
 ['Completa con la terza persona plurale dell’indicativo presente di vendere: Si ___ libri.','vendono','Il verbo concorda con libri.'],['Nella frase completata, il si è passivante o reciproco?','passivante','I libri sono venduti.'],['In qui si lavora bene, il si è impersonale o riflessivo proprio?','impersonale','Non si indica un soggetto personale determinato.'],['Scrivi il soggetto plurale della prima frase completata.',['libri','i libri'],'Libri è il soggetto che concorda con vendono.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...rifTexts.map(([title,prompt,rows],i)=>({...rifMeta,id:`ver-riflessivo-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'riflessivo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const rifQuiz=[
 ['In «Lia si pettina», si equivale a…','se stessa',['a lei come destinataria di un oggetto espresso','un soggetto impersonale'],'Lia pettina se stessa: si è oggetto.'],
 ['In «Lia si lava le mani», che cosa è oggetto?','le mani',['si','Lia'],'Le mani è oggetto; si indica a se stessa.'],
 ['In «Lia si lava le mani», si indica…','a se stessa',['se stessa come oggetto diretto','un soggetto impersonale'],'Lia lava le mani a se stessa: si è termine.'],
 ['In «Lia e Ada si salutano a vicenda», il si è…','reciproco',['impersonale','passivante'],'Le due persone compiono l’azione l’una verso l’altra.'],
 ['In «Ada si accorge dell’errore», accorgersi è…','un verbo pronominale',['un riflessivo proprio con se stessa come oggetto','un passivo'],'Accorgersi non significa accorgere se stessi.'],
 ['In «Qui si lavora bene», il si è…','impersonale',['riflessivo proprio','reciproco'],'Si lavora non indica una persona determinata.'],
 ['In «Si vendono libri», il si è…','passivante',['riflessivo proprio','reciproco'],'Libri è soggetto plurale e concorda con vendono.'],
 ['Quale frase esprime chiaramente un riflessivo proprio?','Ada pettina se stessa.',['Ada pettina Lia.','Ada è pettinata da Lia.'],'Il soggetto compie l’azione su se stesso.'],
 ['Quale frase esprime chiaramente un’azione reciproca?','Lia e Ada si salutano a vicenda.',['Lia si pettina.','Qui si lavora.'],'Ciascuna saluta l’altra.'],
 ['Quale frase contiene un riflessivo indiretto?','Lia si lava le mani.',['Lia si pettina.','Lia e Ada si salutano a vicenda.'],'Le mani è oggetto e si significa a se stessa.'],
 ['Completa: «Io ___ pettino».','mi',['ti','si'],'Mi concorda con io.'],
 ['Completa: «Voi ___ pettinate».','vi',['mi','si'],'Vi concorda con voi.'],
 ['Completa il riflessivo proprio: «Ada si è ___».','vestita',['vestito','vestiti'],'Vestita concorda con Ada.'],
 ['Quale frase usa un verbo pronominale?','Ada si accorge dell’errore.',['Ada pettina Lia.','Qui si lavora.'],'Accorgersi non indica che Ada accorga se stessa.'],
 ['Quale forma concorda con il soggetto plurale in «Si ___ libri»?','vendono',['vende','vendete'],'Libri è soggetto plurale del si passivante.'],
 ['Nella frase «Lia si pettina», chi riceve l’azione?','Lia stessa',['Ada','una persona non indicata'],'Il soggetto e l’oggetto coincidono.'],
 ['Nella frase «Ada si lava le mani», chi riceve il beneficio del lavaggio?','Ada',['una persona non indicata','le mani come soggetto'],'Si indica qui a se stessa.'],
 ['Quale frase distingue i soggetti che si salutano?','Lia e Ada si salutano a vicenda.',['Lia si pettina.','Si vendono libri.'],'A vicenda esplicita la reciprocità.'],
 ['Quale affermazione sull’accordo nel riflessivo indiretto con oggetto espresso è corretta?','Può variare tra soggetto e oggetto.',['Concorda sempre e soltanto con l’oggetto.','Non può mai concordare con il soggetto.'],'Nell’uso sono attestate concordanze diverse.'],
 ['Per distinguere gli usi di si, che cosa controlli?','Il verbo e il ruolo della particella nel contesto.',['Solo la lunghezza della frase.','Solo la punteggiatura.'],'La particella può avere funzioni diverse secondo la costruzione.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...rifQuiz.map(([prompt,answer,wrong,feedback],i)=>({...rifMeta,id:`ver-riflessivo-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'riflessivo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci il valore del pronome',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica modali: le vecchie attività restano disponibili per le bozze.
const modMeta={area:'periodo',topicGroup:'Modali',topic:'Modali',level:2,pei:false,assessmentOnly:true};
const modTexts=[
 ['Una spiegazione','Ada presenta il progetto. Pronuncia le parole lentamente e in modo chiaro.',[
 ['Trasforma scandiamo al gerundio: Ada spiega ___ lentamente le parole.','scandendo','Il gerundio descrive la maniera di spiegare.'],['La subordinata completata indica soprattutto modo o causa?','modo','Descrive la maniera della spiegazione.'],['La subordinata completata è esplicita o implicita?','implicita','Il gerundio è un modo indefinito.'],['Scrivi il nome della persona che presenta il progetto.','Ada','È Ada a presentare il progetto.']]],
 ['Un modello','Lia segue le indicazioni ricevute dalla docente per svolgere un lavoro.',[
 ['Completa con il connettivo che indica il modo: Lia lavora ___ le ha mostrato la docente.','come','Come introduce il modello da seguire.'],['La subordinata completata descrive modo o causa?','modo','Indica la maniera indicata dal modello.'],['La subordinata completata è esplicita o implicita?','esplicita','Ha mostrato è un verbo di modo finito.'],['Chi ha mostrato il procedimento?',['docente','la docente'],'La docente ha mostrato il procedimento.']]],
 ['Un confronto immaginato','Omar cammina immaginando di trovarsi su un palco; nella realtà si trova in aula.',[
 ['Completa con il congiuntivo imperfetto di essere, terza persona singolare: Cammina come se ___ su un palco.','fosse','Come se fosse introduce una situazione immaginata.'],['La situazione sul palco è reale o immaginata?','immaginata','Nel racconto Omar si trova in aula.'],['Il verbo completato è all’indicativo o al congiuntivo?','congiuntivo','Fosse è congiuntivo imperfetto.'],['Dove si trova davvero Omar?',['aula','in aula','l’aula'],'Nel racconto si trova in aula.']]],
 ['Modo e mezzo','Ada pronuncia lentamente le parole. Lia trova una differenza grazie al confronto dei dati.',[
 ['Nella spiegazione di Ada, la lentezza indica modo o causa?','modo','Descrive la maniera di pronunciare.'],['Il confronto dei dati indica il mezzo o il luogo della scoperta?','mezzo','Il confronto è il procedimento usato per trovare la differenza.'],['Trasforma confrontiamo al gerundio: Lia trova la differenza ___ i dati.','confrontando','Il confronto rende possibile la scoperta.'],['Il gerundio completato presenta soprattutto un mezzo o una concessione?','mezzo','Indica il procedimento usato.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...modTexts.map(([title,prompt,rows],i)=>({...modMeta,id:`ver-modali-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'modali-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const modQuiz=[
 ['In «Ada spiega parlando lentamente», la subordinata indica soprattutto…','la maniera di spiegare',['la causa della spiegazione','il luogo della spiegazione'],'Parlando lentamente descrive il modo.'],
 ['In «Lia lavora come le hanno mostrato», la dipendente indica…','il modo di svolgere il lavoro',['lo scopo','la condizione'],'Il modello mostrato precisa la maniera del lavoro.'],
 ['In «Troviamo la differenza confrontando i dati», il gerundio indica soprattutto…','il mezzo della scoperta',['la maniera di parlare','una concessione'],'Il confronto è il procedimento della scoperta.'],
 ['Quale frase descrive chiaramente la maniera di parlare?','Ada spiega scandendo lentamente le parole.',['Ada scopre l’errore confrontando i dati.','Ada parla perché è il suo turno.'],'Scandendo lentamente descrive il modo di parlare.'],
 ['Quale frase indica soprattutto il procedimento di un calcolo?','Troviamo la media dividendo la somma per tre.',['Spieghiamo parlando lentamente.','Spieghiamo perché è il nostro turno.'],'La divisione è il mezzo per ottenere la media.'],
 ['In «Lia lavora come le hanno mostrato», la modale è…','esplicita',['implicita','senza verbo'],'Hanno mostrato è una forma verbale di modo finito.'],
 ['In «Ada spiega scandendo le parole», la modale è…','implicita',['esplicita','senza verbo'],'Scandendo è un gerundio.'],
 ['In «Cammina come se fosse su un palco», fosse è…','congiuntivo imperfetto',['indicativo presente','infinito'],'Fosse è una forma del congiuntivo imperfetto.'],
 ['La frase «Cammina come se fosse su un palco» presenta il palco come…','una situazione immaginata',['un fatto necessariamente reale','il luogo da cui parte'],'Come se introduce un confronto ipotetico.'],
 ['Quale costruzione può essere descritta anche come comparativa ipotetica?','come se fosse su un palco',['perché è sul palco','quando sale sul palco'],'Come se fosse mette in relazione la realtà con una situazione immaginata.'],
 ['Quale gruppo contiene un predicato?','parlando lentamente',['con lentezza','con calma'],'Parlando è un gerundio.'],
 ['In «Parla con calma», con calma è…','un complemento di modo',['una subordinata con verbo','una principale'],'Il gruppo non contiene un predicato.'],
 ['Completa: «Ada spiega ___ lentamente le parole».','scandendo',['scandito','scandisce'],'Il gerundio scandendo descrive la maniera di spiegare.'],
 ['Completa: «Lia lavora ___ le ha mostrato la docente».','come',['perché','sebbene'],'Come introduce il modello secondo cui si lavora.'],
 ['Quale riscrittura mantiene il senso di «Ada parla scandendo le parole»?','Ada parla pronunciando le parole con chiarezza.',['Ada parla perché le parole sono chiare.','Ada parla quando le parole arrivano.'],'La riscrittura conserva la maniera di parlare.'],
 ['In «Ada spiega parlando lentamente», chi parla?','Ada',['un soggetto necessariamente diverso','nessuno'],'Il soggetto sottinteso del gerundio è Ada.'],
 ['In «Lia lavora come le hanno mostrato», quale forma è finita?','hanno mostrato',['come','le'],'Hanno mostrato è indicativo passato prossimo.'],
 ['Che cosa aiuta a distinguere modale e strumentale?','Interpretare se si descrive una maniera o un mezzo per un risultato.',['Contare le parole.','Cercare sempre una virgola.'],'La funzione dipende dal rapporto nel contesto.'],
 ['Il gerundio ha sempre valore modale?','No, può esprimere rapporti diversi secondo il contesto.',['Sì, sempre.','No, è sempre causale.'],'Il gerundio può esprimere modo, tempo, causa, mezzo e altri rapporti.'],
 ['Quale frase descrive una maniera conforme a un modello?','Lia lavora nel modo in cui le hanno mostrato.',['Lia lavora perché il progetto è pronto.','Lia lavora se il progetto è pronto.'],'La dipendente indica il modello da seguire.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...modQuiz.map(([prompt,answer,wrong,feedback],i)=>({...modMeta,id:`ver-modali-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'modali-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci la maniera',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica comparative: banca precedente conservata per le bozze.
const cmpMeta={area:'periodo',topicGroup:'Comparative',topic:'Comparative',level:2,pei:false,assessmentOnly:true};
const cmpTexts=[
 ['Una prova','Ada prevedeva una durata di dieci minuti. La prova effettiva è durata venti minuti.',[
 ['Completa con più o meno: La prova è durata ___ di quanto Ada prevedesse.','più','Venti minuti sono maggiori di dieci.'],['Il rapporto è di maggioranza o minoranza?','maggioranza','La durata effettiva supera quella prevista.'],['La subordinata completata è esplicita o implicita?','esplicita','Prevedesse è una forma finita del congiuntivo.'],['Quanto è durata la prova? Scrivi solo il numero dei minuti.',['20','venti'],'La durata effettiva è di venti minuti.']]],
 ['Un percorso','Lia prevedeva un percorso di otto chilometri; quello effettivo è di cinque chilometri.',[
 ['Completa con più o meno: Il percorso è ___ lungo di quanto Lia prevedesse.','meno','Cinque chilometri sono meno di otto.'],['Il rapporto è di maggioranza o minoranza?','minoranza','La lunghezza effettiva è inferiore alla previsione.'],['Chi aveva formulato la previsione?','Lia','È Lia ad aver previsto il percorso.'],['Quanto misura il percorso effettivo? Scrivi solo il numero dei chilometri.',['5','cinque'],'Il percorso effettivo è di cinque chilometri.']]],
 ['Confronto o nome?','Il progetto richiede venti minuti; Ada ne aveva previsti dieci. Un secondo progetto invece richiede trenta minuti.',[
 ['Completa con più o meno: Il primo progetto richiede ___ tempo di quanto Ada prevedesse.','più','Venti minuti superano i dieci previsti.'],['Nella frase completata, di quanto Ada prevedesse contiene un verbo? Scrivi sì o no.',['sì','si'],'Prevedesse è un verbo finito.'],['In «Il primo progetto è più breve del secondo», del secondo contiene un verbo? Scrivi sì o no.','no','Del secondo è un gruppo nominale senza predicato.'],['Il gruppo del secondo è una proposizione o un complemento di paragone?',['complemento','complemento di paragone'],'Non contiene un predicato: è complemento di paragone.']]],
 ['Un confronto immaginato','Sara cammina immaginando di trovarsi su una nave; nella realtà si trova nel cortile.',[
 ['Completa con il congiuntivo imperfetto di essere, terza persona singolare: Cammina come se ___ su una nave.','fosse','Come se fosse introduce una situazione immaginata.'],['La situazione sulla nave è reale o immaginata?','immaginata','Nel racconto Sara si trova nel cortile.'],['Il verbo completato è all’indicativo o al congiuntivo?','congiuntivo','Fosse è un congiuntivo imperfetto.'],['Dove si trova davvero Sara?',['cortile','nel cortile','in cortile','il cortile'],'Nel racconto si trova nel cortile.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...cmpTexts.map(([title,prompt,rows],i)=>({...cmpMeta,id:`ver-comparative-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'comparative-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const cmpQuiz=[
 ['In «La prova è più lunga di quanto pensassi», il confronto indica…','maggioranza',['minoranza','uguaglianza'],'La durata effettiva supera quella prevista.'],
 ['In «La prova è meno lunga di quanto pensassi», il confronto indica…','minoranza',['maggioranza','uguaglianza'],'La durata effettiva è inferiore a quella prevista.'],
 ['In «La prova dura tanto quanto prevedeva Ada», il confronto indica…','uguaglianza',['maggioranza','minoranza'],'La durata è pari a quella prevista.'],
 ['Quale gruppo contiene un predicato?','di quanto pensassi',['del precedente','di Ada'],'Pensassi è un verbo finito.'],
 ['In «Il progetto è più lungo del precedente», del precedente è…','un complemento di paragone',['una subordinata con verbo','una principale'],'Il gruppo nominale non contiene un predicato.'],
 ['In «Il progetto è più lungo di quanto pensassi», la subordinata è…','esplicita',['implicita','senza verbo'],'Pensassi è una forma finita.'],
 ['In «Preferisco disegnare piuttosto che copiare», copiare è…','infinito',['indicativo','congiuntivo finito'],'Copiare è un infinito; la costruzione può avere valore di contrasto.'],
 ['In «Cammina come se fosse su un palco», il palco è presentato come…','una situazione immaginata',['un fatto necessariamente reale','un luogo di partenza'],'Come se fosse introduce una comparazione ipotetica.'],
 ['In «Cammina come se fosse su un palco», fosse è…','congiuntivo imperfetto',['indicativo presente','infinito'],'Fosse è una forma del congiuntivo imperfetto.'],
 ['Quale frase confronta durata effettiva e durata prevista?','La prova dura più di quanto Ada prevedesse.',['Ada lavora come le hanno mostrato.','Ada lavora perché il progetto è pronto.'],'La prima frase confronta due durate.'],
 ['Quale frase descrive soprattutto una maniera di lavorare?','Ada lavora come le hanno mostrato.',['La prova dura più di quanto Ada prevedesse.','La prova dura meno di quanto Ada prevedesse.'],'La frase indica il modello secondo cui si lavora.'],
 ['Completa un confronto di maggioranza: «La prova è ___ lunga di quanto pensassi».','più',['meno','senza'],'Più lunga introduce la maggioranza.'],
 ['Completa un confronto di minoranza: «La prova è ___ lunga di quanto pensassi».','meno',['più','senza'],'Meno lunga introduce la minoranza.'],
 ['Completa: «La prova dura tanto ___ Ada prevedeva».','quanto',['perché','sebbene'],'Tanto… quanto esprime uguaglianza.'],
 ['Quale riscrittura mantiene la maggioranza?','La durata effettiva supera quella prevista.',['La durata effettiva è inferiore alla previsione.','Le durate sono uguali.'],'Supera esprime un rapporto di maggioranza.'],
 ['Se la prova dura cinque minuti e Ada ne prevedeva otto, la durata è…','inferiore alla previsione',['superiore alla previsione','uguale alla previsione'],'Cinque è minore di otto.'],
 ['Quale parte è la subordinata in «La prova è più lunga di quanto pensassi»?','di quanto pensassi',['la prova è più lunga','la prova'],'Di quanto pensassi contiene il secondo termine espresso come proposizione.'],
 ['Quale frase contiene un complemento di paragone senza verbo?','Il progetto è più breve del precedente.',['Il progetto è più breve di quanto pensassi.','Il progetto è breve perché è semplice.'],'Del precedente è un gruppo nominale.'],
 ['Quale forma introduce un confronto con una situazione immaginata?','come se fosse su un palco',['perché è sul palco','quando sale sul palco'],'Come se fosse presenta una situazione ipotetica.'],
 ['Per distinguere comparativa e complemento di paragone, che cosa controlli?','Se il secondo termine contiene un predicato.',['Solo la lunghezza della frase.','Solo la punteggiatura.'],'La subordinata ha un nucleo verbale; il complemento nominale no.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...cmpQuiz.map(([prompt,answer,wrong,feedback],i)=>({...cmpMeta,id:`ver-comparative-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'comparative-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci il confronto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica originale: le attività precedenti restano disponibili per le bozze.
const intMeta={area:'parole',topicGroup:'Interiezioni',topic:'Interiezioni',level:2,pei:false,assessmentOnly:true};
const intTexts=[
 ['Due usi','Lia incoraggia Ada dicendo «Coraggio!». In seguito Ada dice: «Serve coraggio per riprovare».',[
 ['Nel primo caso la parola coraggio funziona come nome o interiezione?','interiezione','È usata autonomamente per incoraggiare.'],['Nel secondo caso funziona come nome o interiezione?','nome','È il nome inserito nella frase con serve.'],['Scrivi il nome della persona che incoraggia.','Lia','È Lia a incoraggiare Ada.'],['Scrivi la parola usata nei due casi.','coraggio','La stessa parola svolge funzioni diverse.']]],
 ['Una reazione','Ada vede il lavoro finito e dice: «Ah, adesso ho capito!». Poco dopo sente il rumore di un orologio: tic tac.',[
 ['Nel contesto, la prima reazione esprime soprattutto comprensione o dolore?','comprensione','La frase successiva orienta verso la comprensione.'],['Il suono imitato è una onomatopea o una preposizione?','onomatopea','Tic tac imita il rumore dell’orologio.'],['Scrivi il nome della persona che parla.','Ada','È Ada a parlare.'],['Scrivi il suono imitato, senza punteggiatura.',['tic tac','tic-tac'],'Tic tac riproduce il suono dell’orologio.']]],
 ['Scelta in un dialogo','Un personaggio prova sollievo perché il lavoro è finito. Un altro richiama l’attenzione di un amico.',[
 ['Completa con fortuna o corridoio: Per ___! Il lavoro è finito.','fortuna','Per fortuna forma una locuzione di sollievo.'],['La prima espressione completata è una locuzione o una preposizione isolata?','locuzione','Più parole formano una reazione autonoma.'],['Completa con Ehi o Nel: ___! Mi ascolti?',['ehi'],'Ehi richiama l’attenzione.'],['Il secondo enunciato completato è un richiamo o una misura?','richiamo','L’interiezione richiama l’attenzione.']]],
 ['Grafie e funzioni','Lia comprende una spiegazione. Poi dice di avere un quaderno.',[
 ['Completa con Ah o Ha: ___, ora capisco.','ah','Ah è l’interiezione che segnala la reazione.'],['Completa con ho o oh: Io ___ un quaderno.','ho','Ho è una forma del verbo avere.'],['Nella prima frase completata, la parola scelta è interiezione o verbo?','interiezione','Ah esprime una reazione.'],['Nella seconda frase completata, la parola scelta è verbo o preposizione?','verbo','Ho è una forma del verbo avere.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...intTexts.map(([title,prompt,rows],i)=>({...intMeta,id:`ver-interiezioni-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'interiezioni-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const intQuiz=[
 ['In «Coraggio! Prova ancora», coraggio funziona come…','interiezione impropria',['nome usato come soggetto','preposizione'],'Coraggio è qui una parola di altra categoria usata per incoraggiare.'],
 ['In «Serve coraggio per riprovare», coraggio è…','un nome',['un’interiezione autonoma','una congiunzione'],'Coraggio è un nome nella costruzione con serve.'],
 ['Quale espressione imita il suono di un orologio?','tic tac',['per fortuna','coraggio'],'Tic tac imita un suono: è un’onomatopea.'],
 ['Quale espressione è una locuzione interiettiva?','Per fortuna!',['Tic tac','Nel corridoio'],'Per fortuna è un’espressione di più parole usata come reazione.'],
 ['In «Ah, adesso ho capito!», quale interpretazione è coerente con il contesto?','presa di coscienza',['una misura di tempo','una preposizione'],'La frase orienta verso la comprensione; ah può avere altri valori in altri contesti.'],
 ['Quale frase usa coraggio come nome?','Il coraggio aiuta.',['Coraggio! Riprova.','Coraggio! Ce la fai.'],'In «Il coraggio aiuta», coraggio è un nome accompagnato dall’articolo.'],
 ['Quale frase usa bravo come interiezione?','Bravo! Hai finito.',['Il ragazzo bravo ha finito.','Il ragazzo è bravo.'],'Bravo è usato autonomamente come apprezzamento.'],
 ['Quale parola richiama l’attenzione in «Ehi, mi ascolti?»?','Ehi',['mi','ascolti'],'Ehi è un richiamo.'],
 ['Quale forma è un’esclamazione?','Ah, ho capito.',['Ada ha capito.','Vado a casa.'],'Ah è interiezione; ha è verbo e a è preposizione.'],
 ['Quale frase usa ho come verbo?','Io ho capito.',['Oh, che sorpresa!','O vieni o resti.'],'Ho è una forma del verbo avere.'],
 ['Quale espressione è composta da più parole con funzione esclamativa?','Che peccato!',['Bum!','Mah!'],'Che peccato è una locuzione interiettiva.'],
 ['In «Bum! È scoppiato un palloncino», bum riproduce soprattutto…','un rumore',['una persona','una misura'],'Bum imita un suono: è onomatopea.'],
 ['Quale affermazione sul valore di ah è corretta?','Può variare secondo contesto e tono.',['Significa sempre dolore.','È sempre un verbo.'],'Il contesto e l’intonazione orientano l’interpretazione.'],
 ['Quale segno può seguire un’interiezione?','Anche una virgola, secondo il contesto.',['Solo il punto esclamativo.','Mai alcun segno.'],'La punteggiatura dipende dal tono e dalla costruzione.'],
 ['Quale espressione è più adatta a descrivere un problema in una relazione tecnica?','Il pezzo non entra nell’incastro.',['Uffa, che disastro!','Boh!'],'La descrizione precisa aiuta chi legge una relazione tecnica.'],
 ['In «Ahi! Mi sono punto», ahi esprime soprattutto…','dolore',['una quantità','una causa'],'Il contesto indica una reazione al dolore.'],
 ['Quale frase contiene una parola usata come interiezione impropria?','Silenzio! Inizia la prova.',['Il silenzio aiuta.','Cerco il silenzio.'],'Silenzio è usato come invito autonomo.'],
 ['Quale coppia distingue una locuzione da un’onomatopea?','Per fortuna! / tic tac',['Tic tac / per fortuna!','Il coraggio / nel corridoio'],'La prima è una reazione con più parole; la seconda imita un suono.'],
 ['Quale domanda aiuta a interpretare un’interiezione?','Che cosa accade e con quale tono viene detta?',['Quante lettere contiene soltanto?','È sempre seguita da un verbo?'],'Situazione e tono aiutano a capire la funzione.'],
 ['Quale frase contiene una locuzione interiettiva?','Mamma mia! Che sorpresa!',['Mia madre arriva.','La mia matita è qui.'],'Mamma mia è una locuzione esclamativa.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...intQuiz.map(([prompt,answer,wrong,feedback],i)=>({...intMeta,id:`ver-interiezioni-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'interiezioni-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Interpreta la reazione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Ausiliari: gli ID precedenti restano disponibili per le bozze.
const auxMeta={area:'parole',topicGroup:'Ausiliari',topic:'Ausiliari',level:2,pei:false,assessmentOnly:true};
const auxTexts=[
 ['Due partenze','Ada è arrivata presto; Luca ha preparato il materiale.',[
 ['Quale ausiliare accompagna arrivata?','è','È accompagna arrivata.'],
 ['Quale participio indica l’azione di Luca?','preparato','Preparato è il participio di preparare.'],
 ['Scrivi il nome della persona arrivata.','Ada','Ada è la persona arrivata.'],
 ['Scrivi l’infinito dell’ausiliare che accompagna preparato.','avere','Ha è una forma di avere.']]],
 ['Una mattina','Lia ha un quaderno. Marta è in classe. Poi entrambe sono uscite.',[
 ['Nel primo enunciato avere ha significato autonomo o ausiliare?','autonomo','Ha indica possesso.'],
 ['Nell’ultimo enunciato, scrivi l’ausiliare.','sono','Sono accompagna uscite.'],
 ['Scrivi il participio dell’ultima frase.','uscite','Uscite concorda con il soggetto femminile plurale.'],
 ['Scrivi l’infinito del verbo che indica l’uscita.','uscire','Uscite è participio di uscire.']]],
 ['Cambia il soggetto','Completa le frasi al passato prossimo e osserva la concordanza.',[
 ['Le amiche ___ arrivate: scrivi l’ausiliare.','sono','Arrivare richiede qui essere.'],
 ['Ada è ___: scrivi il participio femminile singolare di arrivare.','arrivata','Arrivata concorda con Ada.'],
 ['I ragazzi sono ___: scrivi il participio maschile plurale di partire.','partiti','Partiti concorda con i ragazzi.'],
 ['Le ragazze si sono ___: scrivi il participio femminile plurale di vestire.','vestite','Vestite concorda con le ragazze.']]],
 ['Due costruzioni','Ada modifica il programma. In seguito il progetto cambia.',[
 ['Completa: Ada ___ cambiato il programma.','ha','La costruzione con oggetto usa avere.'],
 ['Completa: il progetto ___ cambiato.','è','La costruzione intransitiva usa qui essere.'],
 ['Nel primo completamento, programma è soggetto o oggetto?','oggetto','Il programma riceve l’azione di cambiare.'],
 ['Nel secondo completamento, progetto è soggetto o oggetto?','soggetto','Il progetto è ciò che cambia.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...auxTexts.map(([title,prompt,rows],i)=>({...auxMeta,id:`ver-ausiliari-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'ausiliari-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const auxQuiz=[
 ['Quale frase usa avere come ausiliare?','Ada ha letto.',['Ada ha un quaderno.','Ada possiede un quaderno.'],'Ha accompagna il participio letto.'],
 ['Quale frase usa essere come ausiliare?','Lia è partita.',['Lia è pronta.','Lia è in aula.'],'È partita è un tempo composto.'],
 ['In «Lia ha una matita», ha indica…','possesso',['un tempo composto','una forma passiva'],'Ha ha qui significato autonomo.'],
 ['In «Le ragazze sono arrivate», arrivate concorda con…','le ragazze',['sono','un oggetto sottinteso'],'Con essere il participio concorda con il soggetto.'],
 ['Completa: «I ragazzi sono ___».','usciti',['uscite','uscita'],'Usciti è maschile plurale.'],
 ['Completa: «Le ragazze sono ___».','partite',['partito','partiti'],'Partite è femminile plurale.'],
 ['In «Ada ha letto», quale parola è il participio?','letto',['ha','Ada'],'Letto è il participio di leggere.'],
 ['In «Avevano scritto», avevano è una forma di…','avere',['essere','andare'],'Avevano è imperfetto di avere.'],
 ['In «Erano partite», erano è una forma di…','essere',['avere','andare'],'Erano è imperfetto di essere.'],
 ['Quale frase usa arrivare al passato prossimo?','Lia è arrivata.',['Lia ha arrivata.','Lia è arrivare.'],'Arrivare usa essere e il participio concorda.'],
 ['Quale frase usa leggere al passato prossimo in forma attiva?','Ada ha letto.',['Ada è letta.','Ada ha legge.'],'Leggere usa avere nella costruzione attiva.'],
 ['In «Le lettere? Le ho scritte», scritte concorda con…','il pronome oggetto le',['il soggetto io','l’ausiliare ho'],'Le riprende lettere e precede il verbo.'],
 ['Quale frase contiene un riflessivo al passato prossimo?','Ada si è vestita.',['Ada ha vestito la bambola.','Ada è gentile.'],'Si è vestita presenta il riflessivo con essere.'],
 ['In «Ada ha cambiato il programma», il programma è…','oggetto',['soggetto','ausiliare'],'Il programma riceve l’azione di cambiare.'],
 ['In «Il programma è cambiato», il programma è…','soggetto',['oggetto','ausiliare'],'Il programma è ciò che cambia.'],
 ['Quale forma concorda con «Ada e Lia»?','sono partite',['sono partito','è partite'],'Il soggetto è femminile plurale.'],
 ['In «La stanza è luminosa», è funziona come…','copula',['ausiliare di partire','participio'],'È collega il soggetto a luminosa.'],
 ['Quale coppia contiene due tempi composti?','ha letto / è uscito',['legge / uscirà','è pronto / ha un libro'],'Entrambe le forme contengono ausiliare e participio.'],
 ['In «Noi abbiamo scelto», l’ausiliare è…','abbiamo',['scelto','noi'],'Abbiamo è una forma di avere.'],
 ['Quale frase completa correttamente «Le amiche ___»?','sono arrivate',['ha arrivato','sono arrivata'],'Il participio concorda con il soggetto femminile plurale.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...auxQuiz.map(([prompt,answer,wrong,feedback],i)=>({...auxMeta,id:i===10?'ver-ausiliari-v2-quiz-11-corretto':`ver-ausiliari-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'ausiliari-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa gli ausiliari',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Verifica Transitività v2: i precedenti ID restano disponibili per le bozze.
const transMeta={area:'parole',topicGroup:'Transitività',topic:'Transitività',level:2,pei:false,assessmentOnly:true};
const transTexts=[
 ['Un racconto','Ada legge un racconto. Lia arriva presto. Poi Ada scrive una nota.',[
 ['Qual è l’oggetto della lettura?',['un racconto','racconto'],'Un racconto riceve l’azione.'],['Scrivi il verbo che indica l’arrivo.','arriva','Arriva non regge qui un oggetto.'],['Scrivi il nome della persona che scrive.','Ada','Ada scrive la nota.'],['Qual è l’oggetto della scrittura?',['una nota','nota'],'Una nota è l’oggetto di scrive.']]],
 ['Lo stesso verbo','Ada modifica il programma. In seguito il progetto cambia.',[
 ['Completa: Ada cambia ___ programma.','il','Il programma è l’oggetto.'],['Nel secondo enunciato, progetto è soggetto o oggetto?','soggetto','Il progetto cambia.'],['Nel primo completamento, programma è soggetto o oggetto?','oggetto','Il programma riceve l’azione.'],['Completa: il progetto ___ cambiato.','è','Nella costruzione indicata si usa essere.']]],
 ['Oggetto espresso e sottinteso','Lia legge spesso. Marta telefona ad Ada.',[
 ['Nella prima frase, l’oggetto è espresso o non espresso?',['non espresso','sottinteso'],'La frase non indica ciò che Lia legge.'],['Nella seconda frase, ad Ada è introdotto da una preposizione? Scrivi sì o no.',['sì','si'],'La preposizione è ad.'],['Completa con il nome libro e il suo articolo determinativo: Lia legge ___ .','il libro','Il libro è oggetto diretto.'],['Nella frase completata, libro è soggetto o oggetto?','oggetto','Il libro riceve l’azione.']]],
 ['Dall’attiva alla passiva','Lia prepara la relazione.',[
 ['Completa: La relazione ___ preparata da Lia.','è','È forma il passivo con preparata.'],['Nella frase passiva completata, la relazione è soggetto o oggetto?','soggetto','La relazione diventa soggetto della passiva.'],['Nella frase iniziale, la relazione è soggetto o oggetto?','oggetto','La relazione riceve l’azione nell’attiva.'],['Scrivi il nome della persona che compie l’azione.','Lia','Lia compie l’azione.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...transTexts.map(([title,prompt,rows],i)=>({...transMeta,id:`ver-transitivita-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'transitivita-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const transQuiz=[
 ['In «Ada legge il racconto», l’oggetto è…','il racconto',['Ada','legge'],'Il racconto riceve l’azione.'],
 ['In «Lia telefona ad Ada», ad Ada è…','un complemento di termine',['oggetto diretto','soggetto'],'Ad introduce il destinatario.'],
 ['In «Ada legge ogni giorno», l’oggetto è…','non espresso',['ogni giorno','Ada'],'Non viene indicato ciò che Ada legge.'],
 ['Leggere senza oggetto espresso significa che…','il verbo può comunque reggere un oggetto',['il verbo non può mai avere un oggetto','ogni parola è un oggetto'],'Si può dire, per esempio, leggere un libro.'],
 ['Quale frase usa cambiare con un oggetto?','Ada cambia il programma.',['Il programma cambia.','Ada parla del programma.'],'Il programma riceve l’azione.'],
 ['Quale frase usa cambiare senza oggetto e con il programma come soggetto?','Il programma cambia.',['Ada cambia il programma.','Ada sceglie il programma.'],'È il programma a cambiare.'],
 ['In «Lia disegna una casa», una casa è…','oggetto diretto',['soggetto','complemento di luogo'],'Una casa riceve l’azione.'],
 ['Quale frase non contiene un oggetto espresso?','Lia disegna spesso.',['Lia disegna una casa.','Ada legge un libro.'],'Spesso precisa la frequenza.'],
 ['In «Ada arriva presto», presto indica…','una circostanza di tempo',['oggetto diretto','soggetto'],'Presto precisa il tempo dell’arrivo.'],
 ['Quale passiva corrisponde a «Ada legge il racconto»?','Il racconto è letto da Ada.',['Ada è letta dal racconto.','Il racconto legge Ada.'],'L’oggetto diventa soggetto della passiva.'],
 ['Nella passiva «Il racconto è letto da Ada», il racconto è…','soggetto',['oggetto diretto','complemento di termine'],'Concorda con è letto.'],
 ['In «Il racconto è letto da Ada», da Ada indica…','chi compie l’azione',['ciò che viene letto','il tempo'],'Ada legge il racconto.'],
 ['In «Ada dorme sonni tranquilli», sonni tranquilli è…','oggetto interno',['soggetto','luogo'],'Sonni è legato al significato di dormire.'],
 ['Quale frase contiene un oggetto diretto?','Ada osserva la mostra.',['Ada parla della mostra.','Ada arriva alla mostra.'],'La mostra è collegata direttamente a osserva.'],
 ['In «Ada parla della mostra», della mostra è…','un complemento con preposizione',['oggetto diretto','soggetto'],'Della introduce il gruppo.'],
 ['Quale frase presenta leggere con oggetto espresso?','Lia legge la lettera.',['Lia legge spesso.','Lia legge in silenzio.'],'La lettera è oggetto diretto.'],
 ['In «Il progetto è cambiato», quale parola è il soggetto?','il progetto',['cambiato','è'],'Il progetto è ciò che cambia.'],
 ['Quale frase è al passivo?','Il disegno è osservato da Lia.',['Lia osserva il disegno.','Lia parla del disegno.'],'Il soggetto riceve l’azione di osservare.'],
 ['In «Lia osserva il disegno», chi compie l’azione?','Lia',['il disegno','nessuno'],'Lia è il soggetto.'],
 ['La prova del passivo va usata…','quando la trasformazione è possibile e naturale',['sempre, anche se la frase è innaturale','solo per individuare gli articoli'],'Non tutte le trasformazioni risultano naturali.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...transQuiz.map(([prompt,answer,wrong,feedback],i)=>({...transMeta,id:`ver-transitivita-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'transitivita-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva la costruzione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Punteggiatura: i precedenti ID restano disponibili per le bozze.
const puntMeta={area:'parole',topicGroup:'Punteggiatura',topic:'Punteggiatura',level:2,pei:false,assessmentOnly:true};
const puntTexts=[
 ['Un messaggio','Ada scrive: «La mostra apre domani?». Lia risponde: «Sì, alle nove».',[
 ['La prima frase riportata è domanda diretta o indiretta?','diretta','Le parole della domanda sono riportate.'],['Quale segno compare alla fine della domanda?',['interrogativo','punto interrogativo','?'],'La domanda termina con un punto interrogativo.'],['Chi risponde?','Lia','È Lia a rispondere.'],['Quale segno introduce le parole riportate dopo scrive?',['due punti',':'],'I due punti introducono la citazione.']]],
 ['Un inciso','Ada, dopo la pausa, riprende il lavoro.',[
 ['Quante virgole delimitano l’inciso?',['due','2'],'Le virgole sono due.'],['Scrivi il nome della persona che riprende.','Ada','Ada è il soggetto.'],['Scrivi il verbo della frase.','riprende','Riprende è il predicato.'],['La virgola qui delimita un inciso o conclude una domanda?','inciso','Le virgole isolano dopo la pausa.']]],
 ['Domande e racconti','Un ragazzo domanda se la biblioteca è aperta. Poi pone la domanda direttamente.',[
 ['La prima domanda riferita è diretta o indiretta?','indiretta','Dipende dal verbo domanda.'],['Completa con il segno finale di una domanda diretta: La biblioteca è aperta___',['?'],'La domanda diretta richiede il punto interrogativo.'],['Scrivi il nome del luogo di cui si parla.',['biblioteca','la biblioteca'],'Il luogo è la biblioteca.'],['Il primo enunciato è dichiarativo o esclamativo?','dichiarativo','Riferisce una domanda in forma indiretta.']]],
 ['Un elenco','Per il progetto servono tre materiali: carta, colla e cartone.',[
 ['Quale segno introduce l’elenco annunciato?',['due punti',':'],'I due punti introducono l’elenco.'],['Scrivi il secondo materiale.','colla','Colla è il secondo elemento.'],['Quanti materiali sono nominati?',['tre','3'],'Sono carta, colla e cartone.'],['Quale segno separa carta da colla?',['virgola',','],'Una virgola separa i primi due elementi.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...puntTexts.map(([title,prompt,rows],i)=>({...puntMeta,id:`ver-punteggiatura-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'punteggiatura-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const puntQuiz=[
 ['Quale frase racchiude l’inciso tra due virgole?','Lia, dopo la pausa, riprende.',['Lia, dopo la pausa riprende,','Lia dopo, la pausa riprende.'],'Le virgole delimitano dopo la pausa.'],
 ['Quale frase segue la punteggiatura consueta senza inciso?','La classe prepara la mostra.',['La classe, prepara la mostra.','La classe prepara, la mostra.'],'Di norma una sola virgola non separa soggetto e predicato.'],
 ['Quale frase introduce un elenco annunciato?','Servono tre cose: carta, colla e cartone.',['Servono tre cose? carta, colla e cartone.','Servono tre cose! carta, colla e cartone.'],'I due punti introducono l’elenco.'],
 ['Quale frase contiene una domanda diretta?','«Hai finito?», chiede Lia.',['Lia chiede se hai finito.','Lia sa che hai finito.'],'La domanda è riportata direttamente.'],
 ['Quale frase contiene una domanda indiretta?','Ada chiede se la mostra è aperta.',['Ada chiede: «La mostra è aperta?»','La mostra è aperta?'],'La domanda dipende da chiede.'],
 ['In «Ada, che ama leggere, sorride», le virgole…','delimitano un inciso',['introducono un elenco','concludono la frase'],'Che ama leggere è una precisazione.'],
 ['In «Lia apre la finestra; Ada accende la luce», il punto e virgola…','separa proposizioni collegate',['introduce una domanda','sostituisce un apostrofo'],'Separa due proposizioni legate dal contesto.'],
 ['Quale segno conclude una domanda diretta?','il punto interrogativo',['la virgola','i due punti'],'Il punto interrogativo segnala la domanda.'],
 ['Quale segno può introdurre una spiegazione?','i due punti',['l’apostrofo','l’accento'],'I due punti possono introdurre una spiegazione.'],
 ['Quale frase presenta un elenco separato chiaramente?','Porta carta, colla e cartone.',['Porta carta colla e, cartone.','Porta, carta colla e cartone.'],'La virgola separa i primi elementi.'],
 ['Quale frase racchiude una precisazione tra due virgole?','Ada, la mia amica, arriva.',['Ada, la mia amica arriva,','Ada la mia, amica arriva.'],'La mia amica è una precisazione.'],
 ['In «Non so se arriverà», la domanda è…','indiretta',['diretta','un ordine'],'La domanda dipende da non so.'],
 ['In «Arriverà?», la domanda è…','diretta',['indiretta','una spiegazione'],'La domanda è posta direttamente.'],
 ['A cosa servono qui le virgolette in «Lia dice: “Arrivo”»?','a delimitare parole riportate',['a formare un plurale','a indicare un accento'],'Le virgolette delimitano la citazione.'],
 ['Quale scelta separa due enunciati?','Ada legge. Lia scrive.',['Ada legge Lia, scrive.','Ada, legge Lia scrive.'],'Il punto distingue due enunciati.'],
 ['In «Che sorpresa!», il punto esclamativo può indicare…','un’emozione',['un elenco','una parola troncata'],'Il segno evidenzia la sorpresa.'],
 ['Quale frase contiene una citazione diretta?','Ada dice: «Arrivo».',['Ada dice che arriva.','Ada arriva domani.'],'La citazione riporta le parole di Ada.'],
 ['Quale frase non separa con una sola virgola soggetto e predicato?','Il gruppo prepara il progetto.',['Il gruppo, prepara il progetto.','Il, gruppo prepara il progetto.'],'Il soggetto è collegato al predicato.'],
 ['Quale frase usa due virgole per l’inciso?','Lia, dopo la lezione, esce.',['Lia, dopo la lezione esce,','Lia dopo, la lezione esce.'],'Le virgole racchiudono dopo la lezione.'],
 ['In un testo, la punteggiatura aiuta soprattutto a…','chiarire le relazioni tra le parti',['cambiare il genere dei nomi','coniugare automaticamente i verbi'],'I segni organizzano il testo e guidano la lettura.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...puntQuiz.map(([prompt,answer,wrong,feedback],i)=>({...puntMeta,id:`ver-punteggiatura-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'punteggiatura-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Leggi e scegli',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica con identificativi distinti, quelli precedenti restano per le bozze.
const attrMeta={area:'frase',topicGroup:'Attributo e apposizione',topic:'Attributo e apposizione',level:2,pei:false,assessmentOnly:true};
const attrTexts=[
 ['Un libro','Ada legge un libro interessante.',[
 ['Scrivi l’aggettivo che accompagna libro.','interessante','Interessante è attributo di libro.'],['Scrivi il nome accompagnato dall’aggettivo.','libro','Interessante precisa libro.'],['Scrivi il soggetto della frase.','Ada','Ada legge.'],['La parola interessante è attributo o apposizione?','attributo','È un aggettivo che accompagna un nome.']]],
 ['Una persona','Lia, la docente, spiega il progetto.',[
 ['Scrivi il nome che precisa Lia.','docente','Docente è apposizione di Lia.'],['La parola docente è attributo o apposizione?','apposizione','Docente è un nome riferito a Lia.'],['Scrivi il verbo della frase.','spiega','Spiega è il predicato verbale.'],['Scrivi il nome precisato da docente.','Lia','Docente precisa Lia.']]],
 ['Un confronto','Lina osserva una sala luminosa. Poco dopo la sala è vuota.',[
 ['Scrivi l’aggettivo che accompagna sala nella prima frase.','luminosa','Luminosa è attributo di sala.'],['Nella seconda frase, vuota è parte del predicato o apposizione?','predicato','È vuota è predicato nominale.'],['Scrivi il nome della persona che osserva.','Lina','Lina osserva la sala.'],['Nella prima frase, luminosa è attributo o apposizione?','attributo','Luminosa accompagna il nome sala.']]],
 ['Ruolo e qualità','Ada è una guida esperta. Lia, la docente, parla con Ada.',[
 ['Scrivi il nome accompagnato da esperta.','guida','Esperta è attributo di guida.'],['Nella prima frase, esperta è attributo o apposizione?','attributo','Esperta accompagna il nome guida.'],['Scrivi il nome precisato da docente.','Lia','Docente è apposizione di Lia.'],['Docente è un nome o un verbo?','nome','Docente è un nome.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...attrTexts.map(([title,prompt,rows],i)=>({...attrMeta,id:`ver-attributo-apposizione-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'attributo-apposizione-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const attrQuiz=[
 ['In «Marta apre una scatola rossa», rossa è…','attributo di scatola',['apposizione di Marta','predicato verbale'],'Rossa accompagna scatola.'],
 ['In «La scatola è rossa», rossa è…','parte nominale del predicato',['attributo di scatola','apposizione di scatola'],'Si collega al soggetto attraverso è.'],
 ['In «Marta, la bibliotecaria, saluta», bibliotecaria è…','apposizione di Marta',['attributo di Marta','predicato verbale'],'Bibliotecaria è un nome che precisa Marta.'],
 ['In «La bibliotecaria Marta saluta», bibliotecaria precisa…','Marta',['saluta','la'],'Bibliotecaria è apposizione di Marta.'],
 ['In «Lia è una lettrice attenta», attenta è…','attributo di lettrice',['apposizione di Lia','predicato verbale'],'Attenta accompagna il nome lettrice.'],
 ['In «Trovo utile la mappa», utile è…','predicativo dell’oggetto',['attributo direttamente accanto a mappa','apposizione di mappa'],'Utile si riferisce a mappa tramite trovo.'],
 ['In «Il quaderno nuovo è qui», nuovo accompagna…','quaderno',['è','qui'],'Nuovo precisa quaderno.'],
 ['In «La docente Ada spiega», Ada è…','il nome precisato da docente',['un aggettivo','il verbo'],'Docente è apposizione di Ada.'],
 ['In «Il progetto è complesso», complesso forma con è…','il predicato nominale',['un’apposizione','un oggetto diretto'],'È complesso è predicato nominale.'],
 ['Quale frase contiene un attributo?','Il progetto complesso procede.',['Il progetto procede.','Il progetto è complesso.'],'Complesso accompagna direttamente progetto.'],
 ['Quale frase contiene un’apposizione di Lia?','Lia, la docente, spiega.',['Lia spiega bene.','Lia è gentile.'],'Docente è un nome riferito a Lia.'],
 ['In «Tre quaderni sono pronti», tre è…','attributo di quaderni',['apposizione','predicato verbale'],'Tre accompagna il nome quaderni.'],
 ['In «Questa cartella è pesante», questa è…','attributo di cartella',['apposizione','predicato nominale'],'Questa accompagna cartella.'],
 ['In «Lia parla con Ada, la docente», docente è…','apposizione di Ada',['attributo di parla','soggetto'],'Docente precisa Ada.'],
 ['In «La docente esperta Ada parla», esperta è…','attributo di docente',['apposizione di Ada','verbo'],'Esperta accompagna docente.'],
 ['Quale parola è un nome che può svolgere funzione di apposizione?','docente',['esperta','arriva'],'Docente è un nome.'],
 ['Quale parola è un aggettivo che può svolgere funzione di attributo?','esperta',['cattedra','arriva'],'Esperta è un aggettivo.'],
 ['In «Ada sceglie una borsa nuova», nuova precisa…','borsa',['Ada','sceglie'],'Nuova accompagna borsa.'],
 ['In «La sala luminosa è aperta», luminosa è…','attributo di sala',['parte nominale del predicato','apposizione'],'Luminosa accompagna direttamente sala.'],
 ['In «La sala è luminosa», luminosa è…','parte nominale del predicato',['attributo direttamente legato a sala','apposizione'],'È luminosa è predicato nominale.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push({...attrMeta,id:'ver-attributo-apposizione-v2-quiz-17',assessmentSet:'attributo-apposizione-v2-legacy',assessmentOrder:17,kind:'choice',minutes:1.5,title:'Trova il legame',prompt:'Quale parola è un aggettivo che può svolgere funzione di attributo?',options:['esperta','docente','arriva'],answer:0,solution:'esperta',feedback:'Esperta è un aggettivo.'});
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...attrQuiz.map(([prompt,answer,wrong,feedback],i)=>({...attrMeta,id:i===16?'ver-attributo-apposizione-v2-quiz-17-corretto':`ver-attributo-apposizione-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'attributo-apposizione-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova il legame',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Oggetto; gli identificativi precedenti restano per le bozze.
const objMeta={area:'frase',topicGroup:'Oggetto',topic:'Oggetto',level:2,pei:false,assessmentOnly:true};
const objTexts=[
 ['Un racconto','Lia legge un racconto breve. Ada ascolta Lia.',[
 ['Scrivi il nucleo dell’oggetto della prima frase.','racconto','Racconto è il nucleo del gruppo oggetto.'],['Scrivi l’aggettivo che accompagna racconto.','breve','Breve è attributo di racconto.'],['Scrivi il soggetto della seconda frase.','Ada','Ada ascolta.'],['Scrivi l’oggetto della seconda frase.','Lia','Lia è la persona ascoltata.']]],
 ['Due pronomi','Ada saluta Lia e le parla. Poi apre la porta e la chiude.',[
 ['Il pronome le indica termine o oggetto?','termine','Le significa a Lia.'],['Il pronome la indica termine o oggetto?','oggetto','La riprende la porta come oggetto di chiude.'],['Scrivi il nome della persona a cui Ada parla.','Lia','Le significa a Lia.'],['Scrivi il nome della cosa che Ada chiude.',['porta','la porta'],'La riprende la porta.']]],
 ['Quantità e relazione','Ada compra della carta. Il colore della carta è chiaro.',[
 ['Nella prima frase, della carta è oggetto o specificazione?','oggetto','Indica una quantità non precisata acquistata.'],['Nella seconda frase, della carta è oggetto o specificazione?','specificazione','Precisa il nome colore.'],['Scrivi il verbo che indica l’acquisto.','compra','Comprare regge qui della carta.'],['Scrivi il nome precisato da della carta nella seconda frase.','colore','Della carta precisa colore.']]],
 ['Dall’attiva alla passiva','Lia prepara la relazione.',[
 ['Nella frase iniziale, la relazione è soggetto o oggetto?','oggetto','La relazione riceve l’azione.'],['Completa: La relazione ___ preparata da Lia.','è','È forma il passivo con preparata.'],['Nella frase passiva completata, la relazione è soggetto o oggetto?','soggetto','La relazione diventa soggetto.'],['Scrivi il nome della persona che compie l’azione.','Lia','Lia prepara la relazione.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...objTexts.map(([title,prompt,rows],i)=>({...objMeta,id:`ver-oggetto-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'oggetto-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const objQuiz=[
 ['In «Marta apre la scatola», l’oggetto è…','la scatola',['Marta','apre'],'La scatola riceve l’azione.'],
 ['In «Lia scrive ogni giorno», l’oggetto è…','non espresso',['ogni giorno','Lia'],'Non si dice ciò che Lia scrive.'],
 ['In «Ada telefona a Lia», a Lia è…','complemento di termine',['oggetto diretto','soggetto'],'A Lia indica la destinataria.'],
 ['In «Ada osserva Lia», Lia è…','oggetto diretto',['soggetto','complemento di termine'],'Lia è la persona osservata.'],
 ['In «Lia saluta Ada e le parla», le indica…','a lei',['lei come oggetto','da lei'],'Le riprende Ada come destinataria di parla.'],
 ['In «Lia vede Ada e la saluta», la indica…','lei come oggetto',['a lei','da lei'],'La riprende Ada come oggetto di saluta.'],
 ['In «Ho comprato della carta», della carta è…','oggetto con articolo partitivo',['specificazione di ho','soggetto'],'Della indica una quantità non precisata.'],
 ['In «Il colore della carta è chiaro», della carta è…','specificazione',['oggetto di è','termine'],'Il gruppo precisa colore.'],
 ['In «Ada legge un racconto breve», il nucleo dell’oggetto è…','racconto',['breve','Ada'],'Racconto è il nome centrale del gruppo oggetto.'],
 ['In «Ada legge un racconto breve», breve è…','attributo di racconto',['soggetto','predicato'],'Breve accompagna racconto.'],
 ['Quale frase contiene un oggetto espresso?','Lia legge una lettera.',['Lia legge spesso.','Lia arriva presto.'],'Una lettera è oggetto di legge.'],
 ['Quale frase non indica ciò che viene letto?','Lia legge spesso.',['Lia legge la lettera.','Lia legge il libro.'],'L’oggetto non è espresso.'],
 ['Quale passiva corrisponde a «Ada apre la porta»?','La porta è aperta da Ada.',['Ada è aperta dalla porta.','La porta apre Ada.'],'L’oggetto diventa soggetto della passiva.'],
 ['In «La porta è aperta da Ada», la porta è…','soggetto',['oggetto diretto','termine'],'La porta concorda con è aperta.'],
 ['In «La porta è aperta da Ada», da Ada indica…','chi compie l’azione',['ciò che viene aperto','il momento'],'Ada compie l’azione.'],
 ['In «Il libro che leggo è interessante», che nella relativa è…','oggetto di leggo',['soggetto di leggo','termine di leggo'],'Che riprende libro: leggo il libro.'],
 ['In «Il libro che cade è pesante», che nella relativa è…','soggetto di cade',['oggetto di cade','termine di cade'],'È il libro a cadere.'],
 ['Quale gruppo è oggetto di sceglie in «Lia sceglie tre fogli»?','tre fogli',['Lia','sceglie'],'Tre fogli sono ciò che Lia sceglie.'],
 ['In «Ada cerca Luca», chi è l’oggetto?','Luca',['Ada','cerca'],'Luca è la persona cercata.'],
 ['Per trovare un oggetto è utile…','controllare verbo e costruzione',['scegliere sempre il primo nome','ignorare il contesto'],'Il ruolo dipende dalla costruzione.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...objQuiz.map(([prompt,answer,wrong,feedback],i)=>({...objMeta,id:`ver-oggetto-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'oggetto-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova il ruolo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Coordinate, con ID precedenti disponibili per le bozze.
const coordMeta={area:'periodo',topicGroup:'Coordinate',topic:'Coordinate',level:2,pei:false,assessmentOnly:true};
const coordTexts=[
 ['Due azioni','Ada legge e Lia scrive. Marta è stanca, ma continua.',[
 ['Quale congiunzione unisce le azioni di Ada e Lia?','e','E introduce una coordinata copulativa.'],['Quale congiunzione introduce il contrasto?','ma','Ma introduce una coordinata avversativa.'],['Scrivi il verbo dell’azione di Lia.','scrive','Lia scrive.'],['La coordinata introdotta da ma è copulativa o avversativa?','avversativa','Ma esprime contrasto.']]],
 ['Una conclusione','Piove, perciò Ada resta. Lia legge oppure disegna.',[
 ['Quale connettivo introduce la conclusione?','perciò','Perciò introduce una coordinata conclusiva.'],['Quale connettivo presenta un’alternativa?','oppure','Oppure introduce una coordinata disgiuntiva.'],['Scrivi il verbo della conseguenza che riguarda Ada.','resta','Ada resta.'],['La coordinata introdotta da oppure è disgiuntiva o causale?','disgiuntiva','Oppure presenta un’alternativa.']]],
 ['Due collegamenti','Lia apre il libro, legge, prende appunti. Ada legge e scrive e disegna.',[
 ['Il primo periodo collega le proposizioni per asindeto o polisindeto?','asindeto','Non compaiono congiunzioni tra le azioni.'],['Il secondo usa asindeto o polisindeto?','polisindeto','E viene ripetuta.'],['Scrivi la congiunzione ripetuta nel secondo periodo.','e','La congiunzione ripetuta è e.'],['Scrivi il nome della persona che apre il libro.','Lia','È Lia ad aprire il libro.']]],
 ['Un rapporto di dipendenza','Ada sa che Lia legge e che Marta scrive.',[
 ['Scrivi il verbo della reggente.','sa','Sa introduce le due subordinate.'],['Le subordinate sono coordinate o una dipende dall’altra?','coordinate','Le due subordinate dipendono entrambe da sa.'],['Scrivi il nome della persona che legge.','Lia','Lia legge.'],['Scrivi il nome della persona che scrive.','Marta','Marta scrive.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...coordTexts.map(([title,prompt,rows],i)=>({...coordMeta,id:`ver-coordinate-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'coordinate-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const coordQuiz=[
 ['In «Ada legge e Lia scrive», e Lia scrive è…','coordinata copulativa',['subordinata causale','complemento senza verbo'],'E collega due proposizioni sullo stesso piano.'],
 ['In «Ada è stanca, ma continua», ma continua è…','coordinata avversativa',['subordinata finale','complemento senza verbo'],'Ma introduce un contrasto.'],
 ['In «Ada legge oppure Lia scrive», oppure introduce…','un’alternativa',['una causa','uno scopo'],'Oppure collega alternative.'],
 ['In «Piove, perciò resto», perciò resto è…','coordinata conclusiva',['subordinata consecutiva','subordinata relativa'],'Perciò collega due proposizioni sullo stesso piano.'],
 ['In «So che Ada legge e che Lia scrive», le due subordinate sono…','coordinate fra loro',['una necessariamente subordinata all’altra','prive di verbo'],'Entrambe dipendono da so.'],
 ['In «Ada legge, scrive, disegna», il collegamento è…','per asindeto',['per polisindeto','una sola proposizione'],'Le proposizioni sono accostate senza congiunzioni.'],
 ['In «Ada legge e scrive e disegna», il collegamento è…','per polisindeto',['per asindeto','una sola proposizione'],'La congiunzione e è ripetuta.'],
 ['In «Piove così forte che resto», che resto è…','subordinata consecutiva',['coordinata conclusiva','complemento senza verbo'],'Che resto dipende dalla costruzione così forte.'],
 ['Quale frase contiene una coordinata conclusiva?','È tardi, quindi parto.',['Parto perché è tardi.','Parto quando è tardi.'],'Quindi introduce una conclusione.'],
 ['Quale frase contiene una coordinata avversativa?','È tardi, ma continuo.',['Continuo perché è tardi.','Continuo quando è tardi.'],'Ma introduce contrasto.'],
 ['In «Ada prende carta e colla», e collega…','due nomi',['due proposizioni con verbi distinti','una subordinata finale'],'Carta e colla sono due nomi.'],
 ['In «Ada apre il libro e legge», quanti predicati ci sono?','due',['uno','nessuno'],'Apre e legge sono due predicati.'],
 ['In «Non solo legge, ma scrive anche», il collegamento è…','correlativo',['per asindeto','una subordinata temporale'],'Non solo e ma anche si richiamano.'],
 ['In «Ora legge, ora scrive», ora… ora esprime…','alternanza',['una causa','uno scopo'],'Le due azioni sono distribuite in alternanza.'],
 ['In «Il percorso è chiuso: infatti manca un ponte», infatti introduce…','una spiegazione',['un’alternativa','un ordine'],'La seconda proposizione spiega la prima.'],
 ['In «Leggo oppure esco», oppure introduce…','coordinata disgiuntiva',['coordinata avversativa','subordinata causale'],'Oppure presenta un’alternativa.'],
 ['In «Leggo e prendo appunti», e prendo appunti è…','coordinata copulativa',['coordinata conclusiva','subordinata finale'],'E aggiunge un’azione.'],
 ['Quale frase usa il polisindeto?','Ada legge e scrive e disegna.',['Ada legge, scrive, disegna.','Ada legge perché studia.'],'E è ripetuta.'],
 ['Quale frase usa l’asindeto?','Ada legge, scrive, disegna.',['Ada legge e scrive e disegna.','Ada legge perché studia.'],'Le proposizioni sono accostate senza congiunzioni.'],
 ['Per analizzare una coordinata conviene…','individuare i predicati e il rapporto',['contare solo le lettere','cercare sempre una domanda diretta'],'I predicati individuano le proposizioni da collegare.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...coordQuiz.map(([prompt,answer,wrong,feedback],i)=>({...coordMeta,id:`ver-coordinate-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'coordinate-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova il collegamento',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Principale e proposizioni; gli ID precedenti restano per le bozze.
const princMeta={area:'periodo',topicGroup:'Principale e proposizioni',topic:'Principale e proposizioni',level:2,pei:false,assessmentOnly:true};
const princTexts=[
 ['Due momenti','Quando Ada è arrivata, Lia ha salutato. Poi Ada ha letto un racconto.',[
 ['Scrivi il predicato completo della principale del primo periodo.','ha salutato','Lia ha salutato non dipende da un’altra proposizione.'],['Scrivi la congiunzione della subordinata iniziale.','quando','Quando introduce la temporale.'],['Quanti predicati contiene il secondo periodo?',['uno','1'],'Ha letto è un solo predicato composto.'],['Scrivi il participio del predicato composto.','letto','Letto fa parte di ha letto.']]],
 ['Un messaggio','Il libro, che Ada legge, è breve. Lia pensa che il racconto sia interessante.',[
 ['Scrivi il soggetto della principale nel primo periodo.',['il libro','libro'],'Il libro è il soggetto di è breve.'],['Scrivi l’aggettivo della parte nominale nel primo periodo.','breve','È breve è predicato nominale.'],['Scrivi il verbo della principale nel secondo periodo.','pensa','Lia pensa è la principale.'],['La subordinata inserita nel primo periodo è relativa o finale?','relativa','Che Ada legge precisa libro.']]],
 ['Ordine e ruoli','Se piove, Ada resta. Lia parte quando arriva il bus.',[
 ['Scrivi il verbo della principale nel primo periodo.','resta','Ada resta è la principale.'],['Scrivi la parola che introduce la condizione.','se','Se introduce la condizionale.'],['Scrivi il verbo della principale nel secondo periodo.','parte','Lia parte è la principale.'],['Scrivi il verbo della subordinata nel secondo periodo.','arriva','Quando arriva il bus è la temporale.']]],
 ['Domande e fatti','Ada chiede dove sia Lia. Lia legge e Marta scrive.',[
 ['Scrivi il verbo della principale nel primo periodo.','chiede','Ada chiede è la principale.'],['La domanda dipendente nel primo periodo è diretta o indiretta?','indiretta','Dove sia Lia dipende da chiede.'],['Quante proposizioni hanno un predicato nel secondo periodo?',['due','2'],'Legge e scrive sono due predicati.'],['Scrivi la congiunzione che collega le due proposizioni.','e','E introduce una coordinata.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...princTexts.map(([title,prompt,rows],i)=>({...princMeta,id:`ver-principale-proposizioni-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'principale-proposizioni-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const princQuiz=[
 ['In «Lia ha scritto», quante proposizioni ci sono?','una',['due','tre'],'Ha scritto è un solo predicato composto.'],
 ['In «Lia è tranquilla», è tranquilla è…','un predicato nominale',['due proposizioni','una subordinata'],'È tranquilla forma un unico predicato nominale.'],
 ['In «Quando Marta entra, Sara sorride», la principale è…','Sara sorride',['Quando Marta entra','Marta entra'],'Quando Marta entra dipende da Sara sorride.'],
 ['In «Sara sorride quando Marta entra», la principale è…','Sara sorride',['quando Marta entra','Marta entra'],'La principale non dipende dall’ordine.'],
 ['In «La lettera, che Sara legge, è breve», la principale è…','La lettera è breve',['che Sara legge','Sara legge'],'La relativa è inserita nella principale.'],
 ['In «Credo che Lia parta», credo è…','principale',['subordinata temporale','complemento oggetto'],'Credo è principale anche se il contenuto è espresso dalla subordinata.'],
 ['In «Lia legge e Ada scrive», quanti predicati ci sono?','due',['uno','tre'],'Legge e scrive sono due predicati.'],
 ['In «Se piove, resto», la subordinata è…','Se piove',['resto','l’intero periodo senza distinzioni'],'Se piove pone una condizione.'],
 ['In «Ada sa che Lia legge», la principale è…','Ada sa',['che Lia legge','Lia legge'],'La subordinata completa sa.'],
 ['In «Ada è partita e Lia è rimasta», quanti predicati ci sono?','due',['quattro','uno'],'È partita ed è rimasta sono due predicati composti.'],
 ['In «Dopo che Ada arriva, Lia parte», quale fatto è nella principale?','Lia parte.',['Ada arriva.','Non c’è una principale.'],'La temporale dipende da Lia parte.'],
 ['Quale frase pone una domanda diretta?','Ada arriva?',['Non so se Ada arriva.','Ada arriva.'],'Il punto interrogativo segnala la domanda autonoma.'],
 ['In «Non so dove sia Ada», dove sia Ada è…','interrogativa indiretta',['principale autonoma','coordinata conclusiva'],'La domanda dipende da non so.'],
 ['Quale gruppo forma un solo predicato composto?','ha letto',['ha / letto come due predicati','Ada / Lia'],'L’ausiliare e il participio formano un predicato.'],
 ['In «Il foglio è bianco», è bianco è…','predicato nominale',['due proposizioni','subordinata causale'],'Copula e parte nominale formano il predicato.'],
 ['La principale può trovarsi dopo una subordinata?','sì',['no, è sempre prima','solo senza verbo'],'L’ordine non determina la dipendenza.'],
 ['Una proposizione reggente può essere subordinata?','sì',['no, è sempre principale','solo se manca il predicato'],'Una subordinata può reggerne un’altra.'],
 ['In «Ada legge, Lia scrive», quante proposizioni ci sono?','due',['una','nessuna'],'Legge e scrive sono due predicati.'],
 ['In «Ada pensa che Lia legga», che Lia legga…','dipende da Ada pensa',['è necessariamente principale','non contiene verbo'],'La subordinata completa pensa.'],
 ['Per individuare la principale conviene…','controllare i legami di dipendenza',['scegliere sempre la frase più lunga','scegliere sempre la prima frase'],'L’ordine e la lunghezza non bastano.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...princQuiz.map(([prompt,answer,wrong,feedback],i)=>({...princMeta,id:`ver-principale-proposizioni-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'principale-proposizioni-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova la struttura',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica dei gradi, con ID precedenti disponibili per le bozze.
const gradoMeta={area:'periodo',topicGroup:'Subordinate e gradi',topic:'Subordinate e gradi',level:2,pei:false,assessmentOnly:true};
const gradoTexts=[
 ['Due legami','So che Ada pensa di partire.',[
 ['Scrivi il verbo della principale.','so','So è la principale.'],['Scrivi il verbo finito della subordinata di primo grado.','pensa','Che Ada pensa dipende da so.'],['Scrivi l’infinito della subordinata di secondo grado.','partire','Di partire dipende da pensa.'],['Di partire è di primo o secondo grado?',['secondo','secondo grado','di secondo grado'],'Dipende dalla subordinata di primo grado.']]],
 ['Due subordinate','Quando Ada arriva, Lia apre perché è buio.',[
 ['Scrivi il verbo della principale.','apre','Lia apre è la principale.'],['Scrivi la congiunzione della temporale.','quando','Quando introduce la temporale.'],['Scrivi la congiunzione della causale.','perché','Perché introduce la causale.'],['Le due subordinate sono entrambe di primo o secondo grado?',['primo','primo grado','di primo grado'],'Entrambe dipendono dalla principale.']]],
 ['Una catena','So che Ada pensa che Lia speri di partire.',[
 ['Scrivi il verbo della principale.','so','So è la principale.'],['Scrivi il verbo della subordinata di primo grado.','pensa','Che Ada pensa dipende da so.'],['Scrivi il verbo della subordinata di secondo grado.','speri','Che Lia speri dipende da pensa.'],['Di partire è di secondo o terzo grado?',['terzo','terzo grado','di terzo grado'],'Dipende da speri, subordinata di secondo grado.']]],
 ['Coordinate dipendenti','Ada sa che Lia legge e che Marta scrive.',[
 ['Scrivi il verbo della principale.','sa','Ada sa è la principale.'],['Le due subordinate sono coordinate o una dipende dall’altra?','coordinate','Entrambe dipendono da sa.'],['Scrivi il verbo della prima subordinata.','legge','Lia legge.'],['Scrivi il verbo della seconda subordinata.','scrive','Marta scrive.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...gradoTexts.map(([title,prompt,rows],i)=>({...gradoMeta,id:`ver-subordinate-gradi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'subordinate-gradi-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const gradoQuiz=[
 ['In «So che Marta entra», che Marta entra dipende da…','so',['entra','una proposizione assente'],'La subordinata completa il verbo so.'],
 ['In «So che Marta entra», che Marta entra è di…','primo grado',['secondo grado','terzo grado'],'Dipende direttamente dalla principale.'],
 ['In «So che Marta crede di uscire», di uscire dipende da…','che Marta crede',['so direttamente','una proposizione assente'],'Di uscire completa crede.'],
 ['In «So che Marta crede di uscire», di uscire è di…','secondo grado',['primo grado','terzo grado'],'Dipende dalla subordinata di primo grado.'],
 ['In «Quando Marta entra, Sara esce perché è tardi», le due subordinate dipendono da…','Sara esce',['una necessariamente dall’altra','nessuna reggente'],'Entrambe precisano la principale.'],
 ['In «So che Marta disegna e che Sara ascolta», le subordinate sono…','coordinate fra loro',['una necessariamente subordinata all’altra','prive di verbo'],'Entrambe dipendono da so.'],
 ['In «So che Marta crede che Sara speri di uscire», di uscire è di…','terzo grado',['primo grado','secondo grado'],'Dipende da speri, subordinata di secondo grado.'],
 ['In «Penso che Lia sappia che Ada arriverà», che Ada arriverà è di…','secondo grado',['primo grado','terzo grado'],'Dipende da sappia, subordinata di primo grado.'],
 ['In «Quando piove, resto», quando piove è…','subordinata di primo grado',['principale','subordinata di secondo grado'],'Dipende direttamente da resto.'],
 ['In «Resto quando piove», la principale è…','resto',['quando piove','piove'],'La subordinata precisa il momento di resto.'],
 ['In «So che Marta crede di uscire», che Marta crede è…','subordinata e reggente',['solo principale','priva di verbo'],'Dipende da so e regge di uscire.'],
 ['Una subordinata di secondo grado dipende…','da una subordinata di primo grado',['sempre dalla principale','sempre da una coordinata indipendente'],'Il grado misura la profondità del legame.'],
 ['Due subordinate di primo grado possono seguire la stessa principale?','sì',['no, la seconda è sempre di secondo grado','solo senza verbo'],'Possono dipendere entrambe dalla principale.'],
 ['In «Marta disegna e Sara ascolta», e Sara ascolta è…','coordinata alla principale',['subordinata di secondo grado','complemento senza verbo'],'Le due proposizioni sono sullo stesso piano.'],
 ['In «So che Marta disegna e che Sara ascolta», che Sara ascolta è…','coordinata alla subordinata',['principale','complemento senza verbo'],'È coordinata a che Marta disegna.'],
 ['La principale è sempre la prima proposizione scritta?','no',['sì','solo se contiene un verbo'],'La posizione non determina la dipendenza.'],
 ['Una reggente può essere subordinata?','sì',['no','solo se manca il predicato'],'Una subordinata può reggerne un’altra.'],
 ['In «So che Marta vuole disegnare», che Marta vuole disegnare dipende da…','so',['disegnare','una proposizione assente'],'La subordinata completa so.'],
 ['In «Quando arrivo, saluto», quando arrivo indica…','il momento del saluto',['un oggetto senza verbo','una coordinata conclusiva'],'La temporale dipende da saluto.'],
 ['Per assegnare i gradi conviene…','individuare la reggente di ogni subordinata',['contare solo l’ordine delle frasi','scegliere sempre la frase più lunga'],'I gradi dipendono dai legami.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...gradoQuiz.map(([prompt,answer,wrong,feedback],i)=>({...gradoMeta,id:`ver-subordinate-gradi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'subordinate-gradi-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Segui i legami',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Esplicite e implicite, con ID precedenti disponibili per le bozze.
const formMeta={area:'periodo',topicGroup:'Esplicite e implicite',topic:'Esplicite e implicite',level:2,pei:false,assessmentOnly:true};
const formTexts=[
 ['Due forme','Quando Ada arriva, Lia saluta. Dopo aver letto, Ada esce.',[
 ['La subordinata del primo periodo è esplicita o implicita?','esplicita','Arriva è un verbo di modo finito.'],['Scrivi il verbo finito della subordinata iniziale.','arriva','Arriva è indicativo.'],['La subordinata del secondo periodo è esplicita o implicita?','implicita','Aver letto è un infinito passato.'],['Scrivi l’infinito passato senza preposizione.',['aver letto','avere letto'],'Aver letto forma la subordinata implicita.']]],
 ['Un participio','Finita la prova, Ada esce. Sebbene sia stanca, Lia continua.',[
 ['La subordinata iniziale è esplicita o implicita?','implicita','Finita è un participio.'],['Scrivi il soggetto di finita.',['prova','la prova'],'La prova è ciò che finisce.'],['Scrivi il soggetto di esce.','Ada','Ada esce.'],['La subordinata introdotta da sebbene è esplicita o implicita?','esplicita','Sia è un congiuntivo.']]],
 ['Confronta le azioni','Ada spera di partire. Lia spera che Ada arrivi.',[
 ['Scrivi l’infinito della prima subordinata.','partire','Partire è un infinito.'],['La prima subordinata è esplicita o implicita?','implicita','Di partire usa un infinito.'],['Scrivi il verbo della subordinata nel secondo periodo.','arrivi','Arrivi è congiuntivo.'],['La seconda subordinata è esplicita o implicita?','esplicita','Arrivi è un verbo di modo finito.']]],
 ['Un gerundio','Pur essendo stanca, Ada continua. Poiché piove, Lia resta.',[
 ['Scrivi il gerundio nella subordinata iniziale.','essendo','Essendo è gerundio.'],['La prima subordinata è esplicita o implicita?','implicita','Pur essendo contiene un gerundio.'],['Scrivi la congiunzione della seconda subordinata.','poiché','Poiché introduce la causa.'],['La seconda subordinata è esplicita o implicita?','esplicita','Piove è un verbo di modo finito.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...formTexts.map(([title,prompt,rows],i)=>({...formMeta,id:`ver-esplicite-implicite-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'esplicite-implicite-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const formQuiz=[
 ['In «Quando Lia entra, Ada saluta», quando Lia entra è…','esplicita',['implicita','un complemento senza verbo'],'Entra è un verbo di modo finito.'],
 ['In «Dopo aver scritto, Lia parte», dopo aver scritto è…','implicita',['esplicita','un complemento senza verbo'],'Aver scritto è un infinito passato.'],
 ['In «Pur essendo stanca, Lia continua», pur essendo stanca è…','implicita',['esplicita','un complemento senza verbo'],'Essendo è un gerundio.'],
 ['In «Finita la lezione, Lia esce», finita la lezione è…','implicita',['esplicita','un complemento senza verbo'],'Finita è un participio.'],
 ['In «Finita la lezione, Lia esce», il soggetto di finita è…','la lezione',['Lia','nessuno'],'La lezione è ciò che finisce.'],
 ['Quale frase conserva il soggetto di «Lia spera di tornare»?','Lia spera che lei stessa tornerà.',['Lia spera che Ada torni.','Ada spera che Lia torni.'],'Lia è la persona che spera e torna.'],
 ['In «Credo che Ada abbia letto», la subordinata è…','esplicita',['implicita','senza verbo'],'Abbia letto è congiuntivo.'],
 ['In «Credo di aver letto», la subordinata è…','implicita',['esplicita','senza verbo'],'Aver letto è infinito passato.'],
 ['In «Non so se partire», se partire è…','interrogativa indiretta implicita',['interrogativa diretta autonoma','causale esplicita'],'Partire è un infinito e la frase esprime un dubbio.'],
 ['In «Non so se partirò», se partirò è…','interrogativa indiretta esplicita',['interrogativa diretta autonoma','causale implicita'],'Partirò è un verbo di modo finito.'],
 ['Quale modo è indefinito?','gerundio',['indicativo','congiuntivo'],'Il gerundio non indica persona e numero come un modo finito.'],
 ['Quale modo è finito?','condizionale',['infinito','participio'],'Il condizionale è un modo finito.'],
 ['In «Dopo aver misurato, Ada taglia», la misurazione avviene…','prima del taglio',['dopo il taglio','necessariamente nello stesso istante'],'Dopo aver misurato indica anteriorità della misurazione.'],
 ['In «Ada vuole partire», vuole partire è normalmente…','un predicato con servile e infinito',['due subordinate distinte','un complemento senza verbo'],'Vuole accompagna partire come servile.'],
 ['In «La scatola rotta è qui», rotta può funzionare come…','aggettivo riferito a scatola',['verbo finito','congiunzione'],'Nel contesto rotta descrive scatola.'],
 ['Quale frase contiene una subordinata con un infinito?','Lia studia per capire.',['Lia studia e capisce.','Lia studia.'],'Per capire contiene un infinito.'],
 ['Quale subordinata contiene un gerundio?','Pur essendo stanca',['Quando è stanca','Se è stanca'],'Essendo è gerundio.'],
 ['Quale subordinata contiene un participio?','Finita la prova',['Quando finisce la prova','Se finisce la prova'],'Finita è participio.'],
 ['Il soggetto di una subordinata implicita coincide sempre con quello della reggente?','no',['sì, senza eccezioni','solo nei tempi semplici'],'Il soggetto va ricostruito dal contesto e può essere diverso.'],
 ['Quando si trasforma una subordinata occorre…','controllare soggetto, tempo e significato',['sostituire sempre che con di','cambiare il soggetto a piacere'],'La forma nuova deve conservare i rapporti rilevanti.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...formQuiz.map(([prompt,answer,wrong,feedback],i)=>({...formMeta,id:`ver-esplicite-implicite-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'esplicite-implicite-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci la forma',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Agente e passivo, con ID precedenti disponibili per le bozze.
const agentMeta={area:'frase',topicGroup:'Agente e passivo',topic:'Agente e passivo',level:2,pei:false,assessmentOnly:true};
const agentTexts=[
 ['Un racconto','Ada legge il racconto. Il racconto è letto da Ada.',[
 ['Nella prima frase, racconto è soggetto o oggetto?','oggetto','Il racconto riceve l’azione nell’attiva.'],['Nella seconda frase, racconto è soggetto o oggetto?','soggetto','Il racconto è soggetto della passiva.'],['Scrivi il nome della persona che compie l’azione.','Ada','Ada legge il racconto.'],['Nella seconda frase, da Ada è agente o causa efficiente?','agente','Ada è una persona che compie l’azione.']]],
 ['Un danno','Il vento rompe il vetro. Il vetro è rotto dal vento.',[
 ['Nella seconda frase, il vetro è soggetto o oggetto?','soggetto','Il vetro è soggetto della passiva.'],['Il gruppo dal vento è agente o causa efficiente?','causa efficiente','Il vento è la forza che produce l’azione.'],['Scrivi il nome della forza che produce il danno.','vento','Il vento rompe il vetro.'],['Scrivi il participio della forma passiva.','rotto','Rotto accompagna è.']]],
 ['Un autore non indicato','Il progetto è stato completato. La mostra viene preparata dalle studentesse.',[
 ['Il primo enunciato è attivo o passivo?','passivo','È stato completato è passivo.'],['Nel primo enunciato chi o che cosa ha completato il progetto è espresso o omesso?','omesso','Non è indicato chi completa il progetto.'],['Nella seconda frase, dalle studentesse è agente o causa efficiente?','agente','Le studentesse compiono l’azione.'],['Scrivi l’ausiliare della forma viene preparata.',['viene','venire'],'Viene accompagna preparata nella forma passiva.']]],
 ['Da nel contesto','Lia esce dalla biblioteca. Il libro è stato scelto da Ada.',[
 ['Il gruppo dalla biblioteca indica provenienza o agente?','provenienza','Indica il luogo da cui Lia esce.'],['Il gruppo da Ada indica provenienza o agente?','agente','Ada è la persona che ha scelto il libro.'],['Scrivi il nome della persona che esce.','Lia','Lia esce dalla biblioteca.'],['Scrivi il soggetto della seconda frase.',['libro','il libro'],'Il libro è soggetto della passiva.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...agentTexts.map(([title,prompt,rows],i)=>({...agentMeta,id:`ver-agente-causa-efficiente-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'agente-causa-efficiente-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const agentQuiz=[
 ['In «La lettera è scritta da Lia», da Lia è…','complemento d’agente',['moto da luogo','complemento oggetto'],'Lia compie l’azione nella frase passiva.'],
 ['In «Il ponte è danneggiato dalla piena», dalla piena è…','causa efficiente',['complemento d’agente','moto da luogo'],'La piena è la forza che produce l’azione.'],
 ['In «Lia esce dalla scuola», dalla scuola è…','moto da luogo',['complemento d’agente','causa efficiente'],'Il gruppo indica la provenienza.'],
 ['In «La lettera è scritta da Lia», la lettera è…','soggetto della passiva',['oggetto diretto della passiva','complemento d’agente'],'La lettera concorda con è scritta e riceve l’azione.'],
 ['Quale passiva corrisponde a «Lia scrive la lettera»?','La lettera è scritta da Lia.',['Lia è scritta dalla lettera.','La lettera scrive Lia.'],'L’oggetto dell’attiva diventa soggetto della passiva.'],
 ['Quale frase è passiva anche se l’agente è omesso?','La lettera è stata scritta.',['Lia ha scritto la lettera.','Lia scrive la lettera.'],'È stata scritta è una forma passiva.'],
 ['In «Si preparano lettere», lettere è…','soggetto plurale',['complemento d’agente','complemento di termine'],'Lettere concorda con preparano nella costruzione passiva.'],
 ['In «La lettera viene scritta da Lia», da Lia è…','complemento d’agente',['causa efficiente','moto da luogo'],'Lia compie l’azione.'],
 ['In «Il muro è bagnato dalla pioggia», dalla pioggia è…','causa efficiente',['agente persona','moto da luogo'],'La pioggia produce l’effetto sul muro.'],
 ['In «Ada entra dalla porta», dalla porta indica…','luogo di passaggio',['agente della passiva','causa efficiente'],'La frase indica da dove Ada entra.'],
 ['Quale frase è attiva?','Ada prepara il progetto.',['Il progetto è preparato da Ada.','Il progetto viene preparato da Ada.'],'Ada è soggetto che compie l’azione.'],
 ['Quale frase è passiva?','Il progetto è preparato da Ada.',['Ada prepara il progetto.','Ada prepara.'],'Il progetto è il soggetto della passiva.'],
 ['In «Il progetto è stato preparato da Ada», il tempo è…','passato prossimo',['presente','futuro semplice'],'È stato preparato indica il passato prossimo passivo.'],
 ['Quale passiva conserva il passato prossimo di «Ada ha preparato il progetto»?','Il progetto è stato preparato da Ada.',['Il progetto è preparato da Ada.','Il progetto sarà preparato da Ada.'],'È stato preparato conserva il passato prossimo.'],
 ['In «Le lettere sono state scritte da Lia», scritte concorda con…','le lettere',['Lia','da'],'Scritte è femminile plurale come il soggetto.'],
 ['Quale passiva ha un agente espresso?','Il libro è letto da Ada.',['Il libro è letto.','Il libro è stato letto.'],'Da Ada indica chi compie l’azione.'],
 ['Quale passiva non indica chi compie l’azione?','Il progetto è stato completato.',['Il progetto è completato da Ada.','Ada completa il progetto.'],'L’agente non è espresso.'],
 ['In «La mostra viene preparata dalle studentesse», dalle studentesse è…','agente',['causa efficiente','luogo di provenienza'],'Le studentesse compiono l’azione.'],
 ['In «La finestra è chiusa dal vento», dal vento indica…','causa efficiente',['agente persona','destinazione'],'Il vento produce la chiusura.'],
 ['Per distinguere agente e provenienza conviene…','controllare verbo e contesto',['guardare solo la preposizione da','ignorare la forma passiva'],'La stessa preposizione può introdurre rapporti diversi.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...agentQuiz.map(([prompt,answer,wrong,feedback],i)=>({...agentMeta,id:`ver-agente-causa-efficiente-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'agente-causa-efficiente-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova chi agisce',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Partitivo, con ID precedenti disponibili per le bozze.
const partMeta={area:'frase',topicGroup:'Complemento partitivo',topic:'Complemento partitivo',level:2,pei:false,assessmentOnly:true};
const partTexts=[
 ['Una scelta','Due dei libri sono nuovi. Alcuni dei fogli sono colorati.',[
 ['Quale numero indica la parte scelta nella prima frase?',['due','2'],'Due indica la parte scelta.'],['Scrivi l’insieme di riferimento nella prima frase, con preposizione.','dei libri','Dei libri è il complemento partitivo.'],['Scrivi la parola che indica la parte scelta nella seconda frase.','alcuni','Alcuni seleziona una parte.'],['Scrivi l’insieme di riferimento nella seconda frase, con preposizione.','dei fogli','Dei fogli indica il gruppo di riferimento.']]],
 ['Una forma, due funzioni','Ada compra dei fogli. Tre dei fogli sono bianchi.',[
 ['Nel primo enunciato, dei è articolo o complemento da solo?','articolo','Dei è articolo partitivo.'],['Nel secondo enunciato, dei fogli indica parte o insieme?','insieme','È l’insieme da cui si scelgono tre fogli.'],['Scrivi il numero che indica la parte scelta nel secondo enunciato.',['tre','3'],'Tre indica la parte scelta.'],['Scrivi il nome della persona che compra.','Ada','Ada compra i fogli.']]],
 ['Un confronto','Il più alto dei tre entra. Ada è più alta di Lia.',[
 ['Nel primo enunciato, dei tre indica insieme o singola persona confrontata?','insieme','Dei tre delimita il gruppo del superlativo.'],['Nel secondo enunciato, di Lia è partitivo o termine di paragone?',['termine di paragone','paragone'],'Di Lia introduce l’elemento confrontato.'],['Scrivi il numero del gruppo nel primo enunciato.',['tre','3'],'Il gruppo è formato da tre elementi.'],['Scrivi il nome della persona confrontata con Ada.','Lia','Di Lia è il secondo termine.']]],
 ['Un pronome','Ada ha cinque quaderni e ne sceglie due. Il colore del quaderno è chiaro.',[
 ['Nel primo enunciato, ne richiama i cinque quaderni come parte o insieme?','insieme','Ne indica l’insieme da cui si sceglie.'],['Scrivi il numero di quaderni scelti.',['due','2'],'Ada ne sceglie due.'],['Nel secondo enunciato, del quaderno è specificazione o partitivo?','specificazione','Del quaderno precisa colore.'],['Scrivi il nome precisato da del quaderno.','colore','Del quaderno precisa il nome colore.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...partTexts.map(([title,prompt,rows],i)=>({...partMeta,id:`ver-partitivo-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'partitivo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const partQuiz=[
 ['In «Tre delle penne sono nuove», delle penne indica…','l’insieme da cui sono scelte tre',['la parte scelta','un luogo'],'Delle penne è il gruppo di riferimento.'],
 ['In «Due delle matite sono pronte», due indica…','la parte scelta',['l’insieme completo','un luogo'],'Due indica quanti elementi sono considerati.'],
 ['In «Compro dei quaderni», dei è…','articolo partitivo',['complemento partitivo da solo','preposizione di specificazione'],'Dei indica una quantità non precisata nell’oggetto.'],
 ['In «Il colore del quaderno è chiaro», del quaderno è…','specificazione',['partitivo','termine'],'Del quaderno precisa il nome colore.'],
 ['In «Il più veloce dei tre arriva», dei tre indica…','l’insieme di riferimento del superlativo',['un secondo termine di paragone singolo','un luogo'],'Dei tre delimita il gruppo.'],
 ['In «Lia è più alta di Marta», di Marta è…','secondo termine di paragone',['insieme partitivo','complemento di termine'],'Di Marta introduce l’elemento confrontato.'],
 ['In «Ho quattro quaderni e ne scelgo uno», ne richiama…','l’insieme dei quattro quaderni',['il luogo da cui esco','la persona a cui parlo'],'Ne significa dei quattro quaderni e indica l’insieme.'],
 ['Quale frase contiene un complemento partitivo?','Alcuni dei fogli sono pronti.',['Compro dei fogli.','Il bordo del foglio è chiaro.'],'Dei fogli indica l’insieme da cui è presa una parte.'],
 ['Quale frase contiene un articolo partitivo nell’oggetto?','Compro dei fogli.',['Alcuni dei fogli sono pronti.','Il bordo del foglio è chiaro.'],'Dei accompagna fogli senza indicare un insieme già selezionato.'],
 ['Quale frase contiene una specificazione?','Il colore del foglio è chiaro.',['Alcuni dei fogli sono pronti.','Compro dei fogli.'],'Del foglio precisa colore.'],
 ['In «Uno dei quaderni è nuovo», il verbo è singolare perché…','il nucleo del soggetto è uno',['quaderni è singolare','dei è un verbo'],'Uno è il nucleo del soggetto.'],
 ['In «Chi tra voi risponde?», tra voi indica…','l’insieme delle persone considerate',['un oggetto diretto','una causa'],'Chi seleziona una persona dal gruppo.'],
 ['In «Tre di noi partecipano», di noi è…','partitivo',['termine','moto da luogo'],'Di noi indica l’insieme di riferimento.'],
 ['In «Tre fra loro partecipano», fra loro è…','partitivo',['oggetto diretto','predicato'],'Fra loro indica il gruppo di riferimento.'],
 ['Quale coppia ha lo stesso valore partitivo?','tre fra noi / tre tra noi',['tre fra noi / compro dei fogli','tre tra noi / il colore del foglio'],'Fra e tra sono equivalenti nel contesto.'],
 ['In «La più breve delle lettere è pronta», delle lettere indica…','l’insieme del superlativo',['un unico termine confrontato','un luogo'],'Delle lettere delimita il gruppo.'],
 ['In «Lia parla della mostra», della mostra indica…','argomento',['insieme partitivo','articolo partitivo oggetto'],'La frase indica ciò di cui Lia parla.'],
 ['In «Ho sei matite e ne scelgo tre», quante ne sceglie?','tre',['sei','nessuna'],'Tre indica la quantità scelta.'],
 ['Il complemento partitivo coincide con la parte scelta?','no',['sì, sempre','solo se manca un verbo'],'Il partitivo indica l’insieme da cui si seleziona la parte.'],
 ['Per distinguere partitivo e specificazione conviene…','controllare il rapporto con il nome e il contesto',['guardare solo la forma dei','ignorare la parola che precede'],'La stessa forma può introdurre rapporti diversi.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...partQuiz.map(([prompt,answer,wrong,feedback],i)=>({...partMeta,id:`ver-partitivo-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'partitivo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Parte e insieme',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica dei predicativi, con ID precedenti disponibili per le bozze.
const predMeta={area:'frase',topicGroup:'Predicativi del soggetto e dell’oggetto',topic:'Predicativi del soggetto e dell’oggetto',level:2,pei:false,assessmentOnly:true};
const predTexts=[
 ['Due valutazioni','Lia sembra stanca. Ada considera il libro interessante.',[
 ['Scrivi la qualità attribuita a Lia.','stanca','Stanca si riferisce al soggetto Lia.'],['Stanca è predicativo del soggetto o dell’oggetto?',['soggetto','del soggetto','predicativo del soggetto','complemento predicativo del soggetto'],'Si riferisce al soggetto Lia attraverso sembra.'],['Scrivi la qualità attribuita al libro.','interessante','Interessante si riferisce al libro.'],['Interessante è predicativo del soggetto o dell’oggetto?',['oggetto','dell’oggetto','dell\'oggetto','predicativo dell’oggetto','predicativo dell\'oggetto','complemento predicativo dell’oggetto','complemento predicativo dell\'oggetto'],'Il libro è oggetto di considera.']]],
 ['Un ruolo','La classe elegge Ada rappresentante. Ada è eletta rappresentante.',[
 ['Nella prima frase, Ada è soggetto o oggetto?','oggetto','Ada è oggetto di elegge.'],['Nella seconda frase, Ada è soggetto o oggetto?','soggetto','Ada è soggetto della passiva.'],['Scrivi il ruolo attribuito ad Ada.','rappresentante','Rappresentante è il ruolo attribuito.'],['Nella seconda frase il ruolo è predicativo del soggetto o dell’oggetto?',['soggetto','del soggetto','predicativo del soggetto','complemento predicativo del soggetto'],'Rappresentante si riferisce al soggetto della passiva.']]],
 ['Due aggettivi','Il quaderno nuovo è sul banco. Il quaderno sembra pesante.',[
 ['Scrivi l’aggettivo che accompagna direttamente quaderno nella prima frase.','nuovo','Nuovo è attributo.'],['Nuovo è attributo o predicativo?','attributo','Accompagna direttamente quaderno.'],['Scrivi l’aggettivo collegato attraverso sembra.','pesante','Pesante è collegato a quaderno attraverso sembra.'],['Pesante è predicativo del soggetto o dell’oggetto?',['soggetto','del soggetto','predicativo del soggetto','complemento predicativo del soggetto'],'Si riferisce al soggetto quaderno.']]],
 ['Una persona','Marta, la docente, parla. Marta è una guida esperta.',[
 ['Nella prima frase, docente è apposizione o predicativo?','apposizione','Docente precisa il nome Marta.'],['Scrivi l’aggettivo che accompagna guida.','esperta','Esperta è attributo di guida.'],['Scrivi il nome che esperta accompagna.','guida','Esperta precisa guida.'],['Nella seconda frase, è una guida esperta forma il predicato nominale o un complemento di luogo?',['predicato nominale','predicato'],'La copula è si unisce alla parte nominale.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...predTexts.map(([title,prompt,rows],i)=>({...predMeta,id:`ver-predicativi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'predicativi-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const predQuiz=[
 ['In «Lia sembra tranquilla», tranquilla è…','predicativo del soggetto',['attributo direttamente legato a Lia','apposizione di Lia'],'Tranquilla si riferisce a Lia attraverso sembra.'],
 ['In «Considero Marta affidabile», affidabile è…','predicativo dell’oggetto',['attributo direttamente accanto a Marta','apposizione di Marta'],'Affidabile si riferisce all’oggetto Marta attraverso considero.'],
 ['In «La scatola è pesante», pesante è…','parte nominale del predicato',['predicativo dell’oggetto','apposizione'],'È pesante è predicato nominale.'],
 ['In «La scatola pesante è qui», pesante è…','attributo di scatola',['predicativo dell’oggetto','apposizione'],'Pesante accompagna direttamente scatola.'],
 ['In «La classe elegge Lia rappresentante», rappresentante è…','predicativo dell’oggetto',['apposizione direttamente legata a Lia','complemento di luogo'],'Il ruolo è attribuito all’oggetto Lia attraverso elegge.'],
 ['In «Lia è eletta rappresentante», rappresentante è…','predicativo del soggetto',['predicativo dell’oggetto','apposizione'],'Il ruolo è attribuito al soggetto Lia attraverso il passivo.'],
 ['In «Lia, la rappresentante, parla», rappresentante è…','apposizione di Lia',['predicativo dell’oggetto','predicato verbale'],'Rappresentante è un nome che precisa Lia.'],
 ['In «Il progetto risulta utile», utile riguarda…','il soggetto progetto',['un oggetto espresso','un luogo'],'Utile attribuisce una qualità al soggetto attraverso risulta.'],
 ['In «La classe considera utile il progetto», utile riguarda…','l’oggetto progetto',['il soggetto classe','un luogo'],'Utile attribuisce una qualità all’oggetto attraverso considera.'],
 ['Quale frase contiene un predicativo del soggetto?','Marta sembra soddisfatta.',['Marta è soddisfatta.','La soddisfatta Marta parla.'],'Soddisfatta si collega al soggetto attraverso sembra.'],
 ['Quale frase contiene un predicativo dell’oggetto?','Considero Marta affidabile.',['Marta è affidabile.','Marta affidabile parla.'],'Affidabile si riferisce all’oggetto Marta.'],
 ['Quale frase contiene un’apposizione di Marta?','Marta, la docente, parla.',['Marta sembra attenta.','Marta è attenta.'],'Docente è un nome che precisa Marta.'],
 ['Quale frase contiene un attributo?','Il progetto utile procede.',['Il progetto sembra utile.','Il progetto è utile.'],'Utile accompagna direttamente progetto.'],
 ['In «Il progetto è utile», utile forma con è…','il predicato nominale',['un’apposizione','un oggetto diretto'],'La copula è si unisce alla parte nominale.'],
 ['In «La classe nomina Ada referente», Ada è…','oggetto',['soggetto','predicativo'],'Ada è la persona nominata.'],
 ['Nella frase «La classe nomina Ada referente», referente è…','predicativo dell’oggetto',['soggetto','termine'],'Referente è il ruolo attribuito ad Ada.'],
 ['In «Ada è nominata referente», referente riguarda…','il soggetto Ada',['un oggetto espresso','un luogo'],'Referente è predicativo del soggetto.'],
 ['In «Lia torna soddisfatta», soddisfatta riguarda…','il soggetto Lia',['un oggetto espresso','un luogo'],'Soddisfatta descrive Lia attraverso torna.'],
 ['In «Il progetto utile è pronto», utile è…','attributo di progetto',['predicativo dell’oggetto','apposizione'],'Utile accompagna direttamente progetto.'],
 ['Per distinguere attributo e predicativo conviene…','osservare il legame con il verbo',['contare solo le lettere','ignorare il nome di riferimento'],'Il predicativo attribuisce attraverso il verbo.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...predQuiz.map(([prompt,answer,wrong,feedback],i)=>({...predMeta,id:`ver-predicativi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'predicativi-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova il referente',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Materia e qualità, con ID precedenti disponibili per le bozze.
const matMeta={area:'frase',topicGroup:'Materia e qualità',topic:'Materia e qualità',level:2,pei:false,assessmentOnly:true};
const matTexts=[
 ['Oggetti diversi','Ada osserva una scatola di cartone e una tazza di vetro.',[
 ['Scrivi il materiale della scatola.','cartone','Il cartone è la materia della scatola.'],['Scrivi il materiale della tazza.','vetro','Il vetro è la materia della tazza.'],['Il gruppo di cartone indica materia o qualità morale?','materia','Indica la sostanza della scatola.'],['Scrivi il nome della persona che osserva.','Ada','Ada osserva gli oggetti.']]],
 ['Una persona','Lia incontra una persona di grande pazienza e una ragazza dai capelli ricci.',[
 ['Scrivi il nome della qualità morale della persona.','pazienza','La pazienza è una qualità morale.'],['Scrivi l’aggettivo che descrive i capelli.','ricci','Ricci descrive i capelli.'],['Il gruppo dai capelli ricci indica materia o qualità?','qualità','Descrive una caratteristica fisica.'],['Scrivi il nome della persona che incontra le altre.','Lia','Lia incontra le due persone.']]],
 ['Modo e qualità','Ada parla con pazienza. Lia è una persona di grande pazienza.',[
 ['Nel primo enunciato, con pazienza indica modo o qualità del nome?','modo','Precisa la maniera di parlare.'],['Nel secondo enunciato, di grande pazienza indica modo o qualità?','qualità','Descrive la persona Lia.'],['Scrivi il verbo del primo enunciato.','parla','Parla è il predicato della prima frase.'],['Scrivi il nome precisato da di grande pazienza.','persona','Il gruppo descrive persona.']]],
 ['Materiale e relazione','Il colore della scatola è chiaro. La scatola è di cartone.',[
 ['Nel primo enunciato, della scatola è specificazione o materia?','specificazione','Precisa il nome colore.'],['Nel secondo enunciato, di cartone indica specificazione o materia?','materia','Indica la sostanza della scatola.'],['Scrivi il nome precisato da della scatola.','colore','Della scatola precisa colore.'],['Scrivi il materiale della scatola.','cartone','La scatola è di cartone.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...matTexts.map(([title,prompt,rows],i)=>({...matMeta,id:`ver-materia-qualita-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'materia-qualita-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const matQuiz=[
 ['In «Una scatola di carta è pronta», di carta indica…','materia',['qualità morale','termine'],'Di carta indica la sostanza della scatola.'],
 ['In «Una persona di grande gentilezza ascolta», di grande gentilezza indica…','qualità',['materia','termine'],'Il gruppo descrive una caratteristica della persona.'],
 ['In «Lia parla con calma», con calma indica…','modo',['qualità direttamente riferita a un nome','materia'],'Il gruppo precisa la maniera di parlare.'],
 ['In «Il colore della tazza è chiaro», della tazza è…','specificazione',['materia','modo'],'Il gruppo precisa il nome colore.'],
 ['In «Una persona dagli occhi scuri sorride», dagli occhi scuri indica…','qualità',['materia','moto da luogo'],'Il gruppo descrive una caratteristica della persona.'],
 ['In «Una bottiglia di vetro è qui», di vetro indica…','materia',['qualità morale','termine'],'Il vetro è la sostanza della bottiglia.'],
 ['Quale frase descrive una qualità della persona?','Una persona di notevole umanità aiuta.',['Lia parla con calma.','Una scatola di carta è pronta.'],'Di notevole umanità si collega al nome persona.'],
 ['Quale frase indica il materiale di un oggetto?','Un vaso di porcellana è qui.',['Una persona dagli occhi scuri sorride.','Lia parla con calma.'],'Di porcellana indica la sostanza.'],
 ['In «Una tazza di ceramica è pronta», di ceramica risponde soprattutto a…','di quale materiale è fatta?',['con quale intenzione parla?','a chi è diretta?'],'Ceramica è la sostanza della tazza.'],
 ['In «Una persona di grande coraggio interviene», di grande coraggio descrive…','una caratteristica della persona',['il materiale della persona','un luogo di provenienza'],'Il gruppo esprime una qualità.'],
 ['In «Un vaso di vetro è sul banco», il gruppo di vetro dipende da…','vaso',['è','sul'],'Di vetro precisa il nome vaso.'],
 ['In «Lia lavora con cura», con cura dipende da…','lavora',['Lia come nome qualificato','un nome assente'],'Con cura precisa la maniera di lavorare.'],
 ['Quale frase contiene una qualità fisica?','Una ragazza dai capelli ricci sorride.',['Una tazza di vetro è qui.','Lia parla con calma.'],'Dai capelli ricci descrive la ragazza.'],
 ['In «Una ragazza gentile sorride», gentile è…','attributo',['complemento di materia','predicato verbale'],'Gentile è un aggettivo che accompagna ragazza.'],
 ['In «Il colore della tazza è chiaro», quale nome è precisato?','colore',['tazza','è'],'Della tazza precisa colore.'],
 ['In «Un oggetto di grande eleganza è esposto», di grande eleganza indica…','qualità',['materia','moto da luogo'],'Descrive una caratteristica dell’oggetto.'],
 ['Quale frase usa con per indicare modo?','Ada lavora con cura.',['Ada arriva con una valigia.','Ada scrive con la penna.'],'Con cura indica la maniera.'],
 ['In «Una statua di marmo è esposta», di marmo indica…','materia',['qualità morale','termine'],'Marmo è la sostanza della statua.'],
 ['Quale espressione contiene due gruppi di materia?','Una tazza di vetro e una scatola di carta.',['Una persona di coraggio e una persona gentile.','Lia parla con calma e arriva presto.'],'Vetro e carta sono sostanze.'],
 ['Per distinguere materia e qualità conviene…','controllare se il gruppo indica sostanza o caratteristica',['guardare solo la preposizione di','ignorare il nome precisato'],'La stessa preposizione può introdurre rapporti diversi.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...matQuiz.map(([prompt,answer,wrong,feedback],i)=>({...matMeta,id:`ver-materia-qualita-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'materia-qualita-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova la relazione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Denominazione e argomento, con ID precedenti disponibili per le bozze.
const denomMeta={area:'frase',topicGroup:'Denominazione e argomento',topic:'Denominazione e argomento',level:2,pei:false,assessmentOnly:true};
const denomTexts=[
 ['Un nome','Ada visita la città di Roma. Il mese di maggio è iniziato.',[
 ['Scrivi il nome proprio della città.','Roma','Roma è il nome della città.'],['Scrivi il nome del mese.','maggio','Maggio è il nome del mese.'],['Di Roma indica denominazione o argomento?','denominazione','Di Roma dà il nome alla città.'],['Scrivi il nome comune precisato da di Roma.','città','Di Roma denomina la città.']]],
 ['Tema e luogo','Lia legge un articolo sulla musica. Il libro sul banco è aperto.',[
 ['Qual è il tema dell’articolo?','musica','La musica è l’argomento dell’articolo.'],['Il gruppo sulla musica indica argomento o luogo?','argomento','Indica ciò di cui tratta l’articolo.'],['Il gruppo sul banco indica argomento o luogo?','luogo','Indica dove si trova il libro.'],['Scrivi il nome della persona che legge.','Lia','Lia legge l’articolo.']]],
 ['Due relazioni','La città di Milano è antica. Il quaderno di Ada è aperto.',[
 ['Nel primo enunciato, di Milano è denominazione o appartenenza?','denominazione','Milano è il nome della città.'],['Nel secondo enunciato, di Ada è denominazione o specificazione?','specificazione','Di Ada indica una relazione con la persona.'],['Scrivi il nome comune precisato da di Milano.','città','Di Milano denomina città.'],['Scrivi il nome precisato da di Ada.','quaderno','Di Ada precisa quaderno.']]],
 ['Una lettura','Ada ha scritto una poesia. Lia legge la poesia di Ada e discute della poesia con Marta.',[
 ['Nel contesto, di Ada indica autrice o luogo?',['autrice','autore'],'Ada ha scritto la poesia.'],['Il gruppo della poesia indica qui argomento o denominazione?','argomento','Indica ciò di cui Lia discute.'],['Scrivi il nome della persona che legge.','Lia','Lia legge la poesia.'],['Scrivi il nome della persona con cui Lia discute.','Marta','Lia discute con Marta.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...denomTexts.map(([title,prompt,rows],i)=>({...denomMeta,id:`ver-denominazione-argomento-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'denominazione-argomento-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const denomQuiz=[
 ['In «La città di Napoli è antica», di Napoli indica…','denominazione',['appartenenza a una persona','argomento di un discorso'],'Napoli è il nome della città.'],
 ['In «Il quaderno di Lia è aperto», di Lia indica…','specificazione',['denominazione del quaderno','argomento'],'Di Lia esprime una relazione con la persona.'],
 ['In «Un articolo sulla fotografia è pronto», sulla fotografia indica…','argomento',['luogo','denominazione'],'La fotografia è il tema dell’articolo.'],
 ['In «Un libro sul tavolino è aperto», sul tavolino indica…','luogo',['argomento','denominazione'],'Il gruppo indica dove si trova il libro.'],
 ['In «Il mese di giugno è iniziato», di giugno indica…','denominazione',['autore','argomento'],'Giugno è il nome del mese.'],
 ['Lia ha scritto un racconto. In «Leggo un racconto di Lia», di Lia indica nel contesto…','autore',['denominazione del racconto','luogo'],'Lia è presentata come autrice.'],
 ['Quale frase indica il tema di una discussione?','Discutiamo del viaggio.',['Visitiamo la città di Roma.','Il quaderno di Ada è aperto.'],'Del viaggio indica ciò di cui si discute.'],
 ['Quale frase denomina una città?','Visitiamo la città di Torino.',['Discutiamo del progetto.','Il quaderno di Ada è aperto.'],'Torino è il nome della città.'],
 ['In «Il lago di Garda è ampio», di Garda denomina…','il lago',['la città','il verbo è'],'Garda è il nome del lago.'],
 ['In «Il porto di Genova è trafficato», di Genova esprime normalmente…','una relazione con la città',['il nome del porto identico alla città','un argomento di discussione'],'Il porto non coincide con la città.'],
 ['In «Un articolo sulla musica», sulla musica indica…','il tema',['il luogo fisico','il nome dell’autore'],'Indica ciò di cui tratta l’articolo.'],
 ['In «Un articolo di musica», di musica indica…','argomento',['denominazione dell’articolo','moto da luogo'],'Indica il tema trattato.'],
 ['Quale gruppo usa di per dare un nome?','il mese di marzo',['il libro di Lia','un testo di storia'],'Marzo è il nome del mese.'],
 ['Quale gruppo usa di per indicare il tema?','un saggio di storia',['il mese di giugno','il foglio di Ada'],'La storia è il tema del saggio.'],
 ['Quale gruppo usa di per indicare una relazione con una persona?','il foglio di Ada',['il mese di giugno','un testo di storia'],'Di Ada precisa foglio.'],
 ['In «Il mese di aprile», aprile è…','il nome del mese',['l’autore del mese','il luogo del mese'],'Aprile denomina il mese.'],
 ['In «Parliamo della mostra», della mostra indica…','argomento',['denominazione','moto da luogo'],'Indica ciò di cui si parla.'],
 ['In «Il colore della scatola», della scatola indica…','specificazione',['argomento di parlare','denominazione del colore'],'Precisa il nome colore.'],
 ['Quale frase presenta la preposizione su con valore di luogo?','Il libro è sul banco.',['Leggo un articolo sulla musica.','Discuto della mostra.'],'Sul banco indica dove si trova il libro.'],
 ['Per distinguere denominazione e specificazione conviene…','verificare se il nome proprio denomina lo stesso referente',['guardare solo la preposizione di','ignorare il nome comune'],'Il rapporto fra i nomi chiarisce la funzione.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...denomQuiz.map(([prompt,answer,wrong,feedback],i)=>({...denomMeta,id:`ver-denominazione-argomento-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'denominazione-argomento-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova la relazione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Limitazione e paragone, con ID precedenti disponibili per le bozze.
const lpMeta={area:'frase',topicGroup:'Limitazione e paragone',topic:'Limitazione e paragone',level:2,pei:false,assessmentOnly:true};
const lpTexts=[
 ['Un ambito','Ada è abile nel disegno. Lia è precisa nelle misure.',[
 ['Quale attività delimita l’abilità di Ada?','disegno','Nel disegno indica l’ambito dell’abilità.'],['Il gruppo nel disegno indica limitazione o modo?','limitazione','Delimita il giudizio abile.'],['Quale ambito delimita il giudizio su Lia?','misure','Nelle misure delimita il giudizio precisa.'],['Scrivi l’aggettivo riferito a Lia.','precisa','Precisa è il giudizio riferito a Lia.']]],
 ['Un confronto','Ada è più alta di Lia. Marta è alta quanto Sara.',[
 ['Scrivi il nome del secondo termine nel primo confronto.','Lia','Di Lia è il secondo termine.'],['Il primo confronto esprime maggioranza o uguaglianza?','maggioranza','Più alta esprime maggioranza.'],['Scrivi il nome del secondo termine nel secondo confronto.','Sara','Quanto Sara è il secondo termine.'],['Il secondo confronto esprime maggioranza o uguaglianza?','uguaglianza','Quanto introduce qui l’uguaglianza.']]],
 ['Un insieme','La più alta delle tre entra. Ada è più alta di Lia.',[
 ['Il gruppo delle tre indica insieme partitivo o termine singolo di paragone?',['insieme partitivo','partitivo'],'Delimita il gruppo del superlativo.'],['Il gruppo di Lia indica insieme partitivo o termine di paragone?',['termine di paragone','paragone'],'Introduce il secondo termine del confronto.'],['Scrivi il numero del gruppo nel primo enunciato.',['tre','3'],'Il gruppo comprende tre elementi.'],['Scrivi il nome della persona confrontata con Ada.','Lia','Lia è il secondo termine.']]],
 ['Con e senza verbo','Lia è esperta nella musica. Il progetto è più lungo di quanto pensassi.',[
 ['Il gruppo nella musica è limitazione o modo?','limitazione','Delimita l’ambito dell’esperienza.'],['Di quanto pensassi è complemento senza verbo o subordinata?','subordinata','Pensassi è un verbo finito.'],['Scrivi il verbo della subordinata.','pensassi','Pensassi è congiuntivo imperfetto.'],['Scrivi l’aggettivo della prima frase.','esperta','Esperta è il giudizio delimitato.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...lpTexts.map(([title,prompt,rows],i)=>({...lpMeta,id:`ver-limitazione-paragone-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'limitazione-paragone-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const lpQuiz=[
 ['In «Lia è abile nella musica», nella musica indica…','limitazione',['modo dell’azione','secondo termine di paragone'],'Il gruppo delimita l’ambito dell’abilità.'],
 ['In «Lia canta con cura», con cura indica…','modo',['limitazione','secondo termine di paragone'],'Il gruppo descrive la maniera di cantare.'],
 ['In «Marta è più alta di Sara», di Sara indica…','secondo termine di paragone',['limitazione','insieme partitivo'],'Di Sara è il secondo termine del confronto.'],
 ['In «La più veloce delle tre arriva», delle tre indica…','insieme partitivo',['secondo termine di paragone singolo','limitazione'],'Delle tre delimita il gruppo del superlativo relativo.'],
 ['In «Marta è alta quanto Sara», quanto Sara indica…','paragone di uguaglianza',['limitazione','causa'],'Quanto Sara introduce il secondo termine.'],
 ['In «Il racconto è più lungo di quanto credessi», di quanto credessi è…','subordinata comparativa',['complemento senza verbo','principale'],'Credessi è un verbo finito.'],
 ['In «Lia discute della musica», della musica indica…','argomento',['limitazione di una qualità','secondo termine di paragone'],'Il gruppo indica il tema della discussione.'],
 ['Quale frase limita l’ambito di una qualità?','Sara è esperta nella musica.',['Sara canta con cura.','Sara è più alta di Lia.'],'Nella musica delimita l’ambito dell’esperienza.'],
 ['Quale frase esprime un paragone?','Marta è più alta di Ada.',['Marta è esperta nel disegno.','Marta disegna con cura.'],'Di Ada introduce il secondo termine.'],
 ['In «Lia è meno veloce di Marta», il confronto indica…','minoranza',['maggioranza','uguaglianza'],'Meno veloce esprime minoranza.'],
 ['In «Lia è più veloce di Marta», il confronto indica…','maggioranza',['minoranza','uguaglianza'],'Più veloce esprime maggioranza.'],
 ['In «Lia è veloce come Marta», il confronto indica…','uguaglianza',['minoranza','maggioranza'],'Come introduce il secondo termine di uguaglianza.'],
 ['In «Il foglio è più lungo del quaderno», del quaderno è…','secondo termine di paragone',['limitazione','termine destinatario'],'Il foglio è confrontato con il quaderno.'],
 ['In «Il più lungo dei fogli è bianco», dei fogli è…','partitivo',['secondo termine singolo di paragone','modo'],'Indica l’insieme del superlativo.'],
 ['In «Quanto a precisione, Lia è attenta», quanto a precisione indica…','limitazione',['moto a luogo','causa'],'Delimita l’aspetto del giudizio.'],
 ['In «Lia parla con precisione», con precisione indica…','modo',['limitazione di una qualità','paragone'],'Descrive la maniera di parlare.'],
 ['In «Il progetto è più lungo di quanto prevedessi», prevedessi è…','un verbo finito nella subordinata',['un nome senza verbo','un articolo'],'Prevedessi è congiuntivo imperfetto.'],
 ['Quale espressione contiene un secondo termine senza verbo?','più alto di Lia',['più alto di quanto pensassi','quando Lia arriva'],'Di Lia è un gruppo nominale.'],
 ['Quale frase confronta due qualità della stessa persona?','Ada è più pratica che elegante.',['Ada è più alta di Lia.','Ada è esperta nel disegno.'],'Pratica ed elegante sono due qualità confrontate.'],
 ['Per distinguere limitazione e paragone conviene…','controllare se il gruppo delimita un ambito o introduce un confronto',['guardare solo la preposizione','ignorare il contesto'],'Il rapporto nella frase chiarisce la funzione.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...lpQuiz.map(([prompt,answer,wrong,feedback],i)=>({...lpMeta,id:`ver-limitazione-paragone-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'limitazione-paragone-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Trova la relazione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nuova verifica Complementi di misura, con ID precedenti disponibili per le bozze.
const misMeta={area:'frase',topicGroup:'Complementi di misura',topic:'Complementi di misura',level:2,pei:false,assessmentOnly:true};
const misTexts=[
 ['Lunghezza e peso','Il nastro è lungo due metri. La scatola pesa tre chili.',[
 ['Quale grandezza misurano due metri?','lunghezza','Due metri misura la lunghezza.'],['Quale grandezza misurano tre chili?','peso','Tre chili indica il peso.'],['Scrivi il valore numerico della lunghezza.',['due','2'],'La lunghezza è due metri.'],['Scrivi il valore numerico del peso.',['tre','3'],'Il peso è tre chili.']]],
 ['Valore e vendita','Il quadro è stimato cento euro ed è venduto per ottanta euro.',[
 ['Cento euro indica stima o prezzo effettivo?','stima','È il valore attribuito al quadro.'],['Per ottanta euro indica stima o prezzo?','prezzo','È il prezzo di vendita.'],['Scrivi la somma della stima, in parole.','cento euro','La stima è cento euro.'],['Scrivi la somma della vendita, in parole.','ottanta euro','Il prezzo è ottanta euro.']]],
 ['Distanza ed età','La scuola dista due chilometri dalla biblioteca. Ada ha quindici anni.',[
 ['Quale grandezza indicano due chilometri?','distanza','Due chilometri misura la distanza.'],['Quale grandezza indicano quindici anni?','età','Quindici anni indica l’età di Ada.'],['Scrivi il punto di riferimento della distanza, con preposizione.','dalla biblioteca','Dalla biblioteca indica il riferimento della distanza.'],['Scrivi il nome della persona di cui si indica l’età.','Ada','Ada ha quindici anni.']]],
 ['Confronto e scarto','Il progetto è più lungo del precedente di tre pagine.',[
 ['Scrivi il secondo termine del confronto, con la preposizione.','del precedente','Del precedente è il secondo termine.'],['Di tre pagine indica differenza o età?','differenza','Quantifica lo scarto.'],['Scrivi il valore della differenza, in parole.','tre pagine','Lo scarto è tre pagine.'],['Scrivi l’aggettivo che esprime la qualità confrontata.','lungo','Lungo riguarda la lunghezza.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...misTexts.map(([title,prompt,rows],i)=>({...misMeta,id:`ver-misura-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'misura-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const misQuiz=[
 ['In «Il filo è lungo quattro metri», quattro metri indica…','estensione',['prezzo','età'],'Quattro metri misura la lunghezza.'],
 ['In «Il pacco pesa cinque chili», cinque chili indica…','peso',['prezzo','durata'],'Cinque chili misura il peso.'],
 ['In «La scuola dista tre chilometri dalla biblioteca», tre chilometri indica…','distanza',['età','prezzo'],'Tre chilometri misura la distanza.'],
 ['In «Lia ha sedici anni», sedici anni indica…','età',['prezzo','estensione'],'Sedici anni indica l’età di Lia.'],
 ['In «Il vaso è stimato cinquanta euro», cinquanta euro indica…','stima',['prezzo effettivo di vendita','durata'],'La somma è il valore attribuito al vaso.'],
 ['In «Il vaso è venduto per quaranta euro», per quaranta euro indica…','prezzo',['stima senza vendita','età'],'La somma indica il prezzo di vendita.'],
 ['In «Il racconto è più lungo del precedente di due pagine», di due pagine indica…','misura della differenza',['secondo termine di paragone','età'],'Il gruppo quantifica lo scarto.'],
 ['In «Il progetto è stimato cento euro ed è venduto per ottanta euro», quale somma è la stima?','cento euro',['ottanta euro','entrambe necessariamente'],'Stimato introduce il valore attribuito.'],
 ['Nella frase «Il vaso è stimato sessanta euro ed è venduto per cinquanta euro», quale somma è il prezzo?','cinquanta euro',['sessanta euro','entrambe necessariamente'],'Venduto per introduce il prezzo.'],
 ['In «La scuola dista due chilometri dalla biblioteca», dalla biblioteca indica…','il riferimento della distanza',['la quantità della distanza','il prezzo'],'Dalla biblioteca indica da quale punto si misura.'],
 ['In «Ada ha studiato per due ore», per due ore indica…','durata',['età','lunghezza spaziale'],'Il gruppo misura il tempo dello studio.'],
 ['In «Ada ha quindici anni», quindici anni indica…','età',['durata dello studio','prezzo'],'Il gruppo indica quanti anni ha Ada.'],
 ['In «Il nastro è largo venti centimetri», venti centimetri misura…','larghezza',['prezzo','età'],'La quantità si riferisce alla larghezza.'],
 ['In «La scatola pesa tre chili», tre chili misura…','peso',['larghezza','prezzo'],'La quantità si riferisce al peso.'],
 ['Quale frase indica un prezzo di acquisto?','Ada compra il libro per dieci euro.',['Il libro è stimato dieci euro.','Il libro è lungo dieci centimetri.'],'Per dieci euro indica quanto viene pagato.'],
 ['Quale frase indica una stima?','Il libro è valutato dieci euro.',['Ada compra il libro per dieci euro.','Il libro è lungo dieci centimetri.'],'Valutato indica il valore attribuito.'],
 ['In «Il progetto è più lungo del precedente di tre pagine», del precedente è…','secondo termine di paragone',['misura dello scarto','età'],'Il progetto è confrontato con il precedente.'],
 ['In «Il nastro è più lungo del precedente di tre centimetri», di tre centimetri è…','misura dello scarto',['secondo termine di paragone','età'],'Tre centimetri quantifica la differenza.'],
 ['In «Il museo dista cinque chilometri dalla stazione», la quantità è…','cinque chilometri',['dalla stazione','il museo'],'Cinque chilometri quantifica la distanza.'],
 ['Per analizzare una misura conviene…','individuare grandezza, valore e contesto',['leggere solo il numero','ignorare l’unità'],'Il contesto chiarisce che cosa viene misurato.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...misQuiz.map(([prompt,answer,wrong,feedback],i)=>({...misMeta,id:`ver-misura-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'misura-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Interpreta la misura',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Servili v2: le prove precedenti restano disponibili per le bozze.
const servMeta={area:'parole',topicGroup:'Verbi · Verbi servili',topic:'Verbi · Verbi servili',level:2,pei:false,assessmentOnly:true};
const servTexts=[
 ['Una scelta','Ada vuole leggere una storia. Lia può uscire dopo la lezione.',[
 ['Quale infinito dipende da vuole?','leggere','Leggere indica ciò che Ada vuole fare.'],['Quale valore esprime può: possibilità o obbligo?','possibilità','Può esprime possibilità.'],['Quale infinito dipende da può?','uscire','Uscire indica l’azione possibile.'],['Quale verbo esprime volontà?','vuole','Vuole esprime volontà.']]],
 ['Un impegno','Marta deve riposare. Ada desidera una pausa.',[
 ['Quale infinito dipende da deve?','riposare','Riposare completa deve.'],['Nel secondo enunciato, desidera è seguito da un nome o da un infinito?','nome','Una pausa è un gruppo nominale.'],['Deve esprime obbligo o possibilità?','obbligo','Deve esprime necessità o obbligo.'],['Scrivi il verbo che ha come oggetto una pausa.','desidera','Desidera regge il gruppo una pausa.']]],
 ['Pronome e infinito','Lia ha un libro e intende leggerlo.',[
 ['Nel verbo leggerlo quale pronome è unito all’infinito?','lo','Lo riprende il libro.'],['Scrivi la forma con lo prima di può: «Lia ___ leggere».','lo può','Lo può leggere colloca lo prima del servile.'],['Nella frase del punto precedente, lo riprende il libro o Lia?',['il libro','libro'],'Lo riprende il libro.'],['Scrivi il solo infinito senza pronome di leggerlo.','leggere','Leggere è la forma dell’infinito.']]],
 ['Ausiliari in contesto','Lia è partita; Ada ha letto una lettera.',[
 ['Seguendo il modello della prima frase, completa: Lia ___ dovuta partire.','è','Il modello usa essere e il participio concorda.'],['Seguendo il modello della seconda frase, completa: Ada ___ potuto leggere.','ha','Il modello usa avere.'],['Nel primo completamento, dovuta concorda con Lia o con lettera?','Lia','Dovuta concorda con il soggetto Lia.'],['Nel secondo completamento, qual è l’infinito?','leggere','Leggere dipende dal servile potuto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...servTexts.map(([title,prompt,rows],i)=>({...servMeta,id:`ver-servili-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'servili-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const servQuiz=[
 ['In «Lia deve telefonare», deve esprime…','necessità',['possibilità','volontà'],'Deve presenta telefonare come necessario.'],
 ['In «Ada può entrare», può esprime…','possibilità',['obbligo','volontà'],'Può presenta entrare come possibile.'],
 ['In «Marta vuole studiare», vuole esprime…','volontà',['necessità','possibilità'],'Vuole presenta studiare come desiderato.'],
 ['Quale frase usa volere senza infinito?','Voglio una pausa.',['Voglio riposare.','Vuole partire.'],'Una pausa è un gruppo nominale.'],
 ['Quale frase contiene un servile seguito da infinito?','Ada può ascoltare.',['Ada ascolta musica.','Ada è attenta.'],'Può accompagna ascoltare.'],
 ['In «Lia deve scrivere», il predicato è…','deve scrivere',['deve','Lia'],'Il servile e l’infinito formano il predicato.'],
 ['Quale frase contiene dovere con oggetto, senza infinito?','Devo una risposta a Lia.',['Devo rispondere a Lia.','Devo leggere la risposta.'],'Una risposta è l’oggetto di devo.'],
 ['Quale frase colloca il pronome prima del servile?','La posso vedere.',['Posso vederla.','Posso vedere.'],'La precede posso.'],
 ['Quale frase unisce il pronome all’infinito?','Devo ascoltarlo.',['Lo devo ascoltare.','Devo ascoltare.'],'Lo è unito a ascoltare.'],
 ['Come si può riscrivere «Lo voglio leggere» mantenendo lo stesso significato?','Voglio leggerlo.',['Voglio leggerla.','Voglio scriverlo.'],'Lo passa dopo l’infinito.'],
 ['Quale forma completa «Ada ___ dovuto essere prudente»?','ha',['è','sono'],'Davanti all’infinito essere si usa avere.'],
 ['Seguendo «Lia è arrivata», completa «Lia ___ dovuta arrivare».','è',['ha','hanno'],'Nel modello indicato si usa essere e il participio concorda.'],
 ['Seguendo «Ada ha scritto», completa «Ada ___ potuto scrivere».','ha',['è','sono'],'Il modello indicato usa avere.'],
 ['In «Sara ha voluto leggere», il servile è…','ha voluto',['leggere','Sara'],'Ha voluto è il servile al passato prossimo.'],
 ['Quale infinito dipende da «vorrei» in «Vorrei partire»?','partire',['vorrei','io'],'Partire è l’azione desiderata.'],
 ['In «Potevamo restare», potevamo è al…','indicativo imperfetto',['indicativo presente','condizionale passato'],'Potevamo è imperfetto di potere.'],
 ['In «Dovrei studiare», dovrei è al…','condizionale presente',['indicativo futuro','congiuntivo passato'],'Dovrei è condizionale presente di dovere.'],
 ['Quale frase mantiene il valore di possibilità?','Lia può partecipare.',['Lia deve partecipare.','Lia vuole partecipare.'],'Può esprime possibilità.'],
 ['In «Voglio una risposta», una risposta è…','un complemento oggetto',['un infinito','un ausiliare'],'Il nome risposta è oggetto di voglio.'],
 ['Quale coppia usa lo stesso pronome in due posizioni?','Lo devo fare / Devo farlo',['La devo fare / Devo farlo','Lo devo fare / Devo farla'],'Lo può precedere il servile o unirsi all’infinito.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...servQuiz.map(([prompt,answer,wrong,feedback],i)=>({...servMeta,id:`ver-servili-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'servili-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il verbo servile',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Impersonali v2: i precedenti ID restano disponibili per le bozze.
const imp2Meta={area:'parole',topicGroup:'Verbi · Verbi impersonali',topic:'Verbi · Verbi impersonali',level:2,pei:false,assessmentOnly:true};
const imp2Texts=[
 ['La giornata','Ieri ha piovuto. Oggi si studia in biblioteca. Ada legge un libro.',[
 ['Scrivi la forma verbale completa che descrive il fenomeno atmosferico.','ha piovuto','Ha piovuto descrive la pioggia.'],['Quale pronome precede studia?','si','Si introduce la costruzione impersonale.'],['Nella terza frase, chi legge?','Ada','Ada è il soggetto espresso.'],['Nella seconda frase è indicato chi studia? Scrivi sì o no.',['no'],'Si studia non specifica chi compie l’azione.']]],
 ['Due usi','Ada sembra stanca. Sembra che arrivi un temporale.',[
 ['Chi è il soggetto espresso della prima frase?','Ada','Ada è il soggetto di sembra.'],['Nella seconda frase quale verbo introduce la proposizione?','sembra','Sembra introduce che arrivi un temporale.'],['Nel secondo periodo, temporale è soggetto di arrivi o di sembra?','arrivi','Un temporale è il soggetto di arrivi.'],['Nella prima frase, stanca descrive Ada o il temporale?','Ada','Stanca descrive Ada.']]],
 ['Forme al passato','In questa stanza si lavora con cura.',[
 ['Completa: Ieri qui si ___ lavorato.','è','Il si impersonale usa qui essere nel tempo composto.'],['Scrivi il participio richiesto nel completamento.','lavorato','Lavorato è il participio di lavorare.'],['Completa con si o ci: Qui ___ lavora.','si','Si lavora è una costruzione impersonale.'],['La frase indica una persona precisa? Scrivi sì o no.','no','La persona che lavora non è specificata.']]],
 ['Si e concordanza','Nella biblioteca si leggono libri. In aula si parla piano.',[
 ['Quale nome plurale concorda con leggono?','libri','Libri concorda con leggono.'],['Completa: I libri ___ letti.','sono','I libri sono letti rende esplicita la forma passiva.'],['Nel secondo enunciato, parla è singolare o plurale?','singolare','Parla è terza persona singolare.'],['Il secondo enunciato specifica chi parla? Scrivi sì o no.','no','Si parla non identifica chi parla.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...imp2Texts.map(([title,prompt,rows],i)=>({...imp2Meta,id:`ver-impersonali-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'impersonali-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const imp2Quiz=[
 ['In «Oggi nevica», nevica indica…','un fenomeno atmosferico',['una persona','un ordine'],'Nevica descrive la neve.'],
 ['Quale frase usa il verbo in modo impersonale?','Bisogna attendere.',['Ada attende.','Lia legge.'],'Bisogna non indica una persona come soggetto.'],
 ['In «Qui si cammina piano», chi cammina?','persone non specificate',['solo Ada','solo chi ascolta'],'Si cammina presenta l’azione in modo impersonale.'],
 ['Quale frase ha un soggetto espresso?','Ada sembra serena.',['Sembra che piova.','Bisogna uscire.'],'Ada è il soggetto di sembra.'],
 ['Quale frase presenta sembrare senza una persona come soggetto?','Sembra che sia tardi.',['Sara sembra stanca.','Ada sembra felice.'],'Sembra introduce una proposizione.'],
 ['Quale coppia è corretta per il fenomeno atmosferico?','ha nevicato / è nevicato',['ha nevicato / è nevicati','ha nevicano / è nevicato'],'Con nevicare si usano avere ed essere.'],
 ['Completa: «Ieri si ___ lavorato».','è',['ha','hanno'],'Si è lavorato usa essere.'],
 ['In «Si vendono libri», quale nome concorda con vendono?','libri',['si','nessun nome'],'Libri è plurale come vendono.'],
 ['Quale frase equivale a «Si vendono libri»?','Dei libri vengono venduti.',['I libri vendono.','Si vendono ai libri.'],'La costruzione ha valore passivo.'],
 ['In «Si parla piano», parla è…','terza persona singolare',['terza persona plurale','prima persona singolare'],'Parla è singolare.'],
 ['Quale frase ha un verbo atmosferico in uso personale figurato?','Piovono applausi.',['Oggi piove.','Stanotte nevica.'],'Applausi è soggetto di piovono in uso figurato.'],
 ['In «Accade un imprevisto», qual è il soggetto?','un imprevisto',['accade','nessun soggetto'],'Un imprevisto concorda con accade.'],
 ['In «Bisogna studiare», studiare è…','un infinito',['un participio','un sostantivo plurale'],'Studiare è un verbo all’infinito.'],
 ['Quale frase descrive un’azione senza indicare chi la compie?','In classe si ascolta.',['Ada ascolta.','Lia ascolta.'],'Si ascolta non specifica le persone.'],
 ['Quale forma completa «Qui ___ canta» per esprimere un’azione impersonale?','si',['ci','gli'],'Si canta è una costruzione impersonale.'],
 ['In «Si preparano le schede», preparano concorda con…','le schede',['una persona non indicata','si'],'Le schede è plurale come preparano.'],
 ['Quale riscrittura corrisponde a «Si preparano le schede»?','Le schede vengono preparate.',['Le schede preparano.','Le schede vengono preparato.'],'Le schede è soggetto della forma passiva.'],
 ['Quale frase distingue il soggetto Ada da un uso impersonale?','Ada pare serena.',['Pare che piova.','Bisogna aspettare.'],'Ada è soggetto espresso.'],
 ['In «In inverno fa freddo», fa freddo descrive…','una condizione atmosferica',['un oggetto','un ordine'],'Fa freddo indica una condizione del tempo.'],
 ['Per distinguere si impersonale e passivante è utile controllare…','il verbo e la concordanza nel contesto',['solo la presenza di si','solo la lunghezza della frase'],'Nelle costruzioni passivanti il verbo può concordare con il nome soggetto.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...imp2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...imp2Meta,id:i===14?'ver-impersonali-v2-quiz-15-corretto':`ver-impersonali-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'impersonali-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva la costruzione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Uso dei tempi v2: le prove precedenti restano disponibili per le bozze.
const usoMeta={area:'parole',topicGroup:'Verbi · Uso dei tempi',topic:'Verbi · Uso dei tempi',level:2,pei:false,assessmentOnly:true};
const usoTexts=[
 ['Un arrivo','Mentre Ada leggeva, Lia è entrata. Prima aveva suonato.',[
 ['Scrivi la forma verbale dell’azione in corso all’arrivo.','leggeva','Leggeva presenta l’azione in svolgimento.'],['Scrivi la forma verbale completa dell’azione avvenuta prima dell’entrata.','aveva suonato','Aveva suonato precede l’entrata.'],['Chi leggeva?','Ada','Ada è il soggetto di leggeva.'],['Scrivi la forma verbale completa dell’entrata.','è entrata','È entrata indica l’evento di ingresso.']]],
 ['Un progetto','Sara sapeva che il giorno dopo avrebbe presentato il progetto.',[
 ['Scrivi la forma verbale completa che indica la presentazione.','avrebbe presentato','Avrebbe presentato colloca l’evento dopo sapeva.'],['La presentazione è anteriore o posteriore al momento in cui Sara sapeva?','posteriore','Il giorno dopo indica posteriorità rispetto al passato.'],['Quale verbo introduce ciò che Sara sapeva?','sapeva','Sapeva introduce la notizia.'],['Chi avrebbe presentato il progetto?','Sara','Sara è il soggetto sottinteso di avrebbe presentato.']]],
 ['Abitudini','Da piccolo Luca leggeva ogni sera.',[
 ['Completa con l’imperfetto di giocare per Luca: «Luca ___ spesso».','giocava','Giocava è imperfetto.'],['La lettura è presentata come abituale o futura?','abituale','Ogni sera e leggeva presentano un’abitudine passata.'],['Scrivi il verbo all’imperfetto presente nel brano.','leggeva','Leggeva è imperfetto.'],['Chi compiva la lettura?','Luca','Luca è il soggetto.']]],
 ['Prima e dopo','Quando Ada arrivò, Lia aveva già chiuso la porta.',[
 ['Scrivi la forma verbale completa dell’azione già conclusa.','aveva chiuso','Aveva chiuso precede arrivò.'],['Quale evento avvenne prima: la chiusura o l’arrivo?',['la chiusura','chiusura'],'La chiusura è anteriore.'],['Chi arrivò?','Ada','Ada è il soggetto di arrivò.'],['Chi aveva chiuso la porta?','Lia','Lia è il soggetto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...usoTexts.map(([title,prompt,rows],i)=>({...usoMeta,id:`ver-uso-tempi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'uso-tempi-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const usoQuiz=[
 ['In «Ora Ada scrive», scrive è al…','presente',['futuro','imperfetto'],'Scrive indica il presente.'],
 ['In «Da bambina Lia leggeva ogni sera», leggeva presenta…','un’abitudine passata',['un evento futuro','un ordine'],'Ogni sera e leggeva indicano abitudine.'],
 ['In «Mentre Luca cucinava, il telefono squillò», cosa era in corso?','la preparazione del pasto',['lo squillo del telefono','un’azione futura'],'Cucinava presenta l’azione in svolgimento.'],
 ['In «Quando iniziò la lezione, Marta era già uscita», cosa avvenne prima?','l’uscita di Marta',['l’inizio della lezione','un fatto futuro'],'Era uscita è anteriore a iniziò.'],
 ['In «Ada disse che avrebbe telefonato», la telefonata è…','successiva al momento di disse',['anteriore a disse','necessariamente simultanea'],'Avrebbe telefonato esprime posteriorità nel passato.'],
 ['Quale forma è un trapassato prossimo?','aveva chiuso',['chiudeva','chiuderà'],'Aveva chiuso unisce ausiliare imperfetto e participio.'],
 ['Quale forma esprime il futuro rispetto a un momento passato?','sarebbe partito',['era partito','parte'],'Sarebbe partito può esprimere posteriorità nel passato.'],
 ['In «Ieri Ada ha finito il lavoro», ha finito è…','passato prossimo',['presente','futuro semplice'],'Ha finito è un tempo composto.'],
 ['Quale frase descrive uno sfondo in corso nel passato?','Il vento soffiava.',['Il vento soffierà domani.','Il vento soffia ora.'],'Soffiava presenta una situazione in svolgimento nel passato.'],
 ['Quale frase presenta un’azione abituale passata?','Ogni estate nuotavo.',['Domani nuoterò.','Ora nuoto.'],'Nuotavo con ogni estate indica abitudine.'],
 ['In «Dopo che Ada ebbe finito, uscì», quale evento precede?','Ada finì',['Ada uscì','gli eventi sono futuri'],'Ebbe finito presenta il completamento prima di uscì.'],
 ['In «Quando arrivò, avevamo preparato la sala», la preparazione è…','anteriore all’arrivo',['posteriore all’arrivo','necessariamente simultanea'],'Avevamo preparato esprime anteriorità.'],
 ['Quale frase colloca la partenza dopo il momento passato del sapere?','Sapevo che sarebbe partita.',['Sapevo che era partita.','So che parte.'],'Sarebbe partita esprime futuro nel passato.'],
 ['Quale forma completa «Da piccolo io ___ ogni sera»?','leggevo',['leggerò','ho letto domani'],'Leggevo è coerente con l’abitudine passata.'],
 ['Quale frase usa il futuro semplice?','Domani Ada partirà.',['Ieri Ada partiva.','Oggi Ada parte.'],'Partirà è futuro semplice.'],
 ['In «Lia raccontò che aveva visto la mostra», la visita è…','anteriore al racconto',['successiva al racconto','necessariamente simultanea'],'Aveva visto colloca la visita prima del racconto.'],
 ['Quale coppia contiene due tempi composti?','ha letto / aveva scritto',['legge / scriveva','leggerà / scrive'],'Entrambi hanno ausiliare e participio.'],
 ['In «Mentre pioveva, Ada entrò», pioveva presenta…','una situazione in svolgimento',['un evento futuro','un comando'],'Pioveva fa da sfondo all’entrata.'],
 ['In «Ada ha letto, poi ha scritto», quale azione viene dopo?','ha scritto',['ha letto','non è indicato'],'Poi colloca la scrittura dopo la lettura.'],
 ['Per interpretare un tempo verbale in un racconto conviene osservare…','il rapporto con gli altri eventi e il contesto',['solo la lunghezza del verbo','solo il nome del soggetto'],'Il contesto chiarisce la relazione fra eventi.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...usoQuiz.map(([prompt,answer,wrong,feedback],i)=>({...usoMeta,id:`ver-uso-tempi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'uso-tempi-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Segui gli eventi',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Formazione delle parole v2: i precedenti ID restano disponibili per le bozze.
const wordFormMeta={area:'parole',topicGroup:'Formazione delle parole',topic:'Formazione delle parole',level:2,pei:false,assessmentOnly:true};
const wordFormTexts=[
 ['Una famiglia di parole','Dal nome fiore si formano fioraio e fioriera. Nel prato ci sono fiori.',[
 ['Quale nome indica chi vende fiori?','fioraio','Fioraio è derivato da fiore.'],['Scrivi la forma plurale di fiore presente nel brano.','fiori','Fiori è il plurale di fiore.'],['Fiore e fiori mostrano flessione o composizione?','flessione','Il numero cambia senza creare un nuovo lessema.'],['Scrivi la parola che indica un contenitore per piante.','fioriera','Fioriera è una parola derivata.']]],
 ['Cambiare una parola','Ada riapre la porta. Lia rilegge una pagina.',[
 ['Quale prefisso condividono riapre e rilegge?',['ri','ri-'],'Ri- precede le basi verbali.'],['Scrivi l’infinito senza prefisso corrispondente a rilegge.','leggere','Rileggere è formato da ri- e leggere.'],['Scrivi la forma verbale del brano che indica aprire di nuovo.','riapre','Riapre contiene il prefisso ri-.'],['Quale nome è oggetto di rilegge?',['una pagina','pagina'],'Una pagina è l’oggetto.']]],
 ['Alterati','Nel disegno compare una casetta accanto a una casa.',[
 ['Scrivi il diminutivo presente nel brano.','casetta','Casetta è diminutivo di casa.'],['Scrivi la base nominale di casetta.','casa','Casa è la base del diminutivo.'],['Casetta è diminutivo o accrescitivo?','diminutivo','Il suffisso -etta può esprimere diminuzione.'],['Scrivi il plurale di casa senza articolo.','case','Case è il plurale di casa.']]],
 ['Parole composte','Lia ripone il portafoglio. Ada usa il temperamatite.',[
 ['Scrivi la parola composta formata con porta e foglio.','portafoglio','Portafoglio unisce due basi.'],['Scrivi la parola composta formata con tempera e matite.','temperamatite','Temperamatite unisce due basi.'],['Chi usa il temperamatite?','Ada','Ada è il soggetto di usa.'],['Chi ripone il portafoglio?','Lia','Lia è il soggetto di ripone.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...wordFormTexts.map(([title,prompt,rows],i)=>({...wordFormMeta,id:`ver-formazione-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'formazione-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const wordFormQuiz=[
 ['Quale coppia mostra flessione di numero?','libro / libri',['fiore / fioraio','carta / cartiera'],'Libro e libri sono forme dello stesso nome.'],
 ['Quale parola contiene il prefisso ri-?','rileggere',['lettore','lettura'],'Ri- precede leggere.'],
 ['Quale parola deriva da pane con un suffisso?','panettiere',['pane','ripane'],'Panettiere è una parola derivata.'],
 ['Quale parola è un diminutivo di libro?','libretto',['libreria','libraio'],'Libretto è diminutivo di libro.'],
 ['Quale parola indica un frutto e non un grande lampo?','lampone',['lampetto','lampicino'],'Lampone è un falso alterato.'],
 ['Quale parola unisce due basi?','apriscatole',['fioraio','rifare'],'Apriscatole unisce apri e scatole.'],
 ['In «slegare», s- si trova…','prima della base',['dopo la desinenza','tra due frasi'],'S- è un prefisso.'],
 ['In «fioraio», -aio è…','un suffisso',['un prefisso','un articolo'],'Il suffisso segue la base.'],
 ['Quale parola è un accrescitivo di ragazzo?','ragazzone',['ragazzino','ragazza'],'Il suffisso -one può esprimere accrescimento.'],
 ['Quale coppia contiene due forme dello stesso aggettivo?','alto / alti',['alto / altezza','alto / altopiano'],'Alto e alti cambiano numero.'],
 ['Quale parola è derivata da carta?','cartiera',['carta','carte'],'Cartiera è un derivato.'],
 ['Quale parola contiene un prefisso?','impossibile',['possibile','possibilità'],'Im- precede possibile.'],
 ['Quale parola è un falso alterato e non un piccolo mulo?','mulino',['muletto','mulo'],'Mulino indica un luogo o impianto per macinare.'],
 ['Quale parola è composta?','temperamatite',['temperato','matita'],'Temperamatite unisce due basi.'],
 ['Quale coppia mostra derivazione?','fiore / fiorista',['fiore / fiori','fiore / fiore'],'Fiorista è derivato da fiore.'],
 ['Quale coppia mostra un diminutivo?','casa / casina',['casa / caserma','casa / caso'],'Casina può indicare una casa piccola.'],
 ['In «rifare», qual è la base dopo il prefisso?','fare',['ri','re'],'Ri- precede fare.'],
 ['Quale parola è un nome derivato da bello?','bellezza',['bello','belli'],'Il suffisso -ezza forma il nome bellezza.'],
 ['Quale coppia mostra solo una variazione di numero?','cane / cani',['cane / canile','cane / cagnolino'],'Cani è il plurale di cane.'],
 ['Per capire se una parola è alterata conviene controllare…','forma e significato nel contesto',['solo le ultime lettere','solo il numero di sillabe'],'Una parola può somigliare a un alterato senza esserlo.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...wordFormQuiz.map(([prompt,answer,wrong,feedback],i)=>({...wordFormMeta,id:`ver-formazione-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'formazione-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Esplora la parola',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Soggetto, predicato e oggetto v2: i precedenti ID restano disponibili per le bozze.
const spo2Meta={area:'frase',topicGroup:'Soggetto, predicato e oggetto',topic:'Soggetto, predicato e oggetto',level:2,pei:false,assessmentOnly:true};
const spo2Texts=[
 ['In biblioteca','Ada legge un racconto. Poi arriva Lia.',[
 ['Chi legge?','Ada','Ada è il soggetto di legge.'],['Scrivi l’oggetto della lettura.',['un racconto','racconto'],'Un racconto riceve l’azione.'],['Chi arriva?','Lia','Lia è il soggetto posposto di arriva.'],['Scrivi il predicato della seconda frase.','arriva','Arriva è il predicato verbale.']]],
 ['Una mostra','La mostra è interessante. La classe osserva le immagini.',[
 ['Quale gruppo forma il predicato della prima frase?','è interessante','È interessante è predicato nominale.'],['Chi osserva?',['la classe','classe'],'La classe è il soggetto.'],['Che cosa osserva la classe?',['le immagini','immagini'],'Le immagini è l’oggetto.'],['Il predicato della prima frase è nominale o verbale?','nominale','Comprende copula e parte nominale.']]],
 ['Un’azione passiva','Il progetto è stato preparato da Ada.',[
 ['Scrivi il soggetto con l’articolo.','il progetto','Il progetto concorda con il predicato.'],['Scrivi il predicato verbale completo.','è stato preparato','È stato preparato è la forma passiva.'],['Chi ha preparato il progetto?','Ada','Ada è l’agente.'],['Completa l’attiva: Ada ha preparato ___ progetto.','il','Il progetto è oggetto nell’attiva.']]],
 ['Oggetto espresso','Lia disegna spesso. In seguito prepara una locandina.',[
 ['Nella prima frase l’oggetto è espresso o non espresso?',['non espresso','sottinteso'],'Non si specifica che cosa Lia disegna.'],['Nella seconda frase, che cosa prepara Lia?',['una locandina','locandina'],'Una locandina è l’oggetto.'],['Scrivi il verbo della prima frase.','disegna','Disegna è il predicato della prima frase.'],['Il soggetto sottinteso di prepara è Lia o la locandina?','Lia','Lia compie la preparazione.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...spo2Texts.map(([title,prompt,rows],i)=>({...spo2Meta,id:`ver-spo-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'spo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const spo2Quiz=[
 ['In «Marta apre la finestra», chi apre?','Marta',['la finestra','apre'],'Marta è il soggetto.'],
 ['In «È arrivata Ada», il soggetto è…','Ada',['è arrivata','nessuno'],'Ada è soggetto posposto.'],
 ['In «La parete è bianca», il predicato è…','nominale',['verbale','assente'],'È bianca comprende copula e parte nominale.'],
 ['In «Luca legge spesso», l’oggetto è…','non espresso',['spesso','Luca'],'La frase non precisa che cosa Luca legge.'],
 ['In «La lettera è scritta da Lia», il soggetto è…','la lettera',['Lia','scritta'],'La lettera concorda con la forma passiva.'],
 ['In «Sara ha preparato il cartello», il predicato completo è…','ha preparato',['ha','il cartello'],'Ha preparato è la forma composta.'],
 ['In «Il gatto dorme», il predicato è…','dorme',['il gatto','gatto'],'Dorme è un predicato verbale.'],
 ['In «La classe è numerosa», numerosa è…','parte nominale del predicato',['soggetto','oggetto'],'Numerosa attribuisce una qualità alla classe.'],
 ['In «Ada osserva la scena», la scena è…','oggetto',['soggetto','predicato'],'La scena riceve l’azione.'],
 ['In «Piove», il verbo atmosferico ha un soggetto personale espresso?','no',['sì','Ada'],'Piove è qui impersonale.'],
 ['In «Arrivano le amiche», il verbo concorda con…','le amiche',['arrivano','nessun nome'],'Le amiche è soggetto plurale posposto.'],
 ['In «Noi scriviamo», scriviamo concorda con…','noi',['scriviamo','nessun soggetto'],'Noi è prima persona plurale.'],
 ['In «Leggiamo insieme», il soggetto ricavabile dalla forma verbale è…','noi',['io','tu'],'Leggiamo è prima persona plurale.'],
 ['Quale frase contiene un oggetto espresso?','Lia disegna un fiore.',['Lia disegna spesso.','Lia arriva presto.'],'Un fiore riceve l’azione.'],
 ['In «Il vaso cade», il vaso è…','soggetto',['oggetto','predicato'],'Il vaso è ciò che cade.'],
 ['Nella passiva «Il pacco è portato da Luca», da Luca indica…','chi compie l’azione',['il soggetto','il tempo'],'Luca è l’agente.'],
 ['Quale frase contiene un predicato nominale?','La storia è lunga.',['La storia continua.','La storia finisce.'],'È lunga attribuisce una qualità.'],
 ['In «Ada ama la musica», che cosa è amato?','la musica',['Ada','ama'],'La musica è l’oggetto.'],
 ['Quale frase presenta un soggetto dopo il verbo?','È uscita Marta.',['Marta esce.','Marta legge.'],'Marta segue il predicato.'],
 ['Per distinguere soggetto e oggetto conviene osservare…','concordanza e funzione nella frase',['solo la posizione iniziale','solo il numero di parole'],'L’ordine può cambiare.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...spo2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...spo2Meta,id:`ver-spo-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'spo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Analizza la frase',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Tempi verbali v2: i precedenti ID restano disponibili per le bozze.
const tempi2Meta={area:'parole',topicGroup:'Tempi verbali',topic:'Tempi verbali',level:2,pei:false,assessmentOnly:true};
const tempi2Texts=[
 ['Un racconto','Mentre Ada scriveva, Lia è entrata. Prima aveva suonato.',[
 ['Scrivi la forma verbale dell’azione in corso.','scriveva','Scriveva presenta l’azione in corso.'],['Scrivi la forma completa dell’entrata.','è entrata','È entrata è passato prossimo.'],['Scrivi la forma completa dell’azione precedente.','aveva suonato','Aveva suonato è trapassato prossimo.'],['L’azione di suonare precede o segue l’entrata?','precede','Aveva suonato è anteriore a è entrata.']]],
 ['Un programma','Ada sa che domani partirà. Prima avrà preparato la valigia.',[
 ['Scrivi la forma verbale che indica la partenza.','partirà','Partirà è futuro semplice.'],['Scrivi la forma completa della preparazione.','avrà preparato','Avrà preparato è futuro anteriore.'],['La preparazione precede o segue la partenza?','precede','Prima indica anteriorità.'],['Quale verbo del brano è al presente?','sa','Sa è presente.']]],
 ['Due forme','Lia ha letto. Ada legge ogni sera.',[
 ['Quale forma completa è al passato prossimo?','ha letto','Ha letto contiene ausiliare e participio.'],['Quale forma è al presente?','legge','Legge è presente.'],['Scrivi il solo ausiliare di ha letto.','ha','Ha è forma di avere.'],['Scrivi il participio di ha letto.','letto','Letto è il participio.']]],
 ['Una previsione','Sara sapeva che avrebbe finito il progetto il giorno dopo.',[
 ['Scrivi la forma verbale completa della previsione.','avrebbe finito','Avrebbe finito è condizionale passato.'],['La conclusione è anteriore o posteriore al momento in cui Sara sapeva?','posteriore','Il giorno dopo indica posteriorità nel passato.'],['Quale verbo introduce la previsione?','sapeva','Sapeva è imperfetto.'],['Scrivi il participio di avrebbe finito.','finito','Finito è il participio.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...tempi2Texts.map(([title,prompt,rows],i)=>({...tempi2Meta,id:`ver-tempi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'tempi-verbali-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const tempi2Quiz=[
 ['Quale forma è al presente indicativo?','scrivo',['scrivevo','scriverò'],'Scrivo è presente.'],
 ['Quale forma è all’imperfetto indicativo?','cantava',['canterà','ha cantato'],'Cantava è imperfetto.'],
 ['Quale forma è al futuro semplice?','partirò',['partivo','sono partito'],'Partirò è futuro semplice.'],
 ['Quale forma è al passato prossimo?','ha disegnato',['disegnava','disegnerà'],'Ha disegnato è passato prossimo.'],
 ['Quale forma è al trapassato prossimo?','aveva dormito',['ha dormito','dormirà'],'Aveva dormito è trapassato prossimo.'],
 ['Quale forma è al futuro anteriore?','avrò concluso',['concluderò','avevo concluso'],'Avrò concluso è futuro anteriore.'],
 ['Quale coppia contiene due tempi composti?','ha bevuto / era arrivata',['beve / arrivava','berrà / arrivò'],'Entrambe hanno ausiliare e participio.'],
 ['Quale coppia contiene due tempi semplici?','leggeva / partirà',['ha letto / è partito','aveva scritto / avrà visto'],'Leggeva e partirà sono forme semplici.'],
 ['In «ho scelto», l’ausiliare è…','ho',['scelto','scegliere'],'Ho è forma di avere.'],
 ['In «era partita», il participio è…','partita',['era','partire'],'Partita è il participio passato.'],
 ['In «Quando entrai, Ada aveva finito», la fine è…','anteriore all’entrata',['posteriore all’entrata','necessariamente simultanea'],'Aveva finito precede entrai.'],
 ['In «Sapevo che sarebbe arrivata», l’arrivo è…','successivo al momento di sapevo',['anteriore a sapevo','necessariamente simultaneo'],'Sarebbe arrivata indica posteriorità nel passato.'],
 ['Quale forma è condizionale passato?','avrei letto',['leggerei','avevo letto'],'Avrei letto è condizionale passato.'],
 ['Quale forma è congiuntivo passato?','abbia letto',['legga','aveva letto'],'Abbia letto è congiuntivo passato.'],
 ['Quale forma è gerundio passato?','avendo letto',['leggendo','avere letto'],'Avendo letto è gerundio passato.'],
 ['Quale forma è infinito passato?','avere letto',['avendo letto','leggere'],'Avere letto è infinito passato.'],
 ['In «Mentre pioveva, Ada entrò», pioveva presenta…','una situazione in corso',['un evento futuro','un ordine'],'Pioveva fa da sfondo all’entrata.'],
 ['Quale frase indica un’abitudine passata?','Ogni sera leggevo.',['Domani leggerò.','Ora leggo.'],'Leggevo con ogni sera indica abitudine.'],
 ['Quale coppia è formata da un tempo semplice e uno composto?','leggo / ho letto',['leggo / leggerò','ho letto / avevo letto'],'Leggo è semplice, ho letto composto.'],
 ['Per interpretare il tempo nel racconto conviene osservare…','il rapporto con gli altri eventi',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce la relazione temporale.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...tempi2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...tempi2Meta,id:`ver-tempi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'tempi-verbali-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il tempo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Modi verbali v2: i precedenti ID restano disponibili per le bozze.
const modi2Meta={area:'parole',topicGroup:'Modi verbali',topic:'Modi verbali',level:2,pei:false,assessmentOnly:true};
const modi2Texts=[
 ['Un desiderio','Ada spera che Lia arrivi presto. Poi leggeranno insieme.',[
 ['Scrivi il verbo al congiuntivo.','arrivi','Arrivi è congiuntivo presente.'],['Scrivi il verbo al futuro indicativo.','leggeranno','Leggeranno è indicativo futuro.'],['Scrivi il verbo che introduce il desiderio.','spera','Spera introduce la subordinata.'],['Il modo di spera è finito o indefinito?','finito','Spera è indicativo e indica persona.']]],
 ['Una possibilità','Se avesse tempo, Marta visiterebbe la mostra.',[
 ['Scrivi la forma al congiuntivo.','avesse','Avesse è congiuntivo imperfetto.'],['Scrivi la forma al condizionale.','visiterebbe','Visiterebbe è condizionale presente.'],['Il modo di visiterebbe è finito o indefinito?','finito','Il condizionale è un modo finito.'],['Chi visiterebbe la mostra?','Marta','Marta è il soggetto.']]],
 ['Forme indefinite','Leggendo con calma, Ada ha trovato una risposta.',[
 ['Scrivi il gerundio presente.','leggendo','Leggendo è gerundio presente.'],['Scrivi la forma verbale completa al passato prossimo.','ha trovato','Ha trovato è indicativo passato prossimo.'],['Scrivi il participio nella forma ha trovato.','trovato','Trovato è participio passato.'],['Il gerundio è un modo finito o indefinito?','indefinito','Il gerundio non indica persona con la desinenza.']]],
 ['Un invito','Lia dice ad Ada: «Apri la finestra!». Poi le chiede di sedersi.',[
 ['Scrivi la forma dell’invito diretto.','apri','Apri è imperativo nel comando.'],['Scrivi il solo infinito senza pronome di sedersi.','sedere','Sedere è l’infinito; si è pronome.'],['Il modo dell’invito diretto è imperativo o gerundio?','imperativo','Apri esprime qui un invito diretto.'],['Chi pronuncia l’invito?','Lia','Lia parla ad Ada.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...modi2Texts.map(([title,prompt,rows],i)=>({...modi2Meta,id:`ver-modi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'modi-verbali-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const modi2Quiz=[
 ['In «Ora Ada scrive», scrive è al modo…','indicativo',['congiuntivo','gerundio'],'Scrive è indicativo presente.'],
 ['In «Temo che Luca parta», parta è al modo…','congiuntivo',['indicativo','infinito'],'Parta dipende da temo che.'],
 ['In «Se potessi, leggerei», leggerei è al modo…','condizionale',['imperativo','gerundio'],'Leggerei è condizionale presente.'],
 ['Nel comando «Apri il libro!», apri è al modo…','imperativo',['infinito','gerundio'],'Apri è imperativo nel comando diretto.'],
 ['Quale forma è all’infinito?','scrivere',['scrivendo','scritto'],'Scrivere è infinito presente.'],
 ['Quale forma è al gerundio?','correndo',['correre','corso'],'Correndo è gerundio presente.'],
 ['Quale forma è al participio passato?','letto',['leggere','leggendo'],'Letto è participio passato.'],
 ['Quale modo indica persona e numero?','indicativo',['infinito','gerundio'],'L’indicativo è un modo finito.'],
 ['Quale modo è indefinito?','gerundio',['condizionale','indicativo'],'Il gerundio è indefinito.'],
 ['In «Vorrei partire», vorrei è al modo…','condizionale',['imperativo','participio'],'Vorrei è condizionale presente.'],
 ['In «Non parlare!», parlare è…','un infinito usato nel comando negativo',['un participio','un indicativo'],'L’imperativo negativo di tu usa non + infinito.'],
 ['In «Il camminare è salutare», camminare funziona come…','un infinito usato come nome',['un imperativo','un gerundio'],'Camminare è qui sostantivato.'],
 ['In «Avendo finito, Lia uscì», avendo finito è…','gerundio passato',['infinito passato','indicativo presente'],'Avendo finito è gerundio composto.'],
 ['In «Dopo avere letto, Ada uscì», avere letto è…','infinito passato',['gerundio passato','congiuntivo passato'],'Avere letto è infinito composto.'],
 ['Quale coppia contiene due modi finiti?','indicativo / congiuntivo',['infinito / gerundio','participio / infinito'],'Entrambi indicano persona e numero.'],
 ['Quale coppia contiene due modi indefiniti?','participio / infinito',['indicativo / imperativo','condizionale / congiuntivo'],'Participio e infinito sono indefiniti.'],
 ['In «Temo che piova», piova è al modo…','congiuntivo',['imperativo','gerundio'],'Piova è congiuntivo presente.'],
 ['In «Lia avrebbe scelto», avrebbe scelto è…','condizionale passato',['congiuntivo presente','indicativo imperfetto'],'Avrebbe scelto è condizionale composto.'],
 ['In «Studiamo insieme!», studiamo è usato come…','esortazione',['nome','participio'],'Studiamo invita a compiere l’azione insieme.'],
 ['Per riconoscere una forma verbale ambigua conviene osservare…','il contesto della frase',['solo il numero di lettere','solo il nome più vicino'],'Il contesto aiuta a distinguere forme uguali.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...modi2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...modi2Meta,id:`ver-modi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'modi-verbali-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Riconosci il modo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Altre subordinate v2: i precedenti ID restano disponibili per le bozze.
const altre2Meta={area:'periodo',topicGroup:'Altre subordinate',topic:'Altre subordinate',level:2,pei:false,assessmentOnly:true};
const altre2Texts=[
 ['Uno spazio','Ada appoggia il libro dove c’è posto. Poi lo riprende.',[
 ['Quale parola introduce il luogo?','dove','Dove introduce la locativa.'],['Scrivi la forma verbale della subordinata.','c’è','C’è è il verbo della locativa.'],['Chi appoggia il libro?','Ada','Ada è il soggetto.'],['La subordinata indica luogo o causa?','luogo','Dove c’è posto indica il luogo.']]],
 ['Due attività','Oltre a leggere, Lia scrive una nota.',[
 ['Scrivi l’infinito della subordinata.','leggere','Leggere dipende da oltre a.'],['La subordinata aggiunge o contrappone un’azione?','aggiunge','Oltre a leggere aggiunge un’azione.'],['Chi scrive?','Lia','Lia è il soggetto.'],['Scrivi il verbo della principale.','scrive','Scrive è il verbo della principale.']]],
 ['Una scelta','Invece di uscire, Marta resta a casa.',[
 ['Scrivi l’infinito della subordinata.','uscire','Uscire dipende da invece di.'],['La subordinata esprime contrasto o luogo?','contrasto','Invece di uscire contrappone una scelta.'],['Chi resta a casa?','Marta','Marta è il soggetto.'],['Scrivi il verbo della principale.','resta','Resta è il verbo della principale.']]],
 ['Un commento','Il progetto, credo, è pronto.',[
 ['Scrivi il verbo dell’inciso.','credo','Credo inserisce un commento.'],['La parola credo è parte di un inciso? Scrivi sì o no.',['sì','si'],'Credo è isolato dalle virgole.'],['Scrivi il soggetto della frase principale senza articolo.','progetto','Il progetto è il soggetto.'],['Scrivi il predicato nominale della principale.','è pronto','È pronto è il predicato nominale.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...altre2Texts.map(([title,prompt,rows],i)=>({...altre2Meta,id:`ver-altre-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'altre-subordinate-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const altre2Quiz=[
 ['In «Posa il foglio dove trovi spazio», la subordinata indica…','luogo',['causa','tempo'],'Dove trovi spazio indica il luogo.'],
 ['In «Oltre a cucinare, Sara canta», la subordinata indica…','un’aggiunta',['un luogo','una causa'],'Oltre a cucinare aggiunge un’azione.'],
 ['In «Invece di uscire, Ada resta», la subordinata esprime…','contrasto',['luogo','tempo'],'Invece di uscire contrappone due scelte.'],
 ['In «La casa dove vive Ada è luminosa», dove vive Ada riprende…','la casa',['Ada','luminosa'],'Dove riprende un nome espresso.'],
 ['In «Il libro, credo, è pronto», credo è…','un inciso',['il soggetto','una locativa'],'Credo inserisce un commento.'],
 ['Quale frase contiene una locativa?','Siediti dove trovi posto.',['Il posto dove siedi è libero.','Siediti perché sei stanco.'],'Dove trovi posto indica il luogo senza riprendere un nome espresso.'],
 ['Quale frase contiene una relativa che riprende un nome di luogo?','La stanza dove studio è luminosa.',['Studio dove c’è luce.','Studio perché c’è luce.'],'Dove riprende stanza.'],
 ['Quale frase contiene un’aggiuntiva?','Oltre a disegnare, Ada canta.',['Ada canta dove vuole.','Ada canta perché vuole.'],'Oltre a disegnare aggiunge un’azione.'],
 ['Quale frase contiene un’avversativa implicita?','Invece di dormire, Lia legge.',['Lia legge dove può.','Lia legge perché vuole.'],'Invece di dormire contrappone due azioni.'],
 ['In «Cerco qualcuno che mi consigli», la relativa può esprimere anche…','scopo',['luogo','tempo'],'La ricerca ha lo scopo di ricevere un consiglio.'],
 ['In «Ada, penso, arriverà», quale parola è un commento incidentale?','penso',['Ada','arriverà'],'Penso è un inciso.'],
 ['In «Riponi il quaderno dove puoi», la subordinata è…','esplicita',['implicita','assente'],'Puoi è un verbo di modo finito.'],
 ['In «Oltre a lavorare, Luca studia», la subordinata è…','implicita',['esplicita','assente'],'Lavorare è all’infinito.'],
 ['In «Invece di correre, Ada cammina», quale verbo è nella subordinata?','correre',['cammina','Ada'],'Correre dipende da invece di.'],
 ['In «Il parco dove gioco è vicino», dove riprende…','il parco',['gioco','vicino'],'Dove riprende il nome parco.'],
 ['In «Cammina dove il sentiero sale», dove introduce…','una locativa',['una causa','una finale'],'La proposizione indica il luogo.'],
 ['Quale parte è incidentale in «Lia, a quanto pare, parte»?','a quanto pare',['Lia','parte'],'A quanto pare inserisce un commento.'],
 ['In «Oltre a cantare, Sara danza», quale azione si aggiunge alla danza?','cantare',['dormire','uscire'],'Oltre a cantare aggiunge il canto.'],
 ['In «Invece di tacere, Lia parla», la subordinata contrappone…','tacere al parlare',['parlare al luogo','il tempo alla causa'],'Invece di tacere esprime contrasto.'],
 ['Per distinguere locativa e relativa con dove conviene cercare…','un nome antecedente espresso',['solo la lunghezza della frase','solo un verbo al passato'],'Un nome ripreso da dove segnala una relativa.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...altre2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...altre2Meta,id:`ver-altre-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'altre-subordinate-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il rapporto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Indicativo presente v2: i precedenti ID restano disponibili per le bozze.
const pres2Meta={area:'parole',topicGroup:'Verbi · indicativo presente',topic:'Verbi · indicativo presente',level:2,pei:false,assessmentOnly:true};
const pres2Texts=[
 ['Una mattina','Ogni mattina Ada va a scuola. Oggi legge in biblioteca.',[
 ['Scrivi il verbo che indica lo spostamento.','va','Va è presente di andare.'],['Scrivi il verbo della seconda frase.','legge','Legge è presente.'],['Ogni mattina indica un’abitudine o un evento unico futuro?','abitudine','La frequenza indica un’abitudine.'],['Chi legge?','Ada','Ada è il soggetto sottinteso di legge.']]],
 ['Un appuntamento','Domani Lia parte alle otto. Poi incontra Marta.',[
 ['Scrivi il verbo che indica la partenza.','parte','Parte è presente.'],['Domani colloca la partenza nel passato o nel futuro?','futuro','Domani indica un evento futuro programmato.'],['Chi incontra Marta?','Lia','Lia è il soggetto sottinteso.'],['Scrivi il verbo della seconda frase.','incontra','Incontra è presente.']]],
 ['Forme irregolari','Ada e Lia hanno un progetto. Noi siamo pronti.',[
 ['Scrivi la forma di avere nel brano.','hanno','Hanno è terza persona plurale.'],['Scrivi la forma di essere nel brano.','siamo','Siamo è prima persona plurale.'],['Hanno è singolare o plurale?','plurale','Hanno è terza persona plurale.'],['Siamo è prima o terza persona plurale?',['prima','prima persona','prima persona plurale','la prima','la prima persona','la prima persona plurale'],'Siamo è prima persona plurale.']]],
 ['Nel racconto','Nel 1789 inizia la Rivoluzione francese.',[
 ['Scrivi la forma al presente.','inizia','Inizia è presente.'],['L’anno 1789 indica un fatto passato o futuro rispetto a oggi?','passato','Il 1789 è nel passato.'],['In questo racconto il presente è storico o imperativo?','storico','Il presente storico racconta un fatto passato.'],['Che cosa inizia?',['la Rivoluzione francese','Rivoluzione francese'],'La Rivoluzione francese è il soggetto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...pres2Texts.map(([title,prompt,rows],i)=>({...pres2Meta,id:`ver-presente-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-presente-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const pres2Quiz=[
 ['Quale forma è presente indicativo di venire per loro?','vengono',['viene','verremo'],'Vengono è terza persona plurale.'],
 ['Quale forma è presente indicativo di essere per noi?','siamo',['sono','eravamo'],'Siamo è prima persona plurale.'],
 ['Quale forma è presente indicativo di avere per tu?','hai',['ha','avevi'],'Hai è seconda persona singolare.'],
 ['Quale forma è presente indicativo di dire per loro?','dicono',['dice','diremo'],'Dicono è terza persona plurale.'],
 ['Quale forma è presente indicativo di tenere per io?','tengo',['tiene','terrò'],'Tengo è prima persona singolare.'],
 ['Quale forma è presente indicativo di potere per noi?','possiamo',['potete','potevamo'],'Possiamo è prima persona plurale.'],
 ['In «Ora Lia scrive», scrive indica…','un’azione presente',['un evento passato','un comando'],'Ora colloca l’azione nel presente.'],
 ['In «Ogni domenica Ada nuota», il presente indica…','un’abitudine',['un evento necessariamente concluso','un ordine'],'Ogni domenica indica ripetizione.'],
 ['In «Domani partiamo alle nove», il presente riguarda…','un evento futuro programmato',['un evento passato','un ordine'],'Domani colloca la partenza nel futuro.'],
 ['In «Nel 1861 nasce il Regno d’Italia», nasce è…','presente storico',['imperativo','gerundio'],'Il presente racconta un fatto passato.'],
 ['Quale forma completa «Tu ___ un libro»?','leggi',['legge','leggiamo'],'Leggi è seconda persona singolare.'],
 ['Quale forma completa «Loro ___ presto»?','dormono',['dorme','dormiamo'],'Dormono è terza persona plurale.'],
 ['Quale forma completa «Io ___ acqua»?','bevo',['beve','bevono'],'Bevo è prima persona singolare.'],
 ['Quale forma completa «Voi ___ la risposta»?','sapete',['sappiamo','sanno'],'Sapete è seconda persona plurale.'],
 ['Quale forma è al presente indicativo?','viene',['verrà','veniva'],'Viene è presente.'],
 ['Quale forma è al presente indicativo?','diciamo',['diremo','dicevamo'],'Diciamo è presente.'],
 ['In «La Terra gira intorno al Sole», il presente presenta…','un fatto generale',['un comando','un ricordo personale'],'Il presente presenta un fatto generale.'],
 ['In «Solitamente scrivo la sera», scrivo esprime…','un’abitudine',['un ordine diretto','un participio'],'Solitamente indica abitudine.'],
 ['Quale coppia contiene due forme del presente?','corro / leggono',['correvo / leggeranno','ho corso / leggerò'],'Corro e leggono sono al presente.'],
 ['Per interpretare il presente conviene osservare…','gli indicatori e il contesto',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce il valore del presente.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...pres2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...pres2Meta,id:`ver-presente-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-presente-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il presente',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Indicativo imperfetto v2: i precedenti ID restano disponibili per le bozze.
const imperf2Meta={area:'parole',topicGroup:'Verbi · indicativo imperfetto',topic:'Verbi · indicativo imperfetto',level:2,pei:false,assessmentOnly:true};
const imperf2Texts=[
 ['Una consuetudine','Ogni mattina Lia camminava fino a scuola. Poi incontrava Ada.',[
 ['Scrivi il verbo che indica lo spostamento.','camminava','Camminava è imperfetto.'],['Scrivi il verbo della seconda frase.','incontrava','Incontrava è imperfetto.'],['Ogni mattina indica abitudine o evento futuro?','abitudine','La frequenza indica un’abitudine passata.'],['Chi incontrava Ada?','Lia','Lia è il soggetto sottinteso.']]],
 ['Uno sfondo','Il vento soffiava e le foglie cadevano. Poi arrivò la pioggia.',[
 ['Scrivi il verbo riferito al vento.','soffiava','Soffiava è imperfetto.'],['Scrivi il verbo riferito alle foglie.','cadevano','Cadevano è imperfetto plurale.'],['I due imperfetti descrivono lo sfondo o un ordine?','sfondo','Descrivono la situazione in corso.'],['Scrivi il verbo della seconda frase.','arrivò','Arrivò è passato remoto.']]],
 ['Forme di essere e avere','Ada e Lia erano in aula. Noi avevamo un progetto.',[
 ['Scrivi la forma di essere nel brano.','erano','Erano è terza persona plurale.'],['Scrivi la forma di avere nel brano.','avevamo','Avevamo è prima persona plurale.'],['Erano è singolare o plurale?','plurale','Erano è plurale.'],['Avevamo è prima o terza persona plurale?',['prima','prima persona','prima persona plurale','la prima','la prima persona','la prima persona plurale'],'Avevamo è prima persona plurale.']]],
 ['Un’interruzione','Mentre Sara leggeva, il telefono squillò.',[
 ['Scrivi il verbo dell’azione in corso.','leggeva','Leggeva presenta l’azione in svolgimento.'],['Scrivi il verbo dell’evento che interviene.','squillò','Squillò indica l’evento che interviene.'],['Quale azione era in corso: leggere o squillare?','leggere','Leggeva presenta la lettura in corso.'],['Chi leggeva?','Sara','Sara è il soggetto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...imperf2Texts.map(([title,prompt,rows],i)=>({...imperf2Meta,id:`ver-imperfetto-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-imperfetto-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const imperf2Quiz=[
 ['Quale forma è imperfetto indicativo di andare per loro?','andavano',['vanno','andavamo'],'Andavano è terza persona plurale.'],
 ['Quale forma è imperfetto indicativo di vedere per noi?','vedevamo',['vediamo','vedevano'],'Vedevamo è prima persona plurale.'],
 ['Quale forma è imperfetto indicativo di tenere per tu?','tenevi',['tieni','tenevate'],'Tenevi è seconda persona singolare.'],
 ['Quale forma è imperfetto indicativo di uscire per loro?','uscivano',['escono','uscivamo'],'Uscivano è terza persona plurale.'],
 ['Quale forma è imperfetto indicativo di dare per io?','davo',['do','davano'],'Davo è prima persona singolare.'],
 ['Quale forma è imperfetto indicativo di andare per voi?','andavate',['andate','andavamo'],'Andavate è seconda persona plurale.'],
 ['In «Ogni estate Ada nuotava», l’imperfetto indica…','un’abitudine passata',['un evento futuro','un ordine'],'Ogni estate indica ripetizione.'],
 ['In «Mentre Lia studiava, Ada entrò», studiava indica…','un’azione in svolgimento',['un evento futuro','un comando'],'Studiava fa da sfondo all’entrata.'],
 ['In «Il cielo era grigio», era contribuisce a…','una descrizione passata',['un ordine','una previsione futura'],'Era descrive lo stato nel passato.'],
 ['Quale frase presenta un’abitudine passata?','Da piccolo leggevo ogni sera.',['Domani leggerò.','Ora leggo.'],'Leggevo con ogni sera indica abitudine.'],
 ['Quale forma completa «Tu ___ spesso» all’imperfetto di venire?','venivi',['vieni','venivate'],'Venivi è seconda persona singolare.'],
 ['Quale forma completa «Loro ___ il giornale» all’imperfetto di leggere?','leggevano',['legge','leggevamo'],'Leggevano è terza persona plurale.'],
 ['Quale forma completa «Io ___ acqua» all’imperfetto di bere?','bevevo',['beve','bevevano'],'Bevevo è prima persona singolare.'],
 ['Quale forma completa «Voi ___ la risposta» all’imperfetto di sapere?','sapevate',['sapevamo','sapevano'],'Sapevate è seconda persona plurale.'],
 ['Quale forma è all’imperfetto indicativo?','teneva',['terrà','ha tenuto'],'Teneva è imperfetto.'],
 ['Quale forma è all’imperfetto indicativo?','facevamo',['faremo','abbiamo fatto'],'Facevamo è imperfetto.'],
 ['In «Il sole splendeva quando Lia uscì», splendeva indica…','uno sfondo in corso',['un comando','un evento futuro'],'Splendeva presenta la situazione in corso.'],
 ['In «Solitamente scrivevo la sera», scrivevo indica…','un’abitudine passata',['un ordine diretto','un participio'],'Solitamente indica abitudine.'],
 ['Quale coppia contiene due forme dell’imperfetto?','correvo / leggevano',['corro / leggeranno','ho corso / leggerò'],'Correvo e leggevano sono imperfetti.'],
 ['Per interpretare l’imperfetto conviene osservare…','gli indicatori e il contesto',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce il valore della forma.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...imperf2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...imperf2Meta,id:`ver-imperfetto-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-imperfetto-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa l’imperfetto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Indicativo futuro semplice v2: i precedenti ID restano disponibili per le bozze.
const fut2Meta={area:'parole',topicGroup:'Verbi · indicativo futuro semplice',topic:'Verbi · indicativo futuro semplice',level:2,pei:false,assessmentOnly:true};
const fut2Texts=[
 ['Un programma','Domani Lia visiterà la mostra. Poi incontrerà Ada.',[
 ['Scrivi il verbo che indica la visita.','visiterà','Visiterà è futuro semplice.'],['Scrivi il verbo della seconda frase.','incontrerà','Incontrerà è futuro semplice.'],['Domani colloca gli eventi nel passato o nel futuro?','futuro','Domani indica un momento futuro.'],['Chi incontrerà Ada?','Lia','Lia è il soggetto sottinteso.']]],
 ['Una supposizione','Ada non è qui. Sarà fuori.',[
 ['Scrivi la forma al futuro.','sarà','Sarà è futuro di essere.'],['Sarà fuori esprime qui una supposizione o un ordine?','supposizione','La frase ipotizza la situazione attuale.'],['Chi non è qui?','Ada','Ada è il soggetto.'],['Scrivi il verbo della prima frase.','è','È è presente.']]],
 ['Forme di essere e avere','Ada e Lia saranno in aula. Noi avremo un progetto.',[
 ['Scrivi la forma di essere nel brano.','saranno','Saranno è terza persona plurale.'],['Scrivi la forma di avere nel brano.','avremo','Avremo è prima persona plurale.'],['Saranno è singolare o plurale?','plurale','Saranno è plurale.'],['Avremo è prima o terza persona plurale?',['prima','prima persona','prima persona plurale','la prima','la prima persona','la prima persona plurale'],'Avremo è prima persona plurale.']]],
 ['Un viaggio','Sara partirà presto e arriverà prima di sera.',[
 ['Scrivi il verbo che indica la partenza.','partirà','Partirà è futuro semplice.'],['Scrivi il verbo che indica l’arrivo.','arriverà','Arriverà è futuro semplice.'],['Chi partirà?','Sara','Sara è il soggetto.'],['Il viaggio è presentato come passato o futuro?','futuro','Le forme verbali presentano eventi futuri.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...fut2Texts.map(([title,prompt,rows],i)=>({...fut2Meta,id:`ver-futuro-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-futuro-semplice-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const fut2Quiz=[
 ['Quale forma è futuro indicativo di essere per loro?','saranno',['sono','saremo'],'Saranno è terza persona plurale.'],
 ['Quale forma è futuro indicativo di vedere per noi?','vedremo',['vediamo','vedranno'],'Vedremo è prima persona plurale.'],
 ['Quale forma è futuro indicativo di tenere per tu?','terrai',['tieni','terrete'],'Terrai è seconda persona singolare.'],
 ['Quale forma è futuro indicativo di uscire per loro?','usciranno',['escono','usciremo'],'Usciranno è terza persona plurale.'],
 ['Quale forma è futuro indicativo di dare per io?','darò',['do','daranno'],'Darò è prima persona singolare.'],
 ['Quale forma è futuro indicativo di potere per voi?','potrete',['potete','potremo'],'Potrete è seconda persona plurale.'],
 ['In «Domani Ada nuoterà», il futuro indica…','un evento futuro',['un evento passato','un ordine'],'Domani colloca l’evento nel futuro.'],
 ['In «Lia non risponde: sarà stanca», sarà esprime…','una supposizione sul presente',['un evento certamente passato','un comando'],'Sarà stanca formula un’ipotesi sulla situazione attuale.'],
 ['In «Fra poco inizierà la lezione», inizierà indica…','un evento futuro',['un ordine','un ricordo passato'],'Fra poco colloca l’inizio nel futuro.'],
 ['Quale frase presenta un evento futuro?','Domani leggerò.',['Ieri leggevo.','Ora leggo.'],'Leggerò è futuro semplice.'],
 ['Quale forma completa «Tu ___ spesso» al futuro di venire?','verrai',['vieni','verrete'],'Verrai è seconda persona singolare.'],
 ['Quale forma completa «Loro ___ il giornale» al futuro di leggere?','leggeranno',['legge','leggeremo'],'Leggeranno è terza persona plurale.'],
 ['Quale forma completa «Io ___ acqua» al futuro di bere?','berrò',['beve','berranno'],'Berrò è prima persona singolare.'],
 ['Quale forma completa «Voi ___ la risposta» al futuro di sapere?','saprete',['sapremo','sapranno'],'Saprete è seconda persona plurale.'],
 ['Quale forma è al futuro indicativo?','terrà',['tiene','ha tenuto'],'Terrà è futuro.'],
 ['Quale forma è al futuro indicativo?','faremo',['facevamo','abbiamo fatto'],'Faremo è futuro.'],
 ['In «Dove sarà Marta?», sarà può esprimere…','una supposizione',['un comando','un participio'],'Sarà può formulare una supposizione.'],
 ['In «La prossima estate visiteremo Roma», visiteremo indica…','un evento futuro',['un ordine diretto','un participio'],'La prossima estate colloca la visita nel futuro.'],
 ['Quale coppia contiene due forme del futuro semplice?','correrò / leggeranno',['corro / leggevano','ho corso / leggevo'],'Correrò e leggeranno sono futuri semplici.'],
 ['Per interpretare il futuro conviene osservare…','gli indicatori e il contesto',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce il valore della forma.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...fut2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...fut2Meta,id:`ver-futuro-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-futuro-semplice-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il futuro',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Indicativo passato prossimo v2: i precedenti ID restano disponibili per le bozze.
const prossimo2Meta={area:'parole',topicGroup:'Verbi · indicativo passato prossimo',topic:'Verbi · indicativo passato prossimo',level:2,pei:false,assessmentOnly:true};
const prossimo2Texts=[
 ['Una lettura','Ieri Lia ha letto un racconto. Poi ha scritto una nota.',[
 ['Scrivi la forma verbale completa della lettura.','ha letto','Ha letto è passato prossimo.'],['Scrivi la forma verbale completa della scrittura.','ha scritto','Ha scritto è passato prossimo.'],['Quale ausiliare compare nelle due forme?',['avere','ha'],'Ha è forma di avere.'],['Chi ha scritto la nota?','Lia','Lia è il soggetto sottinteso.']]],
 ['Un arrivo','Ada e Lia sono arrivate in aula. Poi hanno salutato Marta.',[
 ['Scrivi la forma verbale completa dell’arrivo.','sono arrivate','Sono arrivate è passato prossimo.'],['Scrivi la forma verbale completa del saluto.','hanno salutato','Hanno salutato è passato prossimo.'],['Arrivate concorda con Ada e Lia o con Marta?','Ada e Lia','Arrivate concorda con il soggetto.'],['Quale ausiliare compare nella forma del saluto?',['avere','hanno'],'Hanno è forma di avere.']]],
 ['Una lettera','La lettera? Ada l’ha scritta ieri.',[
 ['Scrivi il participio del verbo.','scritta','Scritta è il participio.'],['Il pronome l’ riprende la lettera o Ada?',['la lettera','lettera'],'L’ riprende la lettera.'],['Scritta è femminile o maschile?','femminile','Scritta concorda con lettera.'],['Scrivi l’ausiliare presente nella forma verbale.','ha','Ha è forma di avere.']]],
 ['Un viaggio','Sara è partita presto. Luca ha scelto il percorso.',[
 ['Scrivi la forma verbale completa della partenza.','è partita','È partita usa essere.'],['Scrivi il participio di scegliere.','scelto','Scelto è participio irregolare.'],['Chi è partito?','Sara','Sara è il soggetto.'],['Quale ausiliare compare nella forma ha scelto?',['avere','ha'],'Ha è forma di avere.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...prossimo2Texts.map(([title,prompt,rows],i)=>({...prossimo2Meta,id:`ver-prossimo-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-passato-prossimo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const prossimo2Quiz=[
 ['Quale forma è passato prossimo di andare per loro, femminile?','sono andate',['hanno andato','è andata'],'Sono andate concorda con loro femminile.'],
 ['Quale forma è passato prossimo di vedere per noi?','abbiamo visto',['vediamo','hanno visto'],'Abbiamo visto è prima persona plurale.'],
 ['Quale forma è passato prossimo di fare per tu?','hai fatto',['fai','avete fatto'],'Hai fatto è seconda persona singolare.'],
 ['Quale forma è passato prossimo di uscire per loro, maschile?','sono usciti',['hanno uscito','siamo usciti'],'Sono usciti è terza persona plurale.'],
 ['Quale forma è passato prossimo di dare per io?','ho dato',['do','hanno dato'],'Ho dato è prima persona singolare.'],
 ['Quale forma completa «Voi ___ potuto»?','avete',['abbiamo','hanno'],'Avete è seconda persona plurale.'],
 ['In «Ieri Ada ha nuotato», ha nuotato è…','passato prossimo',['presente','futuro semplice'],'Ha nuotato unisce ausiliare e participio.'],
 ['In «Sara è uscita», uscita concorda con…','Sara',['è','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Le amiche sono partite», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['Quale frase presenta un’azione passata?','Ieri ho letto.',['Domani leggerò.','Ora leggo.'],'Ho letto è passato prossimo.'],
 ['Quale forma completa «Tu ___ venuto», con soggetto maschile?','sei',['hai','siete'],'Sei è seconda persona singolare di essere.'],
 ['Quale forma completa «Loro ___ il giornale» al passato prossimo di leggere?','hanno letto',['legge','abbiamo letto'],'Hanno letto è terza persona plurale.'],
 ['Quale participio completa «Io ho ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «Voi avete ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è al passato prossimo?','ha tenuto',['tiene','terrà'],'Ha tenuto è passato prossimo.'],
 ['Quale forma è al passato prossimo?','abbiamo fatto',['facevamo','faremo'],'Abbiamo fatto è passato prossimo.'],
 ['In «Le foto? Le ho viste», viste concorda con…','le foto',['io','ho'],'Le riprende foto e precede il verbo.'],
 ['In «Lia è caduta», l’ausiliare è…','essere',['avere','uscire'],'È è una forma di essere.'],
 ['Quale coppia contiene due forme del passato prossimo?','ho corso / sono arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare e participio.'],
 ['Per scegliere la forma di un tempo composto conviene osservare…','ausiliare, participio e contesto',['solo il numero di lettere','solo la prima parola'],'La costruzione e il contesto guidano la scelta.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...prossimo2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...prossimo2Meta,id:`ver-prossimo-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-passato-prossimo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il passato prossimo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Indicativo trapassato prossimo v2: i precedenti ID restano disponibili per le bozze.
const trap2Meta={area:'parole',topicGroup:'Verbi · indicativo trapassato prossimo',topic:'Verbi · indicativo trapassato prossimo',level:2,pei:false,assessmentOnly:true};
const trap2Texts=[
 ['Prima della visita','Quando Lia arrivò, Ada aveva letto il racconto. Prima aveva scritto una nota.',[
 ['Scrivi la forma verbale completa della lettura.','aveva letto','Aveva letto è trapassato prossimo.'],['Scrivi la forma verbale completa della scrittura.','aveva scritto','Aveva scritto è trapassato prossimo.'],['Quale ausiliare compare nelle due forme?',['avere','aveva'],'Aveva è forma di avere.'],['Chi aveva scritto la nota?','Ada','Ada è il soggetto sottinteso.']]],
 ['Un arrivo','Quando iniziò la lezione, Ada e Lia erano arrivate in aula. Avevano salutato Marta.',[
 ['Scrivi la forma verbale completa dell’arrivo.','erano arrivate','Erano arrivate è trapassato prossimo.'],['Scrivi la forma verbale completa del saluto.','avevano salutato','Avevano salutato è trapassato prossimo.'],['Arrivate concorda con Ada e Lia o con Marta?','Ada e Lia','Arrivate concorda con il soggetto.'],['L’arrivo precede o segue l’inizio della lezione?','precede','Erano arrivate colloca l’arrivo prima.']]],
 ['Una lettera','La lettera? Ada l’aveva scritta il giorno prima.',[
 ['Scrivi il participio del verbo.','scritta','Scritta è il participio.'],['Il pronome l’ riprende la lettera o Ada?',['la lettera','lettera'],'L’ riprende la lettera.'],['Scritta è femminile o maschile?','femminile','Scritta concorda con lettera.'],['Scrivi l’ausiliare presente nella forma verbale.','aveva','Aveva è imperfetto di avere.']]],
 ['Un viaggio','Quando Luca telefonò, Sara era partita. Luca aveva scelto il percorso.',[
 ['Scrivi la forma verbale completa della partenza.','era partita','Era partita usa essere all’imperfetto.'],['Scrivi il participio di scegliere.','scelto','Scelto è participio irregolare.'],['La partenza precede o segue la telefonata?','precede','Era partita colloca la partenza prima.'],['Quale ausiliare compare nella forma aveva scelto?',['avere','aveva'],'Aveva è forma di avere.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...trap2Texts.map(([title,prompt,rows],i)=>({...trap2Meta,id:`ver-trapassato-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-trapassato-prossimo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const trap2Quiz=[
 ['Quale forma è trapassato prossimo di andare per loro, femminile?','erano andate',['hanno andato','era andata'],'Erano andate concorda con loro femminile.'],
 ['Quale forma è trapassato prossimo di vedere per noi?','avevamo visto',['vediamo','avevano visto'],'Avevamo visto è prima persona plurale.'],
 ['Quale forma è trapassato prossimo di fare per tu?','avevi fatto',['fai','avevate fatto'],'Avevi fatto è seconda persona singolare.'],
 ['Quale forma è trapassato prossimo di uscire per loro, maschile?','erano usciti',['hanno uscito','eravamo usciti'],'Erano usciti è terza persona plurale.'],
 ['Quale forma è trapassato prossimo di dare per io?','avevo dato',['do','avevano dato'],'Avevo dato è prima persona singolare.'],
 ['Quale forma completa «Voi ___ potuto» al trapassato?','avevate',['abbiamo','hanno'],'Avevate è imperfetto di avere per voi.'],
 ['In «Ada aveva nuotato», aveva nuotato è…','trapassato prossimo',['presente','futuro semplice'],'Aveva nuotato unisce ausiliare imperfetto e participio.'],
 ['In «Sara era uscita», uscita concorda con…','Sara',['era','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Le amiche erano partite», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['In «Quando entrai, Lia aveva letto», la lettura è…','anteriore all’entrata',['posteriore all’entrata','necessariamente simultanea'],'Aveva letto precede entrai.'],
 ['Quale forma completa «Tu ___ venuto», con soggetto maschile e al trapassato?','eri',['hai','siete'],'Eri è imperfetto di essere per tu.'],
 ['Quale forma completa «Loro ___ il giornale» al trapassato di leggere?','avevano letto',['legge','abbiamo letto'],'Avevano letto è terza persona plurale.'],
 ['Quale participio completa «Io avevo ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «Voi avevate ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è al trapassato prossimo?','aveva tenuto',['tiene','terrà'],'Aveva tenuto è trapassato prossimo.'],
 ['Quale forma è al trapassato prossimo?','avevamo fatto',['facevamo','faremo'],'Avevamo fatto è trapassato prossimo.'],
 ['In «Le foto? Le avevo viste», viste concorda con…','le foto',['io','avevo'],'Le riprende foto e precede il verbo.'],
 ['In «Lia era caduta», l’ausiliare è…','essere',['avere','cadere'],'Era è una forma di essere.'],
 ['Quale coppia contiene due forme del trapassato prossimo?','avevo corso / erano arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare imperfetto e participio.'],
 ['Per interpretare il trapassato nel racconto conviene osservare…','il rapporto con un altro evento passato',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce l’anteriorità.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...trap2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...trap2Meta,id:`ver-trapassato-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-trapassato-prossimo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il trapassato',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Indicativo passato remoto v2: i precedenti ID restano disponibili per le bozze.
const remoto2Meta={area:'parole',topicGroup:'Verbi · indicativo passato remoto',topic:'Verbi · indicativo passato remoto',level:2,pei:false,assessmentOnly:true};
const remoto2Texts=[
 ['Un racconto','Ada aprì la porta. Poi entrò e salutò Lia.',[
 ['Scrivi il verbo che indica l’apertura.','aprì','Aprì è passato remoto.'],['Scrivi il verbo che indica l’entrata.','entrò','Entrò è passato remoto.'],['Quale azione avviene subito dopo l’apertura?',['entrò','entrare','l’entrata','entrata'],'Poi colloca l’entrata dopo l’apertura.'],['Chi salutò Lia?','Ada','Ada è il soggetto sottinteso.']]],
 ['Uno sfondo','Mentre il vento soffiava, Luca uscì.',[
 ['Scrivi la forma al passato remoto.','uscì','Uscì indica l’evento nel racconto.'],['Scrivi la forma all’imperfetto.','soffiava','Soffiava presenta lo sfondo.'],['Quale azione era in corso: soffiare o uscire?','soffiare','Soffiava presenta la situazione in corso.'],['Chi uscì?','Luca','Luca è il soggetto.']]],
 ['Forme di essere e avere','Ada e Lia furono felici. Noi avemmo una sorpresa.',[
 ['Scrivi la forma di essere nel brano.','furono','Furono è terza persona plurale.'],['Scrivi la forma di avere nel brano.','avemmo','Avemmo è prima persona plurale.'],['Furono è singolare o plurale?','plurale','Furono è plurale.'],['Avemmo è prima o terza persona plurale?',['prima','prima persona','prima persona plurale','la prima','la prima persona','la prima persona plurale'],'Avemmo è prima persona plurale.']]],
 ['Una scoperta','Sara vide una scatola e prese il messaggio.',[
 ['Scrivi la forma di vedere al passato remoto.','vide','Vide è passato remoto.'],['Scrivi la forma di prendere al passato remoto.','prese','Prese è passato remoto.'],['Chi prese il messaggio?','Sara','Sara è il soggetto sottinteso.'],['Le forme vide e prese sono semplici o composte?','semplici','Sono forme verbali semplici.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...remoto2Texts.map(([title,prompt,rows],i)=>({...remoto2Meta,id:`ver-remoto-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-passato-remoto-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const remoto2Quiz=[
 ['Quale forma è passato remoto di andare per loro?','andarono',['vanno','andremo'],'Andarono è terza persona plurale.'],
 ['Quale forma è passato remoto di vedere per noi?','vedemmo',['vediamo','videro'],'Vedemmo è prima persona plurale.'],
 ['Quale forma è passato remoto di tenere per tu?','tenesti',['tieni','teneste'],'Tenesti è seconda persona singolare.'],
 ['Quale forma è passato remoto di uscire per loro?','uscirono',['escono','uscimmo'],'Uscirono è terza persona plurale.'],
 ['Quale forma è passato remoto di dare per io?','diedi',['do','diedero'],'Diedi è prima persona singolare.'],
 ['Quale forma è passato remoto di potere per voi?','poteste',['potete','potemmo'],'Poteste è seconda persona plurale.'],
 ['In «Ada aprì la finestra», aprì è…','passato remoto',['presente','futuro semplice'],'Aprì è passato remoto.'],
 ['In «Mentre Lia studiava, Ada entrò», entrò indica…','un evento nel racconto',['un gerundio','un evento futuro'],'Entrò presenta l’evento rispetto allo sfondo.'],
 ['In «La classe arrivò e salutò», i verbi presentano…','eventi nel racconto',['un ordine','una previsione futura'],'Arrivò e salutò narrano eventi passati.'],
 ['Quale frase presenta un evento passato?','Lia uscì.',['Domani uscirà.','Ora esce.'],'Uscì è passato remoto.'],
 ['Quale forma completa «Tu ___ spesso» al passato remoto di venire?','venisti',['vieni','veniste'],'Venisti è seconda persona singolare.'],
 ['Quale forma completa «Loro ___ il giornale» al passato remoto di leggere?','lessero',['legge','leggemmo'],'Lessero è terza persona plurale.'],
 ['Quale forma completa «Io ___ acqua» al passato remoto di bere?','bevvi',['beve','bevvero'],'Bevvi è prima persona singolare.'],
 ['Quale forma completa «Voi ___ la risposta» al passato remoto di sapere?','sapeste',['sapemmo','seppero'],'Sapeste è seconda persona plurale.'],
 ['Quale forma è al passato remoto?','tenne',['tiene','terrà'],'Tenne è passato remoto.'],
 ['Quale forma è al passato remoto?','facemmo',['facevamo','faremo'],'Facemmo è passato remoto.'],
 ['In «Lia lesse e poi scrisse», quale azione viene dopo?','scrisse',['lesse','non è indicato'],'Poi colloca la scrittura dopo la lettura.'],
 ['In «Il gatto dormiva quando la porta si aprì», dormiva presenta…','uno sfondo in corso',['un ordine','un participio'],'Dormiva presenta la situazione in svolgimento.'],
 ['Quale coppia contiene due forme del passato remoto?','corsi / lessero',['corro / leggeranno','ho corso / leggevo'],'Corsi e lessero sono passati remoti.'],
 ['Per interpretare il passato remoto conviene osservare…','il contesto del racconto',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce la relazione fra eventi.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...remoto2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...remoto2Meta,id:`ver-remoto-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-passato-remoto-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il passato remoto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Indicativo trapassato remoto v2: i precedenti ID restano disponibili per le bozze.
const traprem2Meta={area:'parole',topicGroup:'Verbi · indicativo trapassato remoto',topic:'Verbi · indicativo trapassato remoto',level:2,pei:false,assessmentOnly:true};
const traprem2Texts=[
 ['Prima di uscire','Dopo che Ada ebbe letto il racconto, uscì. Dopo che ebbe scritto una nota, la consegnò.',[
 ['Scrivi la forma verbale completa della lettura.','ebbe letto','Ebbe letto è trapassato remoto.'],['Scrivi la forma verbale completa della scrittura.','ebbe scritto','Ebbe scritto è trapassato remoto.'],['Quale ausiliare compare nelle due forme?',['avere','ebbe'],'Ebbe è forma di avere.'],['Chi uscì?','Ada','Ada è il soggetto sottinteso.']]],
 ['Un arrivo','Appena Ada e Lia furono arrivate in aula, iniziò la lezione.',[
 ['Scrivi la forma verbale completa dell’arrivo.','furono arrivate','Furono arrivate è trapassato remoto.'],['Scrivi il verbo che indica l’inizio della lezione.','iniziò','Iniziò è passato remoto.'],['Arrivate concorda con Ada e Lia o con la lezione?','Ada e Lia','Arrivate concorda con il soggetto.'],['L’arrivo precede o segue l’inizio della lezione?','precede','Furono arrivate colloca l’arrivo prima.']]],
 ['Una lettera','Dopo che Ada ebbe scritto la lettera, la spedì.',[
 ['Scrivi il participio del trapassato remoto.','scritto','Scritto è il participio.'],['Scrivi l’ausiliare della forma ebbe scritto.',['ebbe','avere'],'Ebbe è passato remoto di avere.'],['Quale azione precede: scrivere o spedire?','scrivere','La scrittura precede la spedizione.'],['Chi spedì la lettera?','Ada','Ada è il soggetto sottinteso.']]],
 ['Un viaggio','Dopo che Sara fu partita, Luca scelse il percorso.',[
 ['Scrivi la forma verbale completa della partenza.','fu partita','Fu partita usa essere al passato remoto.'],['Scrivi il verbo della scelta.','scelse','Scelse è passato remoto.'],['La partenza precede o segue la scelta?','precede','Fu partita colloca la partenza prima.'],['Quale ausiliare compare nella forma fu partita?',['essere','fu'],'Fu è forma di essere.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...traprem2Texts.map(([title,prompt,rows],i)=>({...traprem2Meta,id:`ver-traprem-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-trapassato-remoto-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const traprem2Quiz=[
 ['Quale forma è trapassato remoto di andare per loro, femminile?','furono andate',['hanno andato','fu andata'],'Furono andate concorda con loro femminile.'],
 ['Quale forma è trapassato remoto di vedere per noi?','avemmo visto',['vediamo','ebbero visto'],'Avemmo visto è prima persona plurale.'],
 ['Quale forma è trapassato remoto di fare per tu?','avesti fatto',['fai','aveste fatto'],'Avesti fatto è seconda persona singolare.'],
 ['Quale forma è trapassato remoto di uscire per loro, maschile?','furono usciti',['hanno uscito','fummo usciti'],'Furono usciti è terza persona plurale.'],
 ['Quale forma è trapassato remoto di dare per io?','ebbi dato',['do','ebbero dato'],'Ebbi dato è prima persona singolare.'],
 ['Quale forma completa «Voi ___ potuto» al trapassato remoto?','aveste',['abbiamo','hanno'],'Aveste è passato remoto di avere per voi.'],
 ['In «Ada ebbe nuotato», ebbe nuotato è…','trapassato remoto',['presente','futuro semplice'],'Ebbe nuotato unisce ausiliare remoto e participio.'],
 ['In «Sara fu uscita», uscita concorda con…','Sara',['fu','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Le amiche furono partite», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['In «Dopo che Lia ebbe letto, uscì», la lettura è…','anteriore all’uscita',['posteriore all’uscita','necessariamente simultanea'],'Ebbe letto precede uscì.'],
 ['Quale forma completa «Tu ___ venuto», con soggetto maschile e al trapassato remoto?','fosti',['hai','siete'],'Fosti è passato remoto di essere per tu.'],
 ['Quale forma completa «Loro ___ il giornale» al trapassato remoto di leggere?','ebbero letto',['legge','abbiamo letto'],'Ebbero letto è terza persona plurale.'],
 ['Quale participio completa «Io ebbi ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «Voi aveste ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è al trapassato remoto?','ebbe tenuto',['tiene','terrà'],'Ebbe tenuto è trapassato remoto.'],
 ['Quale forma è al trapassato remoto?','avemmo fatto',['facevamo','faremo'],'Avemmo fatto è trapassato remoto.'],
 ['In «Appena ebbe finito, Ada uscì», quale azione precede?','finire',['uscire','non è indicato'],'Ebbe finito precede uscì.'],
 ['In «Dopo che Lia fu caduta, Ada corse», l’ausiliare di fu caduta è…','essere',['avere','cadere'],'Fu è una forma di essere.'],
 ['Quale coppia contiene due forme del trapassato remoto?','ebbi corso / furono arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare remoto e participio.'],
 ['Per interpretare il trapassato remoto conviene osservare…','il rapporto di anteriorità con un altro evento passato',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce l’anteriorità.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...traprem2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...traprem2Meta,id:`ver-traprem-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-trapassato-remoto-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il trapassato remoto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Indicativo futuro anteriore v2: i precedenti ID restano disponibili per le bozze.
const futant2Meta={area:'parole',topicGroup:'Verbi · indicativo futuro anteriore',topic:'Verbi · indicativo futuro anteriore',level:2,pei:false,assessmentOnly:true};
const futant2Texts=[
 ['Prima di uscire','Dopo che Ada avrà letto il racconto, uscirà. Dopo che avrà scritto una nota, la consegnerà.',[
 ['Scrivi la forma verbale completa della lettura.','avrà letto','Avrà letto è futuro anteriore.'],['Scrivi la forma verbale completa della scrittura.','avrà scritto','Avrà scritto è futuro anteriore.'],['Quale ausiliare compare nelle due forme?',['avere','avrà'],'Avrà è forma di avere.'],['Chi uscirà?','Ada','Ada è il soggetto sottinteso.']]],
 ['Un arrivo','Quando Ada e Lia saranno arrivate in aula, inizierà la lezione.',[
 ['Scrivi la forma verbale completa dell’arrivo.','saranno arrivate','Saranno arrivate è futuro anteriore.'],['Scrivi il verbo che indica l’inizio della lezione.','inizierà','Inizierà è futuro semplice.'],['Arrivate concorda con Ada e Lia o con la lezione?','Ada e Lia','Arrivate concorda con il soggetto.'],['L’arrivo precede o segue l’inizio della lezione?','precede','Saranno arrivate colloca l’arrivo prima.']]],
 ['Una lettera','Dopo che Ada avrà scritto la lettera, la spedirà.',[
 ['Scrivi il participio del futuro anteriore.','scritto','Scritto è il participio.'],['Scrivi l’ausiliare della forma avrà scritto.',['avrà','avere'],'Avrà è futuro di avere.'],['Quale azione precede: scrivere o spedire?','scrivere','La scrittura precede la spedizione.'],['Chi spedirà la lettera?','Ada','Ada è il soggetto sottinteso.']]],
 ['Un viaggio','Dopo che Sara sarà partita, Luca sceglierà il percorso.',[
 ['Scrivi la forma verbale completa della partenza.','sarà partita','Sarà partita usa essere al futuro.'],['Scrivi il verbo della scelta.','sceglierà','Sceglierà è futuro semplice.'],['La partenza precede o segue la scelta?','precede','Sarà partita colloca la partenza prima.'],['Quale ausiliare compare nella forma sarà partita?',['essere','sarà'],'Sarà è forma di essere.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...futant2Texts.map(([title,prompt,rows],i)=>({...futant2Meta,id:`ver-futant-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-futuro-anteriore-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const futant2Quiz=[
 ['Quale forma è futuro anteriore di andare per loro, femminile?','saranno andate',['hanno andato','sarà andata'],'Saranno andate concorda con loro femminile.'],
 ['Quale forma è futuro anteriore di vedere per noi?','avremo visto',['vediamo','avranno visto'],'Avremo visto è prima persona plurale.'],
 ['Quale forma è futuro anteriore di fare per tu?','avrai fatto',['fai','avrete fatto'],'Avrai fatto è seconda persona singolare.'],
 ['Quale forma è futuro anteriore di uscire per loro, maschile?','saranno usciti',['hanno uscito','saremo usciti'],'Saranno usciti è terza persona plurale.'],
 ['Quale forma è futuro anteriore di dare per io?','avrò dato',['do','avranno dato'],'Avrò dato è prima persona singolare.'],
 ['Quale forma completa «Voi ___ potuto» al futuro anteriore?','avrete',['abbiamo','hanno'],'Avrete è futuro di avere per voi.'],
 ['In «Ada avrà nuotato», avrà nuotato è…','futuro anteriore',['presente','passato prossimo'],'Avrà nuotato unisce ausiliare futuro e participio.'],
 ['In «Sara sarà uscita», uscita concorda con…','Sara',['sarà','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Le amiche saranno partite», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['In «Dopo che Lia avrà letto, uscirà», la lettura è…','anteriore all’uscita',['posteriore all’uscita','necessariamente simultanea'],'Avrà letto precede uscirà.'],
 ['Quale forma completa «Tu ___ venuto», con soggetto maschile e al futuro anteriore?','sarai',['hai','siete'],'Sarai è futuro di essere per tu.'],
 ['Quale forma completa «Loro ___ il giornale» al futuro anteriore di leggere?','avranno letto',['legge','abbiamo letto'],'Avranno letto è terza persona plurale.'],
 ['Quale participio completa «Io avrò ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «Voi avrete ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è al futuro anteriore?','avrà tenuto',['tiene','terrà'],'Avrà tenuto è futuro anteriore.'],
 ['Quale forma è al futuro anteriore?','avremo fatto',['facevamo','faremo'],'Avremo fatto è futuro anteriore.'],
 ['In «Quando avrà finito, Ada uscirà», quale azione precede?','finire',['uscire','non è indicato'],'Avrà finito precede uscirà.'],
 ['In «Dopo che Lia sarà caduta, Ada correrà», l’ausiliare di sarà caduta è…','essere',['avere','cadere'],'Sarà è una forma di essere.'],
 ['Quale coppia contiene due forme del futuro anteriore?','avrò corso / saranno arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare futuro e participio.'],
 ['Per interpretare il futuro anteriore nel racconto conviene osservare…','il rapporto di anteriorità con un altro evento futuro',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce l’anteriorità.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...futant2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...futant2Meta,id:`ver-futant-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'indicativo-futuro-anteriore-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il futuro anteriore',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Congiuntivo presente v2: i precedenti ID restano disponibili per le bozze.
const congp2Meta={area:'parole',topicGroup:'Verbi · congiuntivo presente',topic:'Verbi · congiuntivo presente',level:2,pei:false,assessmentOnly:true};
const congp2Texts=[
 ['Un desiderio','Ada spera che Lia arrivi presto. Desidera che loro leggano il messaggio.',[
 ['Scrivi il verbo riferito a Lia.','arrivi','Arrivi è congiuntivo presente.'],['Scrivi il verbo riferito a loro.','leggano','Leggano è terza persona plurale.'],['Quale verbo introduce il desiderio nella prima frase?','spera','Spera introduce la subordinata.'],['Chi spera?','Ada','Ada è il soggetto.']]],
 ['Una concessione','Benché piova, Marta esce. Sebbene sia tardi, Luca resta.',[
 ['Scrivi il verbo riferito alla pioggia.','piova','Piova è congiuntivo presente.'],['Scrivi la forma di essere nel brano.','sia','Sia è congiuntivo presente.'],['Quale parola introduce la prima concessiva?','benché','Benché introduce la subordinata.'],['Chi resta?','Luca','Luca è il soggetto.']]],
 ['Forme di essere e avere','Credo che loro siano pronti e che noi abbiamo tempo.',[
 ['Scrivi la forma di essere nel brano.','siano','Siano è terza persona plurale.'],['Scrivi la forma di avere nel brano.','abbiamo','Abbiamo è prima persona plurale.'],['Siano è singolare o plurale?','plurale','Siano è plurale.'],['Abbiamo è prima o terza persona plurale?',['prima','prima persona','prima persona plurale','la prima','la prima persona','la prima persona plurale'],'Abbiamo è prima persona plurale.']]],
 ['Una possibilità','È possibile che Sara venga presto e che porti una nota.',[
 ['Scrivi la forma di venire.','venga','Venga è congiuntivo presente.'],['Scrivi la forma di portare.','porti','Porti è congiuntivo presente.'],['Chi può venire?','Sara','Sara è il soggetto.'],['Il modo di venga è indicativo o congiuntivo?','congiuntivo','Venga è congiuntivo presente.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...congp2Texts.map(([title,prompt,rows],i)=>({...congp2Meta,id:`ver-congp-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiuntivo-presente-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const congp2Quiz=[
 ['Quale forma è congiuntivo presente di essere per loro?','siano',['sono','saremo'],'Siano è terza persona plurale.'],
 ['Quale forma è congiuntivo presente di vedere per noi?','vediamo',['vedete','vedranno'],'Vediamo è prima persona plurale.'],
 ['Quale forma completa «Spero che tu ___ il libro» al congiuntivo presente di tenere?','tenga',['tieni','terrete'],'Tenga è seconda persona singolare nel contesto.'],
 ['Quale forma è congiuntivo presente di uscire per loro?','escano',['escono','usciremo'],'Escano è terza persona plurale.'],
 ['Quale forma completa «Spero che io ___ una risposta» al congiuntivo presente di dare?','dia',['do','daranno'],'Dia è prima persona singolare nel contesto.'],
 ['Quale forma è congiuntivo presente di potere per voi?','possiate',['potete','potremo'],'Possiate è seconda persona plurale.'],
 ['In «Spero che Ada nuoti», nuoti è…','congiuntivo presente',['infinito','gerundio'],'Nuoti dipende da spero che.'],
 ['In «Benché Lia sia stanca, esce», sia è una forma…','di congiuntivo presente',['di imperativo','di infinito'],'Sia è congiuntivo presente di essere.'],
 ['In «È possibile che inizi la lezione», inizi è al…','congiuntivo presente',['passato remoto','gerundio'],'Inizi è congiuntivo presente.'],
 ['Quale frase contiene un congiuntivo presente?','Spero che Lia legga.',['Lia legge.','Lia leggerà.'],'Legga è congiuntivo presente.'],
 ['Quale forma completa «Spero che tu ___» al congiuntivo presente di scegliere?','scelga',['scegli','sceglierete'],'Scelga è seconda persona singolare nel contesto.'],
 ['Quale forma completa «Spero che loro ___ il giornale» al congiuntivo presente di leggere?','leggano',['legge','leggeremo'],'Leggano è terza persona plurale.'],
 ['Quale forma completa «Spero che io ___ acqua» al congiuntivo presente di bere?','beva',['beve','berrò'],'Beva è prima persona singolare nel contesto.'],
 ['Quale forma completa «Spero che voi ___ la risposta» al congiuntivo presente di sapere?','sappiate',['sapremo','sapranno'],'Sappiate è seconda persona plurale.'],
 ['Quale forma è congiuntivo presente di tenere per loro?','tengano',['tiene','terrà'],'Tengano è terza persona plurale.'],
 ['Quale forma è congiuntivo presente di fare per noi?','facciamo',['facevamo','faremo'],'Facciamo è prima persona plurale.'],
 ['In «È necessario che tu studi», studi è…','congiuntivo presente',['imperativo','participio'],'Studi è congiuntivo presente nella subordinata.'],
 ['In «Sebbene Luca dorma, la luce è accesa», dorma è nella subordinata…','concessiva',['temporale','locativa'],'Sebbene introduce una concessiva.'],
 ['Quale coppia contiene due forme del congiuntivo presente?','venga / siano',['veniva / saranno','è venuto / leggeva'],'Venga e siano sono congiuntivi presenti.'],
 ['Per identificare una forma verbale conviene osservare…','persona e contesto',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce forme coincidenti.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...congp2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...congp2Meta,id:`ver-congp-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiuntivo-presente-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il congiuntivo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Congiuntivo imperfetto v2: i precedenti ID restano disponibili per le bozze.
const congi2Meta={area:'parole',topicGroup:'Verbi · congiuntivo imperfetto',topic:'Verbi · congiuntivo imperfetto',level:2,pei:false,assessmentOnly:true};
const congi2Texts=[
 ['Un desiderio','Ada sperava che Lia arrivasse presto. Desiderava che loro leggessero il messaggio.',[
 ['Scrivi il verbo riferito a Lia.','arrivasse','Arrivasse è congiuntivo imperfetto.'],['Scrivi il verbo riferito a loro.','leggessero','Leggessero è terza persona plurale.'],['Quale verbo introduce il desiderio nella prima frase?','sperava','Sperava introduce la subordinata.'],['Chi sperava?','Ada','Ada è il soggetto.']]],
 ['Una concessione','Benché piovesse, Marta uscì. Sebbene fosse tardi, Luca restò.',[
 ['Scrivi il verbo riferito alla pioggia.','piovesse','Piovesse è congiuntivo imperfetto.'],['Scrivi la forma di essere nel brano.','fosse','Fosse è congiuntivo imperfetto.'],['Quale parola introduce la prima concessiva?','benché','Benché introduce la subordinata.'],['Chi restò?','Luca','Luca è il soggetto.']]],
 ['Forme di essere e avere','Credevo che loro fossero pronti e che noi avessimo tempo.',[
 ['Scrivi la forma di essere nel brano.','fossero','Fossero è terza persona plurale.'],['Scrivi la forma di avere nel brano.','avessimo','Avessimo è prima persona plurale.'],['Fossero è singolare o plurale?','plurale','Fossero è plurale.'],['Avessimo è prima o terza persona plurale?',['prima','prima persona','prima persona plurale','la prima','la prima persona','la prima persona plurale'],'Avessimo è prima persona plurale.']]],
 ['Un’ipotesi','Se Sara avesse tempo, leggerebbe una storia.',[
 ['Scrivi la forma di avere nella subordinata.','avesse','Avesse è congiuntivo imperfetto.'],['Scrivi la forma verbale della principale.','leggerebbe','Leggerebbe è condizionale presente.'],['Chi leggerebbe?','Sara','Sara è il soggetto.'],['Il modo di avesse è indicativo o congiuntivo?','congiuntivo','Avesse è congiuntivo imperfetto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...congi2Texts.map(([title,prompt,rows],i)=>({...congi2Meta,id:`ver-congi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiuntivo-imperfetto-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const congi2Quiz=[
 ['Quale forma è congiuntivo imperfetto di essere per loro?','fossero',['sono','saremo'],'Fossero è terza persona plurale.'],
 ['Quale forma è congiuntivo imperfetto di vedere per noi?','vedessimo',['vedete','vedranno'],'Vedessimo è prima persona plurale.'],
 ['Quale forma completa «Speravo che tu ___ il libro» al congiuntivo imperfetto di tenere?','tenessi',['tieni','terrete'],'Tenessi è seconda persona singolare nel contesto.'],
 ['Quale forma è congiuntivo imperfetto di uscire per loro?','uscissero',['escono','usciremo'],'Uscissero è terza persona plurale.'],
 ['Quale forma completa «Speravo che io ___ una risposta» al congiuntivo imperfetto di dare?','dessi',['do','daranno'],'Dessi è prima persona singolare nel contesto.'],
 ['Quale forma è congiuntivo imperfetto di potere per voi?','poteste',['potete','potremo'],'Poteste è seconda persona plurale.'],
 ['In «Speravo che Ada nuotasse», nuotasse è…','congiuntivo imperfetto',['infinito','gerundio'],'Nuotasse dipende da speravo che.'],
 ['In «Benché Lia fosse stanca, uscì», fosse è una forma…','di congiuntivo imperfetto',['di imperativo','di infinito'],'Fosse è congiuntivo imperfetto di essere.'],
 ['In «Era possibile che iniziasse la lezione», iniziasse è al…','congiuntivo imperfetto',['passato remoto','gerundio'],'Iniziasse è congiuntivo imperfetto.'],
 ['Quale frase contiene un congiuntivo imperfetto?','Speravo che Lia leggesse.',['Lia leggeva.','Lia leggerà.'],'Leggesse è congiuntivo imperfetto.'],
 ['Quale forma completa «Speravo che tu ___» al congiuntivo imperfetto di scegliere?','scegliessi',['scegli','sceglierete'],'Scegliessi è seconda persona singolare nel contesto.'],
 ['Quale forma completa «Speravo che loro ___ il giornale» al congiuntivo imperfetto di leggere?','leggessero',['legge','leggeremo'],'Leggessero è terza persona plurale.'],
 ['Quale forma completa «Speravo che io ___ acqua» al congiuntivo imperfetto di bere?','bevessi',['beve','berrò'],'Bevessi è prima persona singolare nel contesto.'],
 ['Quale forma completa «Speravo che voi ___ la risposta» al congiuntivo imperfetto di sapere?','sapeste',['sapremo','sapranno'],'Sapeste è seconda persona plurale.'],
 ['Quale forma è congiuntivo imperfetto di tenere per loro?','tenessero',['tiene','terrà'],'Tenessero è terza persona plurale.'],
 ['Quale forma è congiuntivo imperfetto di fare per noi?','facessimo',['facevamo','faremo'],'Facessimo è prima persona plurale.'],
 ['In «Se tu studiassi, capiresti», studiassi è…','congiuntivo imperfetto',['imperativo','participio'],'Studiassi è congiuntivo imperfetto nella subordinata ipotetica.'],
 ['In «Sebbene Luca dormisse, la luce era accesa», dormisse è nella subordinata…','concessiva',['temporale','locativa'],'Sebbene introduce una concessiva.'],
 ['Quale coppia contiene due forme del congiuntivo imperfetto?','venisse / fossero',['veniva / saranno','è venuto / leggeva'],'Venisse e fossero sono congiuntivi imperfetti.'],
 ['Per identificare una forma verbale conviene osservare…','persona e contesto',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce forme coincidenti.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...congi2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...congi2Meta,id:`ver-congi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiuntivo-imperfetto-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il congiuntivo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Congiuntivo passato v2: i precedenti ID restano disponibili per le bozze.
const congpass2Meta={area:'parole',topicGroup:'Verbi · congiuntivo passato',topic:'Verbi · congiuntivo passato',level:2,pei:false,assessmentOnly:true};
const congpass2Texts=[
 ['Una lettura','Credo che Lia abbia letto il racconto. Penso che abbia scritto una nota.',[
 ['Scrivi la forma verbale completa della lettura.','abbia letto','Abbia letto è congiuntivo passato.'],['Scrivi la forma verbale completa della scrittura.','abbia scritto','Abbia scritto è congiuntivo passato.'],['Quale ausiliare compare nelle due forme?',['avere','abbia'],'Abbia è forma di avere.'],['Chi avrebbe scritto la nota secondo chi parla?','Lia','Lia è il soggetto sottinteso.']]],
 ['Un arrivo','Credo che Ada e Lia siano arrivate in aula. Spero che abbiano salutato Marta.',[
 ['Scrivi la forma verbale completa dell’arrivo.','siano arrivate','Siano arrivate è congiuntivo passato.'],['Scrivi la forma verbale completa del saluto.','abbiano salutato','Abbiano salutato è congiuntivo passato.'],['Arrivate concorda con Ada e Lia o con Marta?','Ada e Lia','Arrivate concorda con il soggetto.'],['Quale ausiliare compare nella forma abbiano salutato?',['avere','abbiano'],'Abbiano è forma di avere.']]],
 ['Una lettera','La lettera? Credo che Ada l’abbia scritta ieri.',[
 ['Scrivi il participio del verbo.','scritta','Scritta è il participio.'],['Il pronome l’ riprende la lettera o Ada?',['la lettera','lettera'],'L’ riprende la lettera.'],['Scritta è femminile o maschile?','femminile','Scritta concorda con lettera.'],['Scrivi l’ausiliare presente nella forma verbale.',['abbia','avere'],'Abbia è congiuntivo presente di avere.']]],
 ['Un viaggio','Penso che Sara sia partita ieri. Luca ha scelto il percorso.',[
 ['Scrivi la forma verbale completa della partenza.','sia partita','Sia partita usa essere al congiuntivo presente.'],['Scrivi il verbo completo della scelta.','ha scelto','Ha scelto è passato prossimo.'],['La partenza è presentata come anteriore o posteriore al momento in cui chi parla pensa?','anteriore','Sia partita ieri colloca la partenza prima.'],['Quale ausiliare compare nella forma sia partita?',['essere','sia'],'Sia è forma di essere.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...congpass2Texts.map(([title,prompt,rows],i)=>({...congpass2Meta,id:`ver-congpass-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiuntivo-passato-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const congpass2Quiz=[
 ['Quale forma è congiuntivo passato di andare per loro, femminile?','siano andate',['hanno andato','sia andata'],'Siano andate concorda con loro femminile.'],
 ['Quale forma è congiuntivo passato di vedere per noi?','abbiamo visto',['vediamo','abbiano visto'],'Abbiamo visto è prima persona plurale nel contesto.'],
 ['Quale forma completa «Credo che tu ___» al congiuntivo passato di fare?','abbia fatto',['fai','abbiate fatto'],'Abbia fatto è seconda persona singolare nel contesto.'],
 ['Quale forma è congiuntivo passato di uscire per loro, maschile?','siano usciti',['hanno uscito','siamo usciti'],'Siano usciti è terza persona plurale.'],
 ['Quale forma completa «Credo che io ___» al congiuntivo passato di dare?','abbia dato',['do','abbiano dato'],'Abbia dato è prima persona singolare nel contesto.'],
 ['Quale forma completa «Credo che voi ___ potuto»?','abbiate',['abbiamo','hanno'],'Abbiate è congiuntivo presente di avere per voi.'],
 ['In «Credo che Ada abbia nuotato», abbia nuotato è…','congiuntivo passato',['presente indicativo','futuro semplice'],'Abbia nuotato unisce ausiliare e participio.'],
 ['In «Credo che Sara sia uscita», uscita concorda con…','Sara',['sia','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Credo che le amiche siano partite», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['In «Credo che Lia abbia letto ieri», la lettura è…','anteriore al momento in cui credo',['posteriore a quel momento','necessariamente simultanea'],'Abbia letto ieri presenta la lettura come precedente.'],
 ['Quale forma completa «Credo che tu ___ venuto», con soggetto maschile?','sia',['hai','siete'],'Sia è congiuntivo presente di essere per tu.'],
 ['Quale forma completa «Credo che loro ___ il giornale» al congiuntivo passato di leggere?','abbiano letto',['legge','abbiamo letto'],'Abbiano letto è terza persona plurale.'],
 ['Quale participio completa «Credo che io abbia ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «Credo che voi abbiate ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è al congiuntivo passato?','abbia tenuto',['tiene','terrà'],'Abbia tenuto è congiuntivo passato.'],
 ['Quale forma è al congiuntivo passato?','abbiamo fatto',['facevamo','faremo'],'Abbiamo fatto può essere congiuntivo passato di noi.'],
 ['In «Credo che le foto tu le abbia viste», viste concorda con…','le foto',['tu','abbia'],'Le riprende foto e precede il verbo.'],
 ['In «Credo che Lia sia caduta», l’ausiliare è…','essere',['avere','cadere'],'Sia è una forma di essere.'],
 ['Quale coppia contiene due forme del congiuntivo passato?','abbia corso / siano arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare al congiuntivo presente e participio.'],
 ['Per interpretare il congiuntivo passato conviene osservare…','il rapporto con il verbo reggente e il contesto',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce la relazione temporale.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...congpass2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...congpass2Meta,id:`ver-congpass-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiuntivo-passato-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il congiuntivo passato',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Congiuntivo trapassato v2: i precedenti ID restano disponibili per le bozze.
const congtrap2Meta={area:'parole',topicGroup:'Verbi · congiuntivo trapassato',topic:'Verbi · congiuntivo trapassato',level:2,pei:false,assessmentOnly:true};
const congtrap2Texts=[
 ['Una lettura','Credevo che Lia avesse letto il racconto. Pensavo che avesse scritto una nota.',[
 ['Scrivi la forma verbale completa della lettura.','avesse letto','Avesse letto è congiuntivo trapassato.'],['Scrivi la forma verbale completa della scrittura.','avesse scritto','Avesse scritto è congiuntivo trapassato.'],['Quale ausiliare compare nelle due forme?',['avere','avesse'],'Avesse è forma di avere.'],['Chi pensavo avesse scritto la nota?','Lia','Lia è il soggetto sottinteso.']]],
 ['Un arrivo','Credevo che Ada e Lia fossero arrivate in aula. Speravo che avessero salutato Marta.',[
 ['Scrivi la forma verbale completa dell’arrivo.','fossero arrivate','Fossero arrivate è congiuntivo trapassato.'],['Scrivi la forma verbale completa del saluto.','avessero salutato','Avessero salutato è congiuntivo trapassato.'],['Arrivate concorda con Ada e Lia o con Marta?','Ada e Lia','Arrivate concorda con il soggetto.'],['Quale ausiliare compare nella forma avessero salutato?',['avere','avessero'],'Avessero è forma di avere.']]],
 ['Una lettera','La lettera? Credevo che Ada l’avesse scritta il giorno prima.',[
 ['Scrivi il participio del verbo.','scritta','Scritta è il participio.'],['Il pronome l’ riprende la lettera o Ada?',['la lettera','lettera'],'L’ riprende la lettera.'],['Scritta è femminile o maschile?','femminile','Scritta concorda con lettera.'],['Scrivi l’ausiliare presente nella forma verbale.',['avesse','avere'],'Avesse è congiuntivo imperfetto di avere.']]],
 ['Un’ipotesi','Se Sara fosse partita prima, sarebbe arrivata in tempo.',[
 ['Scrivi la forma verbale completa della partenza.','fosse partita','Fosse partita usa essere al congiuntivo imperfetto.'],['Scrivi la forma verbale completa dell’arrivo.','sarebbe arrivata','Sarebbe arrivata è condizionale passato.'],['La partenza è presentata come anteriore o posteriore all’arrivo?','anteriore','Fosse partita colloca la partenza prima.'],['Quale ausiliare compare nella forma fosse partita?',['essere','fosse'],'Fosse è forma di essere.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...congtrap2Texts.map(([title,prompt,rows],i)=>({...congtrap2Meta,id:`ver-congtrap-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiuntivo-trapassato-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const congtrap2Quiz=[
 ['Quale forma è congiuntivo trapassato di andare per loro, femminile?','fossero andate',['hanno andato','fosse andata'],'Fossero andate concorda con loro femminile.'],
 ['Quale forma è congiuntivo trapassato di vedere per noi?','avessimo visto',['vediamo','avessero visto'],'Avessimo visto è prima persona plurale.'],
 ['Quale forma completa «Credevo che tu ___» al congiuntivo trapassato di fare?','avessi fatto',['fai','aveste fatto'],'Avessi fatto è seconda persona singolare nel contesto.'],
 ['Quale forma è congiuntivo trapassato di uscire per loro, maschile?','fossero usciti',['hanno uscito','fossimo usciti'],'Fossero usciti è terza persona plurale.'],
 ['Quale forma completa «Credevo che io ___» al congiuntivo trapassato di dare?','avessi dato',['do','avessero dato'],'Avessi dato è prima persona singolare nel contesto.'],
 ['Quale forma completa «Credevo che voi ___ potuto»?','aveste',['abbiamo','hanno'],'Aveste è congiuntivo imperfetto di avere per voi.'],
 ['In «Credevo che Ada avesse nuotato», avesse nuotato è…','congiuntivo trapassato',['presente indicativo','futuro semplice'],'Avesse nuotato unisce ausiliare e participio.'],
 ['In «Credevo che Sara fosse uscita», uscita concorda con…','Sara',['fosse','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Credevo che le amiche fossero partite», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['In «Credevo che Lia avesse letto il giorno prima», la lettura è…','anteriore al momento in cui credevo',['posteriore a quel momento','necessariamente simultanea'],'Avesse letto il giorno prima presenta la lettura come precedente.'],
 ['Quale forma completa «Credevo che tu ___ venuto», con soggetto maschile?','fossi',['hai','siete'],'Fossi è congiuntivo imperfetto di essere per tu.'],
 ['Quale forma completa «Credevo che loro ___ il giornale» al congiuntivo trapassato di leggere?','avessero letto',['legge','abbiamo letto'],'Avessero letto è terza persona plurale.'],
 ['Quale participio completa «Credevo che io avessi ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «Credevo che voi aveste ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è al congiuntivo trapassato?','avesse tenuto',['tiene','terrà'],'Avesse tenuto è congiuntivo trapassato.'],
 ['Quale forma è al congiuntivo trapassato?','avessimo fatto',['facevamo','faremo'],'Avessimo fatto è congiuntivo trapassato.'],
 ['In «Credevo che le foto tu le avessi viste», viste concorda con…','le foto',['tu','avessi'],'Le riprende foto e precede il verbo.'],
 ['In «Credevo che Lia fosse caduta», l’ausiliare è…','essere',['avere','cadere'],'Fosse è una forma di essere.'],
 ['Quale coppia contiene due forme del congiuntivo trapassato?','avessi corso / fossero arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare al congiuntivo imperfetto e participio.'],
 ['Per interpretare il congiuntivo trapassato conviene osservare…','il rapporto con il verbo reggente e il contesto',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce la relazione temporale.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...congtrap2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...congtrap2Meta,id:`ver-congtrap-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiuntivo-trapassato-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il congiuntivo trapassato',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Condizionale presente v2: i precedenti ID restano disponibili per le bozze.
const condp2Meta={area:'parole',topicGroup:'Verbi · condizionale presente',topic:'Verbi · condizionale presente',level:2,pei:false,assessmentOnly:true};
const condp2Texts=[
 ['Un’ipotesi','Se Ada avesse tempo, leggerebbe il racconto. Poi scriverebbe una nota.',[
 ['Scrivi il verbo che indica la lettura.','leggerebbe','Leggerebbe è condizionale presente.'],['Scrivi il verbo che indica la scrittura.','scriverebbe','Scriverebbe è condizionale presente.'],['Quale forma verbale compare nell’ipotesi?','avesse','Avesse è congiuntivo imperfetto.'],['Chi leggerebbe?','Ada','Ada è il soggetto.']]],
 ['Una richiesta','Lia chiede ad Ada: «Mi passeresti il libro?». Ada risponde: «Te lo darei volentieri».',[
 ['Scrivi la forma verbale della richiesta.','passeresti','Passeresti è condizionale presente.'],['Scrivi la forma verbale della risposta.','darei','Darei è condizionale presente.'],['La richiesta è cortese o un ordine diretto?','cortese','Il condizionale attenua la richiesta.'],['Chi risponde?','Ada','Ada risponde a Lia.']]],
 ['Forme di essere e avere','Con più tempo, Ada e Lia sarebbero pronte. Noi avremmo una proposta.',[
 ['Scrivi la forma di essere nel brano.','sarebbero','Sarebbero è terza persona plurale.'],['Scrivi la forma di avere nel brano.','avremmo','Avremmo è prima persona plurale.'],['Sarebbero è singolare o plurale?','plurale','Sarebbero è plurale.'],['Avremmo è prima o terza persona plurale?',['prima','prima persona','prima persona plurale','la prima','la prima persona','la prima persona plurale'],'Avremmo è prima persona plurale.']]],
 ['Un desiderio','Sara vorrebbe visitare la mostra e sceglierebbe una guida.',[
 ['Scrivi la forma di volere.','vorrebbe','Vorrebbe è condizionale presente.'],['Scrivi la forma di scegliere.','sceglierebbe','Sceglierebbe è condizionale presente.'],['Chi vorrebbe visitare la mostra?','Sara','Sara è il soggetto.'],['Il modo di vorrebbe è indicativo o condizionale?','condizionale','Vorrebbe è condizionale presente.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...condp2Texts.map(([title,prompt,rows],i)=>({...condp2Meta,id:`ver-condp-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'condizionale-presente-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const condp2Quiz=[
 ['Quale forma è condizionale presente di essere per loro?','sarebbero',['sono','saremo'],'Sarebbero è terza persona plurale.'],
 ['Quale forma è condizionale presente di vedere per noi?','vedremmo',['vedete','vedranno'],'Vedremmo è prima persona plurale.'],
 ['Quale forma è condizionale presente di tenere per tu?','terresti',['tieni','terrete'],'Terresti è seconda persona singolare.'],
 ['Quale forma è condizionale presente di uscire per loro?','uscirebbero',['escono','usciremo'],'Uscirebbero è terza persona plurale.'],
 ['Quale forma è condizionale presente di dare per io?','darei',['do','daranno'],'Darei è prima persona singolare.'],
 ['Quale forma è condizionale presente di potere per voi?','potreste',['potete','potremo'],'Potreste è seconda persona plurale.'],
 ['In «Se potesse, Ada nuoterebbe», nuoterebbe è…','condizionale presente',['infinito','gerundio'],'Nuoterebbe esprime la conseguenza dell’ipotesi.'],
 ['In «Mi aiuteresti?», aiuteresti rende la richiesta…','cortese',['un evento certamente passato','un participio'],'Il condizionale attenua la richiesta.'],
 ['In «Vorrei un tè», vorrei esprime…','un desiderio',['un gerundio','un imperativo'],'Vorrei esprime un desiderio.'],
 ['Quale frase contiene un condizionale presente?','Lia leggerebbe.',['Lia leggeva.','Lia leggerà.'],'Leggerebbe è condizionale presente.'],
 ['Quale forma completa «Tu ___» al condizionale presente di scegliere?','sceglieresti',['scegli','sceglierete'],'Sceglieresti è seconda persona singolare.'],
 ['Quale forma completa «Loro ___ il giornale» al condizionale presente di leggere?','leggerebbero',['legge','leggeremo'],'Leggerebbero è terza persona plurale.'],
 ['Quale forma completa «Io ___ acqua» al condizionale presente di bere?','berrei',['beve','berrò'],'Berrei è prima persona singolare.'],
 ['Quale forma completa «Voi ___ la risposta» al condizionale presente di sapere?','sapreste',['sapremo','sapranno'],'Sapreste è seconda persona plurale.'],
 ['Quale forma è condizionale presente di tenere per loro?','terrebbero',['tiene','terrà'],'Terrebbero è terza persona plurale.'],
 ['Quale forma è condizionale presente di fare per noi?','faremmo',['facevamo','faremo'],'Faremmo è prima persona plurale.'],
 ['In «Se tu studiassi, capiresti», capiresti è…','condizionale presente',['imperativo','participio'],'Capiresti è condizionale presente.'],
 ['In «Se Luca avesse tempo, dormirebbe», dormirebbe è nella…','conseguenza dell’ipotesi',['subordinata introdotta da se','locativa'],'Dormirebbe presenta la conseguenza.'],
 ['Quale coppia contiene due forme del condizionale presente?','verrei / sarebbero',['veniva / saranno','è venuto / leggeva'],'Verrei e sarebbero sono condizionali presenti.'],
 ['Per interpretare il condizionale conviene osservare…','persona e contesto',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce il valore della forma.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...condp2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...condp2Meta,id:`ver-condp-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'condizionale-presente-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il condizionale',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Condizionale passato v2: i precedenti ID restano disponibili per le bozze.
const condpass2Meta={area:'parole',topicGroup:'Verbi · condizionale passato',topic:'Verbi · condizionale passato',level:2,pei:false,assessmentOnly:true};
const condpass2Texts=[
 ['Un’ipotesi','Se Ada avesse avuto tempo, avrebbe letto il racconto. Avrebbe scritto anche una nota.',[
 ['Scrivi la forma verbale completa della lettura.','avrebbe letto','Avrebbe letto è condizionale passato.'],['Scrivi la forma verbale completa della scrittura.','avrebbe scritto','Avrebbe scritto è condizionale passato.'],['Quale ausiliare compare nelle due forme?',['avere','avrebbe'],'Avrebbe è forma di avere.'],['Chi avrebbe scritto la nota?','Ada','Ada è il soggetto sottinteso.']]],
 ['Un arrivo','Se fossero partite prima, Ada e Lia sarebbero arrivate in aula. Avrebbero salutato Marta.',[
 ['Scrivi la forma verbale completa dell’arrivo.','sarebbero arrivate','Sarebbero arrivate è condizionale passato.'],['Scrivi la forma verbale completa del saluto.','avrebbero salutato','Avrebbero salutato è condizionale passato.'],['Arrivate concorda con Ada e Lia o con Marta?','Ada e Lia','Arrivate concorda con il soggetto.'],['Quale ausiliare compare nella forma avrebbero salutato?',['avere','avrebbero'],'Avrebbero è forma di avere.']]],
 ['Una lettera','La lettera? Ada l’avrebbe scritta con più tempo.',[
 ['Scrivi il participio del verbo.','scritta','Scritta è il participio.'],['Il pronome l’ riprende la lettera o Ada?',['la lettera','lettera'],'L’ riprende la lettera.'],['Scritta è femminile o maschile?','femminile','Scritta concorda con lettera.'],['Scrivi l’ausiliare presente nella forma verbale.',['avrebbe','avere'],'Avrebbe è condizionale presente di avere.']]],
 ['Una previsione','Sara sapeva che sarebbe partita il giorno dopo.',[
 ['Scrivi la forma verbale completa della partenza.','sarebbe partita','Sarebbe partita usa essere al condizionale presente.'],['Scrivi il verbo che introduce la previsione.','sapeva','Sapeva è imperfetto.'],['La partenza è anteriore o posteriore al momento in cui Sara sapeva?','posteriore','Il giorno dopo indica posteriorità nel passato.'],['Quale ausiliare compare nella forma sarebbe partita?',['essere','sarebbe'],'Sarebbe è forma di essere.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...condpass2Texts.map(([title,prompt,rows],i)=>({...condpass2Meta,id:`ver-condpass-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'condizionale-passato-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const condpass2Quiz=[
 ['Quale forma è condizionale passato di andare per loro, femminile?','sarebbero andate',['hanno andato','sarebbe andata'],'Sarebbero andate concorda con loro femminile.'],
 ['Quale forma è condizionale passato di vedere per noi?','avremmo visto',['vediamo','avrebbero visto'],'Avremmo visto è prima persona plurale.'],
 ['Quale forma è condizionale passato di fare per tu?','avresti fatto',['fai','avreste fatto'],'Avresti fatto è seconda persona singolare.'],
 ['Quale forma è condizionale passato di uscire per loro, maschile?','sarebbero usciti',['hanno uscito','saremmo usciti'],'Sarebbero usciti è terza persona plurale.'],
 ['Quale forma è condizionale passato di dare per io?','avrei dato',['do','avrebbero dato'],'Avrei dato è prima persona singolare.'],
 ['Quale forma completa «Voi ___ potuto» al condizionale passato?','avreste',['abbiamo','hanno'],'Avreste è condizionale presente di avere per voi.'],
 ['In «Ada avrebbe nuotato», avrebbe nuotato è…','condizionale passato',['presente indicativo','futuro semplice'],'Avrebbe nuotato unisce ausiliare e participio.'],
 ['In «Sara sarebbe uscita», uscita concorda con…','Sara',['sarebbe','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Le amiche sarebbero partite», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['In «Sapevo che Lia sarebbe partita il giorno dopo», la partenza è…','posteriore al momento in cui sapevo',['anteriore a quel momento','necessariamente simultanea'],'Sarebbe partita esprime futuro nel passato.'],
 ['Quale forma completa «Tu ___ venuto», con soggetto maschile e al condizionale passato?','saresti',['hai','siete'],'Saresti è condizionale presente di essere per tu.'],
 ['Quale forma completa «Loro ___ il giornale» al condizionale passato di leggere?','avrebbero letto',['legge','abbiamo letto'],'Avrebbero letto è terza persona plurale.'],
 ['Quale participio completa «Io avrei ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «Voi avreste ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è al condizionale passato?','avrebbe tenuto',['tiene','terrà'],'Avrebbe tenuto è condizionale passato.'],
 ['Quale forma è al condizionale passato?','avremmo fatto',['facevamo','faremo'],'Avremmo fatto è condizionale passato.'],
 ['In «Se avessi studiato, avrei capito», avrei capito esprime…','la conseguenza dell’ipotesi',['un comando','un participio isolato'],'Avrei capito presenta la conseguenza.'],
 ['In «Lia sarebbe caduta», l’ausiliare è…','essere',['avere','cadere'],'Sarebbe è una forma di essere.'],
 ['Quale coppia contiene due forme del condizionale passato?','avrei corso / sarebbero arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare al condizionale presente e participio.'],
 ['Per interpretare il condizionale passato conviene osservare…','il rapporto con il verbo reggente e il contesto',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce la relazione temporale.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...condpass2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...condpass2Meta,id:`ver-condpass-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'condizionale-passato-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il condizionale passato',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Imperativo presente v2: i precedenti ID restano disponibili per le bozze.
const imperat2Meta={area:'parole',topicGroup:'Verbi · imperativo presente',topic:'Verbi · imperativo presente',level:2,pei:false,assessmentOnly:true};
const imperat2Texts=[
 ['Un invito','Lia dice ad Ada: «Apri il libro!». Poi dice alla classe: «Leggete la pagina!».',[
 ['Scrivi il verbo dell’invito rivolto ad Ada.','apri','Apri è seconda persona singolare.'],['Scrivi il verbo dell’invito rivolto alla classe.','leggete','Leggete è seconda persona plurale.'],['L’invito alla classe è singolare o plurale?','plurale','Leggete si rivolge a voi.'],['Chi parla?','Lia','Lia pronuncia gli inviti.']]],
 ['Un divieto','Ada dice a Luca: «Non correre!». Poi aggiunge: «Aspetta qui!».',[
 ['Scrivi la forma verbale del divieto senza non.','correre','Per tu il negativo usa non + infinito.'],['Scrivi il verbo dell’invito affermativo.','aspetta','Aspetta è imperativo per tu.'],['Il divieto è rivolto a tu o voi?','tu','Ada si rivolge a Luca.'],['Chi pronuncia il divieto?','Ada','Ada parla a Luca.']]],
 ['Un pronome','Il libro è sul banco. Lia dice ad Ada: «Aprilo!».',[
 ['Scrivi il pronome unito al comando.','lo','Lo riprende il libro.'],['Scrivi il comando senza pronome.','apri','Apri è imperativo per tu.'],['Il pronome riprende il libro o Lia?',['il libro','libro'],'Lo riprende il libro.'],['Chi parla?','Lia','Lia si rivolge ad Ada.']]],
 ['Una richiesta cortese','La docente dice a una persona: «Si accomodi, per favore».',[
 ['Scrivi la forma verbale della richiesta.',['accomodi','si accomodi'],'Accomodi è forma di cortesia.'],['La richiesta si rivolge a una persona o a molte?',['una','una persona'],'La docente si rivolge a una persona.'],['Scrivi la parola che rende esplicita la cortesia.',['favore','per favore'],'Per favore attenua la richiesta.'],['Chi parla?',['la docente','docente'],'La docente pronuncia la richiesta.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...imperat2Texts.map(([title,prompt,rows],i)=>({...imperat2Meta,id:`ver-imperat-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'imperativo-presente-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const imperat2Quiz=[
 ['Quale forma è un comando affermativo di andare per tu?','va’',['andate','andremo'],'Va’ è una grafia dell’imperativo per tu.'],
 ['Quale forma è un comando affermativo di leggere per voi?','leggete',['legge','leggeranno'],'Leggete è seconda persona plurale.'],
 ['Quale forma completa il comando per tu «Non ___»?','scrivere',['scrive','scriverete'],'Il negativo di tu usa non + infinito.'],
 ['Quale forma è un’esortazione per noi?','partiamo!',['partono','partiranno'],'Partiamo può esprimere un’esortazione.'],
 ['Quale forma è una richiesta cortese a una persona?','Si accomodi.',['Ti accomodi?','Si accomodano.'],'Si accomodi è forma di cortesia.'],
 ['In «Leggilo!», lo è…','un pronome unito al comando',['un articolo separato','un participio'],'Lo è un pronome enclitico.'],
 ['Nel comando «Apri la porta!», apri è…','imperativo',['infinito','gerundio'],'Apri è imperativo nel contesto.'],
 ['Quale comando negativo è rivolto a voi?','Non correte!',['Non correre!','Non corre.'],'Correte è seconda persona plurale.'],
 ['In «Parliamo!», parliamo può esprimere…','un’esortazione',['un participio','un articolo'],'Parliamo invita ad agire insieme.'],
 ['Quale frase è un comando diretto?','Chiudi la finestra!',['La finestra è chiusa.','La finestra si chiuderà.'],'Chiudi è imperativo nel comando.'],
 ['Quale forma è un comando di dare per tu con apostrofo?','da’',['dà','da'],'Da’ è una grafia dell’imperativo.'],
 ['Quale forma è un comando di fare per tu con apostrofo?','fa’',['fà','fa?'],'Fa’ è una grafia dell’imperativo.'],
 ['Quale forma completa «___ il foglio!» per voi?','Prendete',['Prendi','Prende'],'Prendete è seconda persona plurale.'],
 ['Quale comando unisce il pronome lo al verbo?','Ascoltalo!',['Lo ascolti.','Ascolta.'],'Lo è unito ad ascolta.'],
 ['Quale comando negativo è rivolto a tu?','Non parlare!',['Non parlate!','Non parlano.'],'Per tu si usa non + infinito.'],
 ['Quale frase invita cortesemente una persona a entrare?','Entri, per favore.',['Entrano, forse.','Entrò ieri.'],'Entri è forma di cortesia nel contesto.'],
 ['In «Sediamoci!», ci è…','un pronome unito al comando',['un articolo','un gerundio'],'Ci è unito alla forma esortativa.'],
 ['Quale frase contiene un’esortazione per noi?','Andiamo insieme!',['Andranno insieme.','Andavano insieme.'],'Andiamo invita ad agire insieme.'],
 ['Quale coppia contiene due comandi rivolti a voi?','Leggete! / Scrivete!',['Leggi! / Scrivi!','Leggeranno / Scriveranno'],'Le due forme sono seconde persone plurali.'],
 ['Per interpretare una forma come comando conviene osservare…','destinatario e contesto',['solo il numero di lettere','solo il nome del soggetto'],'Il contesto chiarisce l’uso della forma.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...imperat2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...imperat2Meta,id:`ver-imperat-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'imperativo-presente-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa l’imperativo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Infinito presente v2: i precedenti ID restano disponibili per le bozze.
const infp2Meta={area:'parole',topicGroup:'Verbi · infinito presente',topic:'Verbi · infinito presente',level:2,pei:false,assessmentOnly:true};
const infp2Texts=[
 ['Uno scopo','Per capire il testo, Ada legge con calma.',[
 ['Scrivi l’infinito della subordinata.','capire','Capire è infinito presente.'],['La subordinata indica scopo o luogo?','scopo','Per capire indica uno scopo.'],['Scrivi il verbo della principale.','legge','Legge è indicativo presente.'],['Chi legge?','Ada','Ada è il soggetto.']]],
 ['Una scelta','Lia vuole partire. Poi preferisce restare.',[
 ['Scrivi l’infinito della prima frase.','partire','Partire dipende da vuole.'],['Scrivi l’infinito della seconda frase.','restare','Restare dipende da preferisce.'],['Quale verbo esprime volontà nella prima frase?','vuole','Vuole accompagna partire.'],['Chi preferisce restare?','Lia','Lia è il soggetto sottinteso.']]],
 ['Un pronome','Ada vuole leggere il libro. Poi decide di riporlo.',[
 ['Scrivi l’infinito della prima frase.','leggere','Leggere dipende da vuole.'],['Scrivi il pronome unito a riporlo.','lo','Lo riprende il libro.'],['Scrivi il solo infinito senza pronome di riporlo.','riporre','Riporre è l’infinito.'],['Lo riprende il libro o Ada?',['il libro','libro'],'Lo riprende il libro.']]],
 ['Un’attività','Il camminare è salutare. Sara ama ascoltare la musica.',[
 ['Scrivi l’infinito usato come nome.','camminare','Camminare è sostantivato.'],['Scrivi l’infinito della seconda frase.','ascoltare','Ascoltare dipende da ama.'],['Quale articolo precede camminare?','il','Il introduce l’infinito sostantivato.'],['Chi ama la musica?','Sara','Sara è il soggetto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...infp2Texts.map(([title,prompt,rows],i)=>({...infp2Meta,id:`ver-infp-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'infinito-presente-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const infp2Quiz=[
 ['Quale forma è all’infinito presente?','partire',['parte','partendo'],'Partire è infinito presente.'],
 ['Quale forma è l’infinito presente di «leggono»?','leggere',['legge','leggendo'],'Leggere è infinito presente.'],
 ['In «Ada vuole uscire», uscire è…','un infinito presente',['un gerundio','un imperativo'],'Uscire dipende da vuole.'],
 ['In «Il nuotare è salutare», nuotare funziona come…','un infinito usato come nome',['un imperativo','un gerundio'],'Nuotare è qui sostantivato.'],
 ['In «Per capire, Lia legge», per capire indica…','scopo',['luogo','tempo'],'Per capire introduce uno scopo.'],
 ['In «Voglio scriverlo», lo è…','un pronome unito all’infinito',['un articolo separato','un participio'],'Lo è unito a scrivere.'],
 ['Quale forma è all’infinito passato?','avere letto',['leggere','leggendo'],'Avere letto è infinito passato.'],
 ['Quale coppia contiene due infiniti presenti?','andare / venire',['vado / venne','andando / venuto'],'Andare e venire sono infiniti presenti.'],
 ['Quale forma è l’infinito presente di «fa»?','fare',['fa','facendo'],'Fare è l’infinito.'],
 ['Quale forma è l’infinito presente di «dice»?','dire',['detto','dicendo'],'Dire è l’infinito.'],
 ['Per correggere «Dopo leggere» e indicare un’azione già conclusa, scegli la forma più naturale…','dopo avere letto',['dopo leggendo','dopo legge'],'Avere letto indica l’azione compiuta prima.'],
 ['In «Senza parlare, Ada esce», parlare è…','infinito presente',['gerundio','indicativo'],'Parlare è un infinito.'],
 ['Quale forma unisce un pronome all’infinito?','ascoltarla',['la ascolta','ascolta'],'La è unito all’infinito.'],
 ['Quale forma è l’infinito presente di «viene»?','venire',['venuto','venendo'],'Venire è l’infinito.'],
 ['In «Correre fa bene», correre è…','un infinito usato come nome',['un imperativo','un participio'],'Correre funziona qui come nome.'],
 ['Quale coppia distingue infinito presente e passato?','scrivere / avere scritto',['scrivendo / scritto','scrive / scriverà'],'Scrivere è presente; avere scritto è passato.'],
 ['In «Non parlare!», parlare è…','un infinito usato nel comando negativo',['un participio','un indicativo'],'Il negativo di tu usa non + infinito.'],
 ['Quale forma è l’infinito presente di «bevono»?','bere',['bevuto','bevendo'],'Bere è l’infinito.'],
 ['In «Desidero partire», partire dipende da…','desidero',['un nome espresso','un articolo'],'Partire completa desidero.'],
 ['Per riconoscere l’infinito conviene osservare…','forma e funzione nel contesto',['solo il numero di lettere','solo il nome del soggetto'],'L’infinito può avere funzioni diverse.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...infp2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...infp2Meta,id:`ver-infp-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'infinito-presente-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa l’infinito',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Infinito passato v2: i precedenti ID restano disponibili per le bozze.
const infpass2Meta={area:'parole',topicGroup:'Verbi · infinito passato',topic:'Verbi · infinito passato',level:2,pei:false,assessmentOnly:true};
const infpass2Texts=[
 ['Prima di uscire','Dopo avere letto il racconto, Ada uscì.',[
 ['Scrivi la forma verbale completa della lettura.',['avere letto','aver letto'],'Avere letto è infinito passato.'],['Scrivi il verbo dell’uscita.','uscì','Uscì è passato remoto.'],['Quale ausiliare compare nella forma avere letto?','avere','Avere è l’ausiliare.'],['La lettura precede o segue l’uscita?','precede','Dopo avere letto colloca prima la lettura.']]],
 ['Un arrivo','Dopo essere arrivate in aula, Ada e Lia salutarono Marta.',[
 ['Scrivi la forma verbale completa dell’arrivo.',['essere arrivate','esser arrivate'],'Essere arrivate è infinito passato.'],['Scrivi il verbo del saluto.','salutarono','Salutarono è passato remoto.'],['Arrivate concorda con Ada e Lia o con Marta?','Ada e Lia','Arrivate concorda con il soggetto.'],['L’arrivo precede o segue il saluto?','precede','Dopo essere arrivate colloca prima l’arrivo.']]],
 ['Una lettera','Dopo aver scritto la lettera, Ada la spedì.',[
 ['Scrivi il participio dell’infinito passato.','scritto','Scritto è il participio.'],['Scrivi l’ausiliare nella forma presente nel brano.','aver','Aver è forma troncata di avere.'],['Quale azione precede: scrivere o spedire?','scrivere','La scrittura precede la spedizione.'],['Chi spedì la lettera?','Ada','Ada è il soggetto.']]],
 ['Un viaggio','Dopo essere partita, Sara chiamò Luca.',[
 ['Scrivi la forma verbale completa della partenza.',['essere partita','esser partita'],'Essere partita usa essere all’infinito.'],['Scrivi il verbo della chiamata.','chiamò','Chiamò è passato remoto.'],['La partenza precede o segue la chiamata?','precede','Essere partita colloca la partenza prima.'],['Quale ausiliare compare nella forma essere partita?','essere','Essere è l’ausiliare.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...infpass2Texts.map(([title,prompt,rows],i)=>({...infpass2Meta,id:`ver-infpass-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'infinito-passato-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const infpass2Quiz=[
 ['Quale forma è infinito passato di andare, con soggetto femminile plurale?','essere andate',['hanno andato','essere andata'],'Essere andate concorda con il soggetto femminile plurale.'],
 ['Quale forma è infinito passato di vedere?','avere visto',['vedere','vedendo'],'Avere visto unisce ausiliare e participio.'],
 ['Quale forma è infinito passato di fare?','avere fatto',['fare','facendo'],'Avere fatto è infinito passato.'],
 ['Quale forma è infinito passato di uscire, con soggetto maschile plurale?','essere usciti',['hanno uscito','essere uscito'],'Essere usciti concorda con il soggetto.'],
 ['Quale forma è infinito passato di dare?','avere dato',['dare','dando'],'Avere dato è infinito passato.'],
 ['Quale ausiliare completa «___ potuto» all’infinito passato?','avere',['abbiamo','hanno'],'Avere è l’ausiliare all’infinito.'],
 ['In «Dopo avere nuotato, Ada uscì», avere nuotato è…','infinito passato',['presente indicativo','futuro semplice'],'Avere nuotato unisce ausiliare e participio.'],
 ['In «Dopo essere uscita, Sara chiamò», uscita concorda con…','Sara',['dopo','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Dopo essere partite, le amiche chiamarono», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['In «Dopo avere letto, Lia uscì», la lettura è…','anteriore all’uscita',['posteriore all’uscita','necessariamente simultanea'],'Avere letto precede uscì.'],
 ['Quale forma completa «essere ___», con soggetto maschile singolare di venire?','venuto',['venuti','venute'],'Venuto concorda con il soggetto maschile singolare.'],
 ['Quale forma completa «dopo ___ il giornale» all’infinito passato di leggere?','avere letto',['legge','leggeremo'],'Avere letto è infinito passato.'],
 ['Quale participio completa «avere ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «avere ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è all’infinito passato?','avere tenuto',['tiene','terrà'],'Avere tenuto è infinito passato.'],
 ['Quale forma è all’infinito passato?','avere fatto',['facevamo','faremo'],'Avere fatto è infinito passato.'],
 ['In «Dopo aver finito, Ada uscì», quale azione precede?','finire',['uscire','non è indicato'],'Aver finito precede uscì.'],
 ['In «Dopo essere caduta, Lia chiamò», l’ausiliare è…','essere',['avere','cadere'],'Essere è l’ausiliare.'],
 ['Quale coppia contiene due forme dell’infinito passato?','avere corso / essere arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare all’infinito e participio.'],
 ['Per interpretare l’infinito passato conviene osservare…','il rapporto con il verbo reggente e il contesto',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce la relazione temporale.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...infpass2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...infpass2Meta,id:`ver-infpass-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'infinito-passato-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa l’infinito passato',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Gerundio presente v2: i precedenti ID restano disponibili per le bozze.
const gerp2Meta={area:'parole',topicGroup:'Verbi · gerundio presente',topic:'Verbi · gerundio presente',level:2,pei:false,assessmentOnly:true};
const gerp2Texts=[
 ['Due azioni','Camminando, Ada ascolta musica.',[
 ['Scrivi il gerundio presente.','camminando','Camminando è gerundio presente.'],['Scrivi il verbo della principale.','ascolta','Ascolta è indicativo presente.'],['Chi cammina?','Ada','Ada è il soggetto sottinteso di camminando.'],['Le azioni sono presentate come contemporanee? Scrivi sì o no.',['sì','si'],'Ada ascolta mentre cammina.']]],
 ['Un modo','Lia spiega scandendo le parole. Poi saluta Marta.',[
 ['Scrivi il gerundio presente.','scandendo','Scandendo è gerundio presente.'],['Scrivi il verbo della spiegazione.','spiega','Spiega è indicativo presente.'],['Scandendo le parole indica il modo o il luogo?','modo','Scandendo le parole descrive il modo di spiegare.'],['Chi scandisce le parole?','Lia','Lia è il soggetto sottinteso.']]],
 ['Un’azione in corso','Ada sta leggendo il libro. Luca sta scrivendo una nota.',[
 ['Scrivi il gerundio riferito ad Ada.','leggendo','Leggendo è gerundio presente.'],['Scrivi il gerundio riferito a Luca.','scrivendo','Scrivendo è gerundio presente.'],['Quale verbo accompagna i gerundi?',['stare','sta'],'Sta è forma di stare.'],['Le forme con stare presentano azioni in corso? Scrivi sì o no.',['sì','si'],'Stare + gerundio presenta azioni in svolgimento.']]],
 ['Un mezzo','Lia migliora esercitandosi ogni giorno.',[
 ['Scrivi il gerundio presente con il pronome.','esercitandosi','Esercitandosi è gerundio con pronome.'],['Scrivi il pronome unito al gerundio.','si','Si è unito al gerundio.'],['Chi si esercita?','Lia','Lia è il soggetto sottinteso.'],['L’esercizio indica un mezzo per migliorare? Scrivi sì o no.',['sì','si'],'Esercitandosi può indicare il mezzo.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...gerp2Texts.map(([title,prompt,rows],i)=>({...gerp2Meta,id:`ver-gerp-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'gerundio-presente-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const gerp2Quiz=[
 ['Quale forma è al gerundio presente?','partendo',['partire','partito'],'Partendo è gerundio presente.'],
 ['Quale forma è il gerundio presente di «leggono»?','leggendo',['leggere','letto'],'Leggendo è gerundio presente.'],
 ['In «Camminando, Ada ascolta musica», chi cammina?','Ada',['la musica','nessuno'],'Ada è il soggetto sottinteso.'],
 ['In «Ada legge scandendo le parole», scandendo le parole indica…','il modo di leggere',['un luogo','un oggetto'],'Scandendo le parole descrive il modo di leggere.'],
 ['In «Ada sta leggendo», sta leggendo presenta…','un’azione in corso',['un imperativo','un evento necessariamente concluso'],'Stare + gerundio presenta l’azione in svolgimento.'],
 ['In «Esercitandosi, Lia migliora», si è…','un pronome unito al gerundio',['un articolo separato','un participio'],'Si è unito a esercitando.'],
 ['Quale forma è al gerundio passato?','avendo letto',['leggendo','leggere'],'Avendo letto è gerundio passato.'],
 ['Quale coppia contiene due gerundi presenti?','andando / venendo',['vado / venne','andare / venuto'],'Andando e venendo sono gerundi presenti.'],
 ['Quale forma è il gerundio presente di «fare»?','facendo',['fatto','fare'],'Facendo è il gerundio.'],
 ['Quale forma è il gerundio presente di «dire»?','dicendo',['detto','dire'],'Dicendo è il gerundio.'],
 ['In «Studiando, Ada impara», studiando può indicare…','un mezzo per imparare',['un luogo','un oggetto'],'Studiare può indicare il mezzo.'],
 ['In «Sorridendo, Lia saluta», sorridendo è…','gerundio presente',['infinito','indicativo'],'Sorridendo è un gerundio.'],
 ['Quale forma unisce un pronome al gerundio?','ascoltandola',['la ascolta','ascolta'],'La è unito al gerundio.'],
 ['Quale forma è il gerundio presente di «bere»?','bevendo',['bevuto','bere'],'Bevendo è il gerundio.'],
 ['In «Correndo, Ada arriva», il soggetto sottinteso di correndo è…','Ada',['nessuno','arriva'],'Ada compie entrambe le azioni.'],
 ['Quale coppia distingue gerundio presente e passato?','scrivendo / avendo scritto',['scrivere / avere scritto','scrive / scriverà'],'Scrivendo è presente; avendo scritto è passato.'],
 ['In «Sta piovendo», piovendo è…','un gerundio nella forma progressiva',['un participio','un indicativo'],'Sta piovendo usa stare + gerundio.'],
 ['Quale forma è il gerundio presente di «vivere»?','vivendo',['vissuto','vivere'],'Vivendo è il gerundio.'],
 ['In «Studiando, Lia capisce», studiando dipende da…','la proposizione principale',['un nome espresso','un articolo'],'Studiando si collega a Lia capisce.'],
 ['Per interpretare il gerundio conviene osservare…','soggetto e rapporto con la principale',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce la relazione.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...gerp2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...gerp2Meta,id:`ver-gerp-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'gerundio-presente-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il gerundio',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Gerundio passato v2: i precedenti ID restano disponibili per le bozze.
const gerpass2Meta={area:'parole',topicGroup:'Verbi · gerundio passato',topic:'Verbi · gerundio passato',level:2,pei:false,assessmentOnly:true};
const gerpass2Texts=[
 ['Prima di uscire','Avendo letto il racconto, Ada uscì.',[
 ['Scrivi la forma verbale completa della lettura.','avendo letto','Avendo letto è gerundio passato.'],['Scrivi il verbo dell’uscita.','uscì','Uscì è passato remoto.'],['Quale ausiliare compare nella forma avendo letto?',['avere','avendo'],'Avendo è forma di avere.'],['La lettura precede o segue l’uscita?','precede','Avendo letto colloca prima la lettura.']]],
 ['Un arrivo','Essendo arrivate in aula, Ada e Lia salutarono Marta.',[
 ['Scrivi la forma verbale completa dell’arrivo.','essendo arrivate','Essendo arrivate è gerundio passato.'],['Scrivi il verbo del saluto.','salutarono','Salutarono è passato remoto.'],['Arrivate concorda con Ada e Lia o con Marta?','Ada e Lia','Arrivate concorda con il soggetto.'],['L’arrivo precede o segue il saluto?','precede','Essendo arrivate colloca prima l’arrivo.']]],
 ['Una lettera','Avendo scritto la lettera, Ada la spedì.',[
 ['Scrivi il participio del gerundio passato.','scritto','Scritto è il participio.'],['Scrivi l’ausiliare nella forma presente nel brano.','avendo','Avendo è gerundio di avere.'],['Quale azione precede: scrivere o spedire?','scrivere','La scrittura precede la spedizione.'],['Chi spedì la lettera?','Ada','Ada è il soggetto.']]],
 ['Un viaggio','Essendo partita presto, Sara arrivò in tempo.',[
 ['Scrivi la forma verbale completa della partenza.','essendo partita','Essendo partita usa essere al gerundio.'],['Scrivi il verbo dell’arrivo.','arrivò','Arrivò è passato remoto.'],['La partenza precede o segue l’arrivo?','precede','Essendo partita colloca la partenza prima.'],['Quale ausiliare compare nella forma essendo partita?',['essere','essendo'],'Essere è l’ausiliare.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...gerpass2Texts.map(([title,prompt,rows],i)=>({...gerpass2Meta,id:`ver-gerpass-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'gerundio-passato-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const gerpass2Quiz=[
 ['Quale forma è gerundio passato di andare, con soggetto femminile plurale?','essendo andate',['hanno andato','essendo andata'],'Essendo andate concorda con il soggetto femminile plurale.'],
 ['Quale forma è gerundio passato di vedere?','avendo visto',['vedere','vedendo'],'Avendo visto unisce ausiliare e participio.'],
 ['Quale forma è gerundio passato di fare?','avendo fatto',['fare','facendo'],'Avendo fatto è gerundio passato.'],
 ['Quale forma è gerundio passato di uscire, con soggetto maschile plurale?','essendo usciti',['hanno uscito','essendo uscito'],'Essendo usciti concorda con il soggetto.'],
 ['Quale forma è gerundio passato di dare?','avendo dato',['dare','dando'],'Avendo dato è gerundio passato.'],
 ['Quale ausiliare completa «___ potuto» al gerundio passato?','avendo',['abbiamo','hanno'],'Avendo è l’ausiliare al gerundio.'],
 ['In «Avendo nuotato, Ada uscì», avendo nuotato è…','gerundio passato',['presente indicativo','futuro semplice'],'Avendo nuotato unisce ausiliare e participio.'],
 ['In «Essendo uscita, Sara chiamò», uscita concorda con…','Sara',['essendo','nessun elemento'],'Uscita concorda con il soggetto.'],
 ['In «Essendo partite, le amiche chiamarono», il soggetto è…','femminile plurale',['maschile singolare','femminile singolare'],'Le amiche è femminile plurale.'],
 ['In «Avendo letto, Lia uscì», la lettura è…','anteriore all’uscita',['posteriore all’uscita','necessariamente simultanea'],'Avendo letto precede uscì.'],
 ['Quale forma completa «essendo ___», con soggetto maschile singolare di venire?','venuto',['venuti','venute'],'Venuto concorda con il soggetto maschile singolare.'],
 ['Quale forma completa «___ il giornale, Lia uscì» al gerundio passato di leggere?','avendo letto',['legge','leggeremo'],'Avendo letto è gerundio passato.'],
 ['Quale participio completa «avendo ___ acqua»?','bevuto',['beve','berrò'],'Bevuto è participio di bere.'],
 ['Quale participio completa «avendo ___ la risposta»?','saputo',['sapete','sapranno'],'Saputo è participio di sapere.'],
 ['Quale forma è al gerundio passato?','avendo tenuto',['tiene','terrà'],'Avendo tenuto è gerundio passato.'],
 ['Quale forma è al gerundio passato?','avendo fatto',['facevamo','faremo'],'Avendo fatto è gerundio passato.'],
 ['In «Avendo finito, Ada uscì», quale azione precede?','finire',['uscire','non è indicato'],'Avendo finito precede uscì.'],
 ['In «Essendo caduta, Lia chiamò», l’ausiliare è…','essere',['avere','cadere'],'Essendo è forma di essere.'],
 ['Quale coppia contiene due forme del gerundio passato?','avendo corso / essendo arrivati',['corro / arriveranno','correvo / arrivavo'],'Entrambe hanno ausiliare al gerundio e participio.'],
 ['Per interpretare il gerundio passato conviene osservare…','soggetto e rapporto con la principale',['solo il numero di lettere','solo la prima parola'],'Il contesto chiarisce la relazione temporale.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...gerpass2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...gerpass2Meta,id:`ver-gerpass-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'gerundio-passato-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Usa il gerundio passato',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Compagnia e unione v2: i precedenti ID restano disponibili per le bozze.
const comp2Meta={area:'frase',topicGroup:'Compagnia e unione',topic:'Compagnia e unione',level:2,pei:false,assessmentOnly:true};
const comp2Texts=[
 ['Una passeggiata','Ada passeggia con Lia. Porta con sé un ombrello.',[
 ['Scrivi il complemento di compagnia con la preposizione.','con Lia','Con Lia indica la persona insieme ad Ada.'],['Chi passeggia?','Ada','Ada è il soggetto.'],['Lia è una persona o uno strumento?','persona','Lia è la persona che accompagna Ada.'],['Scrivi l’oggetto che Ada porta.',['un ombrello','ombrello'],'Un ombrello è l’oggetto.']]],
 ['Una visita','Marta arriva alla mostra insieme a Sara. Ha con sé un quaderno.',[
 ['Scrivi il gruppo che indica la persona che accompagna Marta.','insieme a Sara','Insieme a Sara indica compagnia.'],['Chi arriva?','Marta','Marta è il soggetto.'],['Che cosa porta Marta?',['un quaderno','quaderno'],'Un quaderno è l’oggetto.'],['Sara accompagna Marta o è uno strumento?','accompagna','Sara accompagna Marta.']]],
 ['Una custodia','Lia esce con una custodia. Il libro è insieme al quaderno.',[
 ['Scrivi il gruppo del brano che indica ciò che Lia porta con sé.','con una custodia','Con una custodia indica unione.'],['Il gruppo con una custodia indica unione o compagnia?','unione','La custodia è una cosa associata a Lia.'],['Quale oggetto è insieme al quaderno?',['il libro','libro'],'Il libro è insieme al quaderno.'],['Chi esce?','Lia','Lia è il soggetto.']]],
 ['Un confronto','Ada scrive con la penna. Poi parla con Luca.',[
 ['Scrivi il gruppo che indica lo strumento.','con la penna','Con la penna indica mezzo.'],['Scrivi il gruppo che indica la persona con cui parla.','con Luca','Con Luca indica compagnia.'],['Nel primo enunciato la penna è mezzo o compagnia?','mezzo','La penna è lo strumento.'],['Nel secondo enunciato Luca è una persona o uno strumento?','persona','Luca è la persona che partecipa al dialogo.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...comp2Texts.map(([title,prompt,rows],i)=>({...comp2Meta,id:`ver-compagnia-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'compagnia-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const comp2Quiz=[
 ['In «Ada cammina con Lia», con Lia indica…','compagnia',['mezzo','modo'],'Lia accompagna Ada.'],
 ['In «Luca esce con uno zaino», con uno zaino indica…','unione',['compagnia','mezzo'],'Lo zaino accompagna Luca come cosa.'],
 ['In «Sara scrive con la penna», con la penna indica…','mezzo',['compagnia','unione'],'La penna è lo strumento usato.'],
 ['In «Ada risponde con calma», con calma indica…','modo',['compagnia','mezzo'],'Con calma descrive il modo.'],
 ['Quale frase contiene compagnia?','Lia passeggia con Ada.',['Lia scrive con la matita.','Lia risponde con calma.'],'Ada accompagna Lia.'],
 ['Quale frase contiene unione?','Luca arriva con un ombrello.',['Luca arriva con Sara.','Luca taglia con le forbici.'],'L’ombrello è una cosa associata a Luca.'],
 ['Quale frase contiene mezzo?','Ada disegna con la matita.',['Ada esce con Lia.','Ada risponde con pazienza.'],'La matita è lo strumento.'],
 ['Quale frase contiene modo?','Sara parla con pazienza.',['Sara parla con Lia.','Sara scrive con la penna.'],'Con pazienza descrive il modo.'],
 ['In «Lia visita il museo insieme a Marta», insieme a Marta indica…','compagnia',['mezzo','tempo'],'Marta accompagna Lia.'],
 ['In «Il quaderno è insieme al libro», insieme al libro indica…','unione',['compagnia','causa'],'Il libro è una cosa associata al quaderno.'],
 ['In «Ada è uscita senza Luca», senza Luca indica…','assenza di compagnia',['mezzo','modo'],'Senza Luca indica la persona non presente.'],
 ['In «Lia arriva senza zaino», senza zaino indica…','assenza di unione',['compagnia','tempo'],'Senza zaino indica una cosa non portata.'],
 ['Quale gruppo indica una persona che partecipa all’azione?','con Sara',['con la penna','con calma'],'Sara è una persona.'],
 ['Quale gruppo indica uno strumento nella frase «Ada misura con il righello»?','con il righello',['Ada','misura'],'Il righello serve a misurare.'],
 ['Quale gruppo indica il modo nella frase «Lia legge con attenzione»?','con attenzione',['Lia','legge'],'Con attenzione descrive il modo.'],
 ['In «Marta esce con il cane», con il cane indica…','compagnia',['mezzo','modo'],'Il cane accompagna Marta.'],
 ['In «Ada corre insieme a Lia», chi accompagna Ada?','Lia',['nessuno','il verbo'],'Lia corre con Ada.'],
 ['In «Sara porta il libro con la copertina», con la copertina associa…','una cosa al libro',['una persona a Sara','un tempo alla lettura'],'La copertina è associata al libro.'],
 ['In «Lia parla con Ada», con Ada indica…','la persona che partecipa al dialogo',['lo strumento','il momento'],'Ada partecipa al dialogo.'],
 ['Per distinguere compagnia, unione, mezzo e modo conviene osservare…','il rapporto espresso nel contesto',['solo la preposizione con','solo il numero di parole'],'Con può introdurre rapporti diversi.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...comp2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...comp2Meta,id:`ver-compagnia-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'compagnia-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il rapporto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Termine e specificazione v2: i precedenti ID restano disponibili per le bozze.
const term2Meta={area:'frase',topicGroup:'Termine e specificazione',topic:'Termine e specificazione',level:2,pei:false,assessmentOnly:true};
const term2Texts=[
 ['Un prestito','Ada presta un libro a Lia. La copertina del libro è blu.',[
 ['Scrivi il complemento di termine con la preposizione.','a Lia','A Lia indica la destinataria.'],['Scrivi il gruppo che specifica copertina.','del libro','Del libro specifica copertina.'],['Che cosa presta Ada?',['un libro','libro'],'Un libro è l’oggetto.'],['Chi presta il libro?','Ada','Ada è il soggetto.']]],
 ['Un messaggio','Marta scrive a Luca. Il messaggio di Marta è breve.',[
 ['Scrivi il gruppo che indica il destinatario.','a Luca','A Luca indica termine.'],['Scrivi il gruppo che specifica messaggio.','di Marta','Di Marta specifica messaggio.'],['Chi scrive?','Marta','Marta è il soggetto.'],['Il messaggio è lungo o breve?','breve','Breve è la qualità indicata.']]],
 ['Un pronome','Ada consegna una nota a Lia. Poi Ada le sorride.',[
 ['Scrivi il complemento di termine della prima frase.','a Lia','A Lia indica la destinataria.'],['Scrivi il pronome che riprende a Lia.','le','Le riprende a Lia.'],['Che cosa consegna Ada?',['una nota','nota'],'Una nota è l’oggetto.'],['Chi sorride?','Ada','Ada è il soggetto espresso.']]],
 ['Un confronto','Lia vede Sara. Poi parla a Sara della mostra.',[
 ['Scrivi il nome che è oggetto di vede.','Sara','Sara riceve l’azione di vedere.'],['Scrivi il gruppo che indica la persona a cui parla.','a Sara','A Sara indica termine.'],['Scrivi il gruppo che indica l’argomento della conversazione.','della mostra','Della mostra indica argomento.'],['Chi parla?','Lia','Lia è il soggetto sottinteso.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...term2Texts.map(([title,prompt,rows],i)=>({...term2Meta,id:`ver-termine-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'termine-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const term2Quiz=[
 ['In «Ada scrive a Lia», a Lia indica…','termine',['oggetto','soggetto'],'A Lia indica la destinataria.'],
 ['In «Il quaderno di Ada è aperto», di Ada indica…','specificazione',['termine','oggetto'],'Di Ada specifica quaderno.'],
 ['In «Lia vede Marta», Marta è…','oggetto',['termine','specificazione'],'Marta riceve direttamente l’azione.'],
 ['In «La scatola di legno è chiusa», di legno indica…','materia',['termine','oggetto'],'Di legno indica il materiale.'],
 ['In «Alcuni dei libri sono aperti», dei libri indica…','partitivo',['termine','oggetto'],'Dei libri indica l’insieme da cui si considera una parte.'],
 ['Quale frase contiene un complemento di termine?','Ada telefona a Lia.',['Ada vede Lia.','Ada apre il libro.'],'A Lia indica la destinataria della telefonata.'],
 ['Quale frase contiene una specificazione?','Il colore del fiore è intenso.',['Ada parla a Lia.','Lia osserva il fiore.'],'Del fiore specifica colore.'],
 ['In «Lia consegna il foglio a Marta», a Marta è…','termine',['oggetto','soggetto'],'A Marta indica la destinataria.'],
 ['In «Lia consegna il foglio a Marta», il foglio è…','oggetto',['termine','soggetto'],'Il foglio riceve direttamente l’azione.'],
 ['In «La pagina del diario è bianca», del diario specifica…','pagina',['bianca','è'],'Del diario precisa il nome pagina.'],
 ['In «Ada parla a Sara», quale pronome atono può riprendere a Sara?','le',['la','lo'],'Le riprende il complemento di termine femminile singolare.'],
 ['In «Ada vede Sara», quale pronome atono può riprendere Sara?','la',['le','gli'],'La riprende l’oggetto femminile singolare.'],
 ['Quale gruppo indica il destinatario in «Luca dà un fiore a Marta»?','a Marta',['un fiore','Luca'],'A Marta indica il destinatario.'],
 ['Quale gruppo specifica il nome in «La porta della stanza si apre»?','della stanza',['si apre','la porta'],'Della stanza specifica porta.'],
 ['In «Ada racconta una storia a Luca», quale gruppo è oggetto?','una storia',['a Luca','Ada'],'Una storia è oggetto diretto.'],
 ['In «Ada racconta una storia a Luca», quale gruppo è termine?','a Luca',['una storia','Ada'],'A Luca è destinatario.'],
 ['In «Il profumo dei fiori è intenso», dei fiori specifica…','profumo',['intenso','è'],'Dei fiori precisa profumo.'],
 ['In «Tre dei fiori sono rossi», dei fiori indica…','partitivo',['termine','soggetto'],'Dei fiori indica l’insieme da cui sono considerati tre.'],
 ['In «Sara parla della mostra», della mostra indica…','argomento',['termine','oggetto'],'Della mostra indica l’argomento della conversazione.'],
 ['Per distinguere termine e specificazione conviene osservare…','il legame e il significato nel contesto',['solo la lunghezza del gruppo','solo il nome più vicino'],'Il contesto chiarisce la funzione.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...term2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...term2Meta,id:`ver-termine-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'termine-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il rapporto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Luogo e tempo v2: i precedenti ID restano disponibili per le bozze.
const luogo2Meta={area:'frase',topicGroup:'Luogo e tempo',topic:'Luogo e tempo',level:2,pei:false,assessmentOnly:true};
const luogo2Texts=[
 ['Un percorso','Ada parte da casa. Attraversa il parco e arriva in biblioteca.',[
 ['Scrivi il gruppo che indica la provenienza.','da casa','Da casa indica moto da luogo.'],['Scrivi il gruppo che indica la destinazione.','in biblioteca','In biblioteca indica moto a luogo.'],['Scrivi l’oggetto del verbo attraversa.',['il parco','parco'],'Il parco è l’oggetto diretto.'],['Chi compie il percorso?','Ada','Ada è il soggetto.']]],
 ['Un pomeriggio','Lia studia in aula per due ore. Alle cinque torna a casa.',[
 ['Scrivi il gruppo che indica la durata.','per due ore','Per due ore indica tempo continuato.'],['Scrivi il gruppo che indica il momento del ritorno.','alle cinque','Alle cinque indica tempo determinato.'],['Dove studia Lia?',['in aula','aula'],'In aula indica stato in luogo.'],['Chi torna a casa?','Lia','Lia è il soggetto sottinteso.']]],
 ['Un viaggio','Sara esce dal museo e cammina per il viale.',[
 ['Scrivi il gruppo che indica la provenienza.','dal museo','Dal museo indica moto da luogo.'],['Scrivi il gruppo che indica il percorso.','per il viale','Per il viale indica moto per luogo.'],['Chi esce?','Sara','Sara è il soggetto.'],['Il viale indica il percorso o la durata?','percorso','Per il viale indica il percorso.']]],
 ['Un confronto','Luca resta in biblioteca. Poi entra in palestra.',[
 ['Scrivi il gruppo che indica dove resta Luca.','in biblioteca','In biblioteca indica stato in luogo.'],['Scrivi il gruppo che indica dove entra Luca.','in palestra','In palestra indica moto a luogo.'],['Il primo gruppo indica stato o moto?','stato','Resta in biblioteca indica permanenza.'],['Il secondo gruppo indica stato o moto?','moto','Entra in palestra indica destinazione.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...luogo2Texts.map(([title,prompt,rows],i)=>({...luogo2Meta,id:`ver-luogo-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'luogo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const luogo2Quiz=[
 ['In «Ada studia in aula», in aula indica…','stato in luogo',['moto a luogo','moto da luogo'],'In aula indica dove si svolge lo studio.'],
 ['In «Lia entra in palestra», in palestra indica…','moto a luogo',['stato in luogo','moto da luogo'],'In palestra indica destinazione.'],
 ['In «Sara esce dal museo», dal museo indica…','moto da luogo',['stato in luogo','moto a luogo'],'Dal museo indica provenienza.'],
 ['In «Luca passa per il viale», per il viale indica…','moto per luogo',['tempo continuato','stato in luogo'],'Per il viale indica il percorso.'],
 ['In «Ada arriva alle cinque», alle cinque indica…','tempo determinato',['tempo continuato','moto a luogo'],'Alle cinque indica il momento.'],
 ['In «Lia studia per due ore», per due ore indica…','tempo continuato',['tempo determinato','moto per luogo'],'Per due ore indica durata.'],
 ['Quale frase indica permanenza in un luogo?','Sara resta in biblioteca.',['Sara entra in biblioteca.','Sara esce dalla biblioteca.'],'Resta indica permanenza.'],
 ['Quale frase indica una destinazione?','Luca va al museo.',['Luca resta al museo.','Luca esce dal museo.'],'Va al museo indica destinazione.'],
 ['Quale frase indica provenienza?','Ada torna da scuola.',['Ada va a scuola.','Ada studia a scuola.'],'Da scuola indica provenienza.'],
 ['Quale frase indica un percorso?','Lia passa attraverso il parco.',['Lia resta sul ponte.','Lia arriva al ponte.'],'Attraverso il parco indica il percorso.'],
 ['Quale gruppo indica il momento in «Ada parte domani»?','domani',['Ada','parte'],'Domani colloca la partenza.'],
 ['Quale gruppo indica la durata in «Lia attende per un’ora»?','per un’ora',['Lia','attende'],'Per un’ora indica durata.'],
 ['In «Il libro è sul banco», sul banco indica…','stato in luogo',['moto a luogo','tempo determinato'],'Sul banco indica posizione.'],
 ['In «Ada appoggia il libro sul banco», sul banco indica…','moto a luogo',['stato in luogo','tempo continuato'],'Sul banco indica la destinazione del libro.'],
 ['In «Lia arriva da Roma», da Roma indica…','moto da luogo',['moto a luogo','tempo determinato'],'Da Roma indica provenienza.'],
 ['In «Sara viaggia per tre giorni», per tre giorni indica…','tempo continuato',['moto per luogo','tempo determinato'],'Per tre giorni indica durata.'],
 ['In «Luca attraversa il parco», il parco è…','oggetto diretto',['complemento introdotto da preposizione','tempo continuato'],'Il parco completa direttamente attraversa.'],
 ['In «Ada passa per il parco», per il parco indica…','moto per luogo',['oggetto diretto','tempo determinato'],'Per il parco indica il percorso.'],
 ['In «Lia torna a casa la sera», la sera indica…','tempo determinato',['moto a luogo','tempo continuato'],'La sera colloca il ritorno.'],
 ['Per distinguere luogo e tempo conviene osservare…','verbo e significato nel contesto',['solo la preposizione','solo il numero di parole'],'Il contesto chiarisce la funzione.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...luogo2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...luogo2Meta,id:`ver-luogo-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'luogo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il rapporto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Causa, fine, mezzo e modo v2: i precedenti ID restano disponibili per le bozze.
const cfmm2Meta={area:'frase',topicGroup:'Causa, fine, mezzo e modo',topic:'Causa, fine, mezzo e modo',level:2,pei:false,assessmentOnly:true};
const cfmm2Texts=[
 ['Un imprevisto','Per la pioggia Ada resta a casa. Per svago legge un libro.',[
 ['Scrivi il gruppo che indica la causa.','per la pioggia','Per la pioggia indica il motivo.'],['Scrivi il gruppo che indica lo scopo della lettura.','per svago','Per svago indica lo scopo.'],['Chi resta a casa?','Ada','Ada è il soggetto.'],['Che cosa legge Ada?',['un libro','libro'],'Un libro è l’oggetto.']]],
 ['Un lavoro','Lia scrive con la penna. Lavora con attenzione.',[
 ['Scrivi il gruppo che indica lo strumento.','con la penna','Con la penna indica mezzo.'],['Scrivi il gruppo che indica il modo.','con attenzione','Con attenzione indica modo.'],['Chi scrive?','Lia','Lia è il soggetto.'],['La penna è mezzo o causa?','mezzo','La penna è lo strumento usato.']]],
 ['Una scelta','Marta studia per la verifica. Trema per il freddo.',[
 ['Scrivi il gruppo che indica lo scopo.','per la verifica','Per la verifica indica fine.'],['Scrivi il gruppo che indica la causa.','per il freddo','Per il freddo indica causa.'],['Chi studia?','Marta','Marta è il soggetto.'],['Il freddo è causa o scopo del tremare?','causa','Il freddo provoca il tremore.']]],
 ['Un confronto','Luca apre la porta con la chiave. Poi saluta Ada con entusiasmo.',[
 ['Scrivi il gruppo che indica lo strumento.','con la chiave','Con la chiave indica mezzo.'],['Scrivi il gruppo che indica il modo.','con entusiasmo','Con entusiasmo indica modo.'],['Chi apre la porta?','Luca','Luca è il soggetto.'],['Chi viene salutata?','Ada','Ada è l’oggetto di saluta.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...cfmm2Texts.map(([title,prompt,rows],i)=>({...cfmm2Meta,id:`ver-cfmm-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'cfmm-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const cfmm2Quiz=[
 ['In «Ada trema per il freddo», per il freddo indica…','causa',['fine','mezzo'],'Il freddo provoca il tremore.'],
 ['In «Lia studia per la verifica», per la verifica indica…','fine',['causa','modo'],'La verifica è lo scopo dello studio.'],
 ['In «Sara scrive con la penna», con la penna indica…','mezzo',['causa','modo'],'La penna è lo strumento usato.'],
 ['In «Ada risponde con calma», con calma indica…','modo',['mezzo','fine'],'Con calma descrive il modo.'],
 ['Quale frase contiene una causa?','Lia resta a casa per la febbre.',['Lia studia per la verifica.','Lia scrive con la matita.'],'La febbre motiva la permanenza.'],
 ['Quale frase contiene un fine?','Luca si allena per la gara.',['Luca trema per il freddo.','Luca taglia con le forbici.'],'La gara è lo scopo dell’allenamento.'],
 ['Quale frase contiene un mezzo?','Ada disegna con la matita.',['Ada esce con Lia.','Ada risponde con pazienza.'],'La matita è lo strumento.'],
 ['Quale frase contiene un modo?','Sara parla con pazienza.',['Sara parla con Lia.','Sara scrive con la penna.'],'Con pazienza descrive il modo.'],
 ['In «Lia salta di gioia», di gioia indica…','causa',['fine','mezzo'],'La gioia motiva il salto.'],
 ['In «Ada prepara una sala per la mostra», per la mostra indica…','fine',['causa','modo'],'La mostra è lo scopo della preparazione.'],
 ['In «Luca apre con una chiave», con una chiave indica…','mezzo',['compagnia','modo'],'La chiave è lo strumento.'],
 ['In «Sara cammina lentamente», lentamente indica…','modo',['causa','fine'],'L’avverbio descrive il modo.'],
 ['Quale gruppo indica la causa in «Ada arrossisce per l’imbarazzo»?','per l’imbarazzo',['Ada','arrossisce'],'L’imbarazzo provoca il rossore.'],
 ['Quale gruppo indica lo scopo in «Lia risparmia per il viaggio»?','per il viaggio',['Lia','risparmia'],'Il viaggio è lo scopo del risparmio.'],
 ['Quale gruppo indica lo strumento in «Luca misura con il righello»?','con il righello',['Luca','misura'],'Il righello serve a misurare.'],
 ['Quale gruppo indica il modo in «Ada legge con attenzione»?','con attenzione',['Ada','legge'],'Con attenzione descrive il modo.'],
 ['In «Sara scrive a matita», a matita indica…','mezzo',['causa','fine'],'La matita è lo strumento.'],
 ['In «Lia parla sottovoce», sottovoce indica…','modo',['causa','fine'],'Sottovoce descrive il modo.'],
 ['In «Ada legge per capire», per capire è…','una subordinata finale',['un complemento formato da un solo nome','un soggetto'],'Capire è un verbo all’infinito.'],
 ['Per distinguere causa, fine, mezzo e modo conviene osservare…','il rapporto espresso nel contesto',['solo la preposizione','solo il numero di parole'],'Una stessa preposizione può introdurre rapporti diversi.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...cfmm2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...cfmm2Meta,id:`ver-cfmm-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'cfmm-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il rapporto',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Passivo v3: distinto dalla prova Verbi · Passivo; precedenti ID restano disponibili per le bozze.
const pass3Meta={area:'parole',topicGroup:'Passivo',topic:'Passivo',level:2,pei:false,assessmentOnly:true};
const pass3Texts=[
 ['Una lettera','La lettera è stata scritta da Lia. Ada la legge.',[
 ['Scrivi il soggetto della forma passiva.',['la lettera','lettera'],'La lettera concorda con il predicato.'],['Scrivi la forma verbale passiva completa.','è stata scritta','È stata scritta è passivo al passato prossimo.'],['Scrivi il complemento d’agente con la preposizione.','da Lia','Da Lia indica chi ha scritto.'],['Chi legge la lettera?','Ada','Ada è il soggetto di legge.']]],
 ['Una mostra','I quadri vengono esposti. La classe osserva le opere.',[
 ['Scrivi la forma verbale passiva completa.','vengono esposti','Vengono esposti è passivo.'],['Scrivi il soggetto della prima frase.',['i quadri','quadri'],'I quadri concorda con vengono esposti.'],['L’autore dell’esposizione è espresso? Scrivi sì o no.','no','La prima frase non indica chi espone.'],['Che cosa osserva la classe?',['le opere','opere'],'Le opere è l’oggetto.']]],
 ['Una trasformazione','Marta prepara le schede.',[
 ['Completa la passiva: «Le schede ___ preparate da Marta».','sono','Sono forma il passivo con preparate.'],['Nella frase iniziale, le schede sono soggetto o oggetto?','oggetto','Le schede ricevono l’azione nell’attiva.'],['Nella passiva completata, le schede sono soggetto o oggetto?','soggetto','Le schede diventano soggetto della passiva.'],['Chi prepara le schede?','Marta','Marta è l’agente.']]],
 ['Una costruzione con si','In biblioteca si leggono libri. In aula si parla piano.',[
 ['Quale nome plurale concorda con leggono?','libri','Libri concorda con leggono.'],['Completa: «I libri ___ letti».','sono','I libri sono letti rende esplicita la forma passiva.'],['Nel secondo enunciato parla è singolare o plurale?','singolare','Parla è terza persona singolare.'],['Il secondo enunciato specifica chi parla? Scrivi sì o no.','no','Si parla non identifica chi parla.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...pass3Texts.map(([title,prompt,rows],i)=>({...pass3Meta,id:`ver-passivo-principale-v3-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'passivo-principale-v3-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const pass3Quiz=[
 ['In «Il quadro è osservato da Luca», il soggetto è…','il quadro',['Luca','osservato'],'Il quadro concorda con il predicato.'],
 ['In «Il messaggio è inviato da Sara», da Sara indica…','chi compie l’azione',['il soggetto','il tempo'],'Sara è l’agente.'],
 ['Quale frase è passiva?','La sala viene preparata.',['Luca prepara la sala.','Luca arriva.'],'Viene preparata è una forma passiva.'],
 ['Quale passiva corrisponde a «Ada chiude il cancello»?','Il cancello è chiuso da Ada.',['Ada è chiusa dal cancello.','Il cancello chiude Ada.'],'L’oggetto diventa soggetto della passiva.'],
 ['In «Le pagine sono piegate», piegate concorda con…','le pagine',['sono','nessun elemento'],'Piegate concorda con il soggetto femminile plurale.'],
 ['In «Si distribuiscono fogli», fogli è…','soggetto della costruzione passivante',['oggetto di si','un avverbio'],'Fogli concorda con distribuiscono.'],
 ['Quale frase passiva non esprime l’agente?','Il quadro è stato dipinto.',['Il quadro è dipinto da Lia.','Lia dipinge il quadro.'],'La frase non indica chi ha dipinto.'],
 ['In «La porta è stata aperta», la forma è…','passiva al passato prossimo',['attiva al presente','infinito'],'È stata aperta è una forma passiva composta.'],
 ['Quale frase presenta una causa efficiente?','Il ponte è danneggiato dalla piena.',['Il ponte è riparato da Ada.','Ada ripara il ponte.'],'La piena è una causa non personale.'],
 ['Quale frase presenta un agente personale?','Il quadro è dipinto da Lia.',['Il ponte è danneggiato dal vento.','Lia dipinge il quadro.'],'Da Lia indica la persona agente.'],
 ['Quale passiva corrisponde a «Luca legge il racconto»?','Il racconto è letto da Luca.',['Luca è letto dal racconto.','Il racconto legge Luca.'],'L’oggetto diventa soggetto della passiva.'],
 ['Nella passiva «Il racconto è letto da Luca», il racconto è…','soggetto',['oggetto','agente'],'Il racconto concorda con è letto.'],
 ['Nella passiva «Il racconto è letto da Luca», da Luca indica…','agente',['soggetto','tempo'],'Luca compie l’azione.'],
 ['Quale frase contiene un verbo attivo?','Ada osserva la mostra.',['La mostra è osservata da Ada.','La mostra viene osservata.'],'Ada osserva è attiva.'],
 ['Quale frase usa il passivo con venire?','La porta viene chiusa.',['La porta chiude.','Lia chiude la porta.'],'Viene chiusa è una forma passiva.'],
 ['In «Si preparano le schede», preparano concorda con…','le schede',['una persona non indicata','si'],'Le schede è plurale come preparano.'],
 ['Quale riscrittura corrisponde a «Si preparano le schede»?','Le schede vengono preparate.',['Le schede preparano.','Le schede vengono preparato.'],'Le schede è soggetto della forma passiva.'],
 ['In «I fogli sono stati piegati», il participio concorda con…','i fogli',['sono','nessun elemento'],'Piegati concorda con il soggetto maschile plurale.'],
 ['Quale coppia conserva il rapporto attivo e passivo?','Lia apre la scatola / La scatola è aperta da Lia.',['Lia apre la scatola / Lia è aperta dalla scatola.','Lia apre / Lia arriva.'],'La scatola passa da oggetto a soggetto.'],
 ['Per analizzare una forma passiva conviene osservare…','soggetto, verbo e possibile agente',['solo la prima parola','solo il numero di lettere'],'Il soggetto concorda con il predicato passivo.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...pass3Quiz.map(([prompt,answer,wrong,feedback],i)=>({...pass3Meta,id:`ver-passivo-principale-v3-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'passivo-principale-v3-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva la forma',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Riflessivo v3: distinto dalla prova Verbi · Riflessivo; precedenti ID restano disponibili per le bozze.
const rifl3Meta={area:'parole',topicGroup:'Riflessivo',topic:'Riflessivo',level:2,pei:false,assessmentOnly:true};
const rifl3Texts=[
 ['Una mattina','Ada si lava. Poi lava la bambola.',[
 ['Scrivi il pronome della prima frase.','si','Si riprende Ada.'],['Chi riceve l’azione nella prima frase?','Ada','Ada lava se stessa.'],['Chi riceve l’azione nella seconda frase?',['la bambola','bambola'],'La bambola è l’oggetto.'],['Chi compie le azioni?','Ada','Ada è il soggetto.']]],
 ['Le mani','Lia si lava le mani. Poi asciuga il viso.',[
 ['Scrivi il pronome della prima frase.','si','Si indica a se stessa.'],['Scrivi l’oggetto della prima frase.',['le mani','mani'],'Le mani è l’oggetto diretto.'],['Il riflessivo della prima frase è diretto o indiretto?','indiretto','Si indica a se stessa; le mani è oggetto.'],['Chi lava le mani?','Lia','Lia è il soggetto.']]],
 ['Un incontro','Ada e Lia si salutano a vicenda. Poi si scrivono un messaggio.',[
 ['Scrivi il pronome della prima frase.','si','Si esprime reciprocità.'],['Il saluto è reciproco? Scrivi sì o no.',['sì','si'],'Ognuna saluta l’altra.'],['Scrivi l’oggetto della seconda frase.',['un messaggio','messaggio'],'Un messaggio è l’oggetto diretto.'],['Chi si saluta?','Ada e Lia','Ada e Lia compiono l’azione reciproca.']]],
 ['Un accordo','Le ragazze si sono vestite. Luca si è preparato.',[
 ['Scrivi la forma verbale completa della prima frase.','si sono vestite','Si sono vestite è riflessivo al passato prossimo.'],['Scrivi il participio della prima frase.','vestite','Vestite concorda con le ragazze.'],['Il soggetto della prima frase è femminile o maschile?','femminile','Le ragazze è femminile plurale.'],['Scrivi il participio della seconda frase.','preparato','Preparato concorda con Luca.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...rifl3Texts.map(([title,prompt,rows],i)=>({...rifl3Meta,id:`ver-riflessivo-principale-v3-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'riflessivo-principale-v3-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const rifl3Quiz=[
 ['In «Giada si asciuga», si indica…','Giada stessa',['Lia','un oggetto diverso'],'Giada compie e riceve l’azione.'],
 ['In «Marta si spazzola i capelli», si indica…','a se stessa',['i capelli','una persona diversa'],'I capelli è oggetto; si indica a se stessa.'],
 ['In «Giada e Omar si chiamano a vicenda», si esprime…','reciprocità',['un luogo','un tempo'],'Ognuno chiama l’altro.'],
 ['Quale frase è riflessiva?','Marta si pettina.',['Marta pettina la bambola.','Marta osserva Lia.'],'Marta compie l’azione su se stessa.'],
 ['In «Le allieve si sono truccate», truccate concorda con…','le allieve',['sono','nessun elemento'],'Truccate concorda con il soggetto femminile plurale.'],
 ['In «Giada si asciuga i capelli», i capelli è…','oggetto diretto',['soggetto','tempo'],'I capelli riceve direttamente l’azione.'],
 ['Quale frase indica reciprocità?','Ada e Lia si salutano a vicenda.',['Ada si pettina.','Lia saluta Ada.'],'Ognuna saluta l’altra.'],
 ['Quale frase indica riflessivo indiretto?','Luca si lava le mani.',['Luca lava il cane.','Luca arriva presto.'],'Si indica a se stesso; le mani è oggetto.'],
 ['Quale frase indica riflessivo diretto?','Lia si veste.',['Lia veste la bambola.','Lia osserva il libro.'],'Lia veste se stessa.'],
 ['In «Le ragazze si sono pettinate», il participio è…','pettinate',['sono','ragazze'],'Pettinate concorda con il soggetto.'],
 ['Quale forma completa «Ada ___ lava» per dire che Ada lava se stessa?','si',['lo','la'],'Si riprende Ada.'],
 ['In «Luca si guarda allo specchio», chi è guardato?','Luca',['lo specchio','nessuno'],'Luca guarda se stesso.'],
 ['In «Ada e Lia si scrivono un messaggio a vicenda», un messaggio è…','oggetto diretto',['soggetto','tempo'],'Un messaggio riceve l’azione.'],
 ['Quale frase usa il pronome riflessivo?','Marta si asciuga.',['Marta asciuga il cane.','Marta arriva.'],'Si riprende Marta.'],
 ['Quale forma concorda con «Le amiche si sono ___» (vestire)?','vestite',['vestito','vestita'],'Vestite concorda con il soggetto femminile plurale.'],
 ['In «Ada lava la bambola», la bambola è…','oggetto diverso dal soggetto',['il soggetto','un pronome riflessivo'],'Ada lava una persona o cosa diversa da sé.'],
 ['In «I ragazzi si salutano a vicenda», chi compie il saluto?','i ragazzi',['nessuno','il messaggio'],'I ragazzi si salutano reciprocamente.'],
 ['Quale frase distingue riflessivo e non riflessivo?','Lia si veste / Lia veste il cane.',['Lia arriva / Lia corre.','Lia legge / Lia scrive.'],'La prima azione ricade sul soggetto, la seconda sul cane.'],
 ['In «Sara si lava le mani», il pronome si è…','indiretto',['oggetto diretto','un articolo'],'Le mani è oggetto; si significa a se stessa.'],
 ['Per analizzare una forma riflessiva conviene osservare…','soggetto, pronome e oggetto',['solo la prima parola','solo il numero di lettere'],'Il rapporto fra soggetto e azione chiarisce la funzione.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...rifl3Quiz.map(([prompt,answer,wrong,feedback],i)=>({...rifl3Meta,id:i===10?'ver-riflessivo-principale-v3-quiz-11-corretto':`ver-riflessivo-principale-v3-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'riflessivo-principale-v3-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva la forma',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Ortografia v2: i precedenti ID restano disponibili per le bozze.
const orto2Meta={area:'parole',topicGroup:'Ortografia',topic:'Ortografia',level:2,pei:false,assessmentOnly:true};
const orto2Texts=[
 ['Un messaggio','Ada ha un quaderno e una matita. È pronta per la lezione.',[
 ['Scrivi la forma del verbo avere presente nel brano.','ha','Ha è forma di avere.'],['Scrivi la congiunzione presente nella prima frase.','e','E collega due nomi.'],['Scrivi la forma del verbo essere con accento.','è','È è forma di essere.'],['Chi è pronta?','Ada','Ada è il soggetto.']]],
 ['Due incontri','Luca incontra un amico. Lia incontra un’amica.',[
 ['Scrivi il solo articolo prima di amico.','un','Un maschile non ha apostrofo.'],['Scrivi il solo articolo eliso prima di amica.',['un’',"un'"],'Un’ deriva da una.'],['Chi incontra un amico?','Luca','Luca è il soggetto.'],['Chi incontra un’amica?','Lia','Lia è il soggetto.']]],
 ['Una scelta','Sara beve un tè. Il regalo è per te.',[
 ['Scrivi il nome della bevanda con accento.','tè','Tè indica la bevanda.'],['Scrivi il pronome senza accento.','te','Te è pronome.'],['Quale forma del verbo essere compare nel brano?','è','È è forma di essere.'],['Chi beve?','Sara','Sara è il soggetto.']]],
 ['Una correzione','Ada scrive «squola» e «qual’è». Poi corregge le due espressioni.',[
 ['Scrivi correttamente il nome del luogo di studio.','scuola','Scuola si scrive con sc.'],['Scrivi la forma corretta della domanda senza punteggiatura.','qual è','Qual è si scrive senza apostrofo.'],['Chi corregge?','Ada','Ada è il soggetto.'],['Quante espressioni corregge?',['due','2'],'Ada corregge due espressioni.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...orto2Texts.map(([title,prompt,rows],i)=>({...orto2Meta,id:`ver-orto-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'ortografia-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const orto2Quiz=[
 ['Quale frase è scritta correttamente?','Lia è pronta.',['Lia e pronta.','Lia é pronta.'],'È verbo e richiede accento grave.'],
 ['Quale forma completa «Ada ___ Lia leggono»?','e',['è','é'],'E collega due nomi.'],
 ['Quale forma completa «Io ___ finito»?','ho',['o','ò'],'Ho è forma di avere.'],
 ['Quale forma completa «Scegli acqua ___ succo»?','o',['ho','ò'],'O collega due alternative.'],
 ['Quale gruppo è scritto correttamente?','un amico',['un’amico','un’ amico'],'Un maschile non ha apostrofo.'],
 ['Quale gruppo è scritto correttamente?','un’amica',['un’ amica','un’amico'],'Un’ femminile è eliso e si unisce al nome.'],
 ['Quale forma completa «___ il programma?»?','Qual è',['Qual’è','Quale’'],'Qual è si scrive senza apostrofo.'],
 ['Quale forma completa «Ne manca un ___»?','po’',['pò','po'],'Po’ si scrive con apostrofo.'],
 ['Quale forma completa «Ada ___ un libro a Lia»?','dà',['da','da’'],'Dà è una forma del verbo dare.'],
 ['Quale grafia è un comando di dare per tu?','da’',['dà','dà’'],'Da’ è una grafia dell’imperativo.'],
 ['Quale parola indica la bevanda?','tè',['te','té'],'Tè è il nome della bevanda.'],
 ['Quale parola completa «Questo regalo è per ___»?','te',['tè','té'],'Te è pronome senza accento.'],
 ['Quale parola completa «Marta pensa a ___»?','sé',['se','sè'],'Sé è pronome riflessivo tonico.'],
 ['Quale frase è scritta correttamente?','Perché non vieni qui?',['Perchè non vieni quì?','Perché non vieni quì?'],'Perché ha accento acuto; qui non ha accento.'],
 ['Quale parola è scritta correttamente?','scuola',['squola','scquola'],'Scuola si scrive con sc.'],
 ['Quale parola è scritta correttamente?','acqua',['aqua','acua'],'Acqua si scrive con cq.'],
 ['Quale frase distingue correttamente verbo e preposizione?','Ha dato il libro a Lia.',['A dato il libro ha Lia.','Ha dato il libro ha Lia.'],'Ha è verbo; a è preposizione.'],
 ['Quale coppia riporta prima la risposta affermativa e poi il pronome?','sì / si',['si / sì','sì / sìì'],'Sì è risposta affermativa; si può essere pronome.'],
 ['Quale frase è corretta?','Tra un’ora inizierà la prova.',['Trà un’ora inizierà la prova.','Tra un’ ora inizierà la prova.'],'Tra non ha accento; l’apostrofo unisce le parole.'],
 ['Per correggere una grafia conviene osservare…','funzione e contesto',['solo la lunghezza della parola','solo la prima lettera'],'Il contesto distingue forme uguali nel suono.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...orto2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...orto2Meta,id:`ver-orto-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'ortografia-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Controlla la grafia',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Articolo v2: i precedenti ID restano disponibili per le bozze.
const art2Meta={area:'parole',topicGroup:'Articolo',topic:'Articolo',level:2,pei:false,assessmentOnly:true};
const art2Texts=[
 ['Un incontro','Ada incontra un’amica. L’amica porta un libro.',[
 ['Scrivi il solo articolo eliso prima di amica nella prima frase.',['un’',"un'"],'Un’ deriva da una.'],['Scrivi l’articolo eliso prima di amica nella seconda frase.',['l’',"l'"],'L’ è forma elisa del determinativo.'],['Scrivi il solo articolo prima di libro.','un','Un è indeterminativo maschile.'],['Chi porta il libro?',['l’amica',"l'amica",'amica'],'L’amica è il soggetto.']]],
 ['Uno scaffale','Luca vede lo scaffale. Gli scaffali sono pieni.',[
 ['Scrivi l’articolo del nome singolare.','lo','Lo precede s seguita da consonante.'],['Scrivi l’articolo del nome plurale.','gli','Gli è il plurale di lo.'],['Scrivi il nome singolare senza articolo.','scaffale','Scaffale è il nome singolare.'],['Scrivi il nome plurale senza articolo.','scaffali','Scaffali è il nome plurale.']]],
 ['Una quantità','Ada compra delle pere. Il profumo delle pere è intenso.',[
 ['Scrivi il partitivo della prima frase.','delle','Delle indica una quantità imprecisata.'],['Nella seconda frase, delle pere specifica profumo? Scrivi sì o no.',['sì','si'],'Delle pere specifica il nome profumo.'],['Chi compra?','Ada','Ada è il soggetto.'],['Scrivi il nome dell’oggetto comprato.','pere','Pere è il nome dell’oggetto.']]],
 ['Davanti all’aggettivo','Lia sceglie il libro. Poi sceglie lo stesso libro.',[
 ['Scrivi l’articolo prima del primo libro.','il','Il precede libro.'],['Scrivi l’articolo prima di stesso.','lo','Lo precede s seguita da consonante.'],['Quale parola segue lo?','stesso','Stesso segue lo.'],['Chi sceglie?','Lia','Lia è il soggetto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...art2Texts.map(([title,prompt,rows],i)=>({...art2Meta,id:`ver-articolo-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'articolo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const art2Quiz=[
 ['Quale articolo completa «___ zaino è aperto»?','lo',['il','la'],'Davanti a z si usa lo.'],
 ['Quale articolo completa «___ amici arrivano»?','gli',['i','le'],'Davanti a vocale al plurale maschile si usa gli.'],
 ['Quale articolo completa «___ aquila è pronta»?','l’',['lo','gli'],'L’ è la forma elisa di la.'],
 ['Quale articolo completa «___ stesso quaderno è qui»?','lo',['il','gli'],'L’articolo precede stesso, che inizia con s seguita da consonante.'],
 ['Quale gruppo contiene un articolo partitivo?','Ho comprato delle pere.',['Il colore delle pere è vivace.','Parliamo delle pere raccolte.'],'Delle pere indica una quantità imprecisata.'],
 ['Quale frase usa delle come preposizione articolata?','Conosco il profumo delle rose.',['Ho raccolto delle rose.','Sono sbocciate delle rose.'],'Delle rose completa il nome profumo.'],
 ['Quale forma è scritta correttamente?','un amico',['un’amico','un’ amico'],'Un maschile non richiede apostrofo.'],
 ['Quale forma è scritta correttamente?','un’amica',['un’ amica','un’amico'],'Un’ femminile è eliso e si unisce al nome.'],
 ['In «Il gatto è un mammifero», il presenta…','una categoria generale',['solo un gatto già nominato','una quantità imprecisata'],'La frase attribuisce una proprietà alla categoria.'],
 ['In «Ho visto un cane. Il cane corre», il cane…','riprende un elemento già introdotto',['introduce necessariamente una categoria generale','indica una quantità imprecisata'],'Il riprende il cane già introdotto.'],
 ['Quale articolo completa «___ psicologi»?','gli',['i','lo'],'Davanti a ps si usa gli al plurale maschile.'],
 ['Quale articolo completa «___ spillo»?','uno',['un’','una'],'Davanti a s seguita da consonante si usa uno.'],
 ['Quale articolo completa «___ bambine»?','le',['la','gli'],'Le è femminile plurale.'],
 ['Quale frase contiene un determinativo?','La classe ascolta.',['Una classe ascolta.','Alcune classi ascoltano.'],'La è articolo determinativo.'],
 ['Quale frase contiene un indeterminativo?','Una persona arriva.',['La persona arriva.','Le persone arrivano.'],'Una è articolo indeterminativo.'],
 ['Quale frase presenta una quantità imprecisata?','Ci sono dei libri.',['Il colore dei libri è chiaro.','Parlo dei libri letti.'],'Dei libri può indicare alcuni libri.'],
 ['Quale coppia concorda con il nome?','le amiche',['gli amiche','lo amiche'],'Le è femminile plurale.'],
 ['Quale coppia è corretta?','il libro / lo stesso libro',['lo libro / il stesso libro','il libro / il stesso libro'],'La parola successiva determina la scelta della forma.'],
 ['Quale gruppo usa un articolo davanti a un aggettivo?','la nuova guida',['guida nuova','nuova e guida'],'La precede l’aggettivo nuova e il nome guida.'],
 ['Per scegliere un articolo conviene osservare…','genere, numero e parola successiva',['solo la lunghezza del nome','solo l’ultima lettera della frase'],'La scelta dipende dalla concordanza e dal suono iniziale successivo.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...art2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...art2Meta,id:`ver-articolo-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'articolo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva l’articolo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Nome v2: i precedenti ID restano disponibili per le bozze.
const nome2Meta={area:'parole',topicGroup:'Nome',topic:'Nome',level:2,pei:false,assessmentOnly:true};
const nome2Texts=[
 ['Una lettura','Ada legge un libro. I libri sono sul banco.',[
 ['Scrivi il nome singolare dell’oggetto letto.','libro','Libro è singolare.'],['Scrivi la forma plurale dello stesso nome.','libri','Libri è plurale.'],['Chi legge?','Ada','Ada è il soggetto.'],['Il nome libro è comune o proprio?','comune','Libro indica una categoria.']]],
 ['Un gruppo','Uno sciame vola vicino al fiore. Le api si posano.',[
 ['Scrivi il nome collettivo del brano.','sciame','Sciame indica un insieme.'],['Scrivi il plurale del nome ape presente nel brano.','api','Api è plurale.'],['Sciame è singolare o plurale nella frase?','singolare','Uno sciame è singolare.'],['Quale nome indica il vegetale?','fiore','Fiore indica il vegetale.']]],
 ['Due significati','La capitale è Roma. Il capitale è stato investito.',[
 ['Scrivi il nome proprio della città.','Roma','Roma è un nome proprio.'],['Scrivi l’articolo davanti al nome che indica una città.','la','La capitale indica una città.'],['Scrivi l’articolo davanti al nome che indica un patrimonio.','il','Il capitale può indicare un patrimonio.'],['Il nome Roma è comune o proprio?','proprio','Roma individua una città.']]],
 ['Parole in famiglia','Il fioraio prepara un fiore. La fioriera è piena.',[
 ['Scrivi il nome di chi vende fiori.','fioraio','Fioraio è derivato.'],['Scrivi il nome del contenitore per piante.','fioriera','Fioriera è derivato.'],['Scrivi la base nominale comune.','fiore','Fiore è la base.'],['Fioraio è primitivo o derivato?','derivato','Fioraio deriva da fiore.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...nome2Texts.map(([title,prompt,rows],i)=>({...nome2Meta,id:`ver-nome-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'nome-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const nome2Quiz=[
 ['Quale nome è collettivo?','sciame',['ape','fiore'],'Sciame indica un insieme anche al singolare.'],
 ['Quale coppia mantiene la stessa forma del nome al maschile e al femminile?','il cantante / la cantante',['il fratello / la sorella','il cugino / la cugina'],'Cantante ha la stessa forma; cambia l’articolo.'],
 ['Quale plurale corrisponde a «goccia»?','gocce',['goccie','gocciae'],'Nel plurale gocce la i non si conserva.'],
 ['Quale coppia indica due cose diverse, non il maschile e il femminile di una persona?','il panno / la panna',['il cugino / la cugina','il maestro / la maestra'],'Panno e panna indicano cose diverse.'],
 ['Quale parola non indica un tipo di botte ed è un falso alterato?','bottone',['botticella','botticina'],'Bottone è un falso alterato.'],
 ['In «La capitale della Francia è Parigi», capitale indica…','una città',['un patrimonio','una somma investita'],'La capitale indica qui una città.'],
 ['Quale nome è proprio?','Milano',['città','scuola'],'Milano individua una città.'],
 ['Quale nome indica un sentimento?','gioia',['bicchiere','libro'],'Gioia indica un sentimento.'],
 ['Quale nome è un diminutivo di casa?','casetta',['caserma','casato'],'Casetta indica una casa piccola.'],
 ['Quale nome è derivato da fiore?','fioraio',['fiore','fiori'],'Fioraio è un derivato.'],
 ['Quale nome è composto?','portafoglio',['fioraio','fiore'],'Portafoglio unisce due basi.'],
 ['Quale plurale corrisponde a «farmacia»?','farmacie',['farmace','farmacii'],'La i accentata si conserva nel plurale.'],
 ['Quale coppia mostra solo una variazione di numero?','cane / cani',['cane / canile','cane / cagnolino'],'Cani è il plurale di cane.'],
 ['Quale nome indica un insieme?','gregge',['pecora','fiore'],'Gregge è un nome collettivo.'],
 ['In «Il cantante e la cantante arrivano», cantante è…','un nome di genere comune',['un nome sempre maschile','un verbo'],'La stessa forma è accompagnata da articoli diversi.'],
 ['Quale nome indica un oggetto concreto?','quaderno',['pazienza','gioia'],'Quaderno indica un oggetto percepibile.'],
 ['Quale nome indica una qualità astratta?','gentilezza',['righello','quaderno'],'Gentilezza indica una qualità.'],
 ['Quale nome è il plurale di «il braccio» riferito alle parti del corpo?','le braccia',['i bracci','le braccie'],'Le braccia indica le parti del corpo.'],
 ['Quale parola non indica un piccolo mulo?','mulino',['muletto','mulettino'],'Mulino indica un luogo o impianto per macinare.'],
 ['Per analizzare un nome conviene osservare…','forma, significato e contesto',['solo la prima lettera','solo la lunghezza'],'Il contesto aiuta a interpretare il nome.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...nome2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...nome2Meta,id:`ver-nome-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'nome-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il nome',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Aggettivo v2: i precedenti ID restano disponibili per le bozze.
const agg2Meta={area:'parole',topicGroup:'Aggettivo',topic:'Aggettivo',level:2,pei:false,assessmentOnly:true};
const agg2Texts=[
 ['Una lettura','Ada legge un libro interessante. Le storie sono brevi.',[
 ['Scrivi l’aggettivo che accompagna libro.','interessante','Interessante descrive libro.'],['Scrivi l’aggettivo riferito a storie.','brevi','Brevi concorda con storie.'],['Il nome storie è singolare o plurale?','plurale','Storie è plurale.'],['Chi legge?','Ada','Ada è il soggetto.']]],
 ['Una scelta','Questa guida è utile. Quel libro è nuovo.',[
 ['Scrivi il dimostrativo che accompagna guida.','questa','Questa accompagna guida.'],['Scrivi il dimostrativo che accompagna libro.','quel','Quel accompagna libro.'],['Scrivi il qualificativo riferito a guida.','utile','Utile descrive guida.'],['Scrivi il qualificativo riferito a libro.','nuovo','Nuovo descrive libro.']]],
 ['Un confronto','Il primo percorso è più lungo del secondo. L’ultimo è brevissimo.',[
 ['Scrivi l’ordinale riferito a percorso.','primo','Primo indica la posizione.'],['Scrivi il grado di più lungo con una sola parola.','comparativo','Più lungo è comparativo.'],['Scrivi il grado di brevissimo.',['superlativo','superlativo assoluto'],'Brevissimo è superlativo assoluto.'],['Quale parola indica un confronto di maggioranza?','più','Più introduce il confronto.']]],
 ['Una trasformazione','La ragazza curiosa legge. I libri interessanti sono aperti.',[
 ['Scrivi il plurale femminile di curiosa.','curiose','Curiose è femminile plurale.'],['Scrivi il singolare di interessanti.','interessante','Interessante è singolare.'],['Quale nome accompagna curiosa nel brano?','ragazza','Curiosa si riferisce a ragazza.'],['Quale nome accompagna interessanti nel brano?','libri','Interessanti si riferisce a libri.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...agg2Texts.map(([title,prompt,rows],i)=>({...agg2Meta,id:`ver-aggettivo-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'aggettivo-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const agg2Quiz=[
 ['In «Ada legge un libro interessante», interessante è…','un aggettivo qualificativo',['un verbo','un articolo'],'Interessante descrive il libro.'],
 ['Quale forma completa «due ragazze ___»?','curiose',['curioso','curiosi'],'Curiose concorda con ragazze.'],
 ['In «Questo quaderno è nuovo», questo è…','un aggettivo dimostrativo',['un pronome dimostrativo','un verbo'],'Questo accompagna il nome quaderno.'],
 ['In «Questo è nuovo», questo è…','un pronome dimostrativo',['un aggettivo dimostrativo','un articolo'],'Questo indica un elemento senza accompagnare un nome espresso.'],
 ['Quale espressione contiene un superlativo relativo?','il più alto della classe',['molto alto','alto come Ada'],'Il più alto della classe confronta un elemento con un insieme.'],
 ['Quale forma esprime il comparativo di maggioranza di buono?','migliore',['ottimo','buonissimo'],'Migliore è comparativo; ottimo e buonissimo sono superlativi assoluti.'],
 ['Quale forma è un aggettivo possessivo in «Il mio libro è qui»?','mio',['libro','qui'],'Mio accompagna libro.'],
 ['In «Il mio è qui», mio è…','un pronome possessivo',['un aggettivo possessivo con nome espresso','un verbo'],'Mio sostituisce un nome sottinteso.'],
 ['Quale forma completa «due nastri ___»?','blu',['blui','blua'],'Blu è invariabile.'],
 ['Quale forma è comparativo di minoranza?','meno alto',['più alto','altissimo'],'Meno alto esprime minoranza.'],
 ['Quale forma è comparativo di uguaglianza?','alto come Lia',['più alto di Lia','altissimo'],'Alto come Lia esprime uguaglianza.'],
 ['Quale forma è superlativo assoluto?','molto alto',['più alto di Lia','alto come Lia'],'Molto alto esprime una qualità intensa senza confronto esplicito.'],
 ['Quale aggettivo indica una quantità precisa?','tre',['alcuni','molti'],'Tre è un numerale cardinale.'],
 ['Quale aggettivo indica una posizione nella serie?','terzo',['tre','molti'],'Terzo è un numerale ordinale.'],
 ['In «Molte persone arrivano», molte è…','un aggettivo indefinito',['un pronome personale','un verbo'],'Molte accompagna persone.'],
 ['Quale aggettivo concorda con «ragazze»?','attente',['attento','attenti'],'Attente è femminile plurale.'],
 ['Quale aggettivo è invariabile nel colore?','blu',['rossa','verdi'],'Blu non cambia forma.'],
 ['In «Una guida utile», utile concorda con…','guida',['una','nessun nome'],'Utile si riferisce a guida.'],
 ['Quale coppia contiene due aggettivi qualificativi?','alto / gentile',['questo / mio','tre / alcuni'],'Alto e gentile indicano qualità.'],
 ['Per distinguere aggettivo e pronome conviene osservare…','se accompagna un nome espresso',['solo la lunghezza','solo la prima lettera'],'Un aggettivo determina un nome espresso.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...agg2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...agg2Meta,id:`ver-aggettivo-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'aggettivo-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva l’aggettivo',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Pronomi v2: i precedenti ID restano disponibili per le bozze.
const pro2Meta={area:'parole',topicGroup:'Pronomi',topic:'Pronomi',level:2,pei:false,assessmentOnly:true};
const pro2Texts=[
 ['Un prestito','Ada presta un libro a Lia. Poi Ada le sorride.',[
 ['Scrivi il pronome che riprende a Lia.','le','Le riprende il complemento di termine.'],['Scrivi il nome della destinataria.','Lia','Lia riceve il libro.'],['Chi sorride?','Ada','Ada è il soggetto espresso.'],['Scrivi l’oggetto prestato.',['un libro','libro'],'Un libro è l’oggetto.']]],
 ['Un confronto','Il quaderno di Ada è qui; il mio è sul banco.',[
 ['Scrivi il possessivo che sostituisce un nome.','mio','Mio sottintende quaderno.'],['Quale nome è sottinteso dopo mio?','quaderno','Il mio significa il mio quaderno.'],['Mio è pronome o aggettivo con nome espresso?','pronome','Mio sostituisce il nome.'],['Dove si trova il quaderno di Ada?','qui','Qui indica il luogo.']]],
 ['Un relativo','La guida che parla è gentile. Il libro che leggo è interessante.',[
 ['Nella prima frase, che riprende quale nome?','guida','Che riprende guida.'],['Nella seconda frase, che riprende quale nome?','libro','Che riprende libro.'],['Nella prima frase, che è soggetto o oggetto di parla?','soggetto','La guida parla.'],['Nella seconda frase, che è soggetto o oggetto di leggo?','oggetto','Leggo il libro.']]],
 ['Un dimostrativo','Questo libro è nuovo. Quello è usato.',[
 ['Scrivi il dimostrativo che accompagna libro.','questo','Questo accompagna libro.'],['Scrivi il dimostrativo che sostituisce un nome.','quello','Quello sottintende un nome.'],['Questo è aggettivo o pronome nella prima frase?','aggettivo','Questo accompagna un nome espresso.'],['Quello è aggettivo o pronome nella seconda frase?','pronome','Quello sostituisce un nome.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...pro2Texts.map(([title,prompt,rows],i)=>({...pro2Meta,id:`ver-pronomi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'pronomi-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const pro2Quiz=[
 ['In «Ada saluta Lia; lei sorride», quale parola è un pronome personale?','lei',['saluta','sorride'],'Lei è un pronome personale.'],
 ['In «Ho visto Luca e l’ho salutato», chi è ripreso da l’?','Luca',['chi parla','una persona non nominata'],'L’ riprende Luca come oggetto.'],
 ['Quale frase usa questo come pronome?','Questo è pronto.',['Questo libro è pronto.','Questo foglio è pronto.'],'Questo indica un elemento senza accompagnare un nome espresso.'],
 ['Completa: «La persona ___ ho parlato arriva».','di cui',['che','cui'],'Parlare di qualcuno richiede di.'],
 ['In «Chi ascolta impara», chi equivale a…','la persona che',['la cosa che','perché'],'Chi unisce il riferimento a una persona e il relativo che.'],
 ['In «La penna che uso è blu», che ha funzione di…','oggetto',['soggetto','termine'],'Uso che cosa? La penna.'],
 ['In «Ada parla a Lia e le sorride», le riprende…','a Lia',['Ada','il verbo'],'Le riprende il complemento di termine.'],
 ['In «Ada vede Lia e la saluta», la riprende…','Lia',['Ada','il verbo'],'La riprende l’oggetto.'],
 ['Quale frase contiene un possessivo usato come pronome?','Il mio è qui.',['Il mio libro è qui.','Il mio quaderno è qui.'],'Mio sostituisce un nome sottinteso.'],
 ['Quale frase contiene un dimostrativo usato come aggettivo?','Quella guida è utile.',['Quella è utile.','Prendo quella.'],'Quella accompagna guida.'],
 ['In «Il libro che leggo», che riprende…','il libro',['leggo','nessun nome'],'Che riprende libro.'],
 ['In «La persona che parla», che è…','soggetto di parla',['oggetto di parla','articolo'],'La persona parla.'],
 ['In «Le ragazze si salutano a vicenda», si esprime…','reciprocità',['un luogo','un tempo'],'Ognuna saluta l’altra.'],
 ['Quale pronome può sostituire «a Marta» in «Scrivo a Marta»?','le',['la','lo'],'Le riprende il complemento di termine.'],
 ['Quale pronome può sostituire «Marta» in «Vedo Marta»?','la',['le','gli'],'La riprende l’oggetto.'],
 ['In «La persona di cui parlo», di cui riprende…','la persona',['parlo','nessun nome'],'Di cui riprende la persona.'],
 ['In «Qualcuno arriva», qualcuno è…','un pronome indefinito',['un articolo','un verbo'],'Qualcuno indica una persona non precisata.'],
 ['In «Il tuo quaderno è qui; il mio è là», mio sottintende…','quaderno',['qui','è'],'Mio sostituisce il nome quaderno.'],
 ['Quale frase contiene un pronome personale soggetto?','Lei arriva.',['La guida arriva.','Una guida arriva.'],'Lei è pronome soggetto.'],
 ['Per interpretare un pronome conviene cercare…','referente e funzione nel contesto',['solo la prima lettera','solo la lunghezza'],'Il contesto chiarisce a chi o a che cosa si riferisce.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...pro2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...pro2Meta,id:`ver-pronomi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'pronomi-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il pronome',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Avverbi v2: i precedenti ID restano disponibili per le bozze.
const avv2Meta={area:'parole',topicGroup:'Avverbi',topic:'Avverbi',level:2,pei:false,assessmentOnly:true};
const avv2Texts=[
 ['Una lettura','Ada legge lentamente. Oggi studia qui.',[
 ['Scrivi l’avverbio di modo.','lentamente','Lentamente descrive il modo.'],['Scrivi l’avverbio di tempo.','oggi','Oggi indica il tempo.'],['Scrivi l’avverbio di luogo.','qui','Qui indica il luogo.'],['Chi legge?','Ada','Ada è il soggetto.']]],
 ['Due usi','Lia parla piano. Il piano è pronto.',[
 ['Scrivi la parola che descrive il modo di parlare.','piano','Piano modifica parla.'],['Nella prima frase piano è avverbio o nome?','avverbio','Piano indica il modo.'],['Nella seconda frase piano è avverbio o nome?','nome','Il piano è un gruppo nominale.'],['Chi parla?','Lia','Lia è il soggetto.']]],
 ['Sopra','Il libro è sopra. Il quaderno è sopra il banco.',[
 ['Nella prima frase sopra è avverbio o preposizione?','avverbio','Sopra non introduce un nome.'],['Nella seconda frase sopra è avverbio o preposizione?','preposizione','Sopra introduce il gruppo il banco.'],['Che cosa è sopra il banco?',['il quaderno','quaderno'],'Il quaderno è sopra il banco.'],['Che cosa è sopra nella prima frase?',['il libro','libro'],'Il libro è il soggetto.']]],
 ['Una quantità','Sara studia molto. Il lavoro è molto interessante.',[
 ['Scrivi l’avverbio che modifica studia.','molto','Molto modifica studia.'],['Nella seconda frase, molto modifica interessante o lavoro?','interessante','Molto modifica l’aggettivo interessante.'],['Chi studia?','Sara','Sara è il soggetto.'],['Interessante è aggettivo o verbo?','aggettivo','Interessante è aggettivo.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...avv2Texts.map(([title,prompt,rows],i)=>({...avv2Meta,id:`ver-avverbi-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'avverbi-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const avv2Quiz=[
 ['In «Ada legge lentamente», lentamente indica…','modo',['tempo','luogo'],'Lentamente descrive il modo.'],
 ['In «Lia arriva oggi», oggi indica…','tempo',['modo','luogo'],'Oggi indica il tempo.'],
 ['In «Sara studia qui», qui indica…','luogo',['tempo','quantità'],'Qui indica il luogo.'],
 ['In «Luca studia molto», molto indica…','quantità',['luogo','tempo'],'Molto modifica il verbo indicando quantità.'],
 ['Quale frase usa piano come avverbio?','Lia parla piano.',['Il piano è pronto.','Il piano è alto.'],'Piano modifica parla.'],
 ['Quale frase usa sopra come preposizione?','Il libro è sopra il banco.',['Il libro è sopra.','Guarda sopra.'],'Sopra introduce il gruppo il banco.'],
 ['Quale frase usa sopra come avverbio?','Il libro è sopra.',['Il libro è sopra il banco.','Il quaderno è sopra la scatola.'],'Sopra non introduce un nome.'],
 ['Quale espressione è una locuzione avverbiale di modo?','con cura',['la cura','una cura'],'Con cura indica il modo.'],
 ['Quale parola è un avverbio di negazione?','non',['molto','qui'],'Non nega.'],
 ['Quale parola è un avverbio di affermazione?','certamente',['mai','qui'],'Certamente afferma.'],
 ['Quale parola è un avverbio di dubbio?','forse',['sempre','qui'],'Forse esprime dubbio.'],
 ['In «Il libro è molto interessante», molto modifica…','interessante',['libro','il'],'Molto modifica l’aggettivo.'],
 ['In «Ada corre rapidamente», rapidamente modifica…','corre',['Ada','nessun elemento'],'Rapidamente modifica il verbo.'],
 ['Quale forma esprime il comparativo di bene?','meglio',['bene','benissimo'],'Meglio è comparativo di bene.'],
 ['Quale forma esprime il superlativo assoluto di bene?','benissimo',['meglio','bene'],'Benissimo esprime grado molto elevato.'],
 ['In «Lia arriva presto», presto indica…','tempo',['luogo','negazione'],'Presto colloca l’arrivo nel tempo.'],
 ['In «Sara resta fuori», fuori indica…','luogo',['tempo','quantità'],'Fuori indica il luogo.'],
 ['Quale frase usa forte come avverbio?','Luca parla forte.',['Luca è forte.','Il vento forte soffia.'],'Forte modifica il verbo parla.'],
 ['Quale frase usa forte come aggettivo?','Il vento forte soffia.',['Luca parla forte.','Lia canta forte.'],'Forte accompagna il nome vento.'],
 ['Per distinguere un avverbio da altre parole conviene osservare…','la funzione nel contesto',['solo la prima lettera','solo la lunghezza'],'La stessa forma può avere funzioni diverse.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...avv2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...avv2Meta,id:`ver-avverbi-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'avverbi-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva l’avverbio',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Preposizioni v2: i precedenti ID restano disponibili per le bozze.
const prep2Meta={area:'parole',topicGroup:'Preposizioni',topic:'Preposizioni',level:2,pei:false,assessmentOnly:true};
const prep2Texts=[
 ['Un percorso','Ada va a scuola. Poi torna da Lia.',[
 ['Scrivi la preposizione prima di scuola.','a','A introduce scuola.'],['Scrivi la preposizione prima di Lia.','da','Da introduce Lia.'],['Chi va a scuola?','Ada','Ada è il soggetto.'],['Da Lia indica destinazione o tempo?','destinazione','Torna da Lia indica la destinazione.']]],
 ['Una forma articolata','Il foglio è nel quaderno. La penna è sul banco.',[
 ['Scrivi la preposizione articolata prima di quaderno.','nel','Nel unisce in + il.'],['Scrivi la preposizione articolata prima di banco.','sul','Sul unisce su + il.'],['Nel unisce in a quale articolo?','il','Nel = in + il.'],['Sul unisce su a quale articolo?','il','Sul = su + il.']]],
 ['Sotto','Il libro è sotto. Il quaderno è sotto il banco.',[
 ['Nella prima frase sotto è avverbio o preposizione?','avverbio','Sotto non introduce un nome.'],['Nella seconda frase sotto è avverbio o preposizione?','preposizione','Sotto introduce il gruppo il banco.'],['Che cosa è sotto il banco?',['il quaderno','quaderno'],'Il quaderno è sotto il banco.'],['Che cosa è sotto nella prima frase?',['il libro','libro'],'Il libro è il soggetto.']]],
 ['Una locuzione','Lia si siede davanti alla finestra. Poi passa accanto al banco.',[
 ['Scrivi la parola prima di alla finestra.','davanti','Davanti a introduce il luogo.'],['Scrivi la parola prima di al banco.','accanto','Accanto a introduce il luogo.'],['Chi si siede?','Lia','Lia è il soggetto.'],['Quale articolo è contenuto in al?','il','Al = a + il.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...prep2Texts.map(([title,prompt,rows],i)=>({...prep2Meta,id:`ver-prepos-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'preposizioni-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const prep2Quiz=[
 ['Quale parola è una preposizione semplice?','di',['il','e'],'Di collega parole.'],
 ['Quale forma unisce in + il?','nel',['nella','sul'],'Nel = in + il.'],
 ['Quale forma unisce a + le?','alle',['alla','agli'],'Alle = a + le.'],
 ['Quale forma unisce di + gli?','degli',['dei','delle'],'Degli = di + gli.'],
 ['Quale frase usa davanti come preposizione?','Il libro è davanti al banco.',['Il libro è davanti.','Guarda davanti.'],'Davanti a introduce il gruppo il banco.'],
 ['Quale frase usa davanti come avverbio?','Il libro è davanti.',['Il libro è davanti al banco.','Il quaderno è davanti alla scatola.'],'Davanti non introduce un nome.'],
 ['Quale espressione contiene una locuzione prepositiva?','davanti alla scuola',['la scuola','una scuola'],'Davanti a introduce un gruppo.'],
 ['Quale forma unisce su + i?','sui',['sul','sulle'],'Sui = su + i.'],
 ['Quale preposizione completa «Vado ___ scuola»?','a',['di','con'],'A introduce la destinazione.'],
 ['Quale preposizione completa «Il libro ___ Ada» per indicare possesso?','di',['tra','verso'],'Di introduce la specificazione.'],
 ['Quale forma unisce da + il?','dal',['del','al'],'Dal = da + il.'],
 ['Quale forma unisce a + gli?','agli',['alle','ai'],'Agli = a + gli.'],
 ['In «Parlo delle rose», delle è…','una preposizione articolata',['un verbo','una congiunzione'],'Delle introduce il gruppo rose.'],
 ['In «Ho raccolto delle rose», delle può essere…','un articolo partitivo',['un pronome personale','un verbo'],'Delle indica una quantità imprecisata.'],
 ['Quale frase contiene una preposizione impropria?','La guida arriva dopo la lezione.',['La guida arriva dopo.','La guida arriva presto.'],'Dopo introduce un gruppo nominale.'],
 ['Quale forma unisce con + il in grafia contratta?','col',['coi','sul'],'Col è una forma contratta di con il.'],
 ['Quale forma unisce per + il?','per il',['con il','sul'],'Per il è la forma non contratta corrente.'],
 ['In «Tra gli amici», tra è…','una preposizione semplice',['un articolo','un verbo'],'Tra introduce il gruppo nominale.'],
 ['Quale coppia contiene due preposizioni semplici?','di / con',['il / la','e / ma'],'Di e con sono preposizioni.'],
 ['Per distinguere una preposizione da un avverbio conviene osservare…','la funzione nel contesto',['solo la prima lettera','solo la lunghezza'],'La stessa forma può avere funzioni diverse.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...prep2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...prep2Meta,id:`ver-prepos-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'preposizioni-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva la preposizione',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Congiunzioni v2: i precedenti ID restano disponibili per le bozze.
const cong2Meta={area:'parole',topicGroup:'Congiunzioni',topic:'Congiunzioni',level:2,pei:false,assessmentOnly:true};
const cong2Texts=[
 ['Due azioni','Ada legge e Lia scrive. Marta ascolta ma non interviene.',[
 ['Scrivi la congiunzione che aggiunge un’azione.','e','E collega due azioni.'],['Scrivi la congiunzione che introduce un contrasto.','ma','Ma introduce un contrasto.'],['Chi legge?','Ada','Ada è il soggetto.'],['Chi ascolta?','Marta','Marta è il soggetto.']]],
 ['Una causa','Lia resta a casa perché piove. Se smette, uscirà.',[
 ['Scrivi la congiunzione che introduce la causa.','perché','Perché introduce una causa.'],['Scrivi la congiunzione che introduce la condizione.','se','Se introduce una condizione.'],['Chi resta a casa?','Lia','Lia è il soggetto.'],['Quale evento è la causa della permanenza?',['la pioggia','pioggia','piove','che piove','il fatto che piove'],'Piove indica la causa.']]],
 ['Due funzioni','So che Ada arriva. Il libro che leggo è interessante.',[
 ['Nella prima frase che è congiunzione o pronome?','congiunzione','Che introduce una subordinata.'],['Nella seconda frase che è congiunzione o pronome?','pronome','Che riprende libro.'],['Quale nome riprende il secondo che?','libro','Che riprende libro.'],['Chi arriva?','Ada','Ada è il soggetto.']]],
 ['Due valori di se','Se piove, resto. Non so se Lia arriverà.',[
 ['Nel primo periodo se introduce condizione o domanda indiretta?','condizione','Se piove introduce una condizione.'],['Nel secondo periodo se introduce condizione o domanda indiretta?',['domanda indiretta','interrogativa indiretta'],'Se Lia arriverà è un’interrogativa indiretta.'],['Scrivi il verbo del primo periodo che esprime la condizione.','piove','Piove è nella subordinata.'],['Chi potrebbe arrivare?','Lia','Lia è il soggetto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...cong2Texts.map(([title,prompt,rows],i)=>({...cong2Meta,id:`ver-congiunzioni-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiunzioni-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const cong2Quiz=[
 ['In «Ada legge e Lia scrive», e indica…','aggiunta',['contrasto','causa'],'E collega due azioni.'],
 ['In «Lia ascolta ma non interviene», ma indica…','contrasto',['aggiunta','causa'],'Ma introduce un contrasto.'],
 ['In «Resto perché piove», perché introduce…','causa',['condizione','alternativa'],'Perché introduce una causa.'],
 ['In «Se piove, resto», se introduce…','condizione',['alternativa','aggiunta'],'Se introduce una condizione.'],
 ['In «Non so se Lia arriverà», se introduce…','un’interrogativa indiretta',['una condizione','una coordinata'],'Se Lia arriverà è una domanda indiretta.'],
 ['In «So che Ada arriva», che è…','congiunzione',['pronome relativo','articolo'],'Che introduce una subordinata.'],
 ['In «Il libro che leggo», che è…','pronome relativo',['congiunzione','articolo'],'Che riprende libro.'],
 ['Quale frase contiene una congiunzione avversativa?','Ada legge ma Lia scrive.',['Ada legge e Lia scrive.','Ada legge perché studia.'],'Ma esprime contrasto.'],
 ['Quale frase contiene una congiunzione copulativa?','Ada legge e Lia scrive.',['Ada legge ma Lia scrive.','Ada legge perché studia.'],'E collega due proposizioni.'],
 ['Quale parola introduce un’alternativa?','oppure',['perché','benché'],'Oppure presenta un’alternativa.'],
 ['Quale parola introduce una concessione?','benché',['oppure','quindi'],'Benché introduce una concessiva.'],
 ['Quale parola introduce una conclusione?','quindi',['ma','se'],'Quindi introduce una conclusione.'],
 ['In «Studio affinché tu capisca», affinché introduce…','uno scopo',['un luogo','un oggetto'],'Affinché introduce una finale.'],
 ['In «Quando arrivi, chiamami», quando introduce…','tempo',['causa','alternativa'],'Quando colloca l’azione nel tempo.'],
 ['Quale coppia contiene due congiunzioni coordinanti?','e / ma',['perché / se','benché / affinché'],'E e ma possono coordinare proposizioni.'],
 ['Quale coppia contiene due congiunzioni subordinanti?','perché / benché',['e / ma','oppure / quindi'],'Perché e benché introducono subordinate.'],
 ['In «Ada legge oppure scrive», oppure indica…','alternativa',['causa','tempo'],'Oppure presenta un’alternativa.'],
 ['In «Piove, quindi resto», quindi indica…','conclusione',['condizione','concessione'],'Quindi introduce una conclusione.'],
 ['In «Benché piova, esco», benché introduce…','concessione',['causa','alternativa'],'Benché introduce una concessiva.'],
 ['Per interpretare una congiunzione conviene osservare…','il rapporto tra le proposizioni',['solo la prima lettera','solo la lunghezza'],'Il contesto chiarisce il rapporto.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...cong2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...cong2Meta,id:`ver-congiunzioni-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'congiunzioni-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva il collegamento',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Causali v2: i precedenti ID restano disponibili per le bozze.
const caus2Meta={area:'periodo',topicGroup:'Causali',topic:'Causali',level:2,pei:false,assessmentOnly:true};
const caus2Texts=[
 ['Un imprevisto','Ada resta a casa perché piove. Lia prende l’ombrello.',[
 ['Scrivi la congiunzione che introduce la causa.','perché','Perché introduce una causale.'],['Scrivi il verbo della subordinata causale.','piove','Piove è nella subordinata.'],['Chi resta a casa?','Ada','Ada è il soggetto.'],['La subordinata indica causa o scopo?','causa','La pioggia motiva la permanenza.']]],
 ['Una causa iniziale','Poiché era stanca, Marta si riposò.',[
 ['Scrivi la congiunzione causale.','poiché','Poiché introduce una causale.'],['Scrivi la forma verbale della subordinata.','era','Era è nella subordinata.'],['Chi si riposò?','Marta','Marta è il soggetto.'],['La subordinata è esplicita o implicita?','esplicita','Era è un verbo di modo finito.']]],
 ['Una forma implicita','Essendo stanca, Sara si fermò.',[
 ['Scrivi il gerundio della subordinata.','essendo','Essendo è gerundio presente.'],['Chi era stanca?','Sara','Sara è il soggetto sottinteso.'],['La subordinata è esplicita o implicita?','implicita','Essendo è un gerundio.'],['La stanchezza è causa o scopo della fermata?','causa','La stanchezza motiva la fermata.']]],
 ['Causa e scopo','Luca resta perché piove. Ada studia per capire.',[
 ['Scrivi la congiunzione che introduce la causa.','perché','Perché introduce la causa.'],['Scrivi l’infinito che esprime lo scopo.','capire','Per capire indica uno scopo.'],['Chi resta?','Luca','Luca è il soggetto.'],['Chi studia?','Ada','Ada è il soggetto.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...caus2Texts.map(([title,prompt,rows],i)=>({...caus2Meta,id:`ver-causali-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'causali-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const caus2Quiz=[
 ['In «Ada resta perché piove», perché piove indica…','causa',['scopo','luogo'],'La pioggia motiva la permanenza.'],
 ['In «Poiché era tardi, Lia uscì», la subordinata indica…','causa',['scopo','alternativa'],'Poiché introduce la causa.'],
 ['Quale frase contiene una causale esplicita?','Resto perché piove.',['Studio per capire.','Resto dove sono.'],'Perché piove ha un verbo finito.'],
 ['Quale frase contiene una causale implicita?','Essendo stanca, Ada riposa.',['Ada riposa perché è stanca.','Ada riposa dove può.'],'Essendo stanca usa il gerundio.'],
 ['In «Studio per capire», per capire indica…','scopo',['causa','luogo'],'Per capire introduce uno scopo.'],
 ['In «Resto perché piove», perché è…','congiunzione causale',['pronome relativo','articolo'],'Perché introduce la causa.'],
 ['Quale parola può introdurre una causale?','poiché',['oppure','dove'],'Poiché introduce una causa.'],
 ['In «Siccome era tardi, Luca uscì», siccome indica…','causa',['alternativa','luogo'],'Siccome introduce la causa.'],
 ['In «Lia esce per comprare il pane», per comprare indica…','scopo',['causa','tempo'],'La subordinata esprime uno scopo.'],
 ['In «Marta si fermò perché era stanca», quale evento motiva la fermata?','la stanchezza',['la fermata','un evento futuro'],'Essere stanca motiva la fermata.'],
 ['Quale frase usa un verbo finito nella causale?','Resto perché piove.',['Essendo stanca, resto.','Per capire, studio.'],'Piove è indicativo presente.'],
 ['Quale frase usa un gerundio con valore causale?','Essendo tardi, uscimmo.',['Uscimmo perché era tardi.','Uscimmo quando arrivò.'],'Essendo può esprimere causa nel contesto.'],
 ['In «Dato che piove, resto», dato che introduce…','causa',['alternativa','scopo'],'Dato che introduce la causa.'],
 ['In «Resto perché piove», la causale è…','esplicita',['implicita','assente'],'Piove è un verbo finito.'],
 ['In «Essendo stanca, Lia riposa», la causale è…','implicita',['esplicita','assente'],'Essendo è un gerundio.'],
 ['In «Lia riposa perché è stanca», chi è stanca?','Lia',['nessuno','il verbo'],'Lia è il soggetto sottinteso di è.'],
 ['Quale frase distingue causa e scopo?','Resto perché piove / Studio per capire.',['Resto perché piove / Esco perché è tardi.','Studio per capire / Leggo per imparare.'],'La prima indica causa; la seconda scopo.'],
 ['In «Per il freddo, Luca trema», per il freddo è…','un complemento di causa',['una subordinata con verbo','un soggetto'],'Il gruppo non contiene un verbo.'],
 ['In «Luca trema perché ha freddo», perché ha freddo è…','una subordinata causale',['un complemento senza verbo','un soggetto'],'La subordinata contiene il verbo ha.'],
 ['Per distinguere causa e scopo conviene osservare…','il rapporto espresso nel contesto',['solo la prima lettera','solo la lunghezza'],'Il contesto chiarisce se si indica motivo o fine.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...caus2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...caus2Meta,id:`ver-causali-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'causali-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Osserva la causa',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
// Discorso diretto e indiretto v2: i precedenti ID restano disponibili per le bozze.
const disc2Meta={area:'periodo',topicGroup:'Discorso diretto e indiretto',topic:'Discorso diretto e indiretto',level:2,pei:false,assessmentOnly:true};
const disc2Texts=[
 ['Una domanda','Ada chiede a Lia: «Sei pronta?». Lia risponde: «Sì».',[
 ['Scrivi il verbo che introduce la domanda.','chiede','Chiede introduce la domanda diretta.'],['Chi pone la domanda?','Ada','Ada chiede a Lia.'],['A chi è rivolta la domanda?','Lia','La domanda è rivolta a Lia.'],['La domanda tra virgolette è diretta o indiretta?','diretta','Le parole sono riportate direttamente.']]],
 ['Un annuncio','Sara dice: «Parto domani». Luca riferisce: Sara dice che partirà il giorno dopo.',[
 ['Scrivi la forma verbale della citazione.','parto','Parto è nella citazione diretta.'],['Scrivi la forma verbale del discorso riferito.','partirà','Partirà è nella subordinata.'],['Chi riferisce la notizia?','Luca','Luca riferisce.'],['Nel riporto quale espressione sostituisce domani?',['il giorno dopo','giorno dopo'],'Il giorno dopo è l’espressione usata nel riporto.']]],
 ['Una richiesta','Lia dice ad Ada: «Apri la finestra!». Poi racconta di averle chiesto di aprire la finestra.',[
 ['Scrivi il verbo della richiesta diretta.','apri','Apri è nella citazione.'],['Scrivi l’infinito che indica l’azione richiesta nel riporto.','aprire','Aprire dipende da chiesto.'],['Chi pronuncia la richiesta?','Lia','Lia si rivolge ad Ada.'],['A chi è rivolta la richiesta?','Ada','La richiesta è rivolta ad Ada.']]],
 ['Un tempo passato','Ieri Luca disse: «Ho finito». Ada riferì che Luca aveva finito.',[
 ['Scrivi la forma verbale completa della citazione.','ho finito','Ho finito è nella citazione.'],['Scrivi la forma verbale completa del riporto.','aveva finito','Aveva finito è nel riporto.'],['Chi aveva finito?','Luca','Luca è il soggetto.'],['Chi riferì la notizia?','Ada','Ada riferì la notizia.']]]
];
window.ATELIER_REVIEW_BANK_GRADI_REGISTRO.push(...disc2Texts.map(([title,prompt,rows],i)=>({...disc2Meta,id:`ver-discorso-v2-multipart-${String(i+1).padStart(2,'0')}`,assessmentSet:'discorso-v2-multipart',assessmentOrder:i+1,kind:'multipart',minutes:4,title,prompt,fields:v2fields(rows),solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione.'})));
const disc2Quiz=[
 ['Quale frase riporta parole direttamente?','Ada dice: «Parto».',['Ada dice che parte.','Ada racconta di partire.'],'La citazione riporta le parole di Ada.'],
 ['Quale frase usa il discorso indiretto?','Lia dice che è pronta.',['Lia dice: «Sono pronta».','«Sono pronta», dice Lia.'],'La subordinata riferisce il contenuto.'],
 ['In «Ada chiede: “Sei pronta?”», chi pone la domanda?','Ada',['la persona interrogata','nessuno'],'Ada è il soggetto di chiede.'],
 ['Quale riporto conserva il destinatario di «Ada chiede a Lia: “Sei pronta?”»?','Ada chiede a Lia se è pronta.',['Ada chiede a Marta se è pronta.','Lia chiede ad Ada se è pronta.'],'La domanda resta rivolta a Lia.'],
 ['Quale riporto trasforma una domanda sì/no in interrogativa indiretta?','Ada chiede se Lia è pronta.',['Ada chiede: «Lia è pronta?»','Ada ordina a Lia di partire.'],'Se introduce la domanda indiretta.'],
 ['Quale riporto trasforma «Lia dice: “Parto”» mantenendo chi parla e chi parte?','Lia dice che parte.',['Lia dice che Ada parte.','Ada dice che Lia parte.'],'Lia resta la persona che parte.'],
 ['In «Sara dice: “Torno domani”», domani dipende…','dal momento in cui Sara parla',['solo dal luogo','dal nome Sara'],'Domani è relativo al momento dell’enunciazione.'],
 ['Il giorno dopo che Sara ha detto «Torno domani», quale espressione può sostituire domani nel riporto?','quel giorno',['ieri necessariamente','nessuna espressione'],'Il riferimento temporale dipende dal momento del riporto.'],
 ['Quale frase introduce una citazione dopo il verbo dichiarativo?','Ada dice: «Sono pronta».',['Ada dice che è pronta.','Ada racconta di essere pronta.'],'I due punti introducono la citazione.'],
 ['Quale frase colloca la citazione prima del verbo dichiarativo?','«Parto», dice Lia.',['Lia dice che parte.','Lia racconta di partire.'],'La citazione precede dice.'],
 ['Quale riporto conserva il significato di «Luca dice: “Ho finito”», riferito al passato?','Ada riferì che Luca aveva finito.',['Ada riferì che Luca avrebbe iniziato.','Ada riferì che Luca non aveva finito.'],'Il riporto conserva il completamento già avvenuto.'],
 ['Quale riporto conserva la richiesta «Lia dice ad Ada: “Apri la finestra”»?','Lia chiede ad Ada di aprire la finestra.',['Ada chiede a Lia di chiudere la finestra.','Lia chiede ad Ada di chiudere la finestra.'],'Restano destinataria e azione richiesta.'],
 ['In «Ada chiede dove sia Lia», la domanda è…','indiretta',['diretta tra virgolette','un ordine'],'Dove introduce un’interrogativa indiretta.'],
 ['In «Ada chiede: “Dove sei?”», la domanda è…','diretta',['indiretta','un ordine'],'Le parole sono riportate direttamente.'],
 ['Quale riporto mantiene la negazione di «Luca dice: “Non parto”»?','Luca dice che non parte.',['Luca dice che parte.','Ada dice che parte.'],'Non conserva la negazione.'],
 ['Quale riporto mantiene il parlante di «Sara dice: “Sono felice”»?','Sara dice che è felice.',['Lia dice che è felice.','Sara dice che Lia è felice.'],'Il soggetto resta Sara nel contesto.'],
 ['In «Lia rispose che sarebbe arrivata», sarebbe arrivata esprime…','posteriorità rispetto a rispose',['anteriorità certa','un imperativo'],'Il condizionale passato può indicare futuro nel passato.'],
 ['Quale elemento cambia quando si passa dalla citazione al riporto?','la prospettiva va controllata',['il significato deve essere cancellato','il destinatario deve cambiare'],'Persona, luogo e tempo dipendono dal contesto.'],
 ['In «Ada disse: “Vengo qui”», qui indica…','un luogo relativo alla situazione di Ada',['sempre un luogo lontano','sempre un tempo passato'],'Qui dipende dal punto di vista.'],
 ['Per trasformare il discorso diretto conviene controllare…','parlante, destinatario, tempo e luogo',['solo la punteggiatura','solo la prima parola'],'Il contesto guida i cambiamenti.']
];
window.ATELIER_VERIFICA_GRADI_REGISTRO.push(...disc2Quiz.map(([prompt,answer,wrong,feedback],i)=>({...disc2Meta,id:i===5?'ver-discorso-v2-quiz-06-corretto':`ver-discorso-v2-quiz-${String(i+1).padStart(2,'0')}`,assessmentSet:'discorso-v2-pilota',assessmentOrder:i+1,kind:'choice',minutes:1.5,title:'Segui il discorso',prompt,options:[answer,...wrong],answer:0,solution:answer,feedback})));
window.ATELIER_VERIFICA_GRADI_REGISTRO.push({...disc2Meta,id:'ver-discorso-v2-quiz-06',assessmentSet:'discorso-v2-legacy',assessmentOrder:6,kind:'choice',minutes:1.5,title:'Segui il discorso',prompt:'Quale riporto trasforma «Lia dice: “Parto”» senza cambiare chi parte?',options:['Lia dice che parte.','Lia dice che Ada parte.','Ada dice che Lia parte.'],answer:0,solution:'Lia dice che parte.',feedback:'Lia resta la persona che parte.'});
window.ATELIER_VERIFICA_GRADI_REGISTRO.push({...rifl3Meta,id:'ver-riflessivo-principale-v3-quiz-11',assessmentSet:'riflessivo-principale-v3-legacy',assessmentOrder:11,kind:'choice',minutes:1.5,title:'Osserva la forma',prompt:'Quale forma completa «Ada ___ lava»?',options:['si','lo','la'],answer:0,solution:'si',feedback:'Si riprende Ada.'});
window.ATELIER_VERIFICA_GRADI_REGISTRO.push({...auxMeta,id:'ver-ausiliari-v2-quiz-11',assessmentSet:'ausiliari-v2-legacy',assessmentOrder:11,kind:'choice',minutes:1.5,title:'Usa gli ausiliari',prompt:'Quale frase usa leggere al passato prossimo?',options:['Ada ha letto.','Ada è letta.','Ada ha legge.'],answer:0,solution:'Ada ha letto.',feedback:'Leggere usa avere nella costruzione attiva.'});
window.ATELIER_VERIFICA_GRADI_REGISTRO.push({...imp2Meta,id:'ver-impersonali-v2-quiz-15',assessmentSet:'impersonali-v2-legacy',assessmentOrder:15,kind:'choice',minutes:1.5,title:'Osserva la costruzione',prompt:'Quale forma completa «Qui ___ canta»?',options:['si','ci','gli'],answer:0,solution:'si',feedback:'Si canta è una costruzione impersonale.'});
window.ATELIER_VERIFICA_GRADI_REGISTRO.push({...strMeta,id:'ver-strumentali-quiz-18',assessmentSet:'strumentali-legacy',assessmentOrder:18,kind:'choice',minutes:1.5,title:'Riconosci e usa il procedimento',prompt:'Per distinguere modo e mezzo, quale domanda aiuta?',options:['La parte evidenziata descrive la maniera o il procedimento che produce il risultato?','C’è sempre una virgola?','La frase contiene almeno tre parole?'],answer:0,solution:'La parte evidenziata descrive la maniera o il procedimento che produce il risultato?',feedback:'Bisogna interpretare il rapporto nel contesto.'});
})();
