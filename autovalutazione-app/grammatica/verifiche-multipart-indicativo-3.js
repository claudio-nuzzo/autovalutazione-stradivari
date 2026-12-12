(() => {
'use strict';
const persons=['io','tu','lui/lei','noi','voi','loro'];
const sets=[
  {
    "key": "indicativo-futuro-semplice",
    "group": "Verbi · indicativo futuro semplice",
    "tense": "futuro semplice",
    "mode": "indicativo",
    "rows": [
      [
        "cantare",
        [
          "canterò",
          "canterai",
          "canterà",
          "canteremo",
          "canterete",
          "canteranno"
        ]
      ],
      [
        "scrivere",
        [
          "scriverò",
          "scriverai",
          "scriverà",
          "scriveremo",
          "scriverete",
          "scriveranno"
        ]
      ],
      [
        "dormire",
        [
          "dormirò",
          "dormirai",
          "dormirà",
          "dormiremo",
          "dormirete",
          "dormiranno"
        ]
      ],
      [
        "lavorare",
        [
          "lavorerò",
          "lavorerai",
          "lavorerà",
          "lavoreremo",
          "lavorerete",
          "lavoreranno"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Domani Sara canterà. Luca scriverà. Marta dormirà. La classe lavorerà.",
        [
          [
            "Quale voce al futuro semplice esprime l’azione di Sara?",
            "canterà"
          ],
          [
            "Quale voce al futuro semplice esprime l’azione di Luca?",
            "scriverà"
          ],
          [
            "Quale voce al futuro semplice esprime l’azione di Marta?",
            "dormirà"
          ],
          [
            "Quale voce al futuro semplice esprime l’azione della classe?",
            "lavorerà"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Domani Luca canterà. Sara scriverà. Il gatto dormirà. Marta lavorerà.",
        [
          [
            "Quale voce al futuro semplice esprime l’azione di Luca?",
            "canterà"
          ],
          [
            "Quale voce al futuro semplice esprime l’azione di Sara?",
            "scriverà"
          ],
          [
            "Quale voce al futuro semplice esprime l’azione del gatto?",
            "dormirà"
          ],
          [
            "Quale voce al futuro semplice esprime l’azione di Marta?",
            "lavorerà"
          ]
        ]
      ]
    ]
  },
  {
    "key": "indicativo-futuro-anteriore",
    "group": "Verbi · indicativo futuro anteriore",
    "tense": "futuro anteriore",
    "mode": "indicativo",
    "rows": [
      [
        "cantare",
        [
          "avrò cantato",
          "avrai cantato",
          "avrà cantato",
          "avremo cantato",
          "avrete cantato",
          "avranno cantato"
        ]
      ],
      [
        "scrivere",
        [
          "avrò scritto",
          "avrai scritto",
          "avrà scritto",
          "avremo scritto",
          "avrete scritto",
          "avranno scritto"
        ]
      ],
      [
        "dormire",
        [
          "avrò dormito",
          "avrai dormito",
          "avrà dormito",
          "avremo dormito",
          "avrete dormito",
          "avranno dormito"
        ]
      ],
      [
        "lavorare",
        [
          "avrò lavorato",
          "avrai lavorato",
          "avrà lavorato",
          "avremo lavorato",
          "avrete lavorato",
          "avranno lavorato"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Quando Sara avrà cantato, la classe applaudirà. Dopo che Luca avrà scritto, uscirà. Quando Marta avrà dormito, si alzerà. Dopo che la classe avrà lavorato, riposerà.",
        [
          [
            "Quale voce al futuro anteriore esprime l’azione di Sara?",
            "avrà cantato"
          ],
          [
            "Quale voce al futuro anteriore esprime l’azione di Luca?",
            "avrà scritto"
          ],
          [
            "Quale voce al futuro anteriore esprime l’azione di Marta?",
            "avrà dormito"
          ],
          [
            "Quale voce al futuro anteriore esprime l’azione della classe?",
            "avrà lavorato"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Quando Luca avrà cantato, Sara applaudirà. Dopo che Sara avrà scritto, uscirà. Quando il gatto avrà dormito, si sveglierà. Dopo che Marta avrà lavorato, riposerà.",
        [
          [
            "Quale voce al futuro anteriore esprime l’azione di Luca?",
            "avrà cantato"
          ],
          [
            "Quale voce al futuro anteriore esprime l’azione di Sara?",
            "avrà scritto"
          ],
          [
            "Quale voce al futuro anteriore esprime l’azione del gatto?",
            "avrà dormito"
          ],
          [
            "Quale voce al futuro anteriore esprime l’azione di Marta?",
            "avrà lavorato"
          ]
        ]
      ]
    ]
  },
  {
    "key": "congiuntivo-presente",
    "group": "Verbi · congiuntivo presente",
    "tense": "presente",
    "mode": "congiuntivo",
    "rows": [
      [
        "cantare",
        [
          "canti",
          "canti",
          "canti",
          "cantiamo",
          "cantiate",
          "cantino"
        ]
      ],
      [
        "scrivere",
        [
          "scriva",
          "scriva",
          "scriva",
          "scriviamo",
          "scriviate",
          "scrivano"
        ]
      ],
      [
        "dormire",
        [
          "dorma",
          "dorma",
          "dorma",
          "dormiamo",
          "dormiate",
          "dormano"
        ]
      ],
      [
        "lavorare",
        [
          "lavori",
          "lavori",
          "lavori",
          "lavoriamo",
          "lavoriate",
          "lavorino"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Spero che Sara canti. Credo che Luca scriva. Immagino che Marta dorma. Spero che la classe lavori.",
        [
          [
            "Quale voce al congiuntivo presente esprime l’azione di Sara?",
            "canti"
          ],
          [
            "Quale voce al congiuntivo presente esprime l’azione di Luca?",
            "scriva"
          ],
          [
            "Quale voce al congiuntivo presente esprime l’azione di Marta?",
            "dorma"
          ],
          [
            "Quale voce al congiuntivo presente esprime l’azione della classe?",
            "lavori"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Spero che Luca canti. Credo che Sara scriva. Immagino che il gatto dorma. Spero che Marta lavori.",
        [
          [
            "Quale voce al congiuntivo presente esprime l’azione di Luca?",
            "canti"
          ],
          [
            "Quale voce al congiuntivo presente esprime l’azione di Sara?",
            "scriva"
          ],
          [
            "Quale voce al congiuntivo presente esprime l’azione del gatto?",
            "dorma"
          ],
          [
            "Quale voce al congiuntivo presente esprime l’azione di Marta?",
            "lavori"
          ]
        ]
      ]
    ]
  }
];
for(const set of sets){const base={area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};const entries=set.texts.map(([title,prompt,rows])=>({title,prompt,fields:rows.map(([p,a],i)=>({id:'f'+(i+1),prompt:p+' ___',answers:[a],solution:a,feedback:'La voce verbale è «'+a+'».'}))}));for(let block=0;block<2;block++)entries.push({title:block?'Completa le forme':'Trasforma le forme',prompt:'Scrivi la forma richiesta del modo '+set.mode+', tempo '+set.tense+'.',fields:set.rows.map(([verb,forms],i)=>{const index=(i+block)%5,a=forms[index];return {id:'f'+(i+1),prompt:`Scrivi la forma di ${verb} per ${persons[index]}: ___.`,answers:[a],solution:a,feedback:`Per ${persons[index]}, ${verb} al modo ${set.mode}, tempo ${set.tense} è «${a}».`}})});window.ATELIER_REVIEW_BANK_INDICATIVO_3=window.ATELIER_REVIEW_BANK_INDICATIVO_3||[];window.ATELIER_REVIEW_BANK_INDICATIVO_3.push(...entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));window.ATELIER_VERIFICA_INDICATIVO_3=window.ATELIER_VERIFICA_INDICATIVO_3||[];for(const [verb,forms] of set.rows)forms.forEach((answer,index)=>{if(index===(set.rows.findIndex(row=>row[0]===verb)+1)%6)return;const options=[answer,...new Set(forms.filter(x=>x!==answer))].slice(0,4);window.ATELIER_VERIFICA_INDICATIVO_3.push({id:`ver-${set.key}-quiz-${String(window.ATELIER_VERIFICA_INDICATIVO_3.filter(x=>x.assessmentSet===set.key+'-pilota').length+1).padStart(2,'0')}`,area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-pilota',assessmentOrder:window.ATELIER_VERIFICA_INDICATIVO_3.filter(x=>x.assessmentSet===set.key+'-pilota').length+1,kind:'choice',minutes:1.5,title:'Coniuga il verbo',prompt:`Quale forma di ${verb} corrisponde a ${persons[index]} al modo ${set.mode}, tempo ${set.tense}?`,options,answer:0,solution:answer,feedback:`Per ${persons[index]}, la forma richiesta è «${answer}».`})});}
})();
