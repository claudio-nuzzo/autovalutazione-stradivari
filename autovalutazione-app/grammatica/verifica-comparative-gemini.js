(() => {
'use strict';
// Adattamento originale da bozza Gemini @didattica, 7 dicembre 2026; esempi e chiavi rielaborati e verificati.
const kinds=['comparativa di maggioranza esplicita','comparativa di minoranza esplicita','comparativa di uguaglianza esplicita','comparativa di maggioranza implicita','comparativa di minoranza implicita','complemento di paragone'];
const rows=[
 ['Sara legge più rapidamente di quanto leggesse ieri','di quanto leggesse ieri',kinds[0]],
 ['Il primo libro è più lungo del secondo','del secondo',kinds[5]],
 ['Il testo è meno difficile di quanto sembrasse','di quanto sembrasse',kinds[1]],
 ['Sara legge tanto rapidamente quanto scrive','quanto scrive',kinds[2]],
 ['Leggere è più faticoso che scrivere','che scrivere',kinds[3]],
 ['Luca studia meno spesso di quanto studiasse prima','di quanto studiasse prima',kinds[1]],
 ['Il primo percorso dura tanto quanto dura il secondo','quanto dura il secondo',kinds[2]],
 ['Sara risponde meglio di quanto rispondesse ieri','di quanto rispondesse ieri',kinds[0]],
 ['Studiare è più faticoso che riposare','che riposare',kinds[3]],
 ['Luca parla meno chiaramente di quanto parlasse prima','di quanto parlasse prima',kinds[1]],
 ['Sara risponde peggio di quanto rispondesse ieri','di quanto rispondesse ieri',kinds[0]],
 ['Il primo racconto è più lungo del secondo','del secondo',kinds[5]],
 ['Marta legge tanto lentamente quanto scrive','quanto scrive',kinds[2]],
 ['Scrivere è più impegnativo che ascoltare','che ascoltare',kinds[3]],
 ['Il gruppo partecipa meno spesso di quanto partecipasse prima','di quanto partecipasse prima',kinds[1]],
 ['Sara parla tanto chiaramente quanto legge','quanto legge',kinds[2]],
 ['Leggere è più faticoso che riposare','che riposare',kinds[3]],
 ['Il primo esercizio è meno lungo del secondo','del secondo',kinds[5]],
 ['Luca risponde meglio di quanto rispondesse prima','di quanto rispondesse prima',kinds[0]],
 ['Riposare stanca meno che studiare','che studiare',kinds[4]]
];
window.ATELIER_VERIFICA_COMPARATIVE=rows.map(([sentence,segment,answer],index)=>({id:`ver-comparative-quiz-${String(index+1).padStart(2,'0')}`,area:'periodo',topicGroup:'Comparative',topic:'Comparative',level:2,pei:false,assessmentOnly:true,assessmentSet:'comparative-pilota',assessmentOrder:index+1,kind:'choice',minutes:1.5,title:'Analizza il confronto',prompt:`Nel periodo «${sentence}», quale delle classificazioni proposte descrive «${segment}»?`,options:[answer,...kinds.filter(x=>x!==answer).slice(0,3)],answer:0,solution:answer,feedback:answer==='complemento di paragone'?'Il gruppo indicato non contiene un verbo: è un complemento di paragone.':`Il confronto richiesto è una ${answer}; considera il termine di confronto e il modo del verbo.`}));
const f=(id,prompt,answer,feedback)=>{const answers=[answer];const match=answer.match(/^comparativa di (maggioranza|minoranza|uguaglianza) (esplicita|implicita)$/);if(match)answers.push('subordinata '+answer,`comparativa ${match[2]} di ${match[1]}`,`subordinata comparativa ${match[2]} di ${match[1]}`);if(answer==='complemento di paragone')answers.push('secondo termine di paragone','secondo termine del paragone');return {id,prompt:prompt+' ___',answers,solution:answer,feedback}};
const entries=[
 {title:'Un confronto tra letture',prompt:'Sara legge più rapidamente di quanto leggesse ieri. Il primo racconto è meno lungo del secondo. Luca scrive tanto chiaramente quanto parla. Marta risponde meglio di quanto rispondesse prima.',fields:[
  f('f1','Come si analizza la subordinata relativa alla lettura di Sara?',kinds[0],'Più... di quanto introduce un confronto di maggioranza con verbo finito.'),
  f('f2','Come si analizza il gruppo finale nel confronto tra racconti?',kinds[5],'Il gruppo non contiene un verbo.'),
  f('f3','Come si analizza la subordinata che confronta scrittura e parlato?',kinds[2],'Tanto... quanto introduce uguaglianza con verbo finito.'),
  f('f4','Come si analizza la subordinata relativa alle risposte di Marta?',kinds[0],'Meglio è un comparativo di maggioranza di bene; il verbo è finito.') ]},
 {title:'Una giornata di studio',prompt:'Luca studia meno spesso di quanto studiasse prima. Scrivere è più impegnativo che ascoltare. Il primo percorso dura tanto quanto dura il secondo. Il primo esercizio è più breve del secondo.',fields:[
  f('f1','Come si analizza la subordinata relativa allo studio di Luca?',kinds[1],'Meno... di quanto introduce minoranza con verbo finito.'),
  f('f2','Come si analizza la subordinata che confronta scrivere e ascoltare?',kinds[3],'Il confronto riguarda due azioni; ascoltare è un infinito.'),
  f('f3','Come si analizza la subordinata che confronta la durata dei percorsi?',kinds[2],'Tanto... quanto introduce uguaglianza con verbo finito.'),
  f('f4','Come si analizza il gruppo finale relativo al secondo esercizio?',kinds[5],'Il gruppo non contiene un verbo.') ]},
 {title:'Completa il confronto',prompt:'Completa con il congiuntivo imperfetto alla terza persona singolare del verbo indicato; scrivi solo la voce verbale.',fields:[
  f('f1','Verbo leggere: «Sara legge più rapidamente di quanto ___ ieri».','leggesse','Leggesse è congiuntivo imperfetto di leggere.'),
  f('f2','Verbo studiare: «Luca studia meno spesso di quanto ___ prima».','studiasse','Studiasse è congiuntivo imperfetto di studiare.'),
  f('f3','Verbo parlare: «Marta parla meno chiaramente di quanto ___ prima».','parlasse','Parlasse è congiuntivo imperfetto di parlare.'),
  f('f4','Verbo rispondere: «Sara risponde meglio di quanto ___ ieri».','rispondesse','Rispondesse è congiuntivo imperfetto di rispondere.') ]},
 {title:'Esplicita o implicita?',prompt:'Per ciascun confronto scrivi esplicita oppure implicita. Considera la subordinata comparativa.',fields:[
  f('f1','«Sara legge più di quanto leggesse ieri»: come è la comparativa?','esplicita','Leggesse è un verbo di modo finito.'),
  f('f2','«Leggere è più faticoso che scrivere»: come è la comparativa?','implicita','Scrivere è un infinito.'),
  f('f3','«Luca studia meno di quanto studiasse prima»: come è la comparativa?','esplicita','Studiasse è un verbo di modo finito.'),
  f('f4','«Riposare stanca meno che studiare»: come è la comparativa?','implicita','Studiare è un infinito.') ]}
];
window.ATELIER_VERIFICA_COMPARATIVE_MULTIPART=entries.map((item,index)=>({id:`ver-comparative-multipart-${String(index+1).padStart(2,'0')}`,area:'periodo',topicGroup:'Comparative',topic:'Comparative',level:2,pei:false,assessmentOnly:true,assessmentSet:'comparative-multipart',assessmentOrder:index+1,kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.',...item}));
})();
