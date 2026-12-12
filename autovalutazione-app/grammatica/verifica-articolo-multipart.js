(() => {
'use strict';
const base={area:'parole',topicGroup:'Articolo',topic:'Articolo',level:2,pei:false,assessmentOnly:true,assessmentSet:'articolo-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};
const entries=[
 {title:'Una mostra da preparare',prompt:'La classe prepara una mostra. Gli studenti scelgono dei disegni e una docente controlla il materiale.',fields:[
  {id:'f1',prompt:'Scrivi l’articolo determinativo femminile singolare che accompagna «classe»: ___.',answers:['la'],solution:'la',feedback:'La accompagna un nome femminile singolare.'},
  {id:'f2',prompt:'Scrivi l’articolo determinativo maschile plurale che accompagna «studenti»: ___.',answers:['gli'],solution:'gli',feedback:'Gli accompagna studenti, maschile plurale.'},
  {id:'f3',prompt:'Scrivi l’articolo partitivo che accompagna «disegni»: ___.',answers:['dei'],solution:'dei',feedback:'Dei indica una quantità non precisata di disegni.'},
  {id:'f4',prompt:'Scrivi l’articolo indeterminativo che accompagna «docente»: ___.',answers:['una'],solution:'una',feedback:'Una accompagna docente, qui femminile singolare.'}
 ]},
 {title:'Un incontro in biblioteca',prompt:'Un’amica entra in biblioteca. L’insegnante le mostra degli scaffali; poi una ragazza apre il quaderno.',fields:[
  {id:'f1',prompt:'Scrivi l’articolo eliso che accompagna «amica»: ___.',answers:["un'","un’"],solution:'un’',feedback:'Un’ è la forma elisa di una davanti a vocale.'},
  {id:'f2',prompt:'Scrivi l’articolo determinativo eliso che accompagna «insegnante»: ___.',answers:["l'","l’"],solution:'l’',feedback:'L’ è un articolo determinativo eliso.'},
  {id:'f3',prompt:'Scrivi l’articolo partitivo che accompagna «scaffali»: ___.',answers:['degli'],solution:'degli',feedback:'Degli introduce una quantità non precisata di scaffali.'},
  {id:'f4',prompt:'Scrivi l’articolo determinativo che accompagna «quaderno»: ___.',answers:['il'],solution:'il',feedback:'Il accompagna quaderno, maschile singolare.'}
 ]},
 {title:'Trasforma le espressioni',prompt:'Per ogni espressione scrivi il plurale richiesto.',fields:[
  {id:'f1',prompt:'«lo studente» → ___.',answers:['gli studenti'],solution:'gli studenti',feedback:'Lo diventa gli; studente diventa studenti.'},
  {id:'f2',prompt:'«una ragazza» → ___ (usa il partitivo).',answers:['delle ragazze'],solution:'delle ragazze',feedback:'Delle è il partitivo femminile plurale.'},
  {id:'f3',prompt:'«un amico» → ___ (usa il partitivo).',answers:['degli amici'],solution:'degli amici',feedback:'Davanti ad amici si usa degli.'},
  {id:'f4',prompt:'«la scatola» → ___.',answers:['le scatole'],solution:'le scatole',feedback:'La diventa le; scatola diventa scatole.'}
 ]},
 {title:'Analizza nel contesto',prompt:'Nella frase «Ho comprato delle matite e un quaderno», considera gli articoli che accompagnano i due nomi.',fields:[
  {id:'f1',prompt:'Qual è il tipo di articolo in «delle matite»? Scrivi una parola: ___.',answers:['partitivo'],solution:'partitivo',feedback:'Delle indica alcune matite.'},
  {id:'f2',prompt:'Qual è il genere di «delle» nella frase? Scrivi una parola: ___.',answers:['femminile'],solution:'femminile',feedback:'Delle concorda con matite, femminile.'},
  {id:'f3',prompt:'Qual è il numero di «delle» nella frase? Scrivi una parola: ___.',answers:['plurale'],solution:'plurale',feedback:'Matite è plurale e delle concorda con il nome.'},
  {id:'f4',prompt:'Qual è il tipo di articolo in «un quaderno»? Scrivi una parola: ___.',answers:['indeterminativo'],solution:'indeterminativo',feedback:'Un introduce un nome non determinato.'}
 ]}
];
window.ATELIER_VERIFICA_ARTICOLO_MULTIPART=entries.map((item,index)=>({...base,...item,id:`ver-articolo-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1}));
})();
