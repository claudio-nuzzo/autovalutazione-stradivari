(() => {
'use strict';
const bank=[];
function base(g,l,k,p,f){return {id:`periodi-contesto-${String(bank.length+1).padStart(3,'0')}`,area:'periodo',topicGroup:g,topic:g,level:l,pei:false,kind:k,title:k==='tokens'?'Analizza il brano':k==='exact'?'Completa il collegamento':'Ragiona sul contesto',prompt:p,feedback:f,minutes:k==='tokens'?3:2}}
function c(g,l,p,a,w,f){const options=[a,...w],answer=bank.length%options.length;options.splice(answer,0,options.shift());bank.push({...base(g,l,'choice',p,f),options,answer,solution:a})}
function e(g,p,a,f){bank.push({...base(g,1,'exact',p,f),answers:a,solution:a[0]})}
function t(g,p,tokens,answer,f){bank.push({...base(g,2,'tokens',p,f),tokens,answer,solution:answer.map(i=>tokens[i]).join(' ')})}
function g(name,rows,x,y){for(const r of rows)c(name,...r);e(name,...x);t(name,...y)}
g('Coordinate',[
[2,'Nell’avviso «La mostra apre alle nove e la visita inizia alle dieci», quale rapporto unisce le proposizioni?','coordinazione copulativa',['subordinazione causale','subordinazione relativa'],'E collega due proposizioni sullo stesso piano.'],
[3,'In «Se arriva il corriere e la scatola è integra, apriamola», che rapporto lega «la scatola è integra» alla prima condizione?','coordinazione fra subordinate',['coordinazione alla principale','subordinazione relativa'],'Le due condizioni coordinate dipendono dalla reggente apriamola.'],
[3,'In «La colla asciuga, quindi possiamo procedere», quindi introduce…','una coordinata conclusiva',['una subordinata causale','una subordinata relativa'],'Quindi presenta una conclusione collegata alla precedente affermazione.']
],['Completa con «ma»: «Il pezzo è piccolo, ___ pesa molto».',['ma'],'Ma esprime il contrasto.'],['Seleziona la coordinata introdotta da «ma».',['Il','campione','sembra','asciutto,','ma','la','vernice','è','ancora','morbida.'],[4,5,6,7,8,9],'Ma la vernice è ancora morbida è coordinata alla prima proposizione.']);
g('Subordinate e gradi',[
[2,'In «Spero che la prova riesca», rispetto a spero la dipendente è di…','primo grado',['secondo grado','terzo grado'],'La dipendente è retta direttamente dalla principale.'],
[3,'In «Temo che la cliente pensi che il tessuto sia rigido», da quale verbo dipende l’ultima subordinata?','pensi',['temo direttamente','sia'],'Che il tessuto sia rigido completa pensi.'],
[3,'In «So che Ada spera che il treno arrivi», che grado ha «che il treno arrivi» rispetto a so?','secondo',['primo','terzo'],'La dipendente è retta da spera, che a sua volta dipende da so.']
],['Completa con «che»: «So ___ il corso inizia».',['che'],'Che il corso inizia dipende direttamente da so.'],['Seleziona la subordinata retta direttamente da «credo».',['Credo','che','il','laboratorio','apra','presto.'],[1,2,3,4,5],'Che il laboratorio apra presto è di primo grado.']);
g('Esplicite e implicite',[
[2,'In «Dopo aver pulito, Noor ripone i pennelli», la subordinata è…','implicita',['esplicita','principale'],'Aver pulito è un infinito passato.'],
[3,'Quale subordinata contiene un congiuntivo?','benché il colore sia asciutto',['pur essendo asciutto','dopo aver asciugato'],'Sia è congiuntivo e rende esplicita la subordinata.'],
[3,'Quale trasformazione esplicita conserva il significato di «Prima di uscire, chiudo» con soggetto io?','Prima che io esca, chiudo.',['Dopo che io esco, chiudo.','Chiudo affinché io esca.'],'Prima che io esca mantiene il rapporto temporale e il soggetto.']
],['Completa con «aver»: «Dopo ___ finito, consegno».',['aver'],'Aver finito è infinito passato.'],['Seleziona la subordinata implicita.',['Per','evitare','graffi,','copriamo','il','piano.'],[0,1,2],'Per evitare graffi usa l’infinito evitare.']);
g('Completive',[
[2,'In «È utile che la sala sia pronta», la dipendente è…','soggettiva',['temporale','relativa'],'La subordinata esprime ciò che è utile.'],
[3,'In «La cliente sostiene che il colore sia adatto», la dipendente completa…','il verbo sostiene',['il nome cliente come relativa','il verbo sia come soggetto'],'La proposizione esprime il contenuto sostenuto dalla cliente.'],
[3,'Quale frase contiene una soggettiva implicita?','È importante leggere il regolamento.',['Decido di leggere il regolamento.','Leggo il regolamento perché è breve.'],'Leggere il regolamento svolge funzione di soggetto di è importante.']
],['Completa con «che»: «È probabile ___ la spedizione arrivi».',['che'],'Che introduce la completiva soggettiva.'],['Seleziona la completiva oggettiva.',['La','classe','ritiene','che','la','prova','sia','utile.'],[3,4,5,6,7],'Che la prova sia utile completa ritiene.']);
g('Relative',[
[2,'In «Il pennello che uso è pulito», che riprende…','il pennello',['uso','pulito'],'Che è pronome relativo riferito a pennello.'],
[3,'In «La docente a cui scrivo risponde», a cui equivale a…','alla quale',['dalla quale','sulla quale'],'La preposizione a è richiesta dalla costruzione scrivere a qualcuno.'],
[3,'In «I campioni, che sono asciutti, verranno imballati», la relativa tra virgole è…','esplicativa',['restrittiva senza inciso','una causale introdotta da perché'],'La relativa aggiunge un’informazione al gruppo presentato come individuato.']
],['Completa con «cui»: «La scatola in ___ ripongo gli aghi è chiusa».',['cui'],'In cui riprende scatola.'],['Seleziona la proposizione relativa.',['La','sedia','che','abbiamo','riparato','è','pronta.'],[2,3,4],'Che abbiamo riparato precisa sedia.']);
g('Causali',[
[2,'In «Rimandiamo la prova perché manca il tessuto», la dipendente indica…','il motivo del rinvio',['lo scopo del tessuto','il luogo della prova'],'La mancanza del tessuto causa il rinvio.'],
[3,'Quale frase introduce una causa in forma implicita?','Essendo finiti i fogli, rimandiamo.',['Per conservare i fogli, li ripongo.','Pur avendo fogli, rimandiamo.'],'Essendo finiti i fogli esprime la ragione del rinvio.'],
[3,'In «Poiché la sala è occupata, ci spostiamo», la reggente è…','ci spostiamo',['poiché la sala è occupata','la sala è occupata'],'La causale precede la reggente ci spostiamo.']
],['Completa con «poiché»: «___ piove, lavoriamo in aula».',['poiché'],'Poiché introduce la causa.'],['Seleziona la causale.',['Non','partiamo','perché','la','strada','è','chiusa.'],[2,3,4,5,6],'Perché la strada è chiusa spiega il mancato viaggio.']);
g('Finali',[
[2,'In «Copri il banco affinché la vernice non lo macchi», la subordinata indica…','lo scopo della copertura',['la causa del banco','una domanda'],'La finale esprime il risultato che si vuole ottenere.'],
[3,'Quale frase contiene una finale implicita?','Chiudiamo il flacone per proteggere la colla.',['Chiudiamo il flacone perché la colla è secca.','Chiudiamo il flacone quando la colla è secca.'],'Per proteggere la colla esprime lo scopo ed è all’infinito.'],
[3,'In «Spiego il procedimento perché tutti possano ripeterlo», perché tutti possano ripeterlo indica…','il fine della spiegazione',['la causa che ha già prodotto la spiegazione','un contrasto'],'La subordinata esprime il risultato perseguito.']
],['Completa con «affinché»: «Segno il bordo ___ sia visibile».',['affinché'],'Affinché introduce lo scopo.'],['Seleziona la finale.',['Riordino','il','tavolo','per','liberare','spazio.'],[3,4,5],'Per liberare spazio indica il fine del riordino.']);
g('Temporali',[
[2,'In «Quando il pennello è pulito, lo ripongo», la subordinata indica…','il momento della posa',['lo scopo della pulizia','un confronto'],'Quando colloca l’azione nel tempo.'],
[3,'In «Dopo che la consegna è arrivata, firmiamo», l’arrivo precede…','la firma',['il momento della consegna necessariamente','una richiesta inesistente'],'Dopo che indica che prima arriva la consegna e poi si firma.'],
[3,'In «Finché la vernice asciuga, puliamo gli strumenti», le azioni sono presentate…','come sovrapposte nell’intervallo',['come necessariamente lontane anni','come causa e scopo'],'Finché delimita l’intervallo in cui si pulisce.']
],['Completa con «quando»: «___ la lezione termina, riordiniamo».',['quando'],'Quando introduce il momento del riordino.'],['Seleziona la temporale.',['Appena','suona','la','campana,','usciamo.'],[0,1,2,3],'Appena suona la campana indica il momento dell’uscita.']);
g('Interrogative indirette',[
[2,'In «Non so dove sia la colla», la dipendente esprime…','una domanda sul luogo',['una condizione','un ordine diretto'],'Dove sia la colla è una domanda dipendente.'],
[3,'Quale frase usa se con valore interrogativo?','Mi domando se il banco sia libero.',['Se il banco è libero, lavoro.','Se piove, torno.'],'Mi domando se introduce un dubbio.'],
[3,'Quale dipendente interrogativa è implicita?','come aprire la scatola, in «Non so come aprire la scatola»',['dove sia la scatola, in «Non so dove sia la scatola»','se la scatola sia aperta, in «Non so se la scatola sia aperta»'],'Aprire è un infinito; sia è un verbo di modo finito.']
],['Completa con «se»: «Verifico ___ il campione sia asciutto».',['se'],'Se introduce una domanda indiretta.'],['Seleziona la domanda indiretta.',['Lia','chiede','quando','arriverà','il','campione.'],[2,3,4,5],'Quando arriverà il campione esprime il contenuto della domanda.']);
g('Dichiarative',[
[2,'In «Ho una certezza: che il disegno sia corretto», la dipendente precisa…','il contenuto della certezza',['il luogo del disegno','il tempo della matita'],'La dichiarativa chiarisce il nome certezza.'],
[3,'In «Resta il dubbio che il pannello sia fragile», la subordinata precisa…','dubbio',['pannello come relativa','resta come complemento di luogo'],'Che il pannello sia fragile indica il contenuto del dubbio.'],
[3,'Quale confronto distingue dichiarativa e oggettiva?','Ho la certezza che arrivi; so che arriva.',['So che arriva; credo che parta.','Il treno che arriva; la nave che parte.'],'Nel primo periodo la dipendente precisa certezza; nel secondo completa il verbo so.']
],['Completa con «che»: «Ho un timore: ___ la colla secchi».',['che'],'Che introduce il contenuto del timore.'],['Seleziona la dichiarativa.',['Resta','la','speranza','che','il','progetto','riesca.'],[3,4,5,6],'Che il progetto riesca esplicita il contenuto della speranza.']);
g('Consecutive',[
[2,'In «La scatola è così grande che non passa», la dipendente esprime…','una conseguenza',['una causa','un fine'],'Così… che collega il grado della proprietà all’effetto.'],
[3,'Quale frase contiene una consecutiva implicita?','Il contenitore è troppo pesante per sollevarlo da soli.',['Sollevo il contenitore per liberare il banco.','Sollevo il contenitore quando arriva Lea.'],'Troppo pesante per sollevarlo indica un effetto impedito dal grado.'],
[3,'In «Ada ha lavorato tanto da meritare una pausa», da meritare indica…','la conseguenza del lavoro intenso',['una domanda indiretta','una condizione'],'Tanto… da esprime una conseguenza.']
],['Completa con «che»: «Il mobile è così alto ___ non passa».',['che'],'Così… che introduce la conseguenza.'],['Seleziona la conseguenza.',['Il','tessuto','era','così','leggero','che','volava','via.'],[5,6,7],'Che volava via esprime l’effetto.']);
g('Concessive',[
[2,'In «Benché faccia freddo, la classe esce», la subordinata presenta…','un ostacolo che non impedisce l’uscita',['la causa necessaria dell’uscita','la sua finalità'],'Benché introduce una concessione.'],
[3,'Quale frase contiene una concessiva implicita?','Pur avendo poco tempo, controllo il risultato.',['Controllo il risultato per risparmiare tempo.','Controllo il risultato perché ho tempo.'],'Pur avendo usa il gerundio e indica una concessione.'],
[3,'Quale frase esprime un rapporto concessivo?','Sebbene sia fragile, il modello resiste.',['Poiché è fragile, il modello resiste.','Il modello resiste per essere fragile.'],'Sebbene indica una circostanza nonostante la quale il modello resiste.']
],['Completa con «benché»: «___ piova, la mostra apre».',['benché'],'Benché introduce una circostanza concessiva.'],['Seleziona la concessiva.',['Pur','essendo','tardi,','Lia','controlla','il','disegno.'],[0,1,2],'Pur essendo tardi esprime la concessione.']);
g('Condizionali e periodo ipotetico',[
[2,'In «Se il legno è asciutto, lo lavoriamo», la protasi esprime…','la condizione',['la conseguenza','una domanda'],'Se il legno è asciutto pone la condizione.'],
[3,'In «Se avessimo misurato, ora conosceremmo la lunghezza», quando è collocata la condizione?','nel passato',['nel futuro certamente','dopo il momento presente'],'Avessimo misurato presenta una condizione passata.'],
[3,'Quale frase esprime irrealtà nel passato?','Se avessi controllato, avrei evitato l’errore.',['Se controllo, evito l’errore.','Quando controllo, evito l’errore.'],'Il trapassato congiuntivo e il condizionale passato presentano una condizione passata non realizzata.']
],['Completa con «se»: «___ il modello fosse pronto, inizieremmo».',['se'],'Se introduce la protasi.'],['Seleziona la protasi.',['Se','il','banco','è','libero,','iniziamo','la','prova.'],[0,1,2,3,4],'Se il banco è libero pone la condizione.']);
g('Comparative',[
[2,'In «Il modello è più leggero di quanto pensassi», la dipendente introduce…','il termine del confronto',['la causa del modello','il luogo della misura'],'Si confronta il peso effettivo con la previsione.'],
[3,'Quale frase contiene una comparativa?','La prova è durata meno di quanto sperassimo.',['La prova è finita quando siamo arrivati.','La prova è finita perché era tardi.'],'Di quanto sperassimo completa il confronto sulla durata.'],
[3,'In «Il tessuto costa più di quanto avessi previsto», si confrontano…','il costo effettivo e il costo previsto',['il luogo e il prezzo','il peso e la lunghezza'],'La comparativa richiama la previsione del costo.']
],['Completa con «quanto»: «Il tavolo pesa meno di ___ credevo».',['quanto'],'Di quanto credevo introduce il termine del confronto.'],['Seleziona la comparativa.',['La','borsa','pesa','più','di','quanto','immaginassi.'],[4,5,6],'Di quanto immaginassi è il secondo termine del confronto.']);
g('Modali',[
[2,'In «Disponi i campioni come ti ho mostrato», la subordinata indica…','il modo di disporre',['la causa della mostra','il tempo trascorso'],'Come ti ho mostrato precisa la maniera.'],
[3,'Quale frase contiene una modale?','Taglio il foglio come mi hai indicato.',['Non so come tagliare il foglio.','Il foglio che taglio è spesso.'],'Come mi hai indicato precisa la modalità del taglio.'],
[3,'Quale frase contiene invece una domanda indiretta?','Mi domando come incollare il pannello.',['Incollo il pannello come mi hai mostrato.','Incollo il pannello come facevo ieri.'],'Mi domando introduce un’incertezza sul modo.']
],['Completa con «come»: «Disponi i fogli ___ ti ho indicato».',['come'],'Come introduce il modo indicato.'],['Seleziona la modale.',['Riponi','gli','attrezzi','come','ti','ho','mostrato.'],[3,4,5,6],'Come ti ho mostrato precisa il modo di riporre.']);
g('Strumentali',[
[2,'In «Fisso il pannello usando i morsetti», la dipendente indica…','il mezzo impiegato',['una condizione','un ostacolo'],'Usando i morsetti indica lo strumento impiegato.'],
[3,'Quale frase contiene una strumentale implicita?','Abbiamo risparmiato stoffa riutilizzando i ritagli.',['Abbiamo risparmiato stoffa perché costava.','Abbiamo risparmiato stoffa quando potevamo.'],'Riutilizzando i ritagli indica il mezzo del risparmio.'],
[3,'In «Lea corregge l’errore confrontando i disegni», il confronto serve…','come mezzo della correzione',['come causa del disegno necessariamente','come domanda diretta'],'Il gerundio indica il mezzo adottato.']
],['Completa con «usando»: «Fisso il foglio ___ due clip».',['usando'],'Usando due clip indica il mezzo.'],['Seleziona la strumentale.',['Controlliamo','il','risultato','confrontando','le','misure.'],[3,4,5],'Confrontando le misure indica il mezzo del controllo.']);
// Attività originali in coda, con riferimenti contestualizzati.
c('Discorso diretto e indiretto',2,'Lia chiede ad Ada: «Sei pronta?». Quale frase riporta la domanda senza cambiare il destinatario?','Lia chiede ad Ada se sia pronta.',['Lia chiede ad Ada dove sia pronta.','Ada ordina a Lia di partire.'],'Se introduce la domanda indiretta totale; Ada resta la destinataria.');
c('Discorso diretto e indiretto',2,'Lunedì Sara dice: «Domani parto». Venerdì si riferisce il messaggio. Quale giorno indica il giorno dopo?','martedì',['sabato','venerdì'],'Il giorno dopo si riferisce al lunedì originario: martedì.');
c('Discorso diretto e indiretto',2,'Nel periodo «Ada disse che avrebbe chiamato», avrebbe chiamato indica normalmente…','un fatto successivo al momento del dire',['un fatto necessariamente precedente','un ordine diretto'],'Il condizionale passato può esprimere il futuro nel passato.');
c('Discorso diretto e indiretto',3,'Quale frase mantiene una domanda parziale?','Lia chiede ad Ada dove abiti.',['Lia chiede ad Ada se abiti.','Lia ordina ad Ada di abitare.'],'Dove conserva l’informazione richiesta dalla domanda parziale.');
c('Discorso diretto e indiretto',3,'Quale frase riferisce la richiesta «Lia disse ad Ada: “Apri la porta”»?','Lia chiese ad Ada di aprire la porta.',['Ada chiese a Lia di aprire la porta.','Lia disse che Ada avrebbe aperto la porta.'],'La richiesta resta rivolta da Lia ad Ada.');
e('Discorso diretto e indiretto','Completa con il connettivo di una domanda indiretta totale: «Lia chiede ad Ada ___ sia pronta».',['se'],'Se introduce la domanda indiretta totale.');
e('Discorso diretto e indiretto','Completa con la parola interrogativa di luogo: «Ada domanda ___ si trovi il libro».',['dove'],'Dove conserva la richiesta di luogo.');
t('Discorso diretto e indiretto','Seleziona le parole che formano la domanda indiretta.',['Lia','chiede','ad','Ada','se','sia','pronta.'],[4,5,6],'Se sia pronta è l’interrogativa indiretta totale.');
// Causali: collega la ragione al fatto senza affidarti solo al connettivo.
c('Causali',2,'In «Ada resta perché piove», perché piove esprime…','la causa',['lo scopo','una condizione'],'La pioggia è il motivo per cui Ada resta.');
c('Causali',2,'In «Poiché piove, Ada resta», quale proposizione è causale?','Poiché piove',['Ada resta','Non c’è una causale.'],'Poiché piove spiega il motivo.');
c('Causali',2,'In «Ada studia per capire», per capire esprime…','uno scopo',['una causa','una condizione'],'Per capire indica il risultato cercato.');
c('Causali',2,'In «Ada è felice per aver finito», per aver finito è…','causale implicita',['causale esplicita','complemento senza verbo'],'Aver finito è un infinito passato e indica il motivo.');
c('Causali',3,'In «Avendo perso il treno, Ada arriva tardi», la proposizione iniziale può indicare…','la causa del ritardo',['lo scopo del ritardo','una domanda diretta'],'Avendo perso il treno spiega il motivo del ritardo.');
c('Causali',3,'In «Ada resta per la pioggia», per la pioggia è…','complemento di causa',['subordinata con verbo','proposizione principale'],'Il gruppo non contiene un verbo.');
e('Causali','Completa scegliendo tra poiché e siccome: «___ piove, Ada resta».',['poiché','siccome','poiche'],'Poiché e siccome introducono qui il motivo.');
t('Causali','Seleziona la proposizione causale.',['Ada','resta','perché','piove.'],[2,3],'Perché piove spiega il motivo per cui Ada resta.');
// Finali: riconosci lo scopo e la forma della subordinata.
c('Finali',2,'In «Ada studia per capire», per capire indica…','lo scopo',['la causa','una condizione'],'Capire è il risultato cercato attraverso lo studio.');
c('Finali',2,'In «Ada spiega affinché Lia capisca», affinché Lia capisca è…','finale esplicita',['causale implicita','complemento senza verbo'],'Capisca è congiuntivo e la frase indica uno scopo.');
c('Finali',2,'In «Ada studia per capire», per capire è…','finale implicita',['finale esplicita','complemento senza verbo'],'Capire è un infinito e indica uno scopo.');
c('Finali',2,'In «Ada resta perché piove», perché piove indica…','la causa',['lo scopo','una conseguenza'],'La pioggia è il motivo per cui Ada resta.');
c('Finali',3,'In «Ada prepara gli inviti per la festa», per la festa è…','un complemento di fine',['una subordinata con verbo','una principale'],'Il gruppo indica uno scopo e non contiene un verbo.');
c('Finali',3,'In «Ti presto il libro perché tu lo legga», chi legge?','la persona a cui si parla',['necessariamente chi presta','il libro'],'Tu è il soggetto espresso di legga.');
e('Finali','Completa scegliendo tra affinché e poiché per esprimere uno scopo: «Ada spiega ___ Lia capisca».',['affinché','affinche'],'Affinché introduce qui una finale al congiuntivo.');
t('Finali','Seleziona la proposizione finale.',['Ada','studia','per','capire.'],[2,3],'Per capire indica lo scopo dello studio.');
// Temporali: confronta gli eventi e chiarisci il riferimento.
c('Temporali',2,'In «Quando Ada arriva, Lia saluta», quando Ada arriva indica…','il momento del saluto',['la causa del saluto','lo scopo del saluto'],'La subordinata colloca il saluto nel tempo.');
c('Temporali',2,'In «Mentre Ada legge, Lia disegna», le azioni sono presentate come…','contemporanee',['necessariamente separate da anni','una causa e un effetto'],'Mentre presenta le azioni nello stesso periodo.');
c('Temporali',2,'In «Dopo che Ada arriva, Lia saluta», quale fatto avviene prima?','Ada arriva.',['Lia saluta.','Non si può stabilire.'],'L’arrivo precede il saluto.');
c('Temporali',2,'In «Prima che Ada arrivi, Lia prepara il banco», quale fatto avviene prima?','Lia prepara il banco.',['Ada arriva.','Non si può stabilire.'],'La preparazione precede l’arrivo.');
c('Temporali',3,'In «Dopo aver letto, Ada esce», dopo aver letto è…','temporale implicita',['temporale esplicita','complemento senza verbo'],'Aver letto è infinito passato.');
c('Temporali',3,'In «Non so quando Ada arriva», quando introduce…','una domanda indiretta',['una temporale che colloca so','una finale'],'Quando significa in quale momento.');
e('Temporali','Completa scegliendo tra mentre e affinché per indicare contemporaneità: «___ Ada legge, Lia disegna».',['mentre'],'Mentre introduce qui la contemporaneità.');
t('Temporali','Seleziona la proposizione temporale.',['Quando','Ada','arriva,','Lia','saluta.'],[0,1,2],'Quando Ada arriva colloca nel tempo il saluto.');
// Condizionali: distingui condizione e conseguenza nel periodo.
c('Condizionali e periodo ipotetico',2,'In «Se piove, Ada resta», quale proposizione pone la condizione?','Se piove',['Ada resta','Non c’è una condizione.'],'Se piove è la protasi.');
c('Condizionali e periodo ipotetico',2,'In «Se piove, Ada resta», quale proposizione esprime la conseguenza?','Ada resta',['Se piove','Non c’è una conseguenza.'],'Ada resta è l’apodosi.');
c('Condizionali e periodo ipotetico',2,'In «Ada resta se piove», la condizione è…','se piove',['Ada resta','l’intero periodo senza distinzioni'],'L’ordine cambia, ma se piove resta la protasi.');
c('Condizionali e periodo ipotetico',2,'In «Non so se pioverà», se introduce…','una domanda indiretta',['una condizione','una finale'],'La frase esprime il dubbio se pioverà o no.');
c('Condizionali e periodo ipotetico',3,'Ieri Ada non aveva la chiave. In «Se l’avesse avuta, avrebbe aperto», l’ipotesi riguarda…','un fatto passato non realizzato',['un ordine presente','una domanda indiretta'],'Il contesto chiarisce che la chiave mancava.');
c('Condizionali e periodo ipotetico',3,'In «Se avessi salvato ieri, ora sarei tranquillo», la conseguenza riguarda…','il presente',['solo il passato','una domanda diretta'],'Ora colloca la conseguenza nel presente.');
e('Condizionali e periodo ipotetico','Completa scegliendo tra se e affinché per indicare una condizione: «___ piove, restiamo».',['se'],'Se introduce qui la condizione.');
t('Condizionali e periodo ipotetico','Seleziona la protasi.',['Se','piove,','Ada','resta.'],[0,1],'Se piove pone la condizione.');
// Consecutive: distingui risultato, scopo e coordinazione.
c('Consecutive',2,'In «Ada è così stanca che si ferma», che si ferma indica…','una conseguenza',['uno scopo','una condizione'],'La fermata è il risultato collegato a così stanca.');
c('Consecutive',2,'In «Ada parla affinché Lia capisca», affinché Lia capisca indica…','uno scopo',['una conseguenza consecutiva','una condizione'],'Capire è il risultato cercato da Ada.');
c('Consecutive',2,'In «Piove, perciò resto», perciò resto è…','coordinata conclusiva',['subordinata consecutiva','subordinata relativa'],'Perciò collega due proposizioni sullo stesso piano.');
c('Consecutive',2,'In «Ada è così stanca che si ferma», che si ferma è…','consecutiva esplicita',['consecutiva implicita','complemento senza verbo'],'Si ferma è un verbo finito.');
c('Consecutive',3,'In «Il filo è così sottile da rompersi», da rompersi è…','consecutiva implicita',['consecutiva esplicita','complemento senza verbo'],'Rompersi è infinito e indica il risultato.');
c('Consecutive',3,'In «Il libro che leggo è breve», che leggo è…','una relativa',['una consecutiva','una finale'],'Che riprende libro ed è oggetto di leggo.');
e('Consecutive','Completa scegliendo tra così e affinché: «È ___ stanca che si ferma».',['così','cosi'],'Così anticipa la conseguenza introdotta da che.');
t('Consecutive','Seleziona la proposizione consecutiva.',['Ada','è','così','stanca','che','si','ferma.'],[4,5,6],'Che si ferma esprime il risultato.');
// Concessive: un ostacolo non impedisce il fatto della reggente.
c('Concessive',2,'In «Benché piova, Ada esce», benché piova indica…','una circostanza che non impedisce l’uscita',['lo scopo dell’uscita','una condizione necessaria'],'La pioggia non impedisce ad Ada di uscire.');
c('Concessive',2,'In «Anche se piove, Ada esce», anche se piove è…','concessiva esplicita',['causale implicita','complemento senza verbo'],'Piove è un verbo finito e la pioggia non impedisce l’uscita.');
c('Concessive',2,'In «Pur essendo stanca, Ada continua», pur essendo stanca è…','concessiva implicita',['concessiva esplicita','complemento senza verbo'],'Essendo è un gerundio.');
c('Concessive',2,'In «Se piove, Ada resta», se piove indica…','una condizione',['una concessione','uno scopo'],'La pioggia è la condizione per restare.');
c('Concessive',3,'In «Ada è stanca, ma continua», ma continua è…','coordinata avversativa',['subordinata concessiva','subordinata finale'],'Ma collega due proposizioni sullo stesso piano.');
c('Concessive',3,'In «Nonostante la pioggia, Ada esce», nonostante la pioggia è…','un complemento concessivo',['una subordinata con verbo','una principale'],'Il gruppo indica una concessione senza contenere un verbo.');
e('Concessive','Completa scegliendo tra benché e perché: «___ piova, Ada esce».',['benché','benche'],'Benché introduce qui una concessiva.');
t('Concessive','Seleziona la proposizione concessiva.',['Benché','piova,','Ada','esce.'],[0,1],'Benché piova presenta la circostanza che non impedisce l’uscita.');
// Relative: trova l’antecedente e ricostruisci la funzione.
c('Relative',2,'In «La ragazza che legge sorride», che è…','soggetto di legge',['oggetto di legge','congiunzione causale'],'Che riprende la ragazza: la ragazza legge.');
c('Relative',2,'In «Il libro che Ada legge è breve», che è…','oggetto di legge',['soggetto di legge','congiunzione causale'],'Che riprende il libro: Ada legge il libro.');
c('Relative',2,'In «Penso che Ada arrivi», che è…','congiunzione',['pronome relativo con antecedente','aggettivo'],'Che introduce una completiva e non riprende un nome.');
c('Relative',2,'In «La persona a cui scrivo risponde», a cui riprende…','la persona',['scrivo','risponde'],'A cui indica la persona a cui scrivo.');
c('Relative',3,'In «I fogli che sono pronti partono», la relativa…','seleziona i fogli pronti',['aggiunge necessariamente un’informazione su tutti i fogli','esprime una domanda diretta'],'Senza virgole la relativa può individuare i fogli pronti.');
c('Relative',3,'In «I fogli, che sono pronti, partono», la relativa…','aggiunge un’informazione sui fogli',['seleziona soltanto una parte tra i fogli','esprime una domanda diretta'],'Le virgole isolano una precisazione aggiuntiva.');
e('Relative','Completa scegliendo tra cui e perché: «La persona a ___ scrivo risponde».',['cui'],'A cui riprende la persona.');
t('Relative','Seleziona la proposizione relativa.',['Il','libro','che','Ada','legge','è','breve.'],[2,3,4],'Che Ada legge precisa libro.');
// Completive: osserva la costruzione da completare.
c('Completive',2,'In «È necessario che Ada studi», che Ada studi è…','soggettiva esplicita',['oggettiva implicita','temporale'],'La subordinata completa la costruzione impersonale è necessario.');
c('Completive',2,'In «Ada dice che Lia arriva», che Lia arriva è…','oggettiva esplicita',['soggettiva implicita','temporale'],'La subordinata esprime ciò che Ada dice.');
c('Completive',2,'In «È necessario studiare», studiare è…','soggettiva implicita',['oggettiva esplicita','relativa'],'Studiare è un infinito che completa è necessario.');
c('Completive',2,'In «Ada spera di arrivare», di arrivare è…','oggettiva implicita',['soggettiva esplicita','temporale'],'Di arrivare completa il verbo spera con un infinito.');
c('Completive',3,'In «Ada chiede quando arriva Lia», quando arriva Lia è…','interrogativa indiretta',['temporale che colloca chiede','causale'],'Quando significa in quale momento.');
c('Completive',3,'In «Ho una speranza: che Ada arrivi», che Ada arrivi è…','dichiarativa',['relativa','temporale'],'La subordinata chiarisce il contenuto della speranza.');
e('Completive','Completa scegliendo tra che e affinché: «Ada dice ___ Lia arriva».',['che'],'Che introduce il contenuto di dice.');
t('Completive','Seleziona la proposizione oggettiva.',['Ada','dice','che','Lia','arriva.'],[2,3,4],'Che Lia arriva esprime ciò che Ada dice.');
// Interrogative indirette: riconosci la domanda riferita.
c('Interrogative indirette',2,'In «Non so se Ada arriva», se Ada arriva è…','interrogativa indiretta',['condizionale','temporale'],'La frase esprime il dubbio se Ada arrivi o no.');
c('Interrogative indirette',2,'In «Se Ada arriva, iniziamo», se Ada arriva è…','condizionale',['interrogativa indiretta','finale'],'L’arrivo è la condizione per iniziare.');
c('Interrogative indirette',2,'In «Non so quando Ada arriva», quando Ada arriva è…','interrogativa indiretta',['temporale che colloca so','causale'],'Quando significa in quale momento.');
c('Interrogative indirette',2,'In «Ti avviso quando Ada arriva», quando Ada arriva è…','temporale',['interrogativa indiretta','finale'],'La subordinata indica il momento dell’avviso.');
c('Interrogative indirette',3,'In «Non so quale libro scegliere», quale libro scegliere è…','interrogativa indiretta implicita',['interrogativa indiretta esplicita','complemento senza verbo'],'Scegliere è un infinito e la frase riferisce una domanda.');
c('Interrogative indirette',3,'In «Mi chiedo se Ada arrivi», la domanda riferita è…','totale',['parziale sul luogo','un ordine'],'La domanda ammette una risposta sì o no.');
e('Interrogative indirette','Completa scegliendo tra se e affinché: «Non so ___ Ada arriverà».',['se'],'Se introduce il dubbio se Ada arriverà o no.');
t('Interrogative indirette','Seleziona la domanda indiretta.',['Non','so','quando','Ada','arriva.'],[2,3,4],'Quando Ada arriva esprime ciò che non so.');
// Dichiarative: cerca il nome o il pronome che anticipa il contenuto.
c('Dichiarative',2,'In «Ada ha la speranza che Lia arrivi», che Lia arrivi chiarisce…','il nome speranza',['il verbo arriva senza altri legami','un luogo'],'La subordinata esplicita il contenuto della speranza.');
c('Dichiarative',2,'In «Ada spera che Lia arrivi», che Lia arrivi è…','oggettiva',['dichiarativa che chiarisce un nome espresso','temporale'],'La subordinata completa il verbo spera.');
c('Dichiarative',2,'In «Ada ha il desiderio di partire», di partire è…','dichiarativa implicita',['dichiarativa esplicita','complemento senza verbo'],'Di partire chiarisce desiderio e contiene un infinito.');
c('Dichiarative',2,'In «Ada ha la certezza che Lia arrivi», che Lia arrivi è…','dichiarativa esplicita',['dichiarativa implicita','relativa'],'La subordinata chiarisce certezza e contiene un verbo finito.');
c('Dichiarative',3,'In «Il libro che Ada legge è breve», che Ada legge è…','relativa',['dichiarativa che spiega una certezza','finale'],'Che riprende libro ed è oggetto di legge.');
c('Dichiarative',3,'In «Questo desidero: che Ada arrivi», che Ada arrivi chiarisce…','il contenuto di questo',['un luogo','il tempo'],'La subordinata esplicita ciò che è anticipato da questo.');
e('Dichiarative','Completa scegliendo tra che e quando: «Ho la speranza ___ Ada arrivi».',['che'],'Che introduce il contenuto della speranza.');
t('Dichiarative','Seleziona la subordinata dichiarativa.',['Ho','una','speranza:','che','Ada','arrivi.'],[3,4,5],'Che Ada arrivi chiarisce il contenuto della speranza.');
// Coordinate: cerca i predicati e il rapporto tra proposizioni.
c('Coordinate',2,'In «Ada legge e Lia scrive», e Lia scrive è…','coordinata copulativa',['subordinata causale','complemento senza verbo'],'E collega due proposizioni sullo stesso piano.');
c('Coordinate',2,'In «Ada è stanca, ma continua», ma continua è…','coordinata avversativa',['subordinata finale','complemento senza verbo'],'Ma introduce un contrasto.');
c('Coordinate',2,'In «Ada legge oppure Lia scrive», oppure introduce…','un’alternativa',['una causa','uno scopo'],'Oppure collega alternative.');
c('Coordinate',2,'In «Piove, perciò resto», perciò resto è…','coordinata conclusiva',['subordinata consecutiva','subordinata relativa'],'Perciò collega due proposizioni sullo stesso piano.');
c('Coordinate',3,'In «So che Ada legge e che Lia scrive», le due subordinate sono…','coordinate fra loro',['una necessariamente subordinata all’altra','prive di verbo'],'Entrambe dipendono da so e sono collegate da e.');
c('Coordinate',3,'In «Ada legge, scrive, disegna», il collegamento è…','per asindeto',['per polisindeto','una sola proposizione'],'Le proposizioni sono accostate senza congiunzioni.');
e('Coordinate','Completa scegliendo tra ma e affinché per indicare contrasto: «Ada è stanca, ___ continua».',['ma'],'Ma introduce il contrasto tra le due proposizioni.');
t('Coordinate','Seleziona la proposizione coordinata.',['Ada','legge','e','Lia','scrive.'],[2,3,4],'E Lia scrive è coordinata alla prima proposizione.');
// Principale e proposizioni: riconosci i nuclei e la dipendenza.
c('Principale e proposizioni',2,'In «Ada ha letto», quante proposizioni ci sono?','una',['due','tre'],'Ha letto è un solo predicato composto.');
c('Principale e proposizioni',2,'In «Ada è felice», è felice è…','un predicato nominale',['due proposizioni','una subordinata'],'È felice forma un unico predicato nominale.');
c('Principale e proposizioni',2,'In «Quando Ada arriva, Lia saluta», la principale è…','Lia saluta',['Quando Ada arriva','Ada arriva'],'Quando Ada arriva dipende da Lia saluta.');
c('Principale e proposizioni',2,'In «Lia saluta quando Ada arriva», la principale è…','Lia saluta',['quando Ada arriva','Ada arriva'],'La principale non dipende dall’ordine.');
c('Principale e proposizioni',3,'In «Il libro, che Ada legge, è breve», la principale è…','Il libro è breve',['che Ada legge','Ada legge'],'La relativa è inserita nella principale.');
c('Principale e proposizioni',3,'In «Penso che Ada arrivi», penso è…','principale',['subordinata temporale','complemento oggetto'],'Penso è principale anche se il contenuto è espresso dalla subordinata.');
e('Principale e proposizioni','Completa scegliendo tra quando e affinché per indicare il momento: «___ Ada arriva, Lia saluta».',['quando'],'Quando introduce qui una temporale.');
t('Principale e proposizioni','Seleziona la proposizione principale.',['Quando','Ada','arriva,','Lia','saluta.'],[3,4],'Lia saluta è la principale.');
// Subordinate e gradi: segui i legami, non l’ordine delle frasi.
c('Subordinate e gradi',2,'In «So che Ada arriva», che Ada arriva dipende da…','so',['arriva','una proposizione assente'],'La subordinata completa il verbo so.');
c('Subordinate e gradi',2,'In «So che Ada arriva», che Ada arriva è di…','primo grado',['secondo grado','terzo grado'],'Dipende direttamente dalla principale.');
c('Subordinate e gradi',2,'In «So che Ada pensa di partire», di partire dipende da…','che Ada pensa',['so direttamente','una proposizione assente'],'Di partire completa pensa.');
c('Subordinate e gradi',2,'In «So che Ada pensa di partire», di partire è di…','secondo grado',['primo grado','terzo grado'],'Dipende dalla subordinata di primo grado che Ada pensa.');
c('Subordinate e gradi',3,'In «Quando Ada arriva, Lia apre perché è buio», le due subordinate dipendono da…','Lia apre',['una necessariamente dall’altra','nessuna reggente'],'Entrambe precisano la principale.');
c('Subordinate e gradi',3,'In «So che Ada legge e che Lia scrive», le subordinate sono…','coordinate fra loro',['una necessariamente subordinata all’altra','prive di verbo'],'Entrambe dipendono da so.');
e('Subordinate e gradi','Completa scegliendo tra primo e secondo: «In “So che Ada arriva”, la subordinata è di ___ grado».',['primo'],'Dipende direttamente dalla principale.');
t('Subordinate e gradi','Seleziona la subordinata di primo grado.',['So','che','Ada','arriva.'],[1,2,3],'Che Ada arriva dipende da so.');
// Esplicite e implicite: osserva la forma del verbo e il soggetto.
c('Esplicite e implicite',2,'In «Quando Ada arriva, Lia saluta», quando Ada arriva è…','esplicita',['implicita','un complemento senza verbo'],'Arriva è una forma verbale di modo finito.');
c('Esplicite e implicite',2,'In «Dopo aver letto, Ada esce», dopo aver letto è…','implicita',['esplicita','un complemento senza verbo'],'Aver letto è un infinito passato.');
c('Esplicite e implicite',2,'In «Pur essendo stanca, Ada continua», pur essendo stanca è…','implicita',['esplicita','un complemento senza verbo'],'Essendo è un gerundio.');
c('Esplicite e implicite',2,'In «Finita la prova, Ada esce», finita la prova è…','implicita',['esplicita','un complemento senza verbo'],'Finita è un participio.');
c('Esplicite e implicite',3,'In «Finita la prova, Ada esce», il soggetto di finita è…','la prova',['Ada','nessuno'],'La prova è ciò che finisce; il soggetto della reggente è Ada.');
c('Esplicite e implicite',3,'Quale frase conserva il soggetto di «Ada spera di partire»?','Ada spera che lei stessa partirà.',['Ada spera che Lia parta.','Lia spera che Ada parta.'],'In entrambe Ada è la persona che spera e parte.');
e('Esplicite e implicite','Completa scegliendo tra finito e indefinito: «Il gerundio è un modo ___».',['indefinito'],'Il gerundio è un modo indefinito.');
t('Esplicite e implicite','Seleziona la subordinata implicita.',['Dopo','aver','letto,','Ada','esce.'],[0,1,2],'Dopo aver letto contiene un infinito passato.');
// Principale, coordinate e subordinate: osserva i legami nel periodo.
c('Principale, coordinate e subordinate',2,'In «Quando Ada arriva, Lia saluta», la principale è…','Lia saluta',['Quando Ada arriva','Ada arriva'],'Quando Ada arriva dipende da Lia saluta.');
c('Principale, coordinate e subordinate',2,'In «Ada legge e Lia scrive», e Lia scrive è…','coordinata alla principale',['subordinata causale','complemento senza verbo'],'E collega le proposizioni sullo stesso piano.');
c('Principale, coordinate e subordinate',2,'In «Ada resta perché piove», perché piove è…','subordinata causale',['coordinata conclusiva','complemento senza verbo'],'La subordinata spiega il motivo per cui Ada resta.');
c('Principale, coordinate e subordinate',2,'In «Ada ha letto e Lia scrive», quanti predicati ci sono?','due',['tre','uno'],'Ha letto è un predicato composto; scrive è un altro predicato.');
c('Principale, coordinate e subordinate',3,'In «So che Ada legge e che Lia scrive», le subordinate sono…','coordinate fra loro',['una necessariamente subordinata all’altra','prive di verbo'],'Entrambe dipendono da so.');
c('Principale, coordinate e subordinate',3,'In «So che Ada pensa di partire», di partire è…','subordinata di secondo grado',['principale','coordinata alla principale'],'Dipende dalla subordinata di primo grado che Ada pensa.');
e('Principale, coordinate e subordinate','Completa scegliendo tra perché e oppure per indicare una causa: «Ada resta ___ piove».',['perché','perche'],'Perché introduce qui una causale.');
t('Principale, coordinate e subordinate','Seleziona la proposizione principale.',['Quando','Ada','arriva,','Lia','saluta.'],[3,4],'Lia saluta è la principale.');
// Altre subordinate: relazioni nel contesto.
c('Altre subordinate',1,'In «Metti il libro dove trovi spazio», la subordinata indica…','luogo',['causa','tempo'],'Dove trovi spazio indica il luogo.');
c('Altre subordinate',2,'In «Oltre a leggere, Ada scrive», la subordinata aggiunge…','un’azione',['un luogo','una causa'],'Oltre a leggere aggiunge un’azione a scrivere.');
c('Altre subordinate',2,'In «Invece di uscire, Lia resta», quale rapporto esprime invece di uscire?','contrasto',['luogo','tempo'],'La subordinata contrappone l’uscita alla scelta di restare.');
c('Altre subordinate',2,'In «Il luogo dove studio è tranquillo», dove studio riprende…','il luogo',['studio','tranquillo'],'Dove riprende il nome luogo: la subordinata è relativa.');
c('Altre subordinate',2,'In «Ada, credo, arriverà», credo è…','un inciso',['il soggetto','una locativa'],'Credo inserisce un commento.');
c('Altre subordinate',3,'In «Cerco una persona che mi aiuti», la relativa può esprimere anche…','scopo',['luogo','tempo'],'La ricerca ha lo scopo di ricevere aiuto.');
c('Altre subordinate',3,'Quale frase contiene un’aggiuntiva?','Oltre a cantare, Lia danza.',['Lia danza dove trova spazio.','Lia danza perché è felice.'],'Oltre a cantare aggiunge un’azione.');
e('Altre subordinate','Completa con dove o perché: «Siediti ___ trovi posto».',['dove'],'Dove introduce il luogo.');
window.ATELIER_NEW_PERIODI_CONTESTO=bank;
})();
