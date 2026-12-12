(() => {
'use strict';
const bank=[];
function choice(group,prompt,solution,wrong,feedback){const n=bank.length,options=[solution,...wrong],answer=n%options.length;options.splice(answer,0,options.shift());bank.push({id:`log-contesto-${String(n+1).padStart(3,'0')}`,area:'frase',topicGroup:group,topic:group,level:2,pei:false,kind:'choice',title:'Leggi e distingui',prompt,options,answer,solution,feedback,minutes:3});}
function exact(group,prompt,answer,feedback){const n=bank.length;bank.push({id:`log-contesto-${String(n+1).padStart(3,'0')}`,area:'frase',topicGroup:group,topic:group,level:2,pei:false,kind:'exact',title:'Individua nella frase',prompt,answers:[answer],solution:answer,feedback,minutes:2});}
function tokens(group,prompt,words,answer,feedback){const n=bank.length;bank.push({id:`log-contesto-${String(n+1).padStart(3,'0')}`,area:'frase',topicGroup:group,topic:group,level:2,pei:false,kind:'tokens',title:'Seleziona il gruppo',prompt,tokens:words,answer,solution:answer.map(i=>words[i]).join(' · '),feedback,minutes:3});}
const data=[
['Soggetto e predicato',[
['In «Sul banco della docente sono rimasti due pennelli», qual è il soggetto?','due pennelli',['sul banco','della docente'],'Due pennelli concorda con sono rimasti; il soggetto segue il verbo.'],
['In «Domani porteremo il progetto alla mostra», qual è il soggetto sottinteso?','noi',['voi','loro'],'Porteremo è prima persona plurale.'],
['In «Alla classe piacciono le nuove sedie», qual è il soggetto?','le nuove sedie',['alla classe','piacciono'],'Le nuove sedie concorda con piacciono; alla classe indica a chi piacciono.'],
['In «La parete del corridoio è molto chiara», qual è il predicato nominale?','è molto chiara',['del corridoio','la parete'],'La copula è e la parte nominale chiara con molto formano il predicato nominale.'],
['In «Dopo pranzo Nora ha verificato i disegni», quale gruppo costituisce il predicato verbale?','ha verificato',['dopo pranzo','i disegni'],'Ha verificato è un tempo composto formato da ausiliare e participio.']
],['Scrivi il soggetto completo in «In aula entrano tre docenti».','tre docenti','Tre docenti è soggetto posposto.'],['Scrivi il predicato verbale in «Lea ha aperto la cartella».','ha aperto','Ha aperto comprende ausiliare e participio.'],['Seleziona il soggetto completo.',['Nel','cassetto','restano','alcune','matite','colorate.'],[3,4,5],'Alcune matite colorate è il gruppo del soggetto.']],
['Attributo e apposizione',[
['In «La nuova mensola sostiene i libri pesanti», quale attributo si riferisce all’oggetto?','pesanti',['nuova','sostiene'],'Pesanti accompagna libri, oggetto di sostiene.'],
['In «Giada, giovane progettista, presenta il bozzetto», quale parola è il nucleo dell’apposizione?','progettista',['giovane','bozzetto'],'Progettista precisa Giada; giovane accompagna progettista.'],
['In «Il mobile è robusto e occupa la stanza», «robusto» è…','parte nominale del predicato',['attributo dell’oggetto','complemento di termine'],'Robusto con è forma il predicato nominale.'],
['In «La docente osserva il campione ruvido», «ruvido» è…','attributo del complemento oggetto',['predicativo del soggetto','apposizione'],'Ruvido accompagna campione, che è oggetto di osserva.'],
['In quale frase «esperta» accompagna direttamente un nome?','Conosco una liutaia esperta.',['La liutaia è esperta.','La liutaia lavora con cura.'],'In «Conosco una liutaia esperta», esperta qualifica direttamente liutaia.']
],['Scrivi l’attributo riferito a «stoffa» in «Una stoffa morbida copre il tavolo».','morbida','Morbida accompagna stoffa.'],['Scrivi il nome in apposizione in «Lia, la sarta, prepara il modello».','sarta','Sarta precisa Lia.'],['Seleziona l’attributo dell’oggetto.',['Marta','controlla','il','disegno','definitivo','con','cura.'],[4],'Definitivo accompagna disegno, complemento oggetto.']],
['Oggetto',[
['In «Alla fine della prova Ada consegna il progetto alla docente», qual è l’oggetto?','il progetto',['alla docente','della prova'],'Il progetto completa direttamente consegna.'],
['In «La restauratrice li pulisce con un panno», «li» può riprendere…','i pennelli',['alla restauratrice','con un panno'],'Li è pronome oggetto maschile plurale.'],
['Quale frase contiene un oggetto partitivo?','Abbiamo preparato delle etichette per la mostra.',['Abbiamo parlato delle etichette per la mostra.','Il colore delle etichette è chiaro.'],'Delle etichette è oggetto e indica alcune etichette.'],
['In «Il tecnico controlla la misura con cura», quale gruppo è oggetto?','la misura',['il tecnico','con cura'],'La misura riceve direttamente l’azione di controlla.'],
['In «Le foto le appendiamo domani in aula», «le» riprende…','le foto',['domani','in aula'],'Le riprende le foto come oggetto diretto.']
],['Scrivi l’oggetto in «Alla mostra Lea presenta il suo disegno».','il suo disegno','Il suo disegno è ciò che Lea presenta.'],['Scrivi l’oggetto in «Con attenzione Sara apre la finestra».','la finestra','La finestra è oggetto di apre.'],['Seleziona il complemento oggetto completo.',['Dopo','la','prova','Noor','ripone','i','pennelli','puliti.'],[5,6,7],'I pennelli puliti è il gruppo oggetto.']],
['Termine e specificazione',[
['In «Luca racconta alla classe la storia del progetto», quale gruppo indica il destinatario?','alla classe',['del progetto','la storia'],'Alla classe è complemento di termine.'],
['Nella stessa frase «Luca racconta alla classe la storia del progetto», quale gruppo precisa il nome storia?','del progetto',['alla classe','Luca'],'Del progetto è complemento di specificazione.'],
['In «Ada le ha mostrato il modello», «le» significa…','a lei',['lei come oggetto diretto','in quel luogo'],'Le ha valore di termine: a lei.'],
['In «Il colore della fodera piace a Nora», «della fodera» è…','specificazione',['termine','oggetto'],'Della fodera precisa il nome colore.'],
['In «Il colore della fodera piace a Nora», «a Nora» è…','termine',['specificazione','soggetto'],'A Nora indica la persona a cui piace il colore.']
],['Scrivi il complemento di termine in «La docente spiega il procedimento a Lia».','a Lia','A Lia è la destinataria della spiegazione.'],['Scrivi il complemento di specificazione in «La copertina del quaderno è blu».','del quaderno','Del quaderno precisa copertina.'],['Seleziona il complemento di termine.',['Abbiamo','mostrato','il','modello','alla','docente','ieri.'],[4,5],'Alla docente indica la destinataria.']],
['Luogo e tempo',[
['In «Ieri Lia ha portato la cornice in laboratorio», «in laboratorio» indica…','destinazione',['luogo di partenza','tempo'],'Il gruppo indica dove viene portata la cornice.'],
['In «Ieri la cornice era in laboratorio», «in laboratorio» indica…','stato in luogo',['moto a luogo','durata'],'Il verbo era colloca la cornice nel luogo.'],
['In «Dalla bottega Amir passa per il cortile», quale gruppo indica il luogo attraversato?','per il cortile',['dalla bottega','Amir'],'Per il cortile indica il percorso; dalla bottega la partenza.'],
['In «La mostra è aperta dal lunedì al venerdì», i due gruppi indicano…','inizio e termine di un intervallo temporale',['due luoghi','causa e scopo'],'I giorni delimitano l’intervallo di apertura.'],
['In «La classe ha lavorato in aula per due ore», quale gruppo indica durata?','per due ore',['in aula','la classe'],'Per due ore indica quanto è durato il lavoro.']
],['Scrivi il gruppo che indica il momento in «Sabato apriremo la mostra».','Sabato','Sabato colloca l’apertura nel tempo.'],['Scrivi il gruppo che indica la partenza in «Lea esce dal laboratorio con Sara».','dal laboratorio','Dal laboratorio indica il luogo da cui esce.'],['Seleziona il gruppo che indica la durata.',['In','aula','abbiamo','atteso','per','venti','minuti.'],[4,5,6],'Per venti minuti indica quanto è durata l’attesa.']],
['Causa, fine, mezzo e modo',[
['In «Per la pioggia la classe visita il museo con calma», quale gruppo indica la causa?','per la pioggia',['con calma','il museo'],'La pioggia è la ragione indicata; con calma indica il modo.'],
['In «Per la pioggia la classe visita il museo con calma», quale gruppo indica il modo?','con calma',['per la pioggia','il museo'],'Con calma descrive come si svolge la visita.'],
['In «Con un righello Ada misura il cartone per la mostra», quale gruppo indica il mezzo?','con un righello',['per la mostra','il cartone'],'Il righello è lo strumento usato per misurare.'],
['In «Con un righello Ada misura il cartone per la mostra», quale gruppo indica il fine?','per la mostra',['con un righello','il cartone'],'Per la mostra indica lo scopo della misurazione.'],
['Quale frase usa «per» per indicare una causa?','Il treno è fermo per un guasto.',['Il treno parte per Milano.','Il treno è pronto per il viaggio.'],'Il guasto è la causa della fermata.']
],['Scrivi il mezzo in «Con una pinza Luca piega il filo».','Con una pinza','La pinza è lo strumento usato.'],['Scrivi il modo in «Lia controlla il tessuto con pazienza».','con pazienza','Con pazienza descrive come controlla.'],['Seleziona il complemento di fine.',['Prepariamo','gli','appunti','per','il','ripasso.'],[3,4,5],'Per il ripasso esprime lo scopo.']],
['Compagnia e unione',[
['In «Lina arriva con il fratello e una valigia», «con il fratello» indica…','compagnia',['unione','mezzo'],'Il fratello è la persona che accompagna Lina.'],
['In «Lina arriva con il fratello e con una valigia», «con una valigia» indica…','unione',['compagnia','causa'],'La valigia è la cosa portata insieme.'],
['Quale frase usa «con» per introdurre compagnia?','Noor passeggia con la sorella nel parco.',['Noor taglia con le forbici.','Noor esce con lo zaino.'],'La sorella è la persona che accompagna Noor.'],
['Quale frase usa «con» per introdurre unione?','Ada parte con il violino nella custodia.',['Ada parte con Luca.','Ada misura con un metro.'],'Il violino è la cosa che Ada porta con sé.'],
['In «Il gruppo lavora insieme alla docente in aula», quale gruppo indica compagnia?','insieme alla docente',['in aula','il gruppo'],'Insieme alla docente indica la persona con cui il gruppo lavora.']
],['Scrivi il gruppo di compagnia in «Sara esce con Nora dal museo».','con Nora','Con Nora indica la persona che accompagna Sara.'],['Scrivi il gruppo di unione in «Luca viaggia con uno zaino verso il mare».','con uno zaino','Lo zaino è la cosa portata con sé.'],['Seleziona il complemento di compagnia.',['Lia','torna','dal','corso','insieme','a','Marta.'],[4,5,6],'Insieme a Marta indica la persona che accompagna Lia.']],
['Materia e qualità',[
['In «La cornice di noce protegge un disegno antico», «di noce» indica…','materia',['qualità della persona','destinatario'],'Di noce indica il legno della cornice.'],
['In «Una docente di grande esperienza guida il gruppo», «di grande esperienza» indica…','qualità',['materia','termine'],'Il gruppo descrive una caratteristica della docente.'],
['Quale gruppo indica il materiale in «Ho scelto una scatola di cartone resistente»?','di cartone',['resistente','ho scelto'],'Di cartone indica la materia della scatola.'],
['In «Una ragazza dagli occhi scuri osserva la mostra», il gruppo «dagli occhi scuri» indica…','qualità',['moto da luogo','agente'],'Il gruppo descrive una caratteristica della ragazza.'],
['Quale frase contiene un complemento di materia?','Il vaso di vetro è sul ripiano.',['Il vaso di Marta è sul ripiano.','Il vaso è accanto al ripiano.'],'Di vetro indica la sostanza del vaso.']
],['Scrivi il complemento di materia in «La scatola di latta è sul tavolo».','di latta','Di latta indica il materiale.'],['Scrivi il complemento di qualità in «Una persona di talento dirige la classe».','di talento','Di talento descrive una qualità.'],['Seleziona il complemento di materia.',['Il','contenitore','di','vetro','è','vicino','al','banco.'],[2,3],'Di vetro indica la materia del contenitore.']],
['Denominazione e argomento',[
['In «La città di Mantova ospita una mostra», «di Mantova» indica…','denominazione',['specificazione di possesso','termine'],'Mantova è il nome proprio della città.'],
['In «Durante la lezione discutiamo di restauro», «di restauro» indica…','argomento',['tempo','materia'],'Di restauro indica il tema della discussione.'],
['Quale frase contiene denominazione?','Il mese di aprile porta la primavera.',['Le piogge di aprile sono frequenti.','Parliamo di aprile.'],'Aprile è il nome del mese.'],
['In «Il saggio sulla musica è nella cartella», quale gruppo indica l’argomento?','sulla musica',['nella cartella','il saggio'],'Sulla musica precisa il tema del saggio.'],
['Quale frase contiene un complemento di argomento?','Leggiamo un libro sulla liuteria.',['Appoggiamo un libro sulla mensola.','Spostiamo un libro dalla mensola.'],'Sulla liuteria indica il tema del libro.']
],['Scrivi il complemento di denominazione in «La città di Genova è vicina».','di Genova','Genova è il nome della città.'],['Scrivi il complemento di argomento in «Oggi parliamo di disegno».','di disegno','Di disegno indica il tema della conversazione.'],['Seleziona il complemento di argomento.',['In','aula','discutiamo','della','mostra.'],[3,4],'Della mostra indica il tema discusso.']],
['Limitazione e paragone',[
['In «La mensola è più lunga del banco ma meno larga della porta», «del banco» è…','secondo termine di paragone',['termine','materia'],'Del banco introduce il termine con cui si confronta la lunghezza.'],
['Nella frase «La mensola è più lunga del banco ma meno larga della porta», «della porta» indica…','secondo termine di paragone',['causa','tempo'],'Della porta introduce il confronto relativo alla larghezza.'],
['In «Quanto a precisione, il disegno di Ada è notevole», quale gruppo delimita il giudizio?','quanto a precisione',['di Ada','il disegno'],'Quanto a precisione limita l’aspetto considerato.'],
['In «Lea è abile nel ricamo e paziente con gli allievi», «nel ricamo» esprime…','limitazione',['stato in luogo','pena'],'Nel ricamo delimita l’ambito dell’abilità.'],
['Quale frase contiene un secondo termine di paragone?','Il tessuto è più leggero della tela.',['Il tessuto è fatto di lino.','Il tessuto è vicino alla tela.'],'Della tela introduce il confronto di peso.']
],['Scrivi il secondo termine di paragone in «Il mobile è più alto della sedia».','della sedia','Della sedia introduce l’elemento confrontato.'],['Scrivi il complemento di limitazione in «Nora è esperta in ceramica».','in ceramica','In ceramica delimita il campo di esperienza.'],['Seleziona il secondo termine di paragone.',['Questa','tavola','è','meno','larga','del','banco.'],[5,6],'Del banco introduce il termine del confronto.']]
];
for(const [group,choices,e1,e2,t] of data){for(const [q,a,w,f] of choices)choice(group,q,a,w,f);exact(group,...e1);exact(group,...e2);tokens(group,...t)}
// Attività originali in coda, ispirate a proposte esaminate di Gemini e NotebookLM.
choice('Soggetto e predicato','In «La scatola dei bottoni pesa poco», il verbo concorda con…','scatola',['bottoni','poco'],'Scatola è il nucleo singolare del soggetto; dei bottoni lo precisa.');
choice('Soggetto e predicato','In «Convince la commissione il prototipo dello zaino», qual è il soggetto?','il prototipo dello zaino',['la commissione','convince'],'Il prototipo è ciò che convince; la commissione riceve l’azione.');
choice('Soggetto e predicato','In «La squadra prepara i pannelli», quale forma concorda con il soggetto singolare?','prepara',['preparano','preparate'],'Squadra è un nome collettivo singolare; in questa frase il verbo concorda al singolare.');
choice('Soggetto e predicato','Quale frase concorda con il soggetto plurale «i fogli»?','I fogli sono pronti.',['I fogli è pronto.','I fogli sei pronti.'],'Sono e pronti concordano con i fogli.');
exact('Soggetto e predicato','Completa con la terza persona singolare dell’indicativo presente di pesare: «La scatola dei bottoni ___ poco».','pesa','Pesa concorda con scatola, nucleo singolare del soggetto.');
exact('Soggetto e predicato','Completa con la terza persona plurale dell’indicativo presente di arrivare: «In aula ___ i campioni».','arrivano','Arrivano concorda con i campioni, soggetto posposto plurale.');
tokens('Soggetto e predicato','Seleziona il gruppo del soggetto nella frase.',['Convince','la','commissione','il','prototipo','dello','zaino.'],[3,4,5,6],'Il prototipo dello zaino è il soggetto posposto; la commissione è oggetto.');
tokens('Soggetto e predicato','Seleziona il gruppo del soggetto nella frase.',['La','scatola','dei','bottoni','pesa','poco.'],[0,1,2,3],'La scatola dei bottoni è il gruppo del soggetto; scatola è il nucleo.');
// Attributo e apposizione: segui il legame con il nome.
choice('Attributo e apposizione','In «Ada legge un libro interessante», interessante è…','attributo di libro',['apposizione di Ada','predicato verbale'],'Interessante è un aggettivo che accompagna libro.');
choice('Attributo e apposizione','In «Il libro è interessante», interessante è…','parte nominale del predicato',['attributo di libro','apposizione di libro'],'Interessante si collega al soggetto attraverso è.');
choice('Attributo e apposizione','In «Ada, la docente, spiega», docente è…','apposizione di Ada',['attributo di Ada','predicato verbale'],'Docente è un nome che precisa Ada.');
choice('Attributo e apposizione','In «La docente Ada spiega», docente precisa…','Ada',['spiega','la'],'Docente è apposizione del nome proprio Ada.');
choice('Attributo e apposizione','In «Ada è una guida esperta», esperta è…','attributo di guida',['apposizione di Ada','predicato verbale'],'Esperta accompagna il nome guida nella parte nominale.');
choice('Attributo e apposizione','In «Considero utile il libro», utile è…','predicativo dell’oggetto',['attributo direttamente accanto a libro','apposizione di libro'],'Utile si riferisce a libro tramite considero.');
exact('Attributo e apposizione','Scrivi l’aggettivo che accompagna quaderno: «Ada apre il quaderno nuovo».','nuovo','Nuovo è attributo di quaderno.');
tokens('Attributo e apposizione','Seleziona l’apposizione di Lia, senza l’articolo.',['Lia,','la','docente,','arriva.'],[2],'Docente precisa il nome Lia.');
// Luogo e tempo: riconosci il rapporto nel contesto.
choice('Luogo e tempo','In «Ada legge in biblioteca», in biblioteca indica…','stato in luogo',['moto a luogo','tempo continuato'],'Il gruppo indica dove si svolge la lettura.');
choice('Luogo e tempo','In «Ada entra in biblioteca», in biblioteca indica…','moto a luogo',['stato in luogo','tempo determinato'],'Il gruppo indica la destinazione dell’ingresso.');
choice('Luogo e tempo','In «Ada esce dalla biblioteca», dalla biblioteca indica…','moto da luogo',['moto per luogo','tempo continuato'],'Il gruppo indica il luogo di provenienza.');
choice('Luogo e tempo','In «Ada passa per il corridoio», per il corridoio indica…','moto per luogo',['moto a luogo','tempo determinato'],'Il gruppo indica il luogo attraversato.');
choice('Luogo e tempo','In «La mostra apre alle nove», alle nove indica…','tempo determinato',['tempo continuato','moto a luogo'],'Il gruppo colloca l’apertura in un momento.');
choice('Luogo e tempo','In «La mostra dura due ore», due ore indica…','tempo continuato',['tempo determinato','stato in luogo'],'Il gruppo indica la durata.');
choice('Luogo e tempo','Quale frase usa in biblioteca per indicare una destinazione?','Lia va in biblioteca.',['Lia studia in biblioteca.','Lia resta in biblioteca.'],'Va indica uno spostamento verso la biblioteca.');
tokens('Luogo e tempo','Seleziona il gruppo che indica la durata.',['Lia','legge','in','biblioteca','per','due','ore.'],[4,5,6],'Per due ore indica la durata della lettura.');
// Termine e specificazione: confronta la relazione nella frase.
choice('Termine e specificazione','In «Lia scrive ad Ada», ad Ada indica…','complemento di termine',['moto a luogo','complemento oggetto'],'Ad Ada indica la destinataria della scrittura.');
choice('Termine e specificazione','In «Lia va a Roma», a Roma indica…','moto a luogo',['complemento di termine','complemento oggetto'],'A Roma indica la destinazione.');
choice('Termine e specificazione','In «Il quaderno di Ada è aperto», di Ada indica…','specificazione',['termine','moto a luogo'],'Di Ada precisa il nome quaderno.');
choice('Termine e specificazione','In «La scatola di legno è chiusa», di legno indica…','materia',['termine','moto a luogo'],'Di legno indica il materiale della scatola.');
choice('Termine e specificazione','In «Vedo Ada e le parlo», le significa…','a lei',['lei come oggetto di vedo','da lei'],'Le riprende Ada come destinataria di parlo.');
choice('Termine e specificazione','In «Vedo Ada e la saluto», la significa…','lei come oggetto di saluto',['a lei come destinataria','da lei'],'La riprende Ada come oggetto diretto.');
choice('Termine e specificazione','In «Alcuni dei fogli sono pronti», dei fogli indica…','l’insieme da cui è presa una parte',['la destinataria','il luogo di partenza'],'Alcuni indica una parte dell’insieme dei fogli.');
tokens('Termine e specificazione','Seleziona il gruppo che precisa il nome quaderno.',['Il','quaderno','di','Ada','è','aperto.'],[2,3],'Di Ada precisa quaderno.');
// Causa, fine, mezzo e modo: il rapporto cambia secondo il contesto.
choice('Causa, fine, mezzo e modo','In «La gara è rinviata per il temporale», per il temporale indica…','causa',['fine','mezzo'],'Il temporale è il motivo del rinvio.');
choice('Causa, fine, mezzo e modo','In «Ada prepara gli inviti per la festa», per la festa indica…','fine',['causa','mezzo'],'La festa è lo scopo della preparazione.');
choice('Causa, fine, mezzo e modo','In «Lia misura con il righello», con il righello indica…','mezzo',['modo','fine'],'Il righello è lo strumento usato.');
choice('Causa, fine, mezzo e modo','In «Lia misura con attenzione», con attenzione indica…','modo',['mezzo','causa'],'Con attenzione indica la maniera.');
choice('Causa, fine, mezzo e modo','Quale frase indica il tramite dell’invio?','Ada invia il messaggio per posta.',['Ada legge con attenzione.','Ada trema per il freddo.'],'Per posta indica il tramite.');
choice('Causa, fine, mezzo e modo','Quale frase indica il motivo di un rinvio?','La gara è rinviata per il temporale.',['Ada prepara gli inviti per la festa.','Lia misura con il righello.'],'Il temporale è la causa del rinvio.');
choice('Causa, fine, mezzo e modo','In «Ada studia per superare la prova», per superare la prova è…','una subordinata finale implicita',['un complemento senza verbo','una principale'],'Superare è un infinito e indica lo scopo.');
tokens('Causa, fine, mezzo e modo','Seleziona il gruppo che indica la maniera.',['Lia','spiega','il','progetto','con','calma.'],[4,5],'Con calma indica il modo di spiegare.');
// Oggetto: distingui il rapporto e la forma nel contesto.
choice('Oggetto','In «Ada legge il racconto», il racconto è…','complemento oggetto',['soggetto','complemento di termine'],'Il racconto riceve direttamente l’azione.');
choice('Oggetto','In «Ada legge ogni giorno», quale affermazione è corretta?','L’oggetto non è espresso.',['Ogni giorno è oggetto.','Il verbo non può mai avere un oggetto.'],'La frase non indica ciò che Ada legge.');
choice('Oggetto','In «Lia telefona ad Ada», ad Ada è…','complemento di termine',['oggetto diretto','soggetto'],'Ad Ada indica la destinataria ed è introdotto da preposizione.');
choice('Oggetto','In «Ada legge alcune lettere», alcune lettere è…','gruppo del complemento oggetto',['soggetto','complemento di luogo'],'Le lettere sono ciò che Ada legge.');
choice('Oggetto','In «Ada apre la porta e la chiude», la riprende…','la porta come oggetto',['Ada come soggetto','il luogo'],'La sostituisce la porta, oggetto di chiude.');
choice('Oggetto','In «Ho comprato della carta», della carta è…','complemento oggetto con articolo partitivo',['specificazione di ho','soggetto'],'Della indica una quantità non precisata di carta.');
choice('Oggetto','In «Il colore della carta è chiaro», della carta è…','specificazione',['oggetto di è','termine'],'Della carta precisa il nome colore.');
tokens('Oggetto','Seleziona tutto il gruppo del complemento oggetto.',['Ada','legge','un','racconto','breve.'],[2,3,4],'Un racconto breve è il gruppo oggetto; racconto è il nucleo.');
// Agente e passivo: confronta ruoli e costruzioni.
choice('Agente e passivo','In «Il libro è letto da Ada», da Ada è…','complemento d’agente',['moto da luogo','complemento oggetto'],'Ada compie l’azione nella frase passiva.');
choice('Agente e passivo','In «Il vetro è rotto dal vento», dal vento è…','causa efficiente',['complemento d’agente','moto da luogo'],'Il vento è la forza che produce l’azione.');
choice('Agente e passivo','In «Ada esce dalla biblioteca», dalla biblioteca è…','moto da luogo',['complemento d’agente','causa efficiente'],'Il gruppo indica la provenienza.');
choice('Agente e passivo','In «Il libro è letto da Ada», il libro è…','soggetto della passiva',['oggetto diretto della passiva','complemento d’agente'],'Il libro concorda con è letto e riceve l’azione.');
choice('Agente e passivo','Quale passiva corrisponde a «Ada legge il libro»?','Il libro è letto da Ada.',['Ada è letta dal libro.','Il libro legge Ada.'],'L’oggetto dell’attiva diventa soggetto della passiva.');
choice('Agente e passivo','Quale frase è passiva anche se l’agente è omesso?','Il libro è stato letto.',['Ada ha letto il libro.','Ada legge il libro.'],'È stato letto è una forma passiva.');
choice('Agente e passivo','In «Si vendono libri», libri è…','soggetto plurale',['complemento d’agente','complemento di termine'],'Libri concorda con vendono nella costruzione passiva.');
tokens('Agente e passivo','Seleziona il complemento d’agente.',['Il','libro','è','letto','da','Ada.'],[4,5],'Da Ada indica chi compie l’azione.');
// Partitivo: individua la parte scelta e il suo insieme.
choice('Complemento partitivo','In «Due dei libri sono nuovi», dei libri indica…','l’insieme da cui sono scelti due',['la parte scelta','un luogo'],'Dei libri è il gruppo di riferimento.');
choice('Complemento partitivo','In «Due dei libri sono nuovi», due indica…','la parte scelta',['l’insieme completo','un luogo'],'Due indica quanti libri sono considerati.');
choice('Complemento partitivo','In «Compro dei fogli», dei è…','articolo partitivo',['complemento partitivo da solo','preposizione di specificazione'],'Dei indica una quantità non precisata nell’oggetto.');
choice('Complemento partitivo','In «Il bordo del foglio è chiaro», del foglio è…','specificazione',['partitivo','termine'],'Del foglio precisa il nome bordo.');
choice('Complemento partitivo','In «Il più alto dei tre entra», dei tre indica…','l’insieme di riferimento del superlativo',['un secondo termine di paragone singolo','un luogo'],'Dei tre delimita il gruppo.');
choice('Complemento partitivo','In «Ada è più alta di Lia», di Lia è…','secondo termine di paragone',['insieme partitivo','complemento di termine'],'Di Lia introduce l’elemento confrontato.');
choice('Complemento partitivo','In «Ho cinque fogli e ne scelgo due», ne richiama…','l’insieme dei cinque fogli',['il luogo da cui esco','la persona a cui parlo'],'Ne significa dei cinque fogli e indica l’insieme.');
tokens('Complemento partitivo','Seleziona il complemento partitivo.',['Due','dei','libri','sono','nuovi.'],[1,2],'Dei libri indica l’insieme da cui sono scelti due.');
// Predicativi: trova il referente della qualità o del ruolo.
choice('Predicativi del soggetto e dell’oggetto','In «Ada sembra stanca», stanca è…','predicativo del soggetto',['attributo direttamente legato ad Ada','apposizione di Ada'],'Stanca si riferisce ad Ada attraverso sembra.');
choice('Predicativi del soggetto e dell’oggetto','In «Considero Ada affidabile», affidabile è…','predicativo dell’oggetto',['attributo direttamente accanto ad Ada','apposizione di Ada'],'Affidabile si riferisce all’oggetto Ada attraverso considero.');
choice('Predicativi del soggetto e dell’oggetto','In «Il foglio è bianco», bianco è…','parte nominale del predicato',['predicativo dell’oggetto','apposizione'],'È bianco è predicato nominale.');
choice('Predicativi del soggetto e dell’oggetto','In «Il foglio bianco è qui», bianco è…','attributo di foglio',['predicativo dell’oggetto','apposizione'],'Bianco accompagna direttamente foglio.');
choice('Predicativi del soggetto e dell’oggetto','In «La classe elegge Ada rappresentante», rappresentante è…','predicativo dell’oggetto',['apposizione direttamente legata ad Ada','complemento di luogo'],'Il ruolo è attribuito all’oggetto Ada attraverso elegge.');
choice('Predicativi del soggetto e dell’oggetto','In «Ada è eletta rappresentante», rappresentante è…','predicativo del soggetto',['predicativo dell’oggetto','apposizione'],'Il ruolo è attribuito al soggetto Ada attraverso il passivo.');
choice('Predicativi del soggetto e dell’oggetto','In «Ada, la rappresentante, parla», rappresentante è…','apposizione di Ada',['predicativo dell’oggetto','predicato verbale'],'Rappresentante è un nome che precisa Ada.');
tokens('Predicativi del soggetto e dell’oggetto','Seleziona il predicativo dell’oggetto.',['Considero','Ada','affidabile.'],[2],'Affidabile attribuisce una qualità all’oggetto Ada.');
// Compagnia e unione: interpreta la relazione nella frase.
choice('Compagnia e unione','In «Lia passeggia insieme ad Ada», insieme ad Ada indica…','compagnia',['mezzo','modo'],'Ada accompagna Lia.');
choice('Compagnia e unione','In «Lia arriva con uno zaino sulle spalle», con uno zaino indica…','unione',['mezzo','modo'],'Lo zaino accompagna Lia.');
choice('Compagnia e unione','In «Ada scrive con la penna», con la penna indica…','mezzo',['unione','compagnia'],'La penna è usata come strumento.');
choice('Compagnia e unione','In «Ada parla con calma», con calma indica…','modo',['compagnia','unione'],'Con calma precisa la maniera di parlare.');
choice('Compagnia e unione','In «Lia esce con la penna in tasca», con la penna indica…','unione',['mezzo per uscire','compagnia'],'La penna è presentata come oggetto portato con sé.');
choice('Compagnia e unione','In «Lia passeggia con il cane», con il cane indica…','compagnia',['unione con una cosa','modo'],'Il cane accompagna Lia.');
choice('Compagnia e unione','Quale frase presenta la penna come strumento?','Ada scrive con la penna.',['Ada esce con la penna in tasca.','Ada parla con calma.'],'La penna serve a scrivere.');
tokens('Compagnia e unione','Seleziona il gruppo che indica compagnia.',['Lia','passeggia','insieme','ad','Ada.'],[2,3,4],'Insieme ad Ada indica chi accompagna Lia.');
// Materia e qualità: osserva che cosa descrive il gruppo.
choice('Materia e qualità','In «Una scatola di cartone è pronta», di cartone indica…','materia',['qualità morale','termine'],'Di cartone indica la sostanza della scatola.');
choice('Materia e qualità','In «Una persona di grande pazienza ascolta», di grande pazienza indica…','qualità',['materia','termine'],'Il gruppo descrive una caratteristica della persona.');
choice('Materia e qualità','In «Ada parla con pazienza», con pazienza indica…','modo',['qualità direttamente riferita a un nome','materia'],'Il gruppo precisa la maniera di parlare.');
choice('Materia e qualità','In «Il colore della scatola è chiaro», della scatola è…','specificazione',['materia','modo'],'Il gruppo precisa il nome colore.');
choice('Materia e qualità','In «Una persona dagli occhi verdi sorride», dagli occhi verdi indica…','qualità',['materia','moto da luogo'],'Il gruppo descrive una caratteristica della persona.');
choice('Materia e qualità','In «Una tazza di vetro è qui», di vetro indica…','materia',['qualità morale','termine'],'Il vetro è la sostanza della tazza.');
choice('Materia e qualità','Quale frase descrive una qualità della persona?','Una persona di grande pazienza ascolta.',['Ada parla con pazienza.','Una scatola di cartone è pronta.'],'Di grande pazienza si collega al nome persona.');
tokens('Materia e qualità','Seleziona il gruppo che indica la materia.',['Una','scatola','di','cartone','è','pronta.'],[2,3],'Di cartone indica la sostanza della scatola.');
// Denominazione e argomento: cerca il rapporto tra i nomi.
choice('Denominazione e argomento','In «La città di Roma è antica», di Roma indica…','denominazione',['appartenenza a una persona','argomento di un discorso'],'Roma è il nome della città.');
choice('Denominazione e argomento','In «Il quaderno di Ada è aperto», di Ada indica…','specificazione',['denominazione del quaderno','argomento'],'Di Ada esprime una relazione con la persona.');
choice('Denominazione e argomento','In «Un articolo sulla musica è pronto», sulla musica indica…','argomento',['luogo','denominazione'],'La musica è il tema dell’articolo.');
choice('Denominazione e argomento','In «Un libro sul banco è aperto», sul banco indica…','luogo',['argomento','denominazione'],'Il gruppo indica dove si trova il libro.');
choice('Denominazione e argomento','In «Il mese di maggio è iniziato», di maggio indica…','denominazione',['autore','argomento'],'Maggio è il nome del mese.');
choice('Denominazione e argomento','Ada ha scritto una poesia. In «Leggo una poesia di Ada», di Ada indica nel contesto…','autore',['denominazione della poesia','luogo'],'Ada è presentata come autrice della poesia.');
choice('Denominazione e argomento','Quale frase indica il tema di una discussione?','Discutiamo della mostra.',['Visitiamo la città di Roma.','Il quaderno di Ada è aperto.'],'Della mostra indica ciò di cui si discute.');
tokens('Denominazione e argomento','Seleziona il gruppo che denomina la città.',['La','città','di','Roma','è','antica.'],[2,3],'Di Roma indica il nome della città.');
// Limitazione e paragone: confronta ambito e secondo termine.
choice('Limitazione e paragone','In «Ada è abile nel disegno», nel disegno indica…','limitazione',['modo dell’azione','secondo termine di paragone'],'Il gruppo delimita l’ambito dell’abilità.');
choice('Limitazione e paragone','In «Ada disegna con cura», con cura indica…','modo',['limitazione','secondo termine di paragone'],'Il gruppo descrive la maniera di disegnare.');
choice('Limitazione e paragone','In «Ada è più alta di Lia», di Lia indica…','secondo termine di paragone',['limitazione','insieme partitivo'],'Di Lia è il secondo termine del confronto.');
choice('Limitazione e paragone','In «La più alta delle tre entra», delle tre indica…','insieme partitivo',['secondo termine di paragone singolo','limitazione'],'Delle tre delimita il gruppo del superlativo relativo.');
choice('Limitazione e paragone','In «Ada è alta quanto Lia», quanto Lia indica…','paragone di uguaglianza',['limitazione','causa'],'Quanto Lia introduce il secondo termine.');
choice('Limitazione e paragone','In «Il progetto è più lungo di quanto pensassi», di quanto pensassi è…','subordinata comparativa',['complemento senza verbo','principale'],'Pensassi è un verbo finito.');
choice('Limitazione e paragone','In «Ada discute del disegno», del disegno indica…','argomento',['limitazione di una qualità','secondo termine di paragone'],'Il gruppo indica il tema della discussione.');
tokens('Limitazione e paragone','Seleziona il secondo termine di paragone.',['Ada','è','più','alta','di','Lia.'],[4,5],'Di Lia introduce il secondo termine.');
// Complementi di misura: associa la quantità alla grandezza.
choice('Complementi di misura','In «Il nastro è lungo due metri», due metri indica…','estensione',['prezzo','età'],'Due metri misura la lunghezza.');
choice('Complementi di misura','In «La scatola pesa tre chili», tre chili indica…','peso',['prezzo','durata'],'Tre chili misura il peso.');
choice('Complementi di misura','In «La scuola dista due chilometri dalla biblioteca», due chilometri indica…','distanza',['età','prezzo'],'Due chilometri misura la distanza.');
choice('Complementi di misura','In «Ada ha quindici anni», quindici anni indica…','età',['prezzo','estensione'],'Quindici anni indica l’età di Ada.');
choice('Complementi di misura','In «Il quadro è stimato cento euro», cento euro indica…','stima',['prezzo effettivo di vendita','durata'],'La somma è il valore attribuito al quadro.');
choice('Complementi di misura','In «Il quadro è venduto per ottanta euro», per ottanta euro indica…','prezzo',['stima senza vendita','età'],'La somma indica il prezzo di vendita.');
choice('Complementi di misura','In «Il progetto è più lungo del precedente di tre pagine», di tre pagine indica…','misura della differenza',['secondo termine di paragone','età'],'Il gruppo quantifica lo scarto.');
tokens('Complementi di misura','Seleziona il gruppo che indica la distanza.',['La','scuola','dista','due','chilometri','dalla','biblioteca.'],[3,4],'Due chilometri indica la distanza.');
window.ATELIER_NEW_LOGICA_CONTESTO=bank;
})();
