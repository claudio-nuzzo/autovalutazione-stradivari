(() => {
'use strict';
const f=(id,prompt,answer,feedback)=>({id,prompt,answers:[answer],solution:answer,feedback});
const sets=[
 {key:'temporali',group:'Temporali',entries:[
  {title:'Un giorno di studio',prompt:'Quando arriva in biblioteca, Sara cerca un libro. Mentre Luca prende appunti, Marta legge. Dopo aver scelto un racconto, Sara torna a casa.',fields:[
   f('f1','Scrivi la congiunzione iniziale che indica il momento dell’arrivo di Sara: ___.','quando','Quando introduce una subordinata temporale.'),
   f('f2','Scrivi la congiunzione che indica la contemporaneità fra le azioni di Luca e Marta: ___.','mentre','Mentre collega azioni contemporanee.'),
   f('f3','Scrivi l’infinito passato, senza preposizione, della subordinata che precede il ritorno di Sara: ___.','aver scelto','Aver scelto è un infinito passato.'),
   f('f4','La subordinata sul momento dell’arrivo è esplicita o implicita? Scrivi una parola: ___.','esplicita','Arriva è una forma verbale di modo finito.') ]},
  {title:'Il progetto della classe',prompt:'Prima di iniziare, gli studenti leggono le istruzioni. Quando la docente entra, chiedono spiegazioni. Mentre lavorano, prendono appunti.',fields:[
   f('f1','Scrivi l’infinito della subordinata introdotta da prima di: ___.','iniziare','Iniziare è l’infinito della temporale implicita.'),
   f('f2','Scrivi la congiunzione che introduce l’ingresso della docente: ___.','quando','Quando introduce una temporale.'),
   f('f3','Scrivi la congiunzione che collega il lavoro agli appunti: ___.','mentre','Mentre indica contemporaneità.'),
   f('f4','La subordinata prima della lettura è esplicita o implicita? Scrivi una parola: ___.','implicita','Iniziare è un infinito.') ]},
  {title:'Completa le temporali',prompt:'Completa ogni frase scegliendo tra le due parole indicate.',fields:[
   f('f1','Scegli quando o perché per indicare il momento: «___ arrivo, ti saluto».','quando','Quando introduce il momento del saluto.'),
   f('f2','Scegli mentre o affinché per indicare contemporaneità: «___ studi, prendo appunti».','mentre','Mentre indica azioni contemporanee.'),
   f('f3','Scegli dopo o senza per indicare successione: «___ aver letto, esco».','dopo','Dopo aver letto colloca l’uscita successivamente.'),
   f('f4','Trasforma «Dopo che ho letto, esco» usando dopo e l’infinito passato. Riscrivi il periodo completo: ___.','dopo aver letto esco','Dopo aver letto esprime la temporale in forma implicita.') ]},
  {title:'Analizza le temporali',prompt:'Scrivi una sola parola: esplicita oppure implicita. Considera la subordinata temporale.',fields:[
   f('f1','«Quando arrivo, ti chiamo»: come è la temporale? ___.','esplicita','Arrivo è indicativo.'),
   f('f2','«Dopo aver letto, esco»: come è la temporale? ___.','implicita','Aver letto è infinito.'),
   f('f3','«Mentre studio, prendo appunti»: come è la temporale? ___.','esplicita','Studio è indicativo.'),
   f('f4','«Prima di uscire, chiudo la porta»: come è la temporale? ___.','implicita','Uscire è infinito.') ]}
 ]},
 {key:'consecutive',group:'Consecutive',entries:[
  {title:'Una mostra affollata',prompt:'La mostra è così interessante che molti studenti la visitano. Il percorso è tanto chiaro che tutti lo seguono. Le sale sono talmente luminose che non serve accendere le luci.',fields:[
   f('f1','Scrivi la parola che intensifica interessante nella prima frase: ___.','così','Così anticipa la conseguenza introdotta da che.'),
   f('f2','Scrivi la congiunzione che introduce la conseguenza nella prima frase: ___.','che','Che introduce la subordinata consecutiva.'),
   f('f3','Scrivi la parola che intensifica chiaro nella seconda frase: ___.','tanto','Tanto prepara la conseguenza.'),
   f('f4','Scrivi la parola che intensifica luminose nell’ultima frase: ___.','talmente','Talmente prepara la conseguenza.') ]},
  {title:'Un pomeriggio intenso',prompt:'Luca studia tanto che dimentica l’ora. Sara è così attenta da trovare subito l’errore. La spiegazione è talmente semplice che tutti capiscono.',fields:[
   f('f1','Scrivi la parola che esprime l’intensità dello studio di Luca: ___.','tanto','Tanto prepara la conseguenza.'),
   f('f2','Scrivi l’infinito della conseguenza che riguarda Sara: ___.','trovare','Trovare è un infinito.'),
   f('f3','La subordinata sulla conseguenza che riguarda Sara è esplicita o implicita? Scrivi una parola: ___.','implicita','Da trovare contiene un infinito.'),
   f('f4','Scrivi la congiunzione che introduce la conseguenza nell’ultima frase: ___.','che','Che introduce la consecutiva esplicita.') ]},
  {title:'Completa le consecutive',prompt:'Completa ogni frase scegliendo la parola indicata tra le due proposte.',fields:[
   f('f1','Scegli così o quando: «È ___ stanco che si addormenta».','così','Così intensifica stanco e prepara la conseguenza.'),
   f('f2','Scegli che o mentre: «È tanto tardi ___ dobbiamo uscire».','che','Che introduce la conseguenza.'),
   f('f3','Scegli talmente o domani: «È ___ felice che sorride».','talmente','Talmente intensifica felice.'),
   f('f4','Trasforma «È così forte che solleva la scatola» usando da e l’infinito. Riscrivi il periodo completo: ___.','è così forte da sollevare la scatola','Da sollevare esprime la consecutiva in forma implicita.') ]},
  {title:'Analizza le consecutive',prompt:'Scrivi una sola parola: esplicita oppure implicita. Considera la subordinata consecutiva.',fields:[
   f('f1','«È così stanco che dorme»: come è la consecutiva? ___.','esplicita','Dorme è una forma verbale di modo finito.'),
   f('f2','«È così stanco da dormire»: come è la consecutiva? ___.','implicita','Dormire è un infinito.'),
   f('f3','«È tanto felice che ride»: come è la consecutiva? ___.','esplicita','Ride è una forma verbale di modo finito.'),
   f('f4','«È così forte da sollevare la scatola»: come è la consecutiva? ___.','implicita','Sollevare è un infinito.') ]}
 ]},
 {key:'concessive',group:'Concessive',entries:[
  {title:'Un imprevisto',prompt:'Sebbene piova, Marta esce. Anche se è stanco, Luca studia. Benché sia tardi, Sara legge ancora.',fields:[
   f('f1','Scrivi la congiunzione iniziale che introduce la pioggia: ___.','sebbene','Sebbene introduce una concessiva.'),
   f('f2','Scrivi la locuzione che introduce la stanchezza di Luca: ___.','anche se','Anche se introduce una concessiva.'),
   f('f3','Scrivi la congiunzione iniziale che introduce l’ora tarda: ___.','benché','Benché introduce una concessiva.'),
   f('f4','La subordinata sulla pioggia è esplicita o implicita? Scrivi una parola: ___.','esplicita','Piova è un congiuntivo.') ]},
  {title:'Il lavoro di gruppo',prompt:'Pur essendo stanca, Sara continua. Nonostante sia difficile, Luca affronta il problema. Anche se piove, la classe parte.',fields:[
   f('f1','Scrivi il solo gerundio del verbo essere nella subordinata sulla stanchezza di Sara: ___.','essendo','Essendo è un gerundio.'),
   f('f2','Scrivi la congiunzione che introduce la difficoltà del problema: ___.','nonostante','Nonostante introduce una concessiva.'),
   f('f3','Scrivi la locuzione che introduce la pioggia: ___.','anche se','Anche se introduce una concessiva.'),
   f('f4','La subordinata sulla stanchezza di Sara è esplicita o implicita? Scrivi una parola: ___.','implicita','Pur essendo contiene un gerundio.') ]},
  {title:'Completa le concessive',prompt:'Completa ogni frase scegliendo la parola indicata tra le due proposte.',fields:[
   f('f1','Scegli sebbene o perché: «___ piova, esco».','sebbene','Sebbene introduce un fatto che non impedisce l’uscita.'),
   f('f2','Scegli benché o quando: «___ sia tardi, leggo».','benché','Benché introduce una concessiva.'),
   f('f3','Scegli pur o dopo: «___ essendo stanco, continuo».','pur','Pur rafforza il valore concessivo del gerundio.'),
   f('f4','Trasforma «Sebbene sia stanco, continuo» usando pur e il gerundio. Riscrivi il periodo completo: ___.','pur essendo stanco continuo','Pur essendo stanco esprime la concessiva in forma implicita.') ]},
  {title:'Analizza le concessive',prompt:'Scrivi una sola parola: esplicita oppure implicita. Considera la subordinata concessiva.',fields:[
   f('f1','«Sebbene piova, esco»: come è la concessiva? ___.','esplicita','Piova è un congiuntivo.'),
   f('f2','«Pur essendo stanco, continuo»: come è la concessiva? ___.','implicita','Essendo è un gerundio.'),
   f('f3','«Benché sia tardi, leggo»: come è la concessiva? ___.','esplicita','Sia è un congiuntivo.'),
   f('f4','«Pur avendo studiato, dubito»: come è la concessiva? ___.','implicita','Avendo studiato è un gerundio.') ]}
 ]}
];
sets[0].entries[0].fields[2].answers.push('avere scelto');
sets[0].entries[2].fields[3].answers.push('dopo aver letto, esco','dopo aver letto esco.','dopo aver letto, esco.','dopo avere letto esco','dopo avere letto, esco','dopo avere letto esco.','dopo avere letto, esco.');
sets[1].entries[2].fields[3].answers.push('è così forte da sollevare la scatola.');
sets[2].entries[2].fields[3].answers.push('pur essendo stanco, continuo','pur essendo stanco continuo.','pur essendo stanco, continuo.');
for(const set of sets){const base={area:'periodo',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};window.ATELIER_REVIEW_BANK_TEMPI_LEGAMI=window.ATELIER_REVIEW_BANK_TEMPI_LEGAMI||[];window.ATELIER_REVIEW_BANK_TEMPI_LEGAMI.push(...set.entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));}
})();
