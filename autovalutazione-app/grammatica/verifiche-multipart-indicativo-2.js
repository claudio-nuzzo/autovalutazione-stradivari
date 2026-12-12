(() => {
'use strict';
const persons=['io','tu','lui/lei','noi','voi','loro'];
const sets=[
  {
    "key": "indicativo-trapassato-prossimo",
    "group": "Verbi · indicativo trapassato prossimo",
    "tense": "trapassato prossimo",
    "rows": [
      [
        "cantare",
        [
          "avevo cantato",
          "avevi cantato",
          "aveva cantato",
          "avevamo cantato",
          "avevate cantato",
          "avevano cantato"
        ]
      ],
      [
        "scrivere",
        [
          "avevo scritto",
          "avevi scritto",
          "aveva scritto",
          "avevamo scritto",
          "avevate scritto",
          "avevano scritto"
        ]
      ],
      [
        "dormire",
        [
          "avevo dormito",
          "avevi dormito",
          "aveva dormito",
          "avevamo dormito",
          "avevate dormito",
          "avevano dormito"
        ]
      ],
      [
        "lavorare",
        [
          "avevo lavorato",
          "avevi lavorato",
          "aveva lavorato",
          "avevamo lavorato",
          "avevate lavorato",
          "avevano lavorato"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Sara aveva cantato. Luca aveva scritto. Marta aveva dormito. La classe aveva lavorato.",
        [
          [
            "Quale voce verbale esprime l’azione di Sara?",
            "aveva cantato"
          ],
          [
            "Quale voce verbale esprime l’azione di Luca?",
            "aveva scritto"
          ],
          [
            "Quale voce verbale esprime l’azione di Marta?",
            "aveva dormito"
          ],
          [
            "Quale voce verbale esprime l’azione della classe?",
            "aveva lavorato"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Luca aveva cantato. Sara aveva scritto. Il gatto aveva dormito. Marta aveva lavorato.",
        [
          [
            "Quale voce verbale esprime l’azione di Luca?",
            "aveva cantato"
          ],
          [
            "Quale voce verbale esprime l’azione di Sara?",
            "aveva scritto"
          ],
          [
            "Quale voce verbale esprime l’azione del gatto?",
            "aveva dormito"
          ],
          [
            "Quale voce verbale esprime l’azione di Marta?",
            "aveva lavorato"
          ]
        ]
      ]
    ]
  },
  {
    "key": "indicativo-passato-remoto",
    "group": "Verbi · indicativo passato remoto",
    "tense": "passato remoto",
    "rows": [
      [
        "cantare",
        [
          "cantai",
          "cantasti",
          "cantò",
          "cantammo",
          "cantaste",
          "cantarono"
        ]
      ],
      [
        "scrivere",
        [
          "scrissi",
          "scrivesti",
          "scrisse",
          "scrivemmo",
          "scriveste",
          "scrissero"
        ]
      ],
      [
        "dormire",
        [
          "dormii",
          "dormisti",
          "dormì",
          "dormimmo",
          "dormiste",
          "dormirono"
        ]
      ],
      [
        "lavorare",
        [
          "lavorai",
          "lavorasti",
          "lavorò",
          "lavorammo",
          "lavoraste",
          "lavorarono"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Sara cantò. Luca scrisse. Marta dormì. La classe lavorò.",
        [
          [
            "Quale voce verbale esprime l’azione di Sara?",
            "cantò"
          ],
          [
            "Quale voce verbale esprime l’azione di Luca?",
            "scrisse"
          ],
          [
            "Quale voce verbale esprime l’azione di Marta?",
            "dormì"
          ],
          [
            "Quale voce verbale esprime l’azione della classe?",
            "lavorò"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Luca cantò. Sara scrisse. Il gatto dormì. Marta lavorò.",
        [
          [
            "Quale voce verbale esprime l’azione di Luca?",
            "cantò"
          ],
          [
            "Quale voce verbale esprime l’azione di Sara?",
            "scrisse"
          ],
          [
            "Quale voce verbale esprime l’azione del gatto?",
            "dormì"
          ],
          [
            "Quale voce verbale esprime l’azione di Marta?",
            "lavorò"
          ]
        ]
      ]
    ]
  },
  {
    "key": "indicativo-trapassato-remoto",
    "group": "Verbi · indicativo trapassato remoto",
    "tense": "trapassato remoto",
    "rows": [
      [
        "cantare",
        [
          "ebbi cantato",
          "avesti cantato",
          "ebbe cantato",
          "avemmo cantato",
          "aveste cantato",
          "ebbero cantato"
        ]
      ],
      [
        "scrivere",
        [
          "ebbi scritto",
          "avesti scritto",
          "ebbe scritto",
          "avemmo scritto",
          "aveste scritto",
          "ebbero scritto"
        ]
      ],
      [
        "dormire",
        [
          "ebbi dormito",
          "avesti dormito",
          "ebbe dormito",
          "avemmo dormito",
          "aveste dormito",
          "ebbero dormito"
        ]
      ],
      [
        "lavorare",
        [
          "ebbi lavorato",
          "avesti lavorato",
          "ebbe lavorato",
          "avemmo lavorato",
          "aveste lavorato",
          "ebbero lavorato"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Dopo che Sara ebbe cantato, la classe applaudì. Quando Luca ebbe scritto, uscì. Dopo che Marta ebbe dormito, si alzò. Quando la classe ebbe lavorato, riposò.",
        [
          [
            "Quale voce verbale esprime l’azione di Sara?",
            "ebbe cantato"
          ],
          [
            "Quale voce verbale esprime l’azione di Luca?",
            "ebbe scritto"
          ],
          [
            "Quale voce verbale esprime l’azione di Marta?",
            "ebbe dormito"
          ],
          [
            "Quale voce verbale esprime l’azione della classe?",
            "ebbe lavorato"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Dopo che Luca ebbe cantato, Sara applaudì. Quando Sara ebbe scritto, uscì. Dopo che il gatto ebbe dormito, si svegliò. Quando Marta ebbe lavorato, riposò.",
        [
          [
            "Quale voce verbale esprime l’azione di Luca?",
            "ebbe cantato"
          ],
          [
            "Quale voce verbale esprime l’azione di Sara?",
            "ebbe scritto"
          ],
          [
            "Quale voce verbale esprime l’azione del gatto?",
            "ebbe dormito"
          ],
          [
            "Quale voce verbale esprime l’azione di Marta?",
            "ebbe lavorato"
          ]
        ]
      ]
    ]
  }
];
for(const set of sets){const base={area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};const entries=set.texts.map(([title,prompt,rows])=>({title,prompt,fields:rows.map(([p,a],i)=>({id:'f'+(i+1),prompt:(set.key==='indicativo-trapassato-remoto'?p.replace('Quale voce verbale','Quale voce verbale al trapassato remoto'):p)+' ___',answers:[a],solution:a,feedback:'La voce verbale è «'+a+'».'}))}));for(let block=0;block<2;block++)entries.push({title:block?'Completa le forme':'Trasforma le forme',prompt:'Scrivi la forma richiesta dell’indicativo '+set.tense+'.',fields:set.rows.map(([verb,forms],i)=>{const index=(i+block)%5,a=forms[index];return {id:'f'+(i+1),prompt:`Scrivi la forma di ${verb} per ${persons[index]}: ___.`,answers:[a],solution:a,feedback:`Per ${persons[index]}, ${verb} all’indicativo ${set.tense} è «${a}».`}})});window.ATELIER_REVIEW_BANK_INDICATIVO_2=window.ATELIER_REVIEW_BANK_INDICATIVO_2||[];window.ATELIER_REVIEW_BANK_INDICATIVO_2.push(...entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));window.ATELIER_VERIFICA_INDICATIVO_2=window.ATELIER_VERIFICA_INDICATIVO_2||[];for(const [verb,forms] of set.rows)forms.forEach((answer,index)=>{if(index===(set.rows.findIndex(row=>row[0]===verb)+1)%6)return;const options=[answer,...forms.filter(x=>x!==answer).slice(0,3)];window.ATELIER_VERIFICA_INDICATIVO_2.push({id:`ver-${set.key}-quiz-${String(window.ATELIER_VERIFICA_INDICATIVO_2.filter(x=>x.assessmentSet===set.key+'-pilota').length+1).padStart(2,'0')}`,area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-pilota',assessmentOrder:window.ATELIER_VERIFICA_INDICATIVO_2.filter(x=>x.assessmentSet===set.key+'-pilota').length+1,kind:'choice',minutes:1.5,title:'Coniuga il verbo',prompt:`Quale forma di ${verb} corrisponde a ${persons[index]} all’indicativo ${set.tense}?`,options,answer:0,solution:answer,feedback:`Per ${persons[index]}, la forma richiesta è «${answer}».`})});}
})();
