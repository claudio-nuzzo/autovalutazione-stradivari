(() => {
'use strict';
const persons=['io','tu','lui/lei','noi','voi','loro'];
const sets=[
  {
    "key": "condizionale-presente",
    "group": "Verbi · condizionale presente",
    "tense": "presente",
    "mode": "condizionale",
    "rows": [
      [
        "cantare",
        [
          "canterei",
          "canteresti",
          "canterebbe",
          "canteremmo",
          "cantereste",
          "canterebbero"
        ]
      ],
      [
        "scrivere",
        [
          "scriverei",
          "scriveresti",
          "scriverebbe",
          "scriveremmo",
          "scrivereste",
          "scriverebbero"
        ]
      ],
      [
        "dormire",
        [
          "dormirei",
          "dormiresti",
          "dormirebbe",
          "dormiremmo",
          "dormireste",
          "dormirebbero"
        ]
      ],
      [
        "lavorare",
        [
          "lavorerei",
          "lavoreresti",
          "lavorerebbe",
          "lavoreremmo",
          "lavorereste",
          "lavorerebbero"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Se potesse, Sara canterebbe. Se avesse tempo, Luca scriverebbe. Se fosse stanca, Marta dormirebbe. Se servisse, la classe lavorerebbe.",
        [
          [
            "Quale voce al modo condizionale, tempo presente, esprime l’azione di Sara?",
            "canterebbe"
          ],
          [
            "Quale voce al modo condizionale, tempo presente, esprime l’azione di Luca?",
            "scriverebbe"
          ],
          [
            "Quale voce al modo condizionale, tempo presente, esprime l’azione di Marta?",
            "dormirebbe"
          ],
          [
            "Quale voce al modo condizionale, tempo presente, esprime l’azione della classe?",
            "lavorerebbe"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Se potesse, Luca canterebbe. Se avesse tempo, Sara scriverebbe. Se fosse stanco, il gatto dormirebbe. Se servisse, Marta lavorerebbe.",
        [
          [
            "Quale voce al modo condizionale, tempo presente, esprime l’azione di Luca?",
            "canterebbe"
          ],
          [
            "Quale voce al modo condizionale, tempo presente, esprime l’azione di Sara?",
            "scriverebbe"
          ],
          [
            "Quale voce al modo condizionale, tempo presente, esprime l’azione del gatto?",
            "dormirebbe"
          ],
          [
            "Quale voce al modo condizionale, tempo presente, esprime l’azione di Marta?",
            "lavorerebbe"
          ]
        ]
      ]
    ]
  },
  {
    "key": "condizionale-passato",
    "group": "Verbi · condizionale passato",
    "tense": "passato",
    "mode": "condizionale",
    "rows": [
      [
        "cantare",
        [
          "avrei cantato",
          "avresti cantato",
          "avrebbe cantato",
          "avremmo cantato",
          "avreste cantato",
          "avrebbero cantato"
        ]
      ],
      [
        "scrivere",
        [
          "avrei scritto",
          "avresti scritto",
          "avrebbe scritto",
          "avremmo scritto",
          "avreste scritto",
          "avrebbero scritto"
        ]
      ],
      [
        "dormire",
        [
          "avrei dormito",
          "avresti dormito",
          "avrebbe dormito",
          "avremmo dormito",
          "avreste dormito",
          "avrebbero dormito"
        ]
      ],
      [
        "lavorare",
        [
          "avrei lavorato",
          "avresti lavorato",
          "avrebbe lavorato",
          "avremmo lavorato",
          "avreste lavorato",
          "avrebbero lavorato"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "Se avesse potuto, Sara avrebbe cantato. Se avesse avuto tempo, Luca avrebbe scritto. Se fosse stata stanca, Marta avrebbe dormito. Se fosse servito, la classe avrebbe lavorato.",
        [
          [
            "Quale voce al modo condizionale, tempo passato, esprime l’azione di Sara?",
            "avrebbe cantato"
          ],
          [
            "Quale voce al modo condizionale, tempo passato, esprime l’azione di Luca?",
            "avrebbe scritto"
          ],
          [
            "Quale voce al modo condizionale, tempo passato, esprime l’azione di Marta?",
            "avrebbe dormito"
          ],
          [
            "Quale voce al modo condizionale, tempo passato, esprime l’azione della classe?",
            "avrebbe lavorato"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "Se avesse potuto, Luca avrebbe cantato. Se avesse avuto tempo, Sara avrebbe scritto. Se fosse stato stanco, il gatto avrebbe dormito. Se fosse servito, Marta avrebbe lavorato.",
        [
          [
            "Quale voce al modo condizionale, tempo passato, esprime l’azione di Luca?",
            "avrebbe cantato"
          ],
          [
            "Quale voce al modo condizionale, tempo passato, esprime l’azione di Sara?",
            "avrebbe scritto"
          ],
          [
            "Quale voce al modo condizionale, tempo passato, esprime l’azione del gatto?",
            "avrebbe dormito"
          ],
          [
            "Quale voce al modo condizionale, tempo passato, esprime l’azione di Marta?",
            "avrebbe lavorato"
          ]
        ]
      ]
    ]
  },
  {
    "key": "imperativo-presente",
    "group": "Verbi · imperativo presente",
    "tense": "presente",
    "mode": "imperativo",
    "rows": [
      [
        "cantare",
        [
          "canta",
          "cantiamo",
          "cantate"
        ]
      ],
      [
        "scrivere",
        [
          "scrivi",
          "scriviamo",
          "scrivete"
        ]
      ],
      [
        "dormire",
        [
          "dormi",
          "dormiamo",
          "dormite"
        ]
      ],
      [
        "lavorare",
        [
          "lavora",
          "lavoriamo",
          "lavorate"
        ]
      ]
    ],
    "texts": [
      [
        "Un racconto",
        "La docente dice a Sara: «Canta!». Poi dice a Luca: «Scrivi!». Dice a Marta: «Dormi!». Infine dice a Giulia: «Lavora!». ",
        [
          [
            "Quale voce al modo imperativo, tempo presente, esprime l’azione di Sara?",
            "canta"
          ],
          [
            "Quale voce al modo imperativo, tempo presente, esprime l’azione di Luca?",
            "scrivi"
          ],
          [
            "Quale voce al modo imperativo, tempo presente, esprime l’azione di Marta?",
            "dormi"
          ],
          [
            "Quale voce al modo imperativo, tempo presente, esprime l’azione di Giulia?",
            "lavora"
          ]
        ]
      ],
      [
        "Un altro racconto",
        "La docente dice a Luca: «Canta!». Poi dice a Sara: «Scrivi!». Dice a Marta: «Dormi!». Infine dice a Giulia: «Lavora!». ",
        [
          [
            "Quale voce al modo imperativo, tempo presente, esprime l’azione di Luca?",
            "canta"
          ],
          [
            "Quale voce al modo imperativo, tempo presente, esprime l’azione di Sara?",
            "scrivi"
          ],
          [
            "Quale voce al modo imperativo, tempo presente, esprime l’azione di Marta?",
            "dormi"
          ],
          [
            "Quale voce al modo imperativo, tempo presente, esprime l’azione di Giulia?",
            "lavora"
          ]
        ]
      ]
    ],
    "extra": [
      [
        "leggere",
        [
          "leggi",
          "leggiamo",
          "leggete"
        ]
      ],
      [
        "partire",
        [
          "parti",
          "partiamo",
          "partite"
        ]
      ],
      [
        "guardare",
        [
          "guarda",
          "guardiamo",
          "guardate"
        ]
      ],
      [
        "aprire",
        [
          "apri",
          "apriamo",
          "aprite"
        ]
      ]
    ]
  }
];
for(const set of sets){const base={area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-multipart',kind:'multipart',minutes:4,solution:'Rivedi le risposte campo per campo.',feedback:'Rileggi ogni spiegazione e riprova i campi da correggere.'};const entries=set.texts.map(([title,prompt,rows])=>({title,prompt,fields:rows.map(([p,a],i)=>({id:'f'+(i+1),prompt:(set.mode==='imperativo'?p.replace('esprime l’azione di ','esprime l’invito rivolto a '):p)+' ___',answers:[a],solution:a,feedback:'La voce verbale è «'+a+'».'}))}));for(let block=0;block<2;block++)entries.push({title:block?'Completa le forme':'Trasforma le forme',prompt:'Scrivi la forma richiesta del modo '+set.mode+', tempo '+set.tense+'.',fields:set.rows.map(([verb,forms],i)=>{const index=(i+block)%(set.mode==='imperativo'?3:5),a=forms[index],person=set.mode==='imperativo'?['tu','noi','voi'][index]:persons[index];return {id:'f'+(i+1),prompt:`Scrivi la forma di ${verb} per ${person}: ___.`,answers:[a],solution:a,feedback:`Per ${person}, ${verb} al modo ${set.mode}, tempo ${set.tense} è «${a}».`}})});window.ATELIER_REVIEW_BANK_CONDIZIONALE=window.ATELIER_REVIEW_BANK_CONDIZIONALE||[];window.ATELIER_REVIEW_BANK_CONDIZIONALE.push(...entries.map((item,index)=>({...base,...item,id:`ver-${set.key}-multipart-${String(index+1).padStart(2,'0')}`,assessmentOrder:index+1})));window.ATELIER_VERIFICA_CONDIZIONALE=window.ATELIER_VERIFICA_CONDIZIONALE||[];for(const [verb,forms] of [...set.rows,...(set.extra||[])])forms.forEach((answer,index)=>{if(set.mode==='imperativo'&&set.extra?.some(row=>row[0]===verb)&&index===2)return;if(set.mode!=='imperativo'&&index===(set.rows.findIndex(row=>row[0]===verb)+1)%6)return;const person=set.mode==='imperativo'?['tu','noi','voi'][index]:persons[index];const options=[answer,...new Set(forms.filter(x=>x!==answer))].slice(0,4);window.ATELIER_VERIFICA_CONDIZIONALE.push({id:`ver-${set.key}-quiz-${String(window.ATELIER_VERIFICA_CONDIZIONALE.filter(x=>x.assessmentSet===set.key+'-pilota').length+1).padStart(2,'0')}`,area:'parole',topicGroup:set.group,topic:set.group,level:2,pei:false,assessmentOnly:true,assessmentSet:set.key+'-pilota',assessmentOrder:window.ATELIER_VERIFICA_CONDIZIONALE.filter(x=>x.assessmentSet===set.key+'-pilota').length+1,kind:'choice',minutes:1.5,title:'Coniuga il verbo',prompt:`Quale forma di ${verb} corrisponde a ${person} al modo ${set.mode}, tempo ${set.tense}?`,options,answer:0,solution:answer,feedback:`Per ${person}, la forma richiesta è «${answer}».`})});}
})();
