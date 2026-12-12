(() => {
'use strict';
const persons=['io','tu','lui/lei','noi','voi','loro'];
const sets=[
  {
    "key": "congiuntivo-imperfetto",
    "group": "Verbi · congiuntivo imperfetto",
    "tense": "imperfetto",
    "mode": "congiuntivo",
    "rows": [
      [
        "cantare",
        [
          "cantassi",
          "cantassi",
          "cantasse",
          "cantassimo",
          "cantaste",
          "cantassero"
        ]
      ],
      [
        "scrivere",
        [
          "scrivessi",
          "scrivessi",
          "scrivesse",
          "scrivessimo",
          "scriveste",
          "scrivessero"
        ]
      ],
      [
        "dormire",
        [
          "dormissi",
          "dormissi",
          "dormisse",
          "dormissimo",
          "dormiste",
          "dormissero"
        ]
      ],
      [
        "lavorare",
        [
          "lavorassi",
          "lavorassi",
          "lavorasse",
          "lavorassimo",
          "lavoraste",
          "lavorassero"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Speravo che Sara cantasse. Speravo che Luca scrivesse. Speravo che Marta dormisse. Speravo che la classe lavorasse.",
        [
          [
            "Quale voce al congiuntivo imperfetto esprime l’azione di Sara?",
            "cantasse"
          ],
          [
            "Quale voce al congiuntivo imperfetto esprime l’azione di Luca?",
            "scrivesse"
          ],
          [
            "Quale voce al congiuntivo imperfetto esprime l’azione di Marta?",
            "dormisse"
          ],
          [
            "Quale voce al congiuntivo imperfetto esprime l’azione della classe?",
            "lavorasse"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Speravo che Luca cantasse. Speravo che Sara scrivesse. Speravo che il gatto dormisse. Speravo che Marta lavorasse.",
        [
          [
            "Quale voce al congiuntivo imperfetto esprime l’azione di Luca?",
            "cantasse"
          ],
          [
            "Quale voce al congiuntivo imperfetto esprime l’azione di Sara?",
            "scrivesse"
          ],
          [
            "Quale voce al congiuntivo imperfetto esprime l’azione del gatto?",
            "dormisse"
          ],
          [
            "Quale voce al congiuntivo imperfetto esprime l’azione di Marta?",
            "lavorasse"
          ]
        ]
      ]
    ]
  },
  {
    "key": "congiuntivo-passato",
    "group": "Verbi · congiuntivo passato",
    "tense": "passato",
    "mode": "congiuntivo",
    "rows": [
      [
        "cantare",
        [
          "abbia cantato",
          "abbia cantato",
          "abbia cantato",
          "abbiamo cantato",
          "abbiate cantato",
          "abbiano cantato"
        ]
      ],
      [
        "scrivere",
        [
          "abbia scritto",
          "abbia scritto",
          "abbia scritto",
          "abbiamo scritto",
          "abbiate scritto",
          "abbiano scritto"
        ]
      ],
      [
        "dormire",
        [
          "abbia dormito",
          "abbia dormito",
          "abbia dormito",
          "abbiamo dormito",
          "abbiate dormito",
          "abbiano dormito"
        ]
      ],
      [
        "lavorare",
        [
          "abbia lavorato",
          "abbia lavorato",
          "abbia lavorato",
          "abbiamo lavorato",
          "abbiate lavorato",
          "abbiano lavorato"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Credo che Sara abbia cantato. Credo che Luca abbia scritto. Credo che Marta abbia dormito. Credo che la classe abbia lavorato.",
        [
          [
            "Quale voce al congiuntivo passato esprime l’azione di Sara?",
            "abbia cantato"
          ],
          [
            "Quale voce al congiuntivo passato esprime l’azione di Luca?",
            "abbia scritto"
          ],
          [
            "Quale voce al congiuntivo passato esprime l’azione di Marta?",
            "abbia dormito"
          ],
          [
            "Quale voce al congiuntivo passato esprime l’azione della classe?",
            "abbia lavorato"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Credo che Luca abbia cantato. Credo che Sara abbia scritto. Credo che il gatto abbia dormito. Credo che Marta abbia lavorato.",
        [
          [
            "Quale voce al congiuntivo passato esprime l’azione di Luca?",
            "abbia cantato"
          ],
          [
            "Quale voce al congiuntivo passato esprime l’azione di Sara?",
            "abbia scritto"
          ],
          [
            "Quale voce al congiuntivo passato esprime l’azione del gatto?",
            "abbia dormito"
          ],
          [
            "Quale voce al congiuntivo passato esprime l’azione di Marta?",
            "abbia lavorato"
          ]
        ]
      ]
    ]
  },
  {
    "key": "congiuntivo-trapassato",
    "group": "Verbi · congiuntivo trapassato",
    "tense": "trapassato",
    "mode": "congiuntivo",
    "rows": [
      [
        "cantare",
        [
          "avessi cantato",
          "avessi cantato",
          "avesse cantato",
          "avessimo cantato",
          "aveste cantato",
          "avessero cantato"
        ]
      ],
      [
        "scrivere",
        [
          "avessi scritto",
          "avessi scritto",
          "avesse scritto",
          "avessimo scritto",
          "aveste scritto",
          "avessero scritto"
        ]
      ],
      [
        "dormire",
        [
          "avessi dormito",
          "avessi dormito",
          "avesse dormito",
          "avessimo dormito",
          "aveste dormito",
          "avessero dormito"
        ]
      ],
      [
        "lavorare",
        [
          "avessi lavorato",
          "avessi lavorato",
          "avesse lavorato",
          "avessimo lavorato",
          "aveste lavorato",
          "avessero lavorato"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Speravo che Sara avesse cantato. Speravo che Luca avesse scritto. Speravo che Marta avesse dormito. Speravo che la classe avesse lavorato.",
        [
          [
            "Quale voce al congiuntivo trapassato esprime l’azione di Sara?",
            "avesse cantato"
          ],
          [
            "Quale voce al congiuntivo trapassato esprime l’azione di Luca?",
            "avesse scritto"
          ],
          [
            "Quale voce al congiuntivo trapassato esprime l’azione di Marta?",
            "avesse dormito"
          ],
          [
            "Quale voce al congiuntivo trapassato esprime l’azione della classe?",
            "avesse lavorato"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Speravo che Luca avesse cantato. Speravo che Sara avesse scritto. Speravo che il gatto avesse dormito. Speravo che Marta avesse lavorato.",
        [
          [
            "Quale voce al congiuntivo trapassato esprime l’azione di Luca?",
            "avesse cantato"
          ],
          [
            "Quale voce al congiuntivo trapassato esprime l’azione di Sara?",
            "avesse scritto"
          ],
          [
            "Quale voce al congiuntivo trapassato esprime l’azione del gatto?",
            "avesse dormito"
          ],
          [
            "Quale voce al congiuntivo trapassato esprime l’azione di Marta?",
            "avesse lavorato"
          ]
        ]
      ]
    ]
  }
];
for(const set of sets){const base={area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};const entries=set.texts.map(([title,prompt,rows])=>({title,prompt,fields:rows.map(([p,a],i)=>({id:'f'+(i+1),prompt:p+' ___',answers:[a],solution:a,feedback:'La voce verbale è «'+a+'».'}))}));for(let block=0;block<2;block++)entries.push({title:block?'Completa le forme':'Trasforma le forme',prompt:'Scrivi la forma richiesta del modo '+set.mode+', tempo '+set.tense+'.',fields:set.rows.map(([verb,forms],i)=>{const index=(i+block)%5,a=forms[index];return {id:'f'+(i+1),prompt:`Scrivi la forma di ${verb} per ${persons[index]}: ___.`,answers:[a],solution:a,feedback:`Per ${persons[index]}, ${verb} al modo ${set.mode}, tempo ${set.tense} è «${a}».`}})});window.ATELIER_REVIEW_BANK_CONGIUNTIVO_2=window.ATELIER_REVIEW_BANK_CONGIUNTIVO_2||[];window.ATELIER_REVIEW_BANK_CONGIUNTIVO_2.push(...entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));window.ATELIER_VERIFICA_CONGIUNTIVO_2=window.ATELIER_VERIFICA_CONGIUNTIVO_2||[];for(const [verb,forms] of set.rows)forms.forEach((answer,index)=>{if(index===(set.rows.findIndex(row=>row[0]===verb)+1)%6)return;const options=[answer,...new Set(forms.filter(x=>x!==answer))].slice(0,4);window.ATELIER_VERIFICA_CONGIUNTIVO_2.push({id:`ver-${set.key}-quiz-${String(window.ATELIER_VERIFICA_CONGIUNTIVO_2.filter(x=>x.assessmentSet===set.key+'-pilota').length+1).padStart(2,'0')}`,area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-pilota',assessmentOrder:window.ATELIER_VERIFICA_CONGIUNTIVO_2.filter(x=>x.assessmentSet===set.key+'-pilota').length+1,kind:'choice',minutes:1.5,title:'Coniuga il verbo',prompt:`Quale forma di ${verb} corrisponde a ${persons[index]} al modo ${set.mode}, tempo ${set.tense}?`,options,answer:0,solution:answer,feedback:`Per ${persons[index]}, la forma richiesta è «${answer}».`})});}
})();
