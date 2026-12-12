(() => {
'use strict';
const bank=[];
function item(group,level,prompt,correct,wrong,feedback){const options=[correct,...wrong];const answer=bank.length%options.length;options.splice(answer,0,options.shift());bank.push({id:`vc-contesto-${String(bank.length+1).padStart(3,'0')}`,area:'parole',topicGroup:group,topic:group,level,pei:false,kind:'choice',title:'Il verbo nel contesto',prompt,options,answer,solution:correct,feedback,minutes:2});}
function exact(group,level,prompt,answers,feedback){bank.push({id:`vc-contesto-${String(bank.length+1).padStart(3,'0')}`,area:'parole',topicGroup:group,topic:group,level,pei:false,kind:'exact',title:'Completa il verbo',prompt,answers,solution:answers[0],feedback,minutes:2});}
const rows=[
['Modi verbali',1,'In «Spero che tu trovi il righello», trovi è al…','congiuntivo presente',['indicativo imperfetto','condizionale passato'],'Trovi è congiuntivo presente, seconda persona singolare, retto qui da spero che.'],
['Modi verbali',1,'In «Vorrei un campione più chiaro», vorrei è al…','condizionale presente',['indicativo futuro','congiuntivo presente'],'Vorrei è condizionale presente del verbo volere.'],
['Modi verbali',2,'In «Avendo finito il progetto, Lea esce», avendo finito è…','gerundio passato',['infinito presente','participio presente'],'Avendo finito è formato dal gerundio dell’ausiliare e dal participio.'],
['Modi verbali',2,'La docente ordina: «Chiudete il laboratorio!». Che cosa esprime qui chiudete?','un ordine rivolto a voi',['una possibilità passata','una domanda indiretta'],'Nel contesto esclamativo chiudete ha valore di imperativo.'],
['Modi verbali',2,'Quale forma è un participio passato?','costruito',['costruendo','costruire'],'Costruito è participio passato; costruendo è gerundio e costruire infinito.'],
['Modi verbali',3,'In «Se avessi più tempo, leggerei il manuale», avessi è al…','congiuntivo imperfetto',['indicativo trapassato','condizionale passato'],'Avessi è congiuntivo imperfetto; leggerei è condizionale presente.'],
['Tempi verbali',1,'In «Domani monteremo la mensola», monteremo è…','futuro semplice',['passato prossimo','imperfetto'],'Monteremo è futuro semplice, prima persona plurale.'],
['Tempi verbali',1,'In «Ieri Giada ha cucito la fodera», ha cucito è…','passato prossimo',['passato remoto','futuro anteriore'],'Ha è presente dell’ausiliare avere e cucito è participio passato.'],
['Tempi verbali',2,'In «Da bambina Sara disegnava spesso», disegnava presenta…','un’azione abituale nel passato',['un ordine','un’azione futura rispetto a oggi'],'L’imperfetto può descrivere abitudini passate.'],
['Tempi verbali',2,'In «Quando entrai, Luca aveva già spento la luce», quale azione viene prima?','Luca aveva spento la luce.',['Io entrai.','Le due azioni iniziano per forza insieme.'],'Il trapassato prossimo aveva spento colloca lo spegnimento prima dell’entrata.'],
['Tempi verbali',3,'In «Quando avrai finito, potremo uscire», il futuro anteriore presenta il completamento…','prima dell’uscita futura',['dopo l’uscita','come un ordine passato'],'Avrai finito indica un evento concluso prima di un altro evento futuro.'],
['Tempi verbali',3,'In «Pensavo che Lea fosse già partita», fosse partita è…','congiuntivo trapassato',['indicativo passato prossimo','condizionale presente'],'Fosse è congiuntivo imperfetto dell’ausiliare e partita è il participio passato.'],
['Verbi · Uso dei tempi',2,'Quale frase descrive un’abitudine passata?','Ogni estate visitavamo il laboratorio.',['Domani visiteremo il laboratorio.','Visita subito il laboratorio!'],'L’imperfetto visitavamo, con ogni estate, esprime un’abitudine passata.'],
['Verbi · Uso dei tempi',2,'Quale completamento colloca la preparazione prima della consegna passata? «Quando consegnai il lavoro, lo ___ già».','avevo terminato',['terminerò','termino'],'Il trapassato prossimo esprime un evento anteriore a consegnai.'],
['Verbi · Uso dei tempi',3,'Completa il periodo ipotetico dell’irrealtà nel passato: «Se avessi misurato, il pannello ___».','sarebbe entrato',['entra','entrerà'],'Il condizionale passato sarebbe entrato esprime la conseguenza non realizzata nel passato.'],
['Verbi · Uso dei tempi',3,'In «Disse che sarebbe tornata il giorno seguente», sarebbe tornata esprime…','un evento futuro rispetto a disse',['un’abitudine precedente a disse','un ordine diretto'],'Il condizionale passato può esprimere il futuro nel passato.'],
['Transitività',1,'In «La modellista taglia la stoffa», il verbo taglia è usato…','transitivamente con oggetto espresso',['come ausiliare','come verbo impersonale'],'La stoffa è l’oggetto diretto di taglia.'],
['Transitività',2,'In «Il liutaio lavora in silenzio», quale affermazione è corretta?','In questa frase non compare un oggetto diretto.',['In silenzio è oggetto diretto.','Il liutaio è oggetto diretto.'],'In silenzio indica il modo; il liutaio è il soggetto.'],
['Transitività',3,'Quale frase usa «correre» con un complemento oggetto?','L’atleta corre una maratona.',['L’atleta corre nel parco.','L’atleta corre velocemente.'],'Una maratona è oggetto interno che precisa il tipo di corsa; nel parco indica luogo.'],
['Transitività',2,'In «Giulia telefona a Samir», «a Samir» è…','complemento di termine',['complemento oggetto diretto','soggetto'],'Telefonare a qualcuno introduce qui il destinatario con la preposizione a.'],
['Verbi · Passivo',1,'Qual è il passivo di «Luca ripara la sedia»?','La sedia è riparata da Luca.',['Luca è riparato dalla sedia.','La sedia ripara Luca.'],'L’oggetto della frase attiva diventa soggetto della passiva.'],
['Verbi · Passivo',2,'In «La cornice è stata verniciata da Ada», chi compie l’azione?','Ada',['la cornice','la vernice'],'Da Ada è il complemento d’agente della frase passiva.'],
['Verbi · Passivo',2,'Quale forma è passiva?','Il mobile viene restaurato.',['Il mobile resta in aula.','Il mobile ha restaurato un tavolo.'],'Venire più participio passato può costruire il passivo nei tempi semplici.'],
['Verbi · Passivo',3,'Quale trasformazione conserva il tempo di «Le studentesse hanno progettato la sedia»?','La sedia è stata progettata dalle studentesse.',['La sedia era progettata dalle studentesse.','La sedia sarà progettata dalle studentesse.'],'Il passato prossimo attivo corrisponde qui al passato prossimo passivo è stata progettata.'],
['Verbi · Passivo',3,'Quale frase non ha un complemento d’agente espresso?','La porta è stata chiusa.',['La porta è stata chiusa da Rina.','La porta è stata chiusa dal custode.'],'In «La porta è stata chiusa» non è indicato chi ha compiuto l’azione.'],
['Verbi · Riflessivo',1,'In «Lia si pettina», chi riceve l’azione di pettinare?','Lia stessa',['un’altra persona certamente','nessuno'],'Lia compie l’azione su sé stessa: si ha valore riflessivo diretto.'],
['Verbi · Riflessivo',2,'In «Luca e Sara si salutano», quale interpretazione è naturale?','Luca saluta Sara e Sara saluta Luca.',['Ciascuno saluta soltanto sé stesso.','Nessuno saluta nessuno.'],'Si può indicare un’azione reciproca fra i due soggetti.'],
['Verbi · Riflessivo',3,'In «Lia si lava le mani», quale gruppo è oggetto diretto di lava?','le mani',['Lia','si come oggetto diretto'],'Le mani risponde a che cosa lava; si indica a sé stessa.'],
['Verbi · Riflessivo',2,'Quale frase contiene un’azione riflessiva?','Marta si veste.',['Marta veste la bambola.','La bambola veste Marta.'],'Si veste significa qui veste sé stessa.'],
['Verbi · Verbi servili',1,'In «Possiamo iniziare», quale verbo accompagna l’infinito?','possiamo',['iniziare','inizio'],'Possiamo è forma di potere e accompagna iniziare.'],
['Verbi · Verbi servili',2,'In «Devi controllare le misure», il verbo servile esprime…','necessità o obbligo',['possesso','un’azione già conclusa'],'Dovere aggiunge al verbo controllare un significato di necessità.'],
['Verbi · Verbi servili',2,'In «Voglio scegliere il tessuto», quale verbo è all’infinito?','scegliere',['voglio','tessuto'],'Voglio accompagna l’infinito scegliere.'],
['Verbi · Verbi servili',3,'In quale frase il verbo potere è usato senza un infinito dipendente?','In questa situazione posso poco.',['Posso entrare.','Potremo uscire.'],'In «In questa situazione posso poco», posso è usato autonomamente; in «Posso entrare» e «Potremo uscire» accompagna un infinito.'],
['Verbi · Verbi impersonali',1,'In «Piove da stamattina», piove è usato…','senza soggetto espresso',['con soggetto la pioggia','con soggetto noi'],'Il verbo atmosferico piove è usato in modo impersonale.'],
['Verbi · Verbi impersonali',2,'In «Bisogna attendere», bisogna esprime…','una necessità in forma impersonale',['un ordine con soggetto voi espresso','una domanda diretta'],'Bisogna è usato senza indicare una persona determinata.'],
['Verbi · Verbi impersonali',3,'In «Si lavora meglio con calma», si lavora è…','una costruzione impersonale',['un passivo con soggetto espresso','un riflessivo diretto con soggetto espresso'],'Si lavora indica un’azione attribuita a persone non specificate.'],
['Verbi · Verbi impersonali',3,'Quale frase usa il verbo atmosferico in senso figurato con un soggetto?','Sono piovute critiche.',['Piove da ore.','Nevica in montagna.'],'Critiche è il soggetto di sono piovute; piove e nevica sono impersonali nelle altre frasi.'],
['Ausiliari',2,'Quale frase usa essere come ausiliare?','La squadra è arrivata.',['La squadra è pronta.','La squadra è in aula.'],'È arrivata è un tempo composto di arrivare; nelle altre frasi è ha funzione autonoma o di copula.'],
['Ausiliari',2,'In «Abbiamo scelto il colore», abbiamo è…','ausiliare di scegliere',['participio passato','verbo servile'],'Abbiamo aiuta a formare il passato prossimo abbiamo scelto.'],
['Verbi · Uso dei tempi',3,'In «Se avessi ascoltato, sapresti già la risposta», il periodo collega…','una condizione passata a una conseguenza presente',['una condizione futura a una conseguenza passata','due ordini al presente'],'Il trapassato congiuntivo presenta la condizione passata; sapresti indica una conseguenza presente.']
];
for (const row of rows) item(...row);
exact('Tempi verbali',2,'Completa con la prima persona plurale del futuro semplice di finire: «Domani ___ il lavoro».',['finiremo'],'Finiremo è futuro semplice, prima persona plurale.');
exact('Tempi verbali',2,'Completa con la terza persona singolare dell’indicativo imperfetto di cucire: «Da piccola Sara ___ spesso».',['cuciva'],'Cuciva è indicativo imperfetto, terza persona singolare.');
exact('Modi verbali',2,'Completa con il gerundio presente di leggere: «___ le istruzioni, troverai la risposta».',['leggendo'],'Leggendo è il gerundio presente di leggere.');
exact('Modi verbali',2,'Completa con l’infinito presente di costruire: «Vogliamo ___ una mensola».',['costruire'],'Costruire è l’infinito presente che dipende da vogliamo.');
exact('Verbi · Verbi servili',2,'Completa con la prima persona singolare dell’indicativo presente di potere: «Oggi ___ partecipare».',['posso'],'Posso è la prima persona singolare dell’indicativo presente di potere.');
exact('Verbi · Verbi impersonali',2,'Completa con la terza persona singolare dell’indicativo presente di piovere: «Oggi ___».',['piove'],'Piove è una forma usata impersonalmente per un fenomeno atmosferico.');
exact('Verbi · Uso dei tempi',3,'Completa con il condizionale presente, prima persona singolare, di scegliere: «Se potessi, ___ il blu».',['sceglierei'],'Sceglierei accompagna qui il congiuntivo imperfetto potessi.');
exact('Ausiliari',2,'Completa con l’ausiliare appropriato: «Le ragazze ___ arrivate».',['sono'],'Con arrivare, in questa forma composta si usa essere: sono arrivate.');
exact('Verbi · Passivo',1,'Completa con «da»: «Il tavolo è stato dipinto ___ Lea».',['da'],'Da introduce qui il complemento d’agente Lea.');
exact('Transitività',1,'Completa con il pronome oggetto «la»: «La stoffa? Marta ___ taglia».',['la'],'La riprende la stoffa come complemento oggetto diretto.');
// Nuove attività in coda, senza rinumerare gli ID precedenti.
item('Verbi · Passivo',2,'Quale passivo conserva tempo e significato di «Lia controlla i fogli»?','I fogli sono controllati da Lia.',['I fogli erano controllati da Lia.','Lia è controllata dai fogli.'],'I fogli diventano soggetto; sono controllati mantiene il presente.');
item('Verbi · Passivo',2,'Quale forma concorda con «le prove»?','sono state corrette',['è stato corretto','sono state corretto'],'Il participio corrette concorda con prove al femminile plurale.');
item('Verbi · Passivo',3,'Quale passivo conserva il tempo di «Ada ha chiuso la porta»?','La porta è stata chiusa da Ada.',['La porta è chiusa da Ada.','La porta era chiusa da Ada.'],'È stata chiusa è passato prossimo passivo.');
item('Verbi · Passivo',3,'In «Il ramo fu spezzato dal vento», «dal vento» è…','causa efficiente',['complemento d’agente','moto da luogo'],'Il vento è una forza non animata che produce l’azione.');
item('Verbi · Passivo',3,'In «Si vendono libri», quale gruppo concorda con vendono?','libri',['si','un soggetto sottinteso necessariamente singolare'],'Libri è il soggetto plurale del si passivante.');
item('Verbi · Passivo',2,'In «Il modulo va firmato», va firmato indica soprattutto…','necessità',['un’azione già conclusa','un luogo'],'La costruzione esprime che il modulo deve essere firmato.');
exact('Verbi · Passivo',2,'Completa con il participio di correggere concordato con prove: «Le prove sono state ___».',['corrette'],'Corrette concorda con prove, femminile plurale.');
exact('Verbi · Passivo',2,'Completa con la terza persona plurale dell’indicativo presente di essere: «I fogli ___ controllati da Lia».',['sono'],'Sono concorda con il soggetto plurale i fogli.');
// Nuove attività in coda, senza rinumerare gli ID precedenti.
item('Verbi · Riflessivo',2,'In «Lia si pettina», si equivale a…','se stessa',['a lei come destinataria di un oggetto espresso','un soggetto impersonale'],'Lia pettina se stessa: si è oggetto.');
item('Verbi · Riflessivo',2,'In «Lia si lava le mani», che cosa è oggetto?','le mani',['si','Lia'],'Le mani è oggetto; si indica a se stessa.');
item('Verbi · Riflessivo',2,'In «Lia e Ada si salutano a vicenda», il si è…','reciproco',['impersonale','passivante'],'Le due persone compiono l’azione l’una verso l’altra.');
item('Verbi · Riflessivo',3,'In «Ada si accorge dell’errore», accorgersi è…','un verbo pronominale',['un riflessivo proprio con se stessa come oggetto','un passivo'],'Accorgersi non significa accorgere se stessi.');
item('Verbi · Riflessivo',3,'In «Qui si lavora bene», il si è…','impersonale',['riflessivo proprio','reciproco'],'Si lavora non indica una persona determinata.');
item('Verbi · Riflessivo',3,'In «Si vendono libri», il si è…','passivante',['riflessivo proprio','reciproco'],'Libri è il soggetto plurale che concorda con vendono.');
exact('Verbi · Riflessivo',2,'Completa con il pronome riflessivo della prima persona singolare: «Io ___ pettino».',['mi'],'Mi concorda con io.');
exact('Verbi · Riflessivo',2,'Completa con il participio femminile singolare di vestire: «Ada si è ___».',['vestita'],'Vestita concorda con Ada nel riflessivo proprio.');
// Ausiliari: applicazioni in contesto.
item('Ausiliari',1,'In «Ada ha scritto», ha è…','ausiliare',['participio','nome'],'Ha aiuta a formare il passato prossimo di scrivere.');
item('Ausiliari',2,'In quale frase essere è ausiliare?','Lia è partita.',['Lia è gentile.','Lia è in aula.'],'È partita è un tempo composto di partire.');
item('Ausiliari',2,'Quale frase usa avere con significato autonomo?','Ada ha un quaderno.',['Ada ha letto.','Ada ha scritto.'],'Ha indica qui possesso; non accompagna un participio.');
item('Ausiliari',2,'Quale forma concorda con «le ragazze»?','sono arrivate',['sono arrivato','ha arrivate'],'Con essere il participio concorda con il soggetto femminile plurale.');
item('Ausiliari',2,'In «Il progetto è cambiato», quale forma è usata come ausiliare?','è',['cambiato','il'],'È accompagna il participio cambiato.');
item('Ausiliari',3,'Quale frase mostra cambiare con un oggetto?','Lia ha cambiato il programma.',['Il programma è cambiato.','Il programma cambia.'],'In «Lia ha cambiato il programma», il programma è l’oggetto diretto.');
item('Ausiliari',3,'In «Le lettere? Le ho scritte», perché scritte è al femminile plurale?','Concorda con il pronome oggetto le.',['Concorda con io.','Concorda con ho.'],'Il pronome oggetto le precede il verbo e riprende lettere.');
exact('Ausiliari',2,'Completa con il participio femminile plurale di partire: «Le amiche sono ___».',['partite'],'Partite concorda con il soggetto femminile plurale.');
// Transitività: osserva la costruzione, non solo il verbo isolato.
item('Transitività',1,'In «Ada legge il racconto», quale gruppo è oggetto diretto?','il racconto',['Ada','legge'],'Il racconto riceve direttamente l’azione di leggere.');
item('Transitività',2,'In «Lia telefona ad Ada», ad Ada è…','un complemento introdotto da preposizione',['oggetto diretto','soggetto'],'Telefonare a qualcuno introduce qui un complemento di termine.');
item('Transitività',2,'In «Ada legge ogni giorno», quale affermazione è corretta?','Non c’è un oggetto espresso.',['Leggere non può mai avere un oggetto.','Ogni giorno è oggetto diretto.'],'Leggere può avere un oggetto anche se qui non è espresso.');
item('Transitività',2,'Quale frase usa cambiare con un oggetto diretto?','Lia cambia il programma.',['Il programma cambia.','Lia parla del programma.'],'In «Lia cambia il programma», il programma è l’oggetto diretto.');
item('Transitività',2,'Quale frase usa cambiare in modo intransitivo?','Il programma cambia.',['Lia cambia il programma.','Lia modifica il programma.'],'Il programma è il soggetto di cambia.');
item('Transitività',2,'Nella passiva «Il racconto è letto da Ada», il racconto è…','soggetto',['oggetto diretto','complemento di termine'],'Il racconto concorda con è letto ed è il soggetto.');
item('Transitività',3,'In «Ada dorme sonni tranquilli», sonni tranquilli è…','oggetto interno',['soggetto','complemento di luogo'],'Sonni è legato al significato di dormire.');
item('Transitività',3,'Quale coppia conserva il rapporto attivo e passivo?','Ada legge il racconto / Il racconto è letto da Ada.',['Ada legge il racconto / Ada è letta dal racconto.','Ada legge / Ada arriva.'],'L’oggetto dell’attiva diventa soggetto della passiva.');
// Verbi servili: pratica originale su significato, ausiliare e pronomi.
item('Verbi · Verbi servili',1,'In «Ada può uscire», può esprime…','possibilità',['obbligo','certezza'],'Può presenta uscire come possibile.');
item('Verbi · Verbi servili',2,'In quale frase volere è usato senza un infinito?','Voglio un libro.',['Voglio leggere.','Vuole partire.'],'In voglio un libro il verbo ha un complemento oggetto, non accompagna un infinito.');
item('Verbi · Verbi servili',2,'Quale gruppo forma il predicato in «Ada deve preparare il progetto»?','deve preparare',['deve','il progetto'],'Il servile e l’infinito formano insieme il predicato.');
item('Verbi · Verbi servili',2,'Quale frase esprime una necessità?','Devo finire il lavoro.',['Posso finire il lavoro.','Voglio finire il lavoro.'],'Devo esprime necessità; posso possibilità e voglio volontà.');
item('Verbi · Verbi servili',2,'Quale frase usa il pronome unito all’infinito?','Posso leggerlo.',['Lo posso leggere.','Posso leggere.'],'In leggerlo il pronome lo è unito all’infinito.');
item('Verbi · Verbi servili',3,'Quale frase usa avere con il servile seguito da essere?','Ada ha dovuto essere prudente.',['Ada è dovuta essere prudente.','Ada è dovuta prudente.'],'Davanti all’infinito essere il servile usa avere.');
exact('Verbi · Verbi servili',2,'Completa con il presente indicativo di potere, prima persona singolare: «Io ___ partire».',['posso'],'Posso è la prima persona singolare del presente di potere.');
exact('Verbi · Verbi servili',3,'Scrivi il solo ausiliare secondo il modello «Ada è partita»: «Ada ___ dovuta partire».',['è'],"Con partire, nel modello dato, il servile prende l’ausiliare essere e il participio concorda con Ada.");
// Verbi impersonali: riconosci il contesto e confronta le costruzioni.
item('Verbi · Verbi impersonali',1,'In «Oggi piove», piove descrive…','un fenomeno atmosferico',['una persona che agisce','un ordine'],'Piove indica un fenomeno atmosferico senza soggetto personale.');
item('Verbi · Verbi impersonali',2,'In quale frase il verbo è usato impersonalmente?','Bisogna attendere.',['Ada attende.','Lia prepara il quaderno.'],'Bisogna introduce la necessità senza indicare una persona come soggetto.');
item('Verbi · Verbi impersonali',2,'In «Qui si studia in silenzio», si studia indica…','un’azione riferita a persone non specificate',['solo l’azione di Ada','una domanda diretta'],'Si studia presenta l’azione in modo impersonale.');
item('Verbi · Verbi impersonali',2,'Quale frase usa sembrare con soggetto espresso?','Ada sembra stanca.',['Sembra che piova.','Sembra che sia tardi.'],'Ada è il soggetto di sembra.');
item('Verbi · Verbi impersonali',2,'Quale coppia contiene due forme comuni corrette per il fenomeno atmosferico?','ha piovuto / è piovuto',['ha piovuto / è piovuti','ha piovono / è piovuto'],'Con il verbo atmosferico piovere si usano sia avere sia essere.');
item('Verbi · Verbi impersonali',3,'In «Si vendono libri», quale nome concorda con vendono?','libri',['si','nessun nome'],'Libri è plurale come vendono: la costruzione è passivante.');
exact('Verbi · Verbi impersonali',2,'Completa con si o ci: «Qui ___ lavora insieme».',['si'],'Si lavora presenta l’azione senza indicare persone precise.');
exact('Verbi · Verbi impersonali',3,'Completa al passato prossimo: «Ieri si ___ lavorato a lungo».',['è'],'Il si impersonale forma qui il tempo composto con essere.');
// Uso dei tempi: relazioni nel racconto.
item('Verbi · Uso dei tempi',1,'In «Ora leggo», leggo si riferisce al…','presente',['passato','futuro'],'Ora colloca l’azione nel presente.');
item('Verbi · Uso dei tempi',2,'In «Mentre Ada leggeva, Lia è entrata», quale azione era in svolgimento?','Ada leggeva',['Lia è entrata','nessuna azione'],'Leggeva presenta l’azione in corso quando Lia è entrata.');
item('Verbi · Uso dei tempi',2,'In «Quando arrivai, Ada era già partita», quale azione è avvenuta prima?','Ada era partita',['io arrivai','le azioni sono certamente simultanee'],'Era partita indica anteriorità rispetto ad arrivai.');
item('Verbi · Uso dei tempi',2,'Quale forma completa una consuetudine passata: «Da piccola Ada ___ ogni sera»?','leggeva',['leggerà','legge oggi'],'Leggeva presenta un’abitudine nel passato.');
item('Verbi · Uso dei tempi',2,'In «Sapevo che Lia sarebbe arrivata», l’arrivo è…','successivo al momento in cui sapevo',['anteriore a quel momento','necessariamente contemporaneo'],'Sarebbe arrivata presenta il futuro rispetto a sapevo.');
item('Verbi · Uso dei tempi',3,'In «Quando arrivò, avevamo già finito», avevamo finito è…','anteriore ad arrivò',['successivo ad arrivò','al presente'],'Il trapassato colloca la fine prima dell’arrivo.');
exact('Verbi · Uso dei tempi',2,'Completa all’imperfetto, terza persona singolare di leggere: «Ogni sera Ada ___».',['leggeva'],'Leggeva è l’imperfetto richiesto.');
exact('Verbi · Uso dei tempi',3,'Completa al trapassato prossimo, terza persona singolare di partire: «Ada ___ prima dell’arrivo di Lia». Scrivi le due parole separate da spazio.',['era partita'],"Era partita colloca la partenza prima dell’arrivo.");
// Tempi verbali: forme semplici e composte.
item('Tempi verbali',1,'Quale forma è al presente indicativo?','leggo',['leggevo','leggerò'],'Leggo è presente indicativo.');
item('Tempi verbali',2,'Quale coppia contiene due tempi composti?','ha letto / era partito',['legge / partiva','leggerà / partì'],'Entrambe le forme contengono ausiliare e participio.');
item('Tempi verbali',2,'In «avevo scritto», l’ausiliare è…','avevo',['scritto','scrivere'],'Avevo è una forma di avere.');
item('Tempi verbali',2,'Quale forma è al futuro anteriore?','avrò finito',['finirò','avevo finito'],'Avrò finito è futuro anteriore.');
item('Tempi verbali',2,'Quale forma è al trapassato prossimo?','era arrivata',['è arrivata','arrivava'],'Era arrivata è un tempo composto.');
item('Tempi verbali',3,'In «Quando entrai, Ada aveva già finito», la fine è…','anteriore all’entrata',['posteriore all’entrata','necessariamente simultanea'],'Aveva finito colloca la fine prima di entrai.');
exact('Tempi verbali',2,'Scrivi il passato prossimo di «io leggere»: ___.',['ho letto'],'Ho letto usa avere e il participio letto.');
exact('Tempi verbali',3,'Scrivi il futuro anteriore di «io finire»: ___.',['avrò finito',"avro' finito"],'Avrò finito usa il futuro di avere e il participio.');
// Modi verbali: forme e contesto.
item('Modi verbali',1,'In «Ada legge», legge è al modo…','indicativo',['infinito','gerundio'],'Legge è indicativo presente.');
item('Modi verbali',2,'In «Spero che Lia arrivi», arrivi è al modo…','congiuntivo',['indicativo','infinito'],'Arrivi dipende da spero che ed è congiuntivo.');
item('Modi verbali',2,'In «Se potessi, partirei», partirei è al modo…','condizionale',['imperativo','gerundio'],'Partirei è condizionale presente.');
item('Modi verbali',2,'In «Chiudi la porta!», chiudi è al modo…','imperativo',['infinito','gerundio'],'Nel comando diretto chiudi è imperativo.');
item('Modi verbali',2,'Quale forma è un gerundio?','leggendo',['leggere','letto'],'Leggendo è gerundio presente.');
item('Modi verbali',3,'In «Il leggere è piacevole», leggere è…','un infinito usato come nome',['un imperativo','un gerundio'],'L’infinito leggere è qui sostantivato.');
exact('Modi verbali',2,'Scrivi il modo di «avendo finito»: ___.',['gerundio'],'Avendo finito è gerundio passato.');
exact('Modi verbali',3,'Scrivi il modo di «avrei letto»: ___.',['condizionale'],'Avrei letto è condizionale passato.');
// Indicativo presente: forme e usi.
item('Verbi · indicativo presente',1,'In «Ora Ada legge», legge indica…','un’azione nel presente',['un evento passato','un ordine'],'Ora colloca la lettura nel presente.');
item('Verbi · indicativo presente',2,'In «Ogni sera Lia legge», il presente presenta…','un’abitudine',['un evento necessariamente concluso','un comando'],'Ogni sera indica la ripetizione abituale.');
item('Verbi · indicativo presente',2,'In «Domani parto alle otto», il presente riguarda…','un evento futuro programmato',['un evento passato','un ordine'],'Domani colloca la partenza nel futuro.');
item('Verbi · indicativo presente',2,'Quale forma completa «Loro ___ a scuola»?','vanno',['va','andiamo'],'Vanno è la terza persona plurale di andare.');
item('Verbi · indicativo presente',2,'Quale forma completa «Noi ___ una risposta»?','sappiamo',['sapete','sanno'],'Sappiamo è prima persona plurale di sapere.');
item('Verbi · indicativo presente',3,'In «Nel 1492 Colombo arriva in America», arriva è…','un presente storico',['un imperativo','un gerundio'],'Il presente rende attuale nel racconto un fatto passato.');
exact('Verbi · indicativo presente',2,'Completa al presente indicativo di «fare», terza persona plurale: «Loro ___».',['fanno'],'Fanno è la terza persona plurale.');
exact('Verbi · indicativo presente',3,'Completa al presente indicativo di «uscire», prima persona singolare: «Io ___».',['esco'],'Esco è la prima persona singolare.');
// Indicativo imperfetto: forme e usi.
item('Verbi · indicativo imperfetto',1,'In «Da bambina Ada leggeva ogni sera», leggeva presenta…','un’abitudine passata',['un evento futuro','un comando'],'Ogni sera e leggeva indicano abitudine.');
item('Verbi · indicativo imperfetto',2,'In «Mentre pioveva, Lia entrò», pioveva presenta…','uno sfondo in svolgimento',['un evento futuro','un ordine'],'Pioveva fa da sfondo all’entrata.');
item('Verbi · indicativo imperfetto',2,'Quale forma completa «Loro ___ in biblioteca» all’imperfetto di essere?','erano',['sono','eravamo'],'Erano è terza persona plurale.');
item('Verbi · indicativo imperfetto',2,'Quale forma completa «Noi ___ una casa» all’imperfetto di avere?','avevamo',['avevate','avevano'],'Avevamo è prima persona plurale.');
item('Verbi · indicativo imperfetto',2,'Quale forma completa «Tu ___ spesso» all’imperfetto di fare?','facevi',['faceva','facevate'],'Facevi è seconda persona singolare.');
item('Verbi · indicativo imperfetto',3,'In «Il cielo era grigio e il vento soffiava», i verbi descrivono…','lo sfondo passato',['un programma futuro','un comando'],'Era e soffiava descrivono una situazione nel passato.');
exact('Verbi · indicativo imperfetto',2,'Completa all’imperfetto indicativo di «dire», terza persona plurale: «Loro ___».',['dicevano'],'Dicevano è terza persona plurale.');
exact('Verbi · indicativo imperfetto',3,'Completa all’imperfetto indicativo di «bere», prima persona singolare: «Io ___».',['bevevo'],'Bevevo è prima persona singolare.');
// Indicativo futuro semplice: forme e usi.
item('Verbi · indicativo futuro semplice',1,'In «Domani Ada partirà», partirà indica…','un evento futuro',['un evento passato','un ordine'],'Domani colloca la partenza nel futuro.');
item('Verbi · indicativo futuro semplice',2,'In «Lia non risponde: sarà occupata», sarà esprime…','una supposizione sul presente',['un evento certamente passato','un comando'],'Sarà occupata formula una supposizione sulla situazione attuale.');
item('Verbi · indicativo futuro semplice',2,'Quale forma completa «Loro ___ in biblioteca» al futuro di andare?','andranno',['vanno','andremo'],'Andranno è terza persona plurale.');
item('Verbi · indicativo futuro semplice',2,'Quale forma completa «Noi ___ una risposta» al futuro di avere?','avremo',['avete','avranno'],'Avremo è prima persona plurale.');
item('Verbi · indicativo futuro semplice',2,'Quale forma completa «Tu ___ spesso» al futuro di fare?','farai',['farà','farete'],'Farai è seconda persona singolare.');
item('Verbi · indicativo futuro semplice',3,'In «Che ore saranno?», saranno può esprimere…','una supposizione',['un imperativo','un gerundio'],'Saranno può formulare una supposizione sul momento presente.');
exact('Verbi · indicativo futuro semplice',2,'Completa al futuro indicativo di «dire», terza persona plurale: «Loro ___».',['diranno'],'Diranno è terza persona plurale.');
exact('Verbi · indicativo futuro semplice',3,'Completa al futuro indicativo di «venire», prima persona singolare: «Io ___».',['verrò',"verro'"],'Verrò è prima persona singolare.');
// Passato prossimo: ausiliare, participio e concordanza.
item('Verbi · indicativo passato prossimo',1,'In «Ada ha letto», ha letto è…','passato prossimo',['presente','futuro semplice'],'Ha letto unisce ausiliare e participio.');
item('Verbi · indicativo passato prossimo',2,'In «Lia è arrivata», il participio concorda con…','Lia',['è','nessun elemento'],'Arrivata concorda con il soggetto Lia.');
item('Verbi · indicativo passato prossimo',2,'Quale forma completa «Loro ___ partiti»?','sono',['hanno','è'],'Sono è terza persona plurale di essere.');
item('Verbi · indicativo passato prossimo',2,'Quale forma completa «Noi ___ scritto»?','abbiamo',['avete','hanno'],'Abbiamo è prima persona plurale di avere.');
item('Verbi · indicativo passato prossimo',2,'Quale participio completa «Ada ha ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · indicativo passato prossimo',3,'In «Le lettere? Le ho scritte», scritte concorda con…','le lettere',['io','ho'],'Le riprende lettere e precede il verbo.');
exact('Verbi · indicativo passato prossimo',2,'Completa al passato prossimo di «partire», terza persona plurale femminile: «Loro ___».',['sono partite'],'Sono partite concorda con il soggetto femminile plurale.');
exact('Verbi · indicativo passato prossimo',3,'Completa al passato prossimo di «scegliere», prima persona singolare: «Io ___».',['ho scelto'],'Ho scelto usa avere e il participio scelto.');
// Trapassato prossimo: ausiliare, participio e anteriorità.
item('Verbi · indicativo trapassato prossimo',1,'In «Ada aveva letto», aveva letto è…','trapassato prossimo',['presente','futuro semplice'],'Aveva letto unisce ausiliare imperfetto e participio.');
item('Verbi · indicativo trapassato prossimo',2,'In «Quando Lia arrivò, Ada era partita», la partenza è…','anteriore all’arrivo',['posteriore all’arrivo','necessariamente simultanea'],'Era partita colloca la partenza prima dell’arrivo.');
item('Verbi · indicativo trapassato prossimo',2,'Quale forma completa «Loro ___ partiti» al trapassato?','erano',['sono','è'],'Erano è l’imperfetto plurale di essere.');
item('Verbi · indicativo trapassato prossimo',2,'Quale forma completa «Noi ___ scritto» al trapassato?','avevamo',['abbiamo','hanno'],'Avevamo è l’imperfetto di avere per noi.');
item('Verbi · indicativo trapassato prossimo',2,'Quale participio completa «Ada aveva ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · indicativo trapassato prossimo',3,'In «Le lettere? Le avevo scritte», scritte concorda con…','le lettere',['io','avevo'],'Le riprende lettere e precede il verbo.');
exact('Verbi · indicativo trapassato prossimo',2,'Completa al trapassato prossimo di «partire», terza persona plurale femminile: «Loro ___».',['erano partite'],'Erano partite concorda con il soggetto femminile plurale.');
exact('Verbi · indicativo trapassato prossimo',3,'Completa al trapassato prossimo di «scegliere», prima persona singolare: «Io ___».',['avevo scelto'],'Avevo scelto usa avere all’imperfetto e il participio scelto.');
// Passato remoto: forme e racconto.
item('Verbi · indicativo passato remoto',1,'In «Ada partì», partì è…','passato remoto',['presente','futuro semplice'],'Partì è una forma semplice del passato remoto.');
item('Verbi · indicativo passato remoto',2,'In «Lia aprì la porta ed entrò», i verbi presentano…','eventi conclusi nel racconto',['un ordine','un programma futuro'],'Aprì ed entrò narrano eventi passati.');
item('Verbi · indicativo passato remoto',2,'Quale forma completa «Loro ___» al passato remoto di essere?','furono',['sono','eravamo'],'Furono è terza persona plurale.');
item('Verbi · indicativo passato remoto',2,'Quale forma completa «Noi ___ una risposta» al passato remoto di avere?','avemmo',['abbiamo','hanno'],'Avemmo è prima persona plurale.');
item('Verbi · indicativo passato remoto',2,'Quale forma completa «Ada ___ il libro» al passato remoto di leggere?','lesse',['legge','leggerà'],'Lesse è passato remoto di leggere.');
item('Verbi · indicativo passato remoto',3,'In «Mentre pioveva, Ada uscì», uscì presenta…','un evento nel racconto',['un gerundio','un’azione futura'],'Uscì indica l’evento rispetto allo sfondo pioveva.');
exact('Verbi · indicativo passato remoto',2,'Completa al passato remoto di «dire», terza persona plurale: «Loro ___».',['dissero'],'Dissero è terza persona plurale.');
exact('Verbi · indicativo passato remoto',3,'Completa al passato remoto di «venire», prima persona singolare: «Io ___».',['venni'],'Venni è prima persona singolare.');
// Trapassato remoto: ausiliare, participio e anteriorità.
item('Verbi · indicativo trapassato remoto',1,'In «Ada ebbe letto», ebbe letto è…','trapassato remoto',['presente','futuro semplice'],'Ebbe letto unisce ausiliare al passato remoto e participio.');
item('Verbi · indicativo trapassato remoto',2,'In «Dopo che Lia fu arrivata, Ada uscì», l’arrivo è…','anteriore all’uscita',['posteriore all’uscita','necessariamente simultaneo'],'Fu arrivata colloca l’arrivo prima dell’uscita.');
item('Verbi · indicativo trapassato remoto',2,'Quale forma completa «Loro ___ partiti» al trapassato remoto?','furono',['sono','è'],'Furono è il passato remoto plurale di essere.');
item('Verbi · indicativo trapassato remoto',2,'Quale forma completa «Noi ___ scritto» al trapassato remoto?','avemmo',['abbiamo','hanno'],'Avemmo è il passato remoto di avere per noi.');
item('Verbi · indicativo trapassato remoto',2,'Quale participio completa «Ada ebbe ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · indicativo trapassato remoto',3,'In «Dopo che le amiche furono arrivate, la festa iniziò», arrivate concorda con…','le amiche',['la festa','nessun elemento'],'Arrivate concorda con il soggetto le amiche.');
exact('Verbi · indicativo trapassato remoto',2,'Completa al trapassato remoto di «partire», terza persona plurale femminile: «Loro ___».',['furono partite'],'Furono partite concorda con il soggetto femminile plurale.');
exact('Verbi · indicativo trapassato remoto',3,'Completa al trapassato remoto di «scegliere», prima persona singolare: «Io ___».',['ebbi scelto'],'Ebbi scelto usa avere al passato remoto e il participio scelto.');
// Futuro anteriore: ausiliare, participio e anteriorità.
item('Verbi · indicativo futuro anteriore',1,'In «Ada avrà letto», avrà letto è…','futuro anteriore',['presente','passato prossimo'],'Avrà letto unisce ausiliare al futuro e participio.');
item('Verbi · indicativo futuro anteriore',2,'In «Quando Lia sarà arrivata, Ada uscirà», l’arrivo è…','anteriore all’uscita',['posteriore all’uscita','necessariamente simultaneo'],'Sarà arrivata colloca l’arrivo prima dell’uscita.');
item('Verbi · indicativo futuro anteriore',2,'Quale forma completa «Loro ___ partiti» al futuro anteriore?','saranno',['sono','è'],'Saranno è il futuro plurale di essere.');
item('Verbi · indicativo futuro anteriore',2,'Quale forma completa «Noi ___ scritto» al futuro anteriore?','avremo',['abbiamo','hanno'],'Avremo è il futuro di avere per noi.');
item('Verbi · indicativo futuro anteriore',2,'Quale participio completa «Ada avrà ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · indicativo futuro anteriore',3,'In «Quando le amiche saranno arrivate, la festa inizierà», arrivate concorda con…','le amiche',['la festa','nessun elemento'],'Arrivate concorda con il soggetto le amiche.');
exact('Verbi · indicativo futuro anteriore',2,'Completa al futuro anteriore di «partire», terza persona plurale femminile: «Loro ___».',['saranno partite'],'Saranno partite concorda con il soggetto femminile plurale.');
exact('Verbi · indicativo futuro anteriore',3,'Completa al futuro anteriore di «scegliere», prima persona singolare: «Io ___».',['avrò scelto',"avro' scelto"],'Avrò scelto usa avere al futuro e il participio scelto.');
// Congiuntivo presente: forme e contesto.
item('Verbi · congiuntivo presente',1,'In «Spero che Ada arrivi», arrivi è…','congiuntivo presente',['infinito','gerundio'],'Arrivi dipende da spero che.');
item('Verbi · congiuntivo presente',2,'In «Penso che Lia sia pronta», sia è una forma di…','essere',['avere','andare'],'Sia è congiuntivo presente di essere.');
item('Verbi · congiuntivo presente',2,'Quale forma completa «Spero che loro ___» al congiuntivo presente di andare?','vadano',['vanno','andremo'],'Vadano è terza persona plurale.');
item('Verbi · congiuntivo presente',2,'Quale forma completa «Spero che noi ___ tempo» al congiuntivo presente di avere?','abbiamo',['avete','hanno'],'Abbiamo è prima persona plurale.');
item('Verbi · congiuntivo presente',2,'Quale forma completa «Spero che tu ___ attenzione» al congiuntivo presente di fare?','faccia',['fai','farete'],'Faccia è seconda persona singolare nel contesto.');
item('Verbi · congiuntivo presente',3,'In «Benché piova, usciamo», piova è al congiuntivo in una subordinata…','concessiva',['temporale','locativa'],'Benché introduce una concessiva.');
exact('Verbi · congiuntivo presente',2,'Completa al congiuntivo presente di «dire», terza persona plurale: «Spero che loro ___».',['dicano'],'Dicano è terza persona plurale.');
exact('Verbi · congiuntivo presente',3,'Completa al congiuntivo presente di «venire», prima persona singolare: «Spero che io ___».',['venga'],'Venga è prima persona singolare nel contesto.');
// Congiuntivo imperfetto: forme e contesto.
item('Verbi · congiuntivo imperfetto',1,'In «Speravo che Ada arrivasse», arrivasse è…','congiuntivo imperfetto',['infinito','gerundio'],'Arrivasse dipende da speravo che.');
item('Verbi · congiuntivo imperfetto',2,'In «Pensavo che Lia fosse pronta», fosse è una forma di…','essere',['avere','andare'],'Fosse è congiuntivo imperfetto di essere.');
item('Verbi · congiuntivo imperfetto',2,'Quale forma completa «Speravo che loro ___» al congiuntivo imperfetto di andare?','andassero',['vanno','andremo'],'Andassero è terza persona plurale.');
item('Verbi · congiuntivo imperfetto',2,'Quale forma completa «Speravo che noi ___ tempo» al congiuntivo imperfetto di avere?','avessimo',['avete','hanno'],'Avessimo è prima persona plurale.');
item('Verbi · congiuntivo imperfetto',2,'Quale forma completa «Speravo che tu ___ attenzione» al congiuntivo imperfetto di fare?','facessi',['fai','farete'],'Facessi è seconda persona singolare nel contesto.');
item('Verbi · congiuntivo imperfetto',3,'In «Benché piovesse, uscimmo», piovesse è al congiuntivo in una subordinata…','concessiva',['temporale','locativa'],'Benché introduce una concessiva.');
exact('Verbi · congiuntivo imperfetto',2,'Completa al congiuntivo imperfetto di «dire», terza persona plurale: «Speravo che loro ___».',['dicessero'],'Dicessero è terza persona plurale.');
exact('Verbi · congiuntivo imperfetto',3,'Completa al congiuntivo imperfetto di «venire», prima persona singolare: «Speravo che io ___».',['venissi'],'Venissi è prima persona singolare nel contesto.');
// Congiuntivo passato: ausiliare, participio e anteriorità.
item('Verbi · congiuntivo passato',1,'In «Credo che Ada abbia letto», abbia letto è…','congiuntivo passato',['presente indicativo','futuro semplice'],'Abbia letto unisce ausiliare al congiuntivo presente e participio.');
item('Verbi · congiuntivo passato',2,'In «Credo che Lia sia partita ieri», la partenza è…','anteriore al momento in cui credo',['posteriore a quel momento','necessariamente simultanea'],'Sia partita presenta un evento precedente.');
item('Verbi · congiuntivo passato',2,'Quale forma completa «Spero che loro ___ partiti»?','siano',['sono','è'],'Siano è congiuntivo presente plurale di essere.');
item('Verbi · congiuntivo passato',2,'Quale forma completa «Credo che noi ___ scritto»?','abbiamo',['abbiamo scritto','hanno'],'Abbiamo è congiuntivo presente di avere per noi.');
item('Verbi · congiuntivo passato',2,'Quale participio completa «Credo che Ada abbia ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · congiuntivo passato',3,'In «Credo che le amiche siano arrivate», arrivate concorda con…','le amiche',['credo','nessun elemento'],'Arrivate concorda con il soggetto le amiche.');
exact('Verbi · congiuntivo passato',2,'Completa al congiuntivo passato di «partire», terza persona plurale femminile: «Credo che loro ___».',['siano partite'],'Siano partite concorda con il soggetto femminile plurale.');
exact('Verbi · congiuntivo passato',3,'Completa al congiuntivo passato di «scegliere», prima persona singolare: «Credo che io ___».',['abbia scelto'],'Abbia scelto usa avere al congiuntivo presente e il participio scelto.');
// Congiuntivo trapassato: ausiliare, participio e anteriorità.
item('Verbi · congiuntivo trapassato',1,'In «Credevo che Ada avesse letto», avesse letto è…','congiuntivo trapassato',['presente indicativo','futuro semplice'],'Avesse letto unisce ausiliare al congiuntivo imperfetto e participio.');
item('Verbi · congiuntivo trapassato',2,'In «Credevo che Lia fosse partita il giorno prima», la partenza è…','anteriore al momento in cui credevo',['posteriore a quel momento','necessariamente simultanea'],'Fosse partita presenta un evento precedente.');
item('Verbi · congiuntivo trapassato',2,'Quale forma completa «Speravo che loro ___ partiti»?','fossero',['sono','è'],'Fossero è congiuntivo imperfetto plurale di essere.');
item('Verbi · congiuntivo trapassato',2,'Quale forma completa «Credevo che noi ___ scritto»?','avessimo',['abbiamo','hanno'],'Avessimo è congiuntivo imperfetto di avere per noi.');
item('Verbi · congiuntivo trapassato',2,'Quale participio completa «Credevo che Ada avesse ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · congiuntivo trapassato',3,'In «Credevo che le amiche fossero arrivate», arrivate concorda con…','le amiche',['credevo','nessun elemento'],'Arrivate concorda con il soggetto le amiche.');
exact('Verbi · congiuntivo trapassato',2,'Completa al congiuntivo trapassato di «partire», terza persona plurale femminile: «Credevo che loro ___».',['fossero partite'],'Fossero partite concorda con il soggetto femminile plurale.');
exact('Verbi · congiuntivo trapassato',3,'Completa al congiuntivo trapassato di «scegliere», prima persona singolare: «Credevo che io ___».',['avessi scelto'],'Avessi scelto usa avere al congiuntivo imperfetto e il participio scelto.');
// Condizionale presente: forme e contesto.
item('Verbi · condizionale presente',1,'In «Ada partirebbe», partirebbe è…','condizionale presente',['infinito','gerundio'],'Partirebbe è condizionale presente.');
item('Verbi · condizionale presente',2,'In «Se avessi tempo, leggerei», leggerei esprime…','la conseguenza dell’ipotesi',['un comando','un participio'],'Leggerei indica la conseguenza legata all’ipotesi.');
item('Verbi · condizionale presente',2,'Quale forma completa «Loro ___» al condizionale presente di andare?','andrebbero',['vanno','andremo'],'Andrebbero è terza persona plurale.');
item('Verbi · condizionale presente',2,'Quale forma completa «Noi ___ tempo» al condizionale presente di avere?','avremmo',['avete','hanno'],'Avremmo è prima persona plurale.');
item('Verbi · condizionale presente',2,'Quale forma completa «Tu ___ attenzione» al condizionale presente di fare?','faresti',['fai','farete'],'Faresti è seconda persona singolare.');
item('Verbi · condizionale presente',3,'In «Mi passeresti il libro?», passeresti rende la richiesta…','cortese',['un fatto già concluso','un gerundio'],'Il condizionale attenua la richiesta.');
exact('Verbi · condizionale presente',2,'Completa al condizionale presente di «dire», terza persona plurale: «Loro ___».',['direbbero'],'Direbbero è terza persona plurale.');
exact('Verbi · condizionale presente',3,'Completa al condizionale presente di «venire», prima persona singolare: «Io ___».',['verrei'],'Verrei è prima persona singolare.');
// Condizionale passato: ausiliare, participio e contesto.
item('Verbi · condizionale passato',1,'In «Ada avrebbe letto», avrebbe letto è…','condizionale passato',['presente indicativo','futuro semplice'],'Avrebbe letto unisce ausiliare al condizionale presente e participio.');
item('Verbi · condizionale passato',2,'In «Sapevo che Lia sarebbe partita il giorno dopo», la partenza è…','posteriore al momento in cui sapevo',['anteriore a quel momento','necessariamente simultanea'],'Sarebbe partita presenta un futuro rispetto al passato.');
item('Verbi · condizionale passato',2,'Quale forma completa «Loro ___ partiti» al condizionale passato?','sarebbero',['sono','è'],'Sarebbero è condizionale presente plurale di essere.');
item('Verbi · condizionale passato',2,'Quale forma completa «Noi ___ scritto» al condizionale passato?','avremmo',['abbiamo','hanno'],'Avremmo è condizionale presente di avere per noi.');
item('Verbi · condizionale passato',2,'Quale participio completa «Ada avrebbe ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · condizionale passato',3,'In «Le amiche sarebbero arrivate», arrivate concorda con…','le amiche',['sarebbero','nessun elemento'],'Arrivate concorda con il soggetto le amiche.');
exact('Verbi · condizionale passato',2,'Completa al condizionale passato di «partire», terza persona plurale femminile: «Loro ___».',['sarebbero partite'],'Sarebbero partite concorda con il soggetto femminile plurale.');
exact('Verbi · condizionale passato',3,'Completa al condizionale passato di «scegliere», prima persona singolare: «Io ___».',['avrei scelto'],'Avrei scelto usa avere al condizionale presente e il participio scelto.');
// Imperativo: forme e contesto.
item('Verbi · imperativo presente',1,'Nel comando «Apri la porta!», apri è…','imperativo',['infinito','gerundio'],'Apri è imperativo nel comando diretto.');
item('Verbi · imperativo presente',2,'Quale forma completa il comando per tu: «Non ___!»?','correre',['corriamo','correte'],'L’imperativo negativo di tu usa non + infinito.');
item('Verbi · imperativo presente',2,'Quale forma completa il comando per voi: «___ il libro!»?','Aprite',['Apre','Apri'],'Aprite è seconda persona plurale.');
item('Verbi · imperativo presente',2,'In «Ascoltalo!», lo riprende…','un elemento maschile singolare',['un elemento femminile plurale','un verbo al futuro'],'Lo è un pronome unito all’imperativo.');
item('Verbi · imperativo presente',2,'Quale forma è un’esortazione rivolta a noi?','Andiamo!',['Andrà.','Andavano.'],'Andiamo può esprimere un’esortazione.');
item('Verbi · imperativo presente',3,'Quale grafia completa il comando di dare per tu?','Da’',['Dà','Da'],'Da’ con apostrofo è una grafia dell’imperativo; da’ il libro.');
exact('Verbi · imperativo presente',2,'Scrivi il comando affermativo di «leggere» per voi: ___.',['leggete'],'Leggete è seconda persona plurale.');
exact('Verbi · imperativo presente',3,'Scrivi il comando negativo di «parlare» per tu, senza punteggiatura: ___.',['non parlare'],'Per tu si usa non + infinito.');
// Infinito presente: forme e contesto.
item('Verbi · infinito presente',1,'Quale forma è all’infinito presente?','leggere',['legge','leggendo'],'Leggere è infinito presente.');
item('Verbi · infinito presente',2,'In «Ada vuole partire», partire è…','un infinito presente',['un gerundio','un imperativo'],'Partire dipende da vuole.');
item('Verbi · infinito presente',2,'In «Il leggere è piacevole», leggere funziona come…','un infinito usato come nome',['un imperativo','un gerundio'],'Leggere è qui sostantivato.');
item('Verbi · infinito presente',2,'Quale forma è infinito presente di venire?','venire',['viene','venendo'],'Venire è infinito presente.');
item('Verbi · infinito presente',2,'In «Per capire, Ada legge», capire introduce una subordinata…','finale',['locativa','temporale'],'Per capire indica uno scopo.');
item('Verbi · infinito presente',3,'In «Voglio leggerlo», lo è…','un pronome unito all’infinito',['un articolo separato','un participio'],'Lo è unito a leggere.');
exact('Verbi · infinito presente',2,'Scrivi l’infinito presente del verbo «scrive»: ___.',['scrivere'],'Scrivere è l’infinito presente.');
exact('Verbi · infinito presente',3,'Scrivi l’infinito presente di «andiamo»: ___.',['andare'],'Andare è l’infinito presente.');
// Infinito passato: ausiliare, participio e anteriorità.
item('Verbi · infinito passato',1,'Quale forma è all’infinito passato?','avere letto',['leggere','leggendo'],'Avere letto unisce ausiliare e participio.');
item('Verbi · infinito passato',2,'In «Dopo avere letto, Ada uscì», la lettura è…','anteriore all’uscita',['posteriore all’uscita','necessariamente simultanea'],'Avere letto presenta un evento precedente.');
item('Verbi · infinito passato',2,'Quale forma completa «essere ___», con soggetto femminile plurale di partire?','partite',['partito','partita'],'Partite concorda con il soggetto femminile plurale.');
item('Verbi · infinito passato',2,'Quale ausiliare completa «___ scritto» all’infinito passato?','avere',['sono','è'],'Avere è l’ausiliare all’infinito.');
item('Verbi · infinito passato',2,'Quale participio completa «avere ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · infinito passato',3,'In «Dopo essere arrivate, le amiche entrarono», arrivate concorda con…','le amiche',['dopo','nessun elemento'],'Arrivate concorda con il soggetto le amiche.');
exact('Verbi · infinito passato',2,'Scrivi l’infinito passato di «partire», con soggetto femminile plurale: ___.',['essere partite','esser partite'],'Essere partite concorda con il soggetto femminile plurale.');
exact('Verbi · infinito passato',3,'Scrivi l’infinito passato di «scegliere»: ___.',['avere scelto','aver scelto'],'Avere scelto usa avere all’infinito e il participio scelto.');
// Gerundio presente: forme e contesto.
item('Verbi · gerundio presente',1,'Quale forma è al gerundio presente?','leggendo',['leggere','letto'],'Leggendo è gerundio presente.');
item('Verbi · gerundio presente',2,'In «Camminando, Ada ascolta musica», camminando è…','un gerundio presente',['un infinito','un imperativo'],'Camminando è gerundio presente.');
item('Verbi · gerundio presente',2,'In «Camminando, Ada ascolta musica», chi cammina?','Ada',['la musica','nessuno'],'Il soggetto sottinteso di camminando è Ada.');
item('Verbi · gerundio presente',2,'Quale forma è gerundio presente di fare?','facendo',['fatto','fare'],'Facendo è gerundio presente di fare.');
item('Verbi · gerundio presente',2,'In «Lia parla scandendo le parole», scandendo le parole indica…','il modo di parlare',['un luogo','un oggetto'],'Scandendo le parole descrive il modo di parlare.');
item('Verbi · gerundio presente',3,'In «Ada sta leggendo», leggendo è parte di…','una forma progressiva',['un imperativo','un participio'],'Sta leggendo presenta l’azione in svolgimento.');
exact('Verbi · gerundio presente',2,'Scrivi il gerundio presente di «scrivere»: ___.',['scrivendo'],'Scrivendo è il gerundio presente.');
exact('Verbi · gerundio presente',3,'Scrivi il gerundio presente di «dire»: ___.',['dicendo'],'Dicendo è il gerundio presente.');
// Gerundio passato: ausiliare, participio e anteriorità.
item('Verbi · gerundio passato',1,'Quale forma è al gerundio passato?','avendo letto',['leggere','leggendo'],'Avendo letto unisce ausiliare e participio.');
item('Verbi · gerundio passato',2,'In «Avendo letto il libro, Ada uscì», la lettura è…','anteriore all’uscita',['posteriore all’uscita','necessariamente simultanea'],'Avendo letto presenta un evento precedente.');
item('Verbi · gerundio passato',2,'Quale forma completa «essendo ___», con soggetto femminile plurale di partire?','partite',['partito','partita'],'Partite concorda con il soggetto femminile plurale.');
item('Verbi · gerundio passato',2,'Quale ausiliare completa «___ scritto» al gerundio passato?','avendo',['sono','è'],'Avendo è il gerundio di avere.');
item('Verbi · gerundio passato',2,'Quale participio completa «avendo ___ il libro»?','letto',['legge','leggerà'],'Letto è il participio di leggere.');
item('Verbi · gerundio passato',3,'In «Essendo arrivate, le amiche entrarono», arrivate concorda con…','le amiche',['essendo','nessun elemento'],'Arrivate concorda con il soggetto le amiche.');
exact('Verbi · gerundio passato',2,'Scrivi il gerundio passato di «partire», con soggetto femminile plurale: ___.',['essendo partite'],'Essendo partite concorda con il soggetto femminile plurale.');
exact('Verbi · gerundio passato',3,'Scrivi il gerundio passato di «scegliere»: ___.',['avendo scelto'],'Avendo scelto usa avere al gerundio e il participio scelto.');
// Passivo: pratica originale distinta dal gruppo Verbi · Passivo.
item('Passivo',1,'In «Il libro è letto da Ada», il soggetto è…','il libro',['Ada','letto'],'Il libro concorda con il predicato passivo.');
item('Passivo',2,'In «La lettera è scritta da Lia», da Lia indica…','chi compie l’azione',['il soggetto','il tempo'],'Da Lia è il complemento d’agente.');
item('Passivo',2,'Quale frase è passiva?','Il progetto è esposto dalla classe.',['Luca espone il progetto.','Luca arriva.'],'È esposto è una forma passiva.');
item('Passivo',2,'Quale passiva corrisponde a «Ada apre la finestra»?','La finestra è aperta da Ada.',['Ada è aperta dalla finestra.','La finestra apre Ada.'],'L’oggetto diventa soggetto della passiva.');
item('Passivo',2,'In «Le porte sono chiuse», chiuse concorda con…','le porte',['sono','nessun elemento'],'Chiuse concorda con il soggetto femminile plurale.');
item('Passivo',3,'In «Si vendono libri», libri è…','soggetto della costruzione passivante',['oggetto di si','un avverbio'],'Libri concorda con vendono.');
exact('Passivo',2,'Completa al presente passivo: «La nota ___ scritta da Lia».',['è'],'È forma il passivo con scritta.');
exact('Passivo',3,'Scrivi il participio di «chiudere» concordato con «le porte sono ___».',['chiuse'],'Chiuse concorda con porte.');
// Riflessivo: pratica originale distinta dal gruppo Verbi · Riflessivo.
item('Riflessivo',1,'In «Ada si lava», si indica…','Ada stessa',['Lia','un oggetto diverso'],'Ada compie e riceve l’azione.');
item('Riflessivo',2,'In «Lia si lava le mani», si indica…','a se stessa',['le mani','una persona diversa'],'Le mani è oggetto; si indica a se stessa.');
item('Riflessivo',2,'In «Ada e Lia si salutano a vicenda», si esprime…','reciprocità',['un luogo','un tempo'],'Ognuna saluta l’altra.');
item('Riflessivo',2,'Quale frase è riflessiva?','Sara si veste.',['Sara veste la bambola.','Sara osserva Lia.'],'Sara compie l’azione su se stessa.');
item('Riflessivo',2,'In «Le amiche si sono preparate», preparate concorda con…','le amiche',['sono','nessun elemento'],'Preparate concorda con il soggetto femminile plurale.');
item('Riflessivo',3,'In «Luca si lava le mani», le mani è…','oggetto diretto',['soggetto','tempo'],'Le mani riceve direttamente l’azione.');
exact('Riflessivo',2,'Completa: «Ada ___ pettina», usando il pronome riflessivo.',['si'],'Si riprende Ada.');
exact('Riflessivo',3,'Completa il participio concordato: «Le ragazze si sono ___» (vestire).',['vestite'],'Vestite concorda con il soggetto femminile plurale.');
window.ATELIER_NEW_VERBI_CONTESTO=bank;
})();
