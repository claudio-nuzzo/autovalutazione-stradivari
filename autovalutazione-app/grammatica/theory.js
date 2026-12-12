/* Reading and practice share the same topic selector and the existing account gate. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const bridge = window.ATELIER_LEARNING_BRIDGE;
  const lessons = window.ATELIER_THEORY || [];
  const host = $('#teoria');
  if (!bridge || !host) return;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const slug = lesson => normalize(lesson.area + '-' + lesson.topic).replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
  const topicValue = lesson => lesson.area + '|' + lesson.topic;
  const titles = {parole:'Analisi grammaticale',frase:'Analisi logica',periodo:'Analisi del periodo'};
  const levels = {1:'base',2:'consolidamento',3:'avanzato'};
  const levelNames = {1:'Base',2:'Consolidamento',3:'Avanzato'};
  const steps = ['Livello','Argomento','Teoria','Ripasso','Esercizi','Verifica'];
  const stageNames = ['level','topic','theory','review','practice','assessment'];
  const bySlug = new Map(lessons.map(lesson => [slug(lesson), lesson]));
  let lastRoute = '', search = '';
  const selected = () => lessons.find(lesson => topicValue(lesson) === $('#topic').value);
  const key = () => 'atelier-learning-selection-v1:' + (window.AtelierAdapter?.session?.email || 'ospite');

  function storeSelection() {
    try { localStorage.setItem(key(), JSON.stringify({topic:$('#topic').value, level:$('#level').value})); } catch {}
  }
  function restoreSelection() {
    try {
      const saved = JSON.parse(localStorage.getItem(key()) || 'null');
      if (saved && ['1','2','3'].includes(saved.level)) $('#level').value = saved.level;
      if (saved?.topic && Array.from($('#topic').options).some(o => o.value === saved.topic)) $('#topic').value = saved.topic;
    } catch {}
  }
  function choose(lesson) {
    const value = topicValue(lesson);
    if (!Array.from($('#topic').options).some(o => o.value === value)) return false;
    $('#topic').value = value;
    storeSelection();
    return true;
  }
  function requestTopic() {
    location.hash = 'home';
    $('#learningSetup').scrollIntoView({block:'start'});
    $('#learningNotice').textContent = 'Scegli l’argomento che vuoi studiare.';
    $('#topic').focus({preventScroll:true});
  }
  function go(stage) {
    if (stage === 'level' || stage === 'topic') {
      location.hash = 'home';
      $(stage === 'level' ? '#level' : '#topic').focus();
      return;
    }
    if ($('#topic').value.endsWith('|Le mie sfide')) { bridge.practice(); return; }
    const lesson = selected();
    if (!lesson) { requestTopic(); return; }
    storeSelection();
    if (stage === 'practice') { bridge.practice(); return; }
    if (stage === 'assessment') { bridge.assessment(); return; }
    const hash = (stage === 'review' ? 'ripasso/' : 'teoria/') + slug(lesson);
    if (location.hash === '#' + hash) render(); else location.hash = hash;
    host.scrollIntoView({block:'start'});
  }

  const flow = document.createElement('nav');
  flow.id = 'learningSteps';
  flow.setAttribute('aria-label','Percorso di apprendimento');
  flow.innerHTML = '<ol>' + steps.map((label, index) => '<li><button type="button" data-learning-go="' + stageNames[index] + '"><span aria-hidden="true">' + (index + 1) + '</span>' + label + '</button></li>').join('') + '</ol>';
  $('#main').prepend(flow);
  flow.addEventListener('click', event => { const button = event.target.closest('[data-learning-go]'); if (button) go(button.dataset.learningGo); });
  // On phones the steps scroll sideways: keep the current step visible without moving the page.
  const revealStep = () => requestAnimationFrame(() => { const row = flow.firstElementChild, step = flow.querySelector('[aria-current="step"]'); if (!step || row.scrollWidth <= row.clientWidth) return; const item = step.parentElement; row.scrollLeft = Math.max(0, item.offsetLeft - row.offsetLeft - (row.clientWidth - item.offsetWidth) / 2); });
  window.addEventListener('hashchange', revealStep);
  document.addEventListener('atelier-learning-work', revealStep);
  window.addEventListener('resize', revealStep);

  // Reuse the existing settings so the chosen level/topic also select the exercises.
  const setup = document.createElement('div');
  setup.id = 'learningSetup';
  setup.innerHTML = '<h2>Da dove vuoi iniziare?</h2><p>Scegli il livello e l’argomento. Poi leggi, ripassa e prova.</p><div class="learning-selects"></div><div class="learning-begin"></div><p id="learningNotice" role="status"></p>';
  const levelLabel = $('#level').closest('label');
  const topicLabel = $('#topic').closest('label');
  levelLabel.firstChild.textContent = '1. Livello';
  topicLabel.firstChild.textContent = '2. Argomento';
  $('#topic option[value=""]').textContent = 'Scegli un argomento';
  setup.querySelector('.learning-selects').append(levelLabel, topicLabel);
  const start = $('#startSuggested');
  start.textContent = 'Leggi la teoria';
  setup.querySelector('.learning-begin').append(start);
  const libraryLink = document.createElement('a');
  libraryLink.href = '#pillole';
  libraryLink.textContent = 'Sfoglia tutta la teoria';
  setup.querySelector('.learning-begin').append(libraryLink);
  $('#home .track-current').after(setup);
  const heroActions = $('#home .hero .actions');
  const chooseLink = document.createElement('a');
  chooseLink.href = '#learningSetup';
  chooseLink.className = 'learning-start-link';
  chooseLink.textContent = 'Scegli livello e argomento';
  heroActions.prepend(chooseLink);
  $('#diagnostic').textContent = 'Orientamento facoltativo';
  $('#finalCheckButton').textContent = 'Vai alla verifica';
  const support = $('#path').closest('.settings');
  support.querySelector('label').firstChild.textContent = 'Supporti per studiare';
  for (const settings of $('#home').querySelectorAll('.settings')) if (!settings.querySelector('label')) settings.remove();

  function example(item, className = '') {
    const sentence=String(item.sentence ?? '');
    let rendered='', end=0;
    for (const mark of item.highlights || []) {
      if (!Number.isInteger(mark.start) || mark.start<end || typeof mark.text!=='string' || !mark.text || sentence.slice(mark.start,mark.start+mark.text.length)!==mark.text) return '<div class="theory-example ' + className + '"><p class="example-sentence">' + esc(sentence) + '</p><p>' + esc(item.explanation) + '</p></div>';
      rendered+=esc(sentence.slice(end,mark.start))+'<strong>'+esc(mark.text)+'</strong>';
      end=mark.start+mark.text.length;
    }
    rendered+=esc(sentence.slice(end));
    return '<div class="theory-example ' + className + '"><p class="example-sentence">' + rendered + '</p><p>' + esc(item.explanation) + '</p></div>';
  }
  function diagram(lesson) {
    return '<figure class="theory-infographic" aria-label="Infografica: ' + esc(lesson.topic) + '"><figcaption>' + esc(lesson.diagram.title) + '</figcaption><ol>' + lesson.diagram.steps.map(step => '<li><strong>' + esc(step.label) + '</strong><p>' + esc(step.detail) + '</p></li>').join('') + '</ol></figure>';
  }
  function list(items, className = '') { return '<ul class="' + className + '">' + items.map(item => '<li>' + esc(item) + '</li>').join('') + '</ul>'; }
  function table(section) {
    if (!section.table?.headers?.length) return '';
    return '<div class="theory-table"><table><caption>' + esc(section.title) + '</caption><thead><tr>' + section.table.headers.map(h => '<th scope="col">' + esc(h) + '</th>').join('') + '</tr></thead><tbody>' + section.table.rows.map(row => '<tr>' + row.map(cell => '<td>' + esc(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
  }
  function learningHeader(lesson, stage) {
    return '<a href="#pillole" class="back-to-theory">Tutti gli argomenti</a><h1 id="theoryHeading">Teoria e ripasso</h1><div class="theory-topic-heading"><h2>' + esc(lesson.topic) + '</h2><p>' + esc(titles[lesson.area]) + ' · ' + esc(levelNames[$('#level').value]) + '</p></div>' + (stage === 'review' ? '<p>Ricostruisci la regola con parole tue. Apri le risposte dopo aver provato.</p>' : '');
  }
  function renderLesson(lesson) {
    const state = bridge.state(), mode = state.path;
    const focus = lesson.levels[levels[state.level]];
    const supportText = mode === 'pei'
      ? '<aside class="theory-support"><h3>Un piccolo passo</h3><p>' + esc(lesson.pei.rule) + '</p>' + example(lesson.pei.example) + '<button type="button" data-expand-theory>Apri anche la spiegazione completa</button></aside>'
      : ['l2','dsa'].includes(mode) ? '<aside class="theory-support"><h3>La regola in parole semplici</h3><p>' + esc(lesson.simplified.lead) + '</p>' + list(lesson.simplified.steps) + example(lesson.simplified.example) + '</aside>' : '';
    const comics = {
      'parole|Suoni e sillabe': ['filo-suoni.png', 'Filo ascolta, divide una striscia di stoffa e osserva i pezzi colorati.', 'Filo divide il nastro: anche le parole si possono dividere in sillabe.'],
      'parole|Tempi verbali': ['filo-verbi.png', 'Filo progetta, cuce e mostra una giacca completata.', 'Filo progetta, cuce e mostra: i verbi raccontano le azioni.'],
      'parole|Punteggiatura': ['filo-punteggiatura.png', 'Filo mette in ordine rotoli di stoffa usando piccoli segni di punteggiatura.', 'La punteggiatura aiuta a organizzare ciò che scriviamo.'],
      'parole|Preposizioni': ['filo-preposizioni.png', 'Filo mette un puntaspilli sopra, sotto e accanto al tavolo.', 'Sul tavolo o sotto il tavolo? Le parole indicano relazioni diverse.'],
      'parole|Congiunzioni': ['filo-congiunzioni.png', 'Filo unisce con un punto due pezzi di stoffa.', 'Una congiunzione può collegare parole o proposizioni.'],
      'frase|Oggetto': ['filo-oggetto.png', 'Filo taglia un tessuto e lo mostra.', 'Filo taglia il tessuto: il tessuto è il complemento oggetto.'],
      'parole|Avverbi': ['filo-avverbi.png', 'Filo cuce con attenzione e poi velocemente.', 'Con attenzione o velocemente: possiamo precisare come si svolge un’azione.'],
      'parole|Interiezioni': ['filo-interiezioni.png', 'Filo si sorprende quando cade un puntaspilli e sorride quando lo ritrova.', 'Oh! Le interiezioni possono esprimere una reazione.'],
      'parole|Formazione delle parole': ['filo-formazione.png', 'Filo aggiunge fiori a un vaso e osserva crescere una famiglia di fiori.', 'Da una base possiamo costruire parole nuove.'],
      'frase|Materia e qualità': ['filo-qualita.png', 'Filo confronta due tessuti dello stesso colore.', 'Colore e altre caratteristiche aiutano a descrivere un oggetto.'],
      'frase|Complemento partitivo': ['filo-partitivo.png', 'Filo sceglie tre campioni da una scatola di stoffe.', 'Tre delle stoffe: una parte scelta da un insieme.'],
      'frase|Causa, fine, mezzo e modo': ['filo-mezzo.png', 'Filo trasporta un puntaspilli usando un carrellino.', 'Con il carrellino: un mezzo può aiutare a compiere un’azione.'],
      'frase|Luogo e tempo': ['filo-luogo.png', 'Filo sposta un puntaspilli sul tavolo, sotto il tavolo e accanto al tavolo.', 'Sul tavolo o sotto il tavolo: i complementi possono indicare dove si trova qualcosa.'],
      'frase|Termine e specificazione': ['filo-termine.png', 'Filo offre un rocchetto a un altro robottino.', 'Filo dà un rocchetto a un amico: a un amico indica il destinatario.'],
      'frase|Compagnia e unione': ['filo-compagnia.png', 'Filo cammina insieme a un altro robottino che porta una stoffa.', 'Filo cammina con un amico: con un amico indica la compagnia.'],
      'parole|Verbi · Uso dei tempi': ['filo-tempo.png', 'All’alba Filo progetta, di giorno cuce e di sera osserva la giacca finita.', 'Filo ha cucito la giacca e ora la osserva: i tempi collocano i fatti.'],
      'periodo|Condizionali e periodo ipotetico': ['filo-ipotetico.png', 'Filo pensa alla pioggia, prende un ombrello e cammina sotto la pioggia.', 'Se piove, Filo prende l’ombrello: una condizione può avere una conseguenza.'],
      'parole|Ausiliari': ['filo-ausiliari.png', 'Un amico aiuta Filo a trasportare un rotolo di stoffa.', 'Nei tempi composti essere e avere aiutano a formare il verbo: Filo ha cucito.'],
      'parole|Riflessivo': ['filo-riflessivo.png', 'Filo si guarda allo specchio e si spazzola la testa.', 'Filo si guarda: l’azione ritorna su chi la compie.'],
      'periodo|Coordinate': ['filo-coordinate.png', 'Filo unisce due pezzi di stoffa della stessa misura.', 'Filo taglia e cuce: due proposizioni possono essere coordinate.'],
      'periodo|Interrogative indirette': ['filo-interrogativa.png', 'Filo si domanda che cosa contiene una scatola; un amico la apre.', 'Filo chiede che cosa contiene la scatola: la domanda dipende da chiede.'],
      'periodo|Concessive': ['filo-concessiva.png', 'Filo esce con una scatola e un ombrello mentre piove.', 'Benché piova, Filo esce: la concessiva presenta un ostacolo che non impedisce il fatto.'],
      'periodo|Relative': ['filo-relative.png', 'Filo segue un filo collegato all’etichetta di una giacca.', 'Un pronome relativo può collegare una proposizione al nome che precisa.'],
      'periodo|Causali': ['filo-causali.png', 'Quando vede la pioggia, Filo chiude la finestra.', 'Filo chiude la finestra perché piove: la causale esprime il motivo.'],
      'periodo|Finali': ['filo-finali.png', 'Filo misura e taglia il tessuto per realizzare una giacca.', 'Filo misura il tessuto per realizzare una giacca: la finale esprime lo scopo.'],
      'periodo|Temporali': ['filo-temporali.png', 'Filo aspetta guardando un orologio, poi apre una scatola.', 'Quando arriva il momento, Filo apre la scatola: la temporale colloca un fatto nel tempo.'],
      'parole|Passivo': ['filo-passivo.png', 'Filo cuce un pezzo di stoffa; poi la stoffa cucita è in primo piano.', 'La stoffa è cucita da Filo: nel passivo il soggetto riceve l’azione.'],
      'parole|Articolo': ['filo-articolo.png', 'Filo osserva un rocchetto verde e altri rocchetti colorati.', 'Filo sceglie un rocchetto. Il rocchetto scelto è verde.'],
      'parole|Pronomi': ['filo-pronomi.png', 'Filo osserva un campione di stoffa e poi lo indica sul tavolo.', 'Filo osserva il campione. Poi lo indica: lo richiama il campione.'],
      'parole|Nome': ['filo-nome.png', 'Filo osserva un bottone e poi una scatola di bottoni.', 'Un bottone, molti bottoni: il nome può cambiare numero.'],
      'parole|Aggettivo': ['filo-aggettivo.png', 'Filo confronta due tessuti di colore e consistenza diversi.', 'Un tessuto liscio e un tessuto ruvido: gli aggettivi indicano qualità.'],
      'frase|Soggetto e predicato': ['filo-soggetto.png', 'Filo disegna un abito e osserva il disegno finito.', 'Filo disegna: il soggetto è Filo; disegna è il predicato.'],
      'periodo|Principale, coordinate e subordinate': ['filo-periodo.png', 'Filo collega con un filo due pezzi di stoffa.', 'Filo accosta due pezzi e li unisce: anche le proposizioni possono essere collegate.']
    };
    const fallbackComics = {
      parole: lesson.topic.startsWith('Verbi') || /verbal|Ausiliari|Transitività|Passivo|Riflessivo/.test(lesson.topic)
        ? ['filo-verbi.png', 'Filo progetta, cuce e mostra una giacca completata.', 'Filo osserva le azioni nel suo laboratorio.']
        : ['filo-formazione.png', 'Filo aggiunge fiori a un vaso e osserva crescere una famiglia di fiori.', 'Filo esplora le parole nel suo laboratorio.'],
      frase: ['filo-soggetto.png', 'Filo disegna un abito e osserva il disegno finito.', 'Filo osserva come le parole lavorano insieme nella frase.'],
      periodo: ['filo-periodo.png', 'Filo collega con un filo due pezzi di stoffa.', 'Filo collega i pezzi: nel periodo osserviamo i legami tra proposizioni.']
    };
    const comicData = comics[lesson.area + '|' + lesson.topic] || fallbackComics[lesson.area];
    const comic = comicData ? '<figure class="theory-comic"><img src="immagini/' + esc(comicData[0]) + '" alt="' + esc(comicData[1]) + '" loading="lazy"><figcaption>' + esc(comicData[2]) + '</figcaption></figure>' : '';
    const translatedSummaries = {
  "parole|Pronomi": [
    [
      "en",
      "English",
      "A pronoun can refer to a person, a thing or a situation. In «Il tuo bozzetto è pronto, il mio no», tuo accompanies bozzetto and is a possessive adjective; il mio replaces the noun and is a possessive pronoun. In «La stoffa che hai scelto», che refers to stoffa and is the object of hai scelto."
    ],
    [
      "ar",
      "العربية",
      "يمكن للضمير أن يشير إلى شخص أو شيء أو موقف. في المثال «Il tuo bozzetto è pronto, il mio no»، ترافق tuo الاسم bozzetto، أما il mio فتحلّ محل الاسم. وفي «La stoffa che hai scelto» يعود che على stoffa ويؤدي وظيفة المفعول به للفعل hai scelto."
    ],
    [
      "ko",
      "한국어",
      "대명사는 사람, 사물 또는 상황을 가리킬 수 있습니다. «Il tuo bozzetto è pronto, il mio no»에서 tuo는 명사 bozzetto를 꾸미고, il mio는 그 명사를 대신합니다. «La stoffa che hai scelto»에서 che는 stoffa를 가리키며 hai scelto의 목적어입니다."
    ]
  ],
  "frase|Soggetto e predicato": [
    [
      "en",
      "English",
      "In «La sarta taglia la stoffa», la sarta is the subject, taglia is the verbal predicate and la stoffa is the direct object. The subject can follow the verb, be implied by its form, or be absent in an impersonal construction such as «Piove»."
    ],
    [
      "ar",
      "العربية",
      "في الجملة «La sarta taglia la stoffa»، تكون la sarta هي الفاعل، وtaglia هو الفعل المسند، وla stoffa هي المفعول به. قد يأتي الفاعل بعد الفعل أو يُفهم من صيغته، وقد لا يوجد فاعل شخصي في تركيب غير شخصي مثل «Piove»."
    ],
    [
      "ko",
      "한국어",
      "«La sarta taglia la stoffa»에서 la sarta는 주어, taglia는 동사 서술어, la stoffa는 직접목적어입니다. 주어는 동사 뒤에 올 수도 있고 동사 형태에서 추론될 수도 있습니다. «Piove»와 같은 비인칭 구문에는 특정한 사람을 주어로 넣지 않습니다."
    ]
  ]
};
    Object.assign(translatedSummaries, {
  "parole|Articolo": [
    [
      "en",
      "English",
      "The article accompanies a noun and agrees with it in gender and number. Compare il tessuto, la stoffa and le stoffe. Its form also depends on the beginning of the next word."
    ],
    [
      "ar",
      "العربية",
      "ترافق أداة التعريف أو التنكير الاسم وتطابقه في الجنس والعدد. قارن بين il tessuto وla stoffa وle stoffe. وتتغير صورتها أيضًا بحسب بداية الكلمة التالية."
    ],
    [
      "ko",
      "한국어",
      "관사는 명사와 함께 쓰이며 성과 수가 일치합니다. il tessuto, la stoffa, le stoffe를 비교해 보세요. 관사 형태는 뒤따르는 단어의 첫소리에도 영향을 받습니다."
    ]
  ],
  "parole|Nome": [
    [
      "en",
      "English",
      "A noun names a person, animal, thing, idea or feeling. It can change in number: bottone, bottoni. Its gender and number help other words agree with it."
    ],
    [
      "ar",
      "العربية",
      "الاسم يدل على شخص أو حيوان أو شيء أو فكرة أو شعور. وقد يتغير عدده: bottone ثم bottoni. ويساعد جنسه وعدده على مطابقة الكلمات المرتبطة به."
    ],
    [
      "ko",
      "한국어",
      "명사는 사람, 동물, 사물, 생각이나 감정을 나타냅니다. bottone와 bottoni처럼 수에 따라 형태가 달라질 수 있으며, 관련된 다른 단어도 성과 수에 맞춥니다."
    ]
  ],
  "parole|Aggettivo": [
    [
      "en",
      "English",
      "An adjective adds information to a noun. In «la stoffa morbida», morbida describes the fabric and agrees with stoffa in gender and number."
    ],
    [
      "ar",
      "العربية",
      "تضيف الصفة معلومات عن الاسم. في «la stoffa morbida» تصف morbida القماش وتطابق الاسم stoffa في الجنس والعدد."
    ],
    [
      "ko",
      "한국어",
      "형용사는 명사에 정보를 더합니다. «la stoffa morbida»에서 morbida는 stoffa의 성질을 나타내며 성과 수가 일치합니다."
    ]
  ],
  "parole|Avverbi": [
    [
      "en",
      "English",
      "An adverb can modify a verb, adjective, another adverb or an entire sentence. In «cuce lentamente», lentamente tells us how the action is carried out."
    ],
    [
      "ar",
      "العربية",
      "يمكن للظرف أن يوضح فعلًا أو صفة أو ظرفًا آخر أو جملة كاملة. في «cuce lentamente» يبين lentamente كيفية حدوث الفعل."
    ],
    [
      "ko",
      "한국어",
      "부사는 동사, 형용사, 다른 부사 또는 문장 전체를 꾸밀 수 있습니다. «cuce lentamente»에서 lentamente는 행동이 어떻게 이루어지는지 나타냅니다."
    ]
  ],
  "parole|Preposizioni": [
    [
      "en",
      "English",
      "Prepositions connect words and express relations. In «il filo della sarta», della links filo to sarta; in «sul tavolo», sul indicates a relation of place."
    ],
    [
      "ar",
      "العربية",
      "تربط حروف الجر بين الكلمات وتعبّر عن علاقات مختلفة. في «il filo della sarta» تربط della بين الكلمتين، وفي «sul tavolo» تدل sul على علاقة مكان."
    ],
    [
      "ko",
      "한국어",
      "전치사는 단어를 연결하고 관계를 나타냅니다. «il filo della sarta»에서 della는 두 명사를 연결하고, «sul tavolo»의 sul은 장소 관계를 나타냅니다."
    ]
  ],
  "parole|Congiunzioni": [
    [
      "en",
      "English",
      "A conjunction links words or clauses. In «taglia e cuce», e joins two actions; in «resta perché piove», perché introduces a cause."
    ],
    [
      "ar",
      "العربية",
      "تربط أداة العطف أو الربط بين كلمات أو جمل. في «taglia e cuce» تربط e بين فعلين، وفي «resta perché piove» تقدم perché السبب."
    ],
    [
      "ko",
      "한국어",
      "접속사는 단어나 절을 연결합니다. «taglia e cuce»의 e는 두 동작을 연결하고, «resta perché piove»의 perché는 원인을 나타냅니다."
    ]
  ],
  "parole|Suoni e sillabe": [
    [
      "en",
      "English",
      "Letters represent sounds, but the relationship is not always one letter to one sound. Divide double consonants in «giac-co-ne»; keep s with the following consonants in «na-stro»."
    ],
    [
      "ar",
      "العربية",
      "تمثل الحروف الأصوات، لكن العلاقة ليست دائمًا حرفًا واحدًا لكل صوت. نفصل الحرفين المضعفين في «giac-co-ne»، ونبقي s مع الحروف التالية في «na-stro»."
    ],
    [
      "ko",
      "한국어",
      "글자는 소리를 나타내지만 글자와 소리가 항상 일대일로 대응하지는 않습니다. «giac-co-ne»에서는 겹자음을 나누고, «na-stro»에서는 s를 뒤의 자음들과 함께 둡니다."
    ]
  ],
  "parole|Interiezioni": [
    [
      "en",
      "English",
      "An interjection expresses a reaction or attracts attention. In «Ahi, mi sono punta!», ahi expresses pain; in «Ehi, guarda!», ehi attracts attention."
    ],
    [
      "ar",
      "العربية",
      "تعبّر أداة التعجب عن رد فعل أو تجذب الانتباه. في «Ahi, mi sono punta!» تعبّر ahi عن الألم، وفي «Ehi, guarda!» تجذب ehi الانتباه."
    ],
    [
      "ko",
      "한국어",
      "감탄사는 반응을 나타내거나 주의를 끕니다. «Ahi, mi sono punta!»의 ahi는 아픔을, «Ehi, guarda!»의 ehi는 주의를 끄는 뜻을 나타냅니다."
    ]
  ],
  "parole|Tempi verbali": [
    [
      "en",
      "English",
      "Verb tenses place an event in relation to a time of reference. Compare «cuce», «ha cucito» and «cucirà». Compound tenses use an auxiliary and a past participle."
    ],
    [
      "ar",
      "العربية",
      "تحدد أزمنة الفعل علاقة الحدث بزمن مرجعي. قارن بين «cuce» و«ha cucito» و«cucirà». يتكون الزمن المركب من فعل مساعد واسم مفعول."
    ],
    [
      "ko",
      "한국어",
      "동사 시제는 사건을 기준 시점과 관련지어 나타냅니다. «cuce», «ha cucito», «cucirà»를 비교해 보세요. 복합 시제는 조동사와 과거분사로 이루어집니다."
    ]
  ]
});
    Object.assign(translatedSummaries, {
  "frase|Oggetto": [
    [
      "en",
      "English",
      "In «Filo taglia la stoffa», la stoffa is the direct object of the transitive verb taglia."
    ],
    [
      "ar",
      "العربية",
      "في «Filo taglia la stoffa»، تمثل la stoffa المفعول به للفعل المتعدي taglia."
    ],
    [
      "ko",
      "한국어",
      "«Filo taglia la stoffa»에서 la stoffa는 타동사 taglia의 직접목적어입니다."
    ]
  ],
  "frase|Attributo e apposizione": [
    [
      "en",
      "English",
      "An attributive adjective describes a noun; an apposition is a noun that specifies another noun."
    ],
    [
      "ar",
      "العربية",
      "تصف الصفة الاسم، أما البدل الاسمي فيوضّح اسمًا آخر."
    ],
    [
      "ko",
      "한국어",
      "한정 형용사는 명사를 꾸미고, 동격 명사는 다른 명사를 구체적으로 설명합니다."
    ]
  ],
  "frase|Complemento partitivo": [
    [
      "en",
      "English",
      "In «tre delle stoffe», tre is the selected part and delle stoffe indicates the larger group."
    ],
    [
      "ar",
      "العربية",
      "في «tre delle stoffe»، تدل tre على الجزء المختار، وتدل delle stoffe على المجموعة الكاملة."
    ],
    [
      "ko",
      "한국어",
      "«tre delle stoffe»에서 tre는 선택한 부분이고 delle stoffe는 전체 집합을 나타냅니다."
    ]
  ],
  "frase|Compagnia e unione": [
    [
      "en",
      "English",
      "«Con una collega» can express company; «con una valigia» can express an accompanying thing."
    ],
    [
      "ar",
      "العربية",
      "قد يدل «con una collega» على المصاحبة مع شخص، و«con una valigia» على اصطحاب شيء."
    ],
    [
      "ko",
      "한국어",
      "«con una collega»는 사람과의 동행을, «con una valigia»는 함께 가져온 물건을 나타낼 수 있습니다."
    ]
  ],
  "frase|Materia e qualità": [
    [
      "en",
      "English",
      "«Una giacca di lana» indicates material; «una giacca di grande eleganza» expresses a quality."
    ],
    [
      "ar",
      "العربية",
      "تدل «una giacca di lana» على مادة الصنع، بينما تعبّر «una giacca di grande eleganza» عن صفة."
    ],
    [
      "ko",
      "한국어",
      "«una giacca di lana»는 재료를, «una giacca di grande eleganza»는 성질을 나타냅니다."
    ]
  ],
  "periodo|Coordinate": [
    [
      "en",
      "English",
      "Coordination links clauses at the same syntactic level: «Filo taglia e cuce»."
    ],
    [
      "ar",
      "العربية",
      "يربط العطف بين جمل في المستوى النحوي نفسه، كما في «Filo taglia e cuce»."
    ],
    [
      "ko",
      "한국어",
      "등위 연결은 같은 문장 구조 수준의 절을 이어 줍니다. 예: «Filo taglia e cuce»."
    ]
  ],
  "periodo|Causali": [
    [
      "en",
      "English",
      "A causal clause expresses a reason: «Resto perché piove»."
    ],
    [
      "ar",
      "العربية",
      "تعبّر الجملة السببية عن السبب، كما في «Resto perché piove»."
    ],
    [
      "ko",
      "한국어",
      "이유절은 원인을 나타냅니다. 예: «Resto perché piove»."
    ]
  ],
  "periodo|Finali": [
    [
      "en",
      "English",
      "A final clause expresses a purpose: «Misuro il tessuto per tagliarlo»."
    ],
    [
      "ar",
      "العربية",
      "تعبّر جملة الغاية عن الهدف، كما في «Misuro il tessuto per tagliarlo»."
    ],
    [
      "ko",
      "한국어",
      "목적절은 의도나 목적을 나타냅니다. 예: «Misuro il tessuto per tagliarlo»."
    ]
  ],
  "periodo|Temporali": [
    [
      "en",
      "English",
      "A temporal clause relates an event to a time: «Quando arriva il tessuto, iniziamo»."
    ],
    [
      "ar",
      "العربية",
      "تربط الجملة الزمنية حدثًا بزمن معين، كما في «Quando arriva il tessuto, iniziamo»."
    ],
    [
      "ko",
      "한국어",
      "시간절은 사건과 시간을 연결합니다. 예: «Quando arriva il tessuto, iniziamo»."
    ]
  ],
  "periodo|Relative": [
    [
      "en",
      "English",
      "A relative clause refers to an antecedent: in «la stoffa che hai scelto», che refers to stoffa."
    ],
    [
      "ar",
      "العربية",
      "ترتبط جملة الصلة باسم سابق؛ في «la stoffa che hai scelto» يعود che على stoffa."
    ],
    [
      "ko",
      "한국어",
      "관계절은 앞의 말을 설명합니다. «la stoffa che hai scelto»에서 che는 stoffa를 가리킵니다."
    ]
  ]
});
    Object.assign(translatedSummaries, {
  "parole|Ortografia": [
    [
      "en",
      "English",
      "Spelling rules help us write words correctly. Compare «ha» (verb avere), «a» (preposition) and «ah» (interjection)."
    ],
    [
      "ar",
      "العربية",
      "تساعد قواعد الإملاء على كتابة الكلمات بصورة صحيحة. قارن بين «ha» الفعل، و«a» حرف الجر، و«ah» أداة التعجب."
    ],
    [
      "ko",
      "한국어",
      "철자 규칙은 단어를 올바르게 쓰는 데 도움이 됩니다. 동사 «ha», 전치사 «a», 감탄사 «ah»를 비교해 보세요."
    ]
  ],
  "parole|Modi verbali": [
    [
      "en",
      "English",
      "Finite verb moods express grammatical person; infinitive, participle and gerund do not express it in the same way."
    ],
    [
      "ar",
      "العربية",
      "تُظهر صيغ الأفعال المحددة الشخص النحوي؛ أما المصدر واسم الفاعل أو المفعول وصيغة الجيرونديو فلا تعبّر عنه بالطريقة نفسها."
    ],
    [
      "ko",
      "한국어",
      "정형 동사법은 문법적 인칭을 나타냅니다. 부정사, 분사, 제룬디오는 같은 방식으로 인칭을 나타내지 않습니다."
    ]
  ],
  "parole|Formazione delle parole": [
    [
      "en",
      "English",
      "Prefixes and suffixes can form new words: tagliare → ritagliare; sarta → sartoria."
    ],
    [
      "ar",
      "العربية",
      "يمكن للسوابق واللواحق تكوين كلمات جديدة، مثل tagliare ← ritagliare وsarta ← sartoria."
    ],
    [
      "ko",
      "한국어",
      "접두사와 접미사로 새 단어를 만들 수 있습니다. 예: tagliare → ritagliare, sarta → sartoria."
    ]
  ],
  "parole|Significato e registro": [
    [
      "en",
      "English",
      "Words have different meanings and shades of meaning. Choose a register suited to the situation and audience."
    ],
    [
      "ar",
      "العربية",
      "للكلمات معانٍ وظلال دلالية مختلفة. اختر مستوى اللغة المناسب للموقف والمخاطَب."
    ],
    [
      "ko",
      "한국어",
      "단어에는 여러 의미와 뉘앙스가 있습니다. 상황과 듣는 사람에 맞는 언어 수준을 선택하세요."
    ]
  ],
  "parole|Punteggiatura": [
    [
      "en",
      "English",
      "Punctuation helps organize a written text and show relations between its parts."
    ],
    [
      "ar",
      "العربية",
      "تساعد علامات الترقيم على تنظيم النص المكتوب وإظهار العلاقات بين أجزائه."
    ],
    [
      "ko",
      "한국어",
      "문장 부호는 글을 구성하고 문장 부분 사이의 관계를 보여 줍니다."
    ]
  ],
  "frase|Soggetto, predicato e oggetto": [
    [
      "en",
      "English",
      "In «La sarta taglia la stoffa», la sarta is the subject, taglia the predicate and la stoffa the direct object."
    ],
    [
      "ar",
      "العربية",
      "في «La sarta taglia la stoffa»، تكون la sarta هي الفاعل، وtaglia المسند الفعلي، وla stoffa المفعول به."
    ],
    [
      "ko",
      "한국어",
      "«La sarta taglia la stoffa»에서 la sarta는 주어, taglia는 서술어, la stoffa는 직접목적어입니다."
    ]
  ],
  "periodo|Principale e proposizioni": [
    [
      "en",
      "English",
      "The main clause does not depend syntactically on another clause. A subordinate clause depends on a governing clause."
    ],
    [
      "ar",
      "العربية",
      "لا تعتمد الجملة الرئيسية نحويًا على جملة أخرى، بينما ترتبط الجملة التابعة بجملة حاكمة."
    ],
    [
      "ko",
      "한국어",
      "주절은 다른 절에 통사적으로 종속되지 않습니다. 종속절은 지배절에 의존합니다."
    ]
  ],
  "periodo|Subordinate e gradi": [
    [
      "en",
      "English",
      "A first-degree subordinate depends directly on the main clause; a second-degree subordinate depends on a subordinate of the first degree."
    ],
    [
      "ar",
      "العربية",
      "تعتمد الجملة التابعة من الدرجة الأولى مباشرة على الرئيسية، وتعتمد جملة الدرجة الثانية على تابعة من الدرجة الأولى."
    ],
    [
      "ko",
      "한국어",
      "1차 종속절은 주절에 직접 의존하고, 2차 종속절은 1차 종속절에 의존합니다."
    ]
  ],
  "periodo|Esplicite e implicite": [
    [
      "en",
      "English",
      "An explicit subordinate uses a finite verb; an implicit subordinate uses an infinitive, participle or gerund."
    ],
    [
      "ar",
      "العربية",
      "تستخدم الجملة التابعة الصريحة فعلًا محدد الصيغة؛ أما الضمنية فتستخدم المصدر أو اسم الفاعل أو المفعول أو الجيرونديو."
    ],
    [
      "ko",
      "한국어",
      "명시적 종속절은 정형 동사를, 암시적 종속절은 부정사·분사·제룬디오를 사용합니다."
    ]
  ],
  "periodo|Condizionali e periodo ipotetico": [
    [
      "en",
      "English",
      "In «Se arrivasse, inizieremmo», the first clause sets a condition and the second expresses its consequence."
    ],
    [
      "ar",
      "العربية",
      "في «Se arrivasse, inizieremmo» تعرض الجملة الأولى الشرط، وتعبّر الثانية عن النتيجة."
    ],
    [
      "ko",
      "한국어",
      "«Se arrivasse, inizieremmo»에서 첫 절은 조건을, 두 번째 절은 그 결과를 나타냅니다."
    ]
  ]
});
    Object.assign(translatedSummaries, {
  "parole|Ausiliari": [
    [
      "en",
      "English",
      "Essere and avere help form compound tenses: «è arrivata», «ha cucito»."
    ],
    [
      "ar",
      "العربية",
      "يُستخدم الفعلان essere وavere لتكوين الأزمنة المركبة، مثل «è arrivata» و«ha cucito»."
    ],
    [
      "ko",
      "한국어",
      "essere와 avere는 «è arrivata», «ha cucito»처럼 복합 시제를 만드는 데 쓰입니다."
    ]
  ],
  "parole|Transitività": [
    [
      "en",
      "English",
      "A transitive verb can take a direct object: «taglia la stoffa»."
    ],
    [
      "ar",
      "العربية",
      "يمكن للفعل المتعدي أن يأخذ مفعولًا به مباشرًا، كما في «taglia la stoffa»."
    ],
    [
      "ko",
      "한국어",
      "타동사는 직접목적어를 취할 수 있습니다. 예: «taglia la stoffa»."
    ]
  ],
  "parole|Passivo": [
    [
      "en",
      "English",
      "In «la stoffa è tagliata dalla sarta», the fabric is the subject and receives the action."
    ],
    [
      "ar",
      "العربية",
      "في «la stoffa è tagliata dalla sarta»، يكون القماش فاعلًا نحويًا ويتلقى الفعل."
    ],
    [
      "ko",
      "한국어",
      "«la stoffa è tagliata dalla sarta»에서 천은 문법적 주어이며 동작을 받습니다."
    ]
  ],
  "parole|Riflessivo": [
    [
      "en",
      "English",
      "In «Luca si lava», the action returns to the subject."
    ],
    [
      "ar",
      "العربية",
      "في «Luca si lava» يعود أثر الفعل إلى الفاعل نفسه."
    ],
    [
      "ko",
      "한국어",
      "«Luca si lava»에서 동작은 주어 자신에게 돌아갑니다."
    ]
  ],
  "frase|Termine e specificazione": [
    [
      "en",
      "English",
      "In «do il filo a Lea», a Lea indicates the recipient. In «il filo di Lea», di Lea specifies the noun."
    ],
    [
      "ar",
      "العربية",
      "في «do il filo a Lea» تدل a Lea على المتلقي. وفي «il filo di Lea» يحدد di Lea الاسم."
    ],
    [
      "ko",
      "한국어",
      "«do il filo a Lea»에서 a Lea는 받는 사람을, «il filo di Lea»에서 di Lea는 명사를 구체화합니다."
    ]
  ],
  "frase|Luogo e tempo": [
    [
      "en",
      "English",
      "Place and time complements locate an event in space or time."
    ],
    [
      "ar",
      "العربية",
      "تحدد متممات المكان والزمان موقع الحدث أو وقته."
    ],
    [
      "ko",
      "한국어",
      "장소 보어와 시간 보어는 사건이 일어나는 곳이나 시간을 나타냅니다."
    ]
  ],
  "frase|Causa, fine, mezzo e modo": [
    [
      "en",
      "English",
      "These complements can express a reason, purpose, means or manner."
    ],
    [
      "ar",
      "العربية",
      "قد تعبّر هذه المتممات عن سبب أو غاية أو وسيلة أو كيفية."
    ],
    [
      "ko",
      "한국어",
      "이 보어들은 원인, 목적, 수단 또는 방식을 나타낼 수 있습니다."
    ]
  ],
  "frase|Agente e passivo": [
    [
      "en",
      "English",
      "In a passive sentence, the agent can indicate who performs the action: «è cucito dalla sarta»."
    ],
    [
      "ar",
      "العربية",
      "في المبني للمجهول قد يبين متمم الفاعل من قام بالفعل، كما في «è cucito dalla sarta»."
    ],
    [
      "ko",
      "한국어",
      "수동문에서 행위자 보어는 동작을 수행한 사람을 나타낼 수 있습니다. 예: «è cucito dalla sarta»."
    ]
  ],
  "frase|Altri complementi": [
    [
      "en",
      "English",
      "A complement’s role depends on its meaning and its relation to the rest of the sentence."
    ],
    [
      "ar",
      "العربية",
      "تتحدد وظيفة المتمم بمعناه وعلاقته ببقية الجملة."
    ],
    [
      "ko",
      "한국어",
      "보어의 역할은 그 의미와 문장 나머지 부분과의 관계에 따라 결정됩니다."
    ]
  ],
  "periodo|Principale, coordinate e subordinate": [
    [
      "en",
      "English",
      "Clauses may stand at the same level or depend on another clause."
    ],
    [
      "ar",
      "العربية",
      "قد تكون الجمل في المستوى نفسه أو تعتمد إحداها على أخرى."
    ],
    [
      "ko",
      "한국어",
      "절들은 같은 수준으로 연결되거나 다른 절에 종속될 수 있습니다."
    ]
  ],
  "periodo|Completive": [
    [
      "en",
      "English",
      "A content clause completes the meaning of another element: «spero che arrivi»."
    ],
    [
      "ar",
      "العربية",
      "تُكمل الجملة المتممة معنى عنصر آخر، كما في «spero che arrivi»."
    ],
    [
      "ko",
      "한국어",
      "내용절은 다른 요소의 뜻을 완성합니다. 예: «spero che arrivi»."
    ]
  ],
  "periodo|Interrogative indirette": [
    [
      "en",
      "English",
      "An indirect question reports a question within another sentence: «Chiedo se viene»."
    ],
    [
      "ar",
      "العربية",
      "تنقل جملة الاستفهام غير المباشر سؤالًا داخل جملة أخرى، مثل «Chiedo se viene»."
    ],
    [
      "ko",
      "한국어",
      "간접의문절은 다른 문장 안에서 질문을 전달합니다. 예: «Chiedo se viene»."
    ]
  ],
  "periodo|Dichiarative": [
    [
      "en",
      "English",
      "A declarative subordinate explains the content of a noun or expression: «la notizia che Lea partirà»."
    ],
    [
      "ar",
      "العربية",
      "توضح الجملة التفسيرية مضمون اسم أو تعبير، مثل «la notizia che Lea partirà»."
    ],
    [
      "ko",
      "한국어",
      "설명 종속절은 명사나 표현의 내용을 밝혀 줍니다. 예: «la notizia che Lea partirà»."
    ]
  ],
  "periodo|Consecutive": [
    [
      "en",
      "English",
      "A consecutive clause expresses a result: «È così stanco che si addormenta»."
    ],
    [
      "ar",
      "العربية",
      "تعبّر جملة النتيجة عن أثر أو نتيجة، كما في «È così stanco che si addormenta»."
    ],
    [
      "ko",
      "한국어",
      "결과절은 결과를 나타냅니다. 예: «È così stanco che si addormenta»."
    ]
  ],
  "periodo|Concessive": [
    [
      "en",
      "English",
      "A concessive clause states an obstacle that does not prevent the main event."
    ],
    [
      "ar",
      "العربية",
      "تذكر الجملة الاستدراكية عائقًا لا يمنع وقوع الحدث الرئيسي."
    ],
    [
      "ko",
      "한국어",
      "양보절은 주된 사건을 막지 못하는 장애나 상황을 나타냅니다."
    ]
  ],
  "periodo|Comparative": [
    [
      "en",
      "English",
      "A comparative clause establishes a comparison between actions or qualities."
    ],
    [
      "ar",
      "العربية",
      "تعقد جملة المقارنة مقارنة بين أفعال أو صفات."
    ],
    [
      "ko",
      "한국어",
      "비교절은 동작이나 성질을 서로 비교합니다."
    ]
  ],
  "periodo|Modali": [
    [
      "en",
      "English",
      "A modal subordinate can describe how an action is carried out."
    ],
    [
      "ar",
      "العربية",
      "يمكن لجملة الكيفية أن تصف طريقة حدوث الفعل."
    ],
    [
      "ko",
      "한국어",
      "양태 종속절은 동작이 이루어지는 방식을 설명할 수 있습니다."
    ]
  ],
  "periodo|Strumentali": [
    [
      "en",
      "English",
      "An instrumental subordinate expresses a procedure used to achieve a result."
    ],
    [
      "ar",
      "العربية",
      "تعبّر الجملة الأداتية عن إجراء يُستخدم للوصول إلى نتيجة."
    ],
    [
      "ko",
      "한국어",
      "수단 종속절은 결과를 얻기 위해 사용하는 방법을 나타냅니다."
    ]
  ],
  "periodo|Limitative": [
    [
      "en",
      "English",
      "A limiting subordinate specifies the scope of a statement: «per quanto ne so»."
    ],
    [
      "ar",
      "العربية",
      "تحدد الجملة التقييدية نطاق القول، كما في «per quanto ne so»."
    ],
    [
      "ko",
      "한국어",
      "한정 종속절은 진술이 적용되는 범위를 나타냅니다. 예: «per quanto ne so»."
    ]
  ],
  "periodo|Eccettuative": [
    [
      "en",
      "English",
      "An exceptive clause presents an exception: «a meno che non piova»."
    ],
    [
      "ar",
      "العربية",
      "تعرض جملة الاستثناء حالة مستثناة، كما في «a meno che non piova»."
    ],
    [
      "ko",
      "한국어",
      "예외 종속절은 예외가 되는 경우를 나타냅니다. 예: «a meno che non piova»."
    ]
  ],
  "periodo|Esclusive": [
    [
      "en",
      "English",
      "An exclusive clause presents an action that does not accompany another: «uscì senza salutare»."
    ],
    [
      "ar",
      "العربية",
      "تبيّن الجملة الاستبعادية فعلًا لم يصاحب فعلًا آخر، كما في «uscì senza salutare»."
    ],
    [
      "ko",
      "한국어",
      "배제 종속절은 다른 동작에 동반되지 않은 행동을 나타냅니다. 예: «uscì senza salutare»."
    ]
  ],
  "periodo|Discorso diretto e indiretto": [
    [
      "en",
      "English",
      "Direct speech quotes words; indirect speech reports their content in another sentence."
    ],
    [
      "ar",
      "العربية",
      "ينقل الكلام المباشر الكلمات بصيغة اقتباس، وينقل الكلام غير المباشر مضمونها داخل جملة أخرى."
    ],
    [
      "ko",
      "한국어",
      "직접화법은 말을 인용하고, 간접화법은 그 내용을 다른 문장 속에서 전달합니다."
    ]
  ],
  "frase|Denominazione e argomento": [
    [
      "en",
      "English",
      "«La città di Cremona» names the city; «un libro sulla moda» identifies its topic."
    ],
    [
      "ar",
      "العربية",
      "في «la città di Cremona» يرد اسم المدينة، وفي «un libro sulla moda» يُذكر موضوع الكتاب."
    ],
    [
      "ko",
      "한국어",
      "«la città di Cremona»는 도시의 이름을, «un libro sulla moda»는 책의 주제를 나타냅니다."
    ]
  ],
  "frase|Limitazione e paragone": [
    [
      "en",
      "English",
      "A limitation specifies an area; a comparison identifies a second term of comparison."
    ],
    [
      "ar",
      "العربية",
      "يحدد متمم التقييد مجال الحكم، بينما يحدد متمم المقارنة الطرف الآخر في المقارنة."
    ],
    [
      "ko",
      "한국어",
      "한정 보어는 판단의 범위를, 비교 보어는 비교의 두 번째 대상을 나타냅니다."
    ]
  ],
  "frase|Complementi di misura": [
    [
      "en",
      "English",
      "Measure complements can express dimensions, distance, age, price or related quantities."
    ],
    [
      "ar",
      "العربية",
      "قد تعبّر متممات القياس عن الأبعاد أو المسافة أو العمر أو السعر وكميات أخرى."
    ],
    [
      "ko",
      "한국어",
      "측정 보어는 크기, 거리, 나이, 가격 등의 양을 나타낼 수 있습니다."
    ]
  ],
  "frase|Predicativi del soggetto e dell’oggetto": [
    [
      "en",
      "English",
      "A predicative complement assigns a quality or role to the subject or object through the verb."
    ],
    [
      "ar",
      "العربية",
      "ينسب المتمم الخبري صفة أو دورًا إلى الفاعل أو المفعول به بواسطة الفعل."
    ],
    [
      "ko",
      "한국어",
      "서술 보어는 동사를 통해 주어나 목적어의 성질 또는 역할을 나타냅니다."
    ]
  ],
  "periodo|Altre subordinate": [
    [
      "en",
      "English",
      "Subordinate clauses can express place, addition, contrast and other relations."
    ],
    [
      "ar",
      "العربية",
      "يمكن للجمل التابعة أن تعبّر عن المكان أو الإضافة أو المقابلة وعلاقات أخرى."
    ],
    [
      "ko",
      "한국어",
      "종속절은 장소, 추가, 대조 등 다양한 관계를 나타낼 수 있습니다."
    ]
  ]
});
    Object.assign(translatedSummaries, {
  "parole|Verbi · indicativo presente": [
    [
      "en",
      "English",
      "The present indicative can express current facts, habits and general truths."
    ],
    [
      "ar",
      "العربية",
      "قد يدل المضارع الخبري على أحداث حالية أو عادات أو حقائق عامة."
    ],
    [
      "ko",
      "한국어",
      "직설법 현재는 현재의 사실, 습관, 일반적 사실을 나타낼 수 있습니다."
    ]
  ],
  "parole|Verbi · indicativo imperfetto": [
    [
      "en",
      "English",
      "The imperfect can describe an ongoing or habitual past action."
    ],
    [
      "ar",
      "العربية",
      "قد يصف الماضي الناقص فعلًا كان مستمرًا أو متكررًا في الماضي."
    ],
    [
      "ko",
      "한국어",
      "직설법 반과거는 과거에 진행되었거나 반복된 일을 나타낼 수 있습니다."
    ]
  ],
  "parole|Verbi · indicativo futuro semplice": [
    [
      "en",
      "English",
      "The future can express a later event or a supposition."
    ],
    [
      "ar",
      "العربية",
      "قد يدل المستقبل البسيط على حدث لاحق أو على افتراض."
    ],
    [
      "ko",
      "한국어",
      "직설법 단순미래는 미래 사건이나 추측을 나타낼 수 있습니다."
    ]
  ],
  "parole|Verbi · indicativo passato remoto": [
    [
      "en",
      "English",
      "The remote past presents a past event as completed."
    ],
    [
      "ar",
      "العربية",
      "يعرض الماضي البعيد حدثًا ماضيًا بوصفه منتهيًا."
    ],
    [
      "ko",
      "한국어",
      "직설법 원과거는 과거 사건을 완료된 것으로 나타냅니다."
    ]
  ],
  "parole|Verbi · congiuntivo presente": [
    [
      "en",
      "English",
      "The present subjunctive often appears in dependent clauses expressing wishes, opinions or necessity."
    ],
    [
      "ar",
      "العربية",
      "يظهر المضارع الالتزامي غالبًا في جمل تابعة تعبّر عن رغبة أو رأي أو ضرورة."
    ],
    [
      "ko",
      "한국어",
      "접속법 현재는 소망, 의견, 필요 등을 나타내는 종속절에 자주 쓰입니다."
    ]
  ],
  "parole|Verbi · congiuntivo imperfetto": [
    [
      "en",
      "English",
      "The imperfect subjunctive appears in past contexts and in hypothetical constructions."
    ],
    [
      "ar",
      "العربية",
      "تظهر صيغة الماضي الناقص الالتزامي في سياقات ماضية وفي تراكيب افتراضية."
    ],
    [
      "ko",
      "한국어",
      "접속법 반과거는 과거 맥락과 가정 표현에 쓰입니다."
    ]
  ],
  "parole|Verbi · condizionale presente": [
    [
      "en",
      "English",
      "The present conditional can express a consequence, a wish or a polite request."
    ],
    [
      "ar",
      "العربية",
      "قد يعبّر الشرط الحاضر عن نتيجة أو رغبة أو طلب مهذب."
    ],
    [
      "ko",
      "한국어",
      "현재 조건법은 결과, 소망 또는 정중한 요청을 나타낼 수 있습니다."
    ]
  ],
  "parole|Verbi · imperativo presente": [
    [
      "en",
      "English",
      "The imperative gives instructions, invitations, advice or orders."
    ],
    [
      "ar",
      "العربية",
      "تُستخدم صيغة الأمر للتعليمات والدعوات والنصائح والأوامر."
    ],
    [
      "ko",
      "한국어",
      "명령법은 지시, 권유, 조언 또는 명령에 쓰입니다."
    ]
  ],
  "parole|Verbi · Uso dei tempi": [
    [
      "en",
      "English",
      "Choose a tense by considering the reference time and its relation to other events."
    ],
    [
      "ar",
      "العربية",
      "اختر الزمن بالنظر إلى الزمن المرجعي وعلاقته بالأحداث الأخرى."
    ],
    [
      "ko",
      "한국어",
      "기준 시점과 다른 사건과의 관계를 고려하여 시제를 선택합니다."
    ]
  ],
  "parole|Verbi · Passivo": [
    [
      "en",
      "English",
      "In the passive, the subject receives the action: «La stoffa è tagliata»."
    ],
    [
      "ar",
      "العربية",
      "في المبني للمجهول يتلقى الفاعل النحوي الفعل: «La stoffa è tagliata»."
    ],
    [
      "ko",
      "한국어",
      "수동문에서는 주어가 동작을 받습니다. 예: «La stoffa è tagliata»."
    ]
  ],
  "parole|Verbi · Riflessivo": [
    [
      "en",
      "English",
      "A reflexive form connects an action with its subject using a pronoun such as si."
    ],
    [
      "ar",
      "العربية",
      "تربط الصيغة الانعكاسية الفعل بفاعله بواسطة ضمير مثل si."
    ],
    [
      "ko",
      "한국어",
      "재귀 형태는 si 같은 대명사로 동작을 주어와 연결합니다."
    ]
  ],
  "parole|Verbi · Verbi servili": [
    [
      "en",
      "English",
      "Potere, dovere and volere can accompany an infinitive."
    ],
    [
      "ar",
      "العربية",
      "يمكن للأفعال potere وdovere وvolere أن ترافق فعلًا في المصدر."
    ],
    [
      "ko",
      "한국어",
      "potere, dovere, volere는 부정사와 함께 쓰일 수 있습니다."
    ]
  ],
  "parole|Verbi · Verbi impersonali": [
    [
      "en",
      "English",
      "Impersonal constructions do not refer the event to a specific subject: «Piove»."
    ],
    [
      "ar",
      "العربية",
      "لا تُسند التراكيب غير الشخصية الحدث إلى فاعل محدد، مثل «Piove»."
    ],
    [
      "ko",
      "한국어",
      "비인칭 구문은 사건을 특정 주어에 연결하지 않습니다. 예: «Piove»."
    ]
  ],
  "parole|Verbi · indicativo passato prossimo": [
    [
      "en",
      "English",
      "The passato prossimo presents a past event as completed."
    ],
    [
      "ar",
      "العربية",
      "يعرض الماضي القريب حدثًا في الماضي بوصفه منتهيًا."
    ],
    [
      "ko",
      "한국어",
      "직설법 근과거는 과거 사건을 완료된 것으로 나타냅니다."
    ]
  ],
  "parole|Verbi · indicativo trapassato prossimo": [
    [
      "en",
      "English",
      "The trapassato prossimo presents an event before another past reference point."
    ],
    [
      "ar",
      "العربية",
      "يدل الماضي الأسبق على حدث سبق نقطة مرجعية ماضية أخرى."
    ],
    [
      "ko",
      "한국어",
      "직설법 대과거는 과거의 다른 기준 시점보다 앞선 사건을 나타냅니다."
    ]
  ],
  "parole|Verbi · indicativo trapassato remoto": [
    [
      "en",
      "English",
      "The trapassato remoto indicates a completed event before another remote past event, mainly in narrative."
    ],
    [
      "ar",
      "العربية",
      "يدل الماضي الأسبق البعيد على حدث اكتمل قبل حدث آخر في الماضي البعيد، خاصة في السرد."
    ],
    [
      "ko",
      "한국어",
      "직설법 전과거는 주로 서사에서 다른 원과거 사건보다 앞서 완료된 사건을 나타냅니다."
    ]
  ],
  "parole|Verbi · indicativo futuro anteriore": [
    [
      "en",
      "English",
      "The future perfect can express completion before a future reference point or a supposition about the past."
    ],
    [
      "ar",
      "العربية",
      "قد يدل المستقبل التام على اكتمال قبل وقت مستقبلي أو على افتراض بشأن الماضي."
    ],
    [
      "ko",
      "한국어",
      "직설법 전미래는 미래 기준 시점 이전의 완료나 과거에 대한 추측을 나타낼 수 있습니다."
    ]
  ],
  "parole|Verbi · congiuntivo passato": [
    [
      "en",
      "English",
      "The past subjunctive can express an event prior to a present governing clause."
    ],
    [
      "ar",
      "العربية",
      "قد تعبّر صيغة الماضي الالتزامي عن حدث سبق الجملة الحاكمة في الحاضر."
    ],
    [
      "ko",
      "한국어",
      "접속법 과거는 현재의 지배절보다 앞선 사건을 나타낼 수 있습니다."
    ]
  ],
  "parole|Verbi · congiuntivo trapassato": [
    [
      "en",
      "English",
      "The past perfect subjunctive can express prior events and unrealized past hypotheses."
    ],
    [
      "ar",
      "العربية",
      "قد تعبّر صيغة الماضي الأسبق الالتزامي عن حدث سابق أو فرضية ماضية لم تتحقق."
    ],
    [
      "ko",
      "한국어",
      "접속법 대과거는 선행 사건이나 실현되지 않은 과거 가정을 나타낼 수 있습니다."
    ]
  ],
  "parole|Verbi · condizionale passato": [
    [
      "en",
      "English",
      "The past conditional can express an unrealized possibility or a future viewed from the past."
    ],
    [
      "ar",
      "العربية",
      "قد يعبّر الشرط الماضي عن إمكانية لم تتحقق أو مستقبل منظور إليه من الماضي."
    ],
    [
      "ko",
      "한국어",
      "과거 조건법은 실현되지 않은 가능성이나 과거 시점에서 본 미래를 나타낼 수 있습니다."
    ]
  ],
  "parole|Verbi · infinito presente": [
    [
      "en",
      "English",
      "The present infinitive names an action without directly marking person."
    ],
    [
      "ar",
      "العربية",
      "يسمّي المصدر الحاضر الفعل دون أن يحدد الشخص مباشرة."
    ],
    [
      "ko",
      "한국어",
      "현재 부정사는 인칭을 직접 표시하지 않고 동작을 나타냅니다."
    ]
  ],
  "parole|Verbi · infinito passato": [
    [
      "en",
      "English",
      "The past infinitive presents an event completed before the governing event."
    ],
    [
      "ar",
      "العربية",
      "يعرض المصدر الماضي حدثًا اكتمل قبل الحدث في الجملة الحاكمة."
    ],
    [
      "ko",
      "한국어",
      "과거 부정사는 지배절의 사건보다 앞서 완료된 사건을 나타냅니다."
    ]
  ],
  "parole|Verbi · gerundio presente": [
    [
      "en",
      "English",
      "The present gerund links an action to another; context determines the relation."
    ],
    [
      "ar",
      "العربية",
      "تربط صيغة الجيرونديو الحاضر فعلًا بآخر، ويحدد السياق العلاقة بينهما."
    ],
    [
      "ko",
      "한국어",
      "현재 제룬디오는 한 동작을 다른 동작에 연결하며 그 관계는 문맥으로 판단합니다."
    ]
  ],
  "parole|Verbi · gerundio passato": [
    [
      "en",
      "English",
      "The past gerund links a completed earlier action to a governing clause."
    ],
    [
      "ar",
      "العربية",
      "تربط صيغة الجيرونديو الماضي فعلًا سابقًا مكتملًا بالجملة الحاكمة."
    ],
    [
      "ko",
      "한국어",
      "과거 제룬디오는 앞서 완료된 동작을 지배절과 연결합니다."
    ]
  ]
});
    const summaries = translatedSummaries[lesson.area + '|' + lesson.topic];
    const translations = summaries ? '<details class="theory-translations"><summary>Sintesi in altre lingue · bozze da verificare</summary><p>Le sintesi in inglese, arabo e coreano sono in sviluppo e devono essere verificate.</p>' + summaries.map(item => '<section lang="' + esc(item[0]) + '" dir="' + (item[0] === 'ar' ? 'rtl' : 'ltr') + '"><h4>' + esc(item[1]) + '</h4><p>' + esc(item[2]) + '</p></section>').join('') + '</details>' : '';
    const audioLessons = {
      'parole|Pronomi': ['pronomi.m4a', "Filo osserva un campione di stoffa e lo mostra a un compagno. La parola lo richiama il campione: è un pronome personale e, in questa frase, svolge la funzione di complemento oggetto. I pronomi possono riferirsi anche alle persone che parlano o ascoltano, oppure a un’intera situazione.\n\nConfronta due frasi: «Il tuo bozzetto è pronto» e «Il mio è ancora sul tavolo». Nella prima, tuo accompagna il nome bozzetto: è un aggettivo possessivo. Nella seconda, il mio sta al posto del nome sottinteso: è un pronome possessivo.\n\nPassiamo ai relativi. «La stoffa che hai scelto è morbida». Che collega due proposizioni e si riferisce a stoffa. Nella frase dipendente, hai scelto la stoffa, svolge la funzione di complemento oggetto. In «La stoffa che cade bene è morbida», invece, che è il soggetto di cade.\n\nPer riconoscere un pronome, guarda la frase intera e chiediti quale funzione svolge, senza affidarti soltanto alla forma della parola."],
      'frase|Soggetto e predicato': ['frase.m4a', "Filo taglia il tessuto. In questa frase Filo è il soggetto: è l’elemento di cui si dice qualcosa e concorda con il verbo. Taglia è il predicato verbale. Il tessuto è il complemento oggetto: completa direttamente il verbo transitivo taglia.\n\nIl soggetto non è sempre all’inizio. In «Sono arrivate le stoffe», il soggetto è le stoffe e segue il verbo. In «Tagliamo la stoffa», il soggetto noi è sottinteso: lo ricaviamo dalla forma verbale. Esistono anche costruzioni impersonali, come «Piove», in cui non dobbiamo inventare un soggetto personale.\n\nIl predicato verbale può esprimere azioni, stati o eventi: «Filo taglia», «Filo dorme», «La macchina funziona». Il predicato nominale unisce una forma di essere a un nome o a un aggettivo riferito al soggetto: «La stoffa è morbida».\n\nProva tu: in «La sarta prepara il modello», qual è l’oggetto? È «il modello», ciò che viene preparato. Cerca sempre il verbo e osserva le relazioni nella frase intera."]
    };
    Object.assign(audioLessons, {
  "parole|Articolo": [
    "articolo.m4a",
    "L’articolo accompagna il nome e aiuta a presentare persone, animali e cose nel discorso.\n\nIl, lo, la, l’, i, gli, le: presenta spesso un referente identificabile.\n\nUn, uno, una, un’: introduce spesso un referente non identificato; non ha plurale proprio.\n\nDel, della, dei, delle: esprime spesso una quantità non precisata.\n\nOsserva la parola che segue: lo spillo, gli aghi, un’asola.\n\nLa stessa forma può essere articolo o preposizione: del pane / il profumo del pane."
  ],
  "parole|Nome": [
    "nome.m4a",
    "Il nome dà un nome a persone, animali, oggetti, luoghi, idee, sentimenti e attività.\n\nPuò indicare persone, cose, luoghi, qualità, idee o sentimenti.\n\nCittà indica una categoria; Cremona identifica un luogo particolare.\n\nPino indica un albero; pineta indica un insieme di pini.\n\nOsserva accordi e forma: la cliente, i modelli, le città.\n\nPuò essere primitivo, derivato, alterato o composto."
  ],
  "parole|Aggettivo": [
    "aggettivo.m4a",
    "L’aggettivo accompagna un nome e ne precisa qualità, appartenenza, quantità o posizione.\n\nEsprimono qualità: morbido, preciso, resistente.\n\nPrecisano possesso, posizione, quantità o ordine: mio, questo, alcuni, tre.\n\nConcordano di norma con il nome; alcuni sono invariabili, come blu.\n\nPositivo, comparativo e superlativo esprimono qualità, confronto e intensità.\n\nL’aggettivo accompagna un nome; una forma uguale può funzionare da pronome."
  ],
  "parole|Avverbi": [
    "avverbi.m4a",
    "L’avverbio precisa un verbo, un aggettivo, un altro avverbio o il significato di un’intera frase.\n\nPrecisa un verbo, un aggettivo, un altro avverbio o un’intera frase.\n\nÈ invariabile: non cambia per genere o numero.\n\nPuò indicare modo, tempo, luogo, quantità, affermazione, negazione o dubbio.\n\nGruppi come con cura e di fretta possono avere funzione avverbiale.\n\nMolto può essere avverbio, aggettivo o pronome: osserva la funzione."
  ],
  "parole|Preposizioni": [
    "preposizioni.m4a",
    "Le preposizioni collegano parole e gruppi di parole, mostrando relazioni che si capiscono dal contesto.\n\nCollegano parole e introducono relazioni: di seta, con cura, per capire.\n\nDi, a, da, in, con, su, per, tra, fra.\n\nAlcune si uniscono all’articolo: del, alla, negli, sul.\n\nSopra, durante; davanti a, per mezzo di, a causa di.\n\nLa costruzione e il significato aiutano a scegliere la preposizione."
  ],
  "parole|Congiunzioni": [
    "congiunzioni.m4a",
    "Le congiunzioni collegano parole o proposizioni e rendono esplicito il rapporto fra le informazioni.\n\nCollegano parole o proposizioni e indicano un rapporto.\n\nCollegano elementi sullo stesso piano: e, ma, oppure.\n\nIntroducono una proposizione dipendente: perché, quando, se.\n\nPiù parole possono funzionare insieme: anche se, prima che.\n\nChe e mentre cambiano funzione o valore secondo la frase."
  ],
  "parole|Tempi verbali": [
    "tempi.m4a",
    "I tempi verbali collocano gli eventi e mostrano come un’azione si collega al momento in cui parliamo e alle altre azioni.\n\nIl tempo si interpreta rispetto al momento in cui si parla o a un altro momento.\n\nUna forma verbale: cucivo, cucirò.\n\nAusiliare e participio passato: ho cucito, è arrivata.\n\nLe forme possono presentare uno sfondo, un’abitudine o un evento concluso.\n\nUn fatto può precedere un altro: aveva finito; avrai finito."
  ],
  "parole|Suoni e sillabe": [
    "suoni.m4a",
    "Per parlare e leggere usiamo suoni; per scrivere usiamo lettere. La sillaba organizza questi suoni attorno a una vocale.\n\nGn: due lettere rappresentano un suono.\n\nDittongo nella stessa sillaba; iato in sillabe diverse.\n\nNa-stro, sciar-pa; giac-co-ne, ac-qua: osserva s più consonante e le doppie.\n\nTronca: città. Piana: matita. Sdrucciola: tavolo."
  ],
  "parole|Interiezioni": [
    "interiezioni.m4a",
    "Le interiezioni esprimono reazioni, richiami e atteggiamenti con parole o espressioni spesso autonome.\n\nAhi! → dolore; Ehi! → richiamo: il contesto chiarisce la funzione.\n\nBravo!, coraggio!: parole di altre categorie usate come esclamazioni.\n\nChe peccato!, per fortuna!: più parole per una reazione.\n\nTic tac, boom, miao: imitano suoni e versi."
  ]
});
    Object.assign(audioLessons, {
  "frase|Attributo e apposizione": [
    "attributo.m4a",
    "Attributo e apposizione aggiungono informazioni a un nome: l’attributo è un aggettivo, l’apposizione ha come centro un nome.\n\nÈ un aggettivo che accompagna e precisa un nome.\n\nÈ un nome che si affianca a un altro nome per precisarlo.\n\nCerca il nome a cui l’elemento si collega: soggetto, oggetto o altro complemento.\n\nIn è morbido, l’aggettivo forma con la copula il predicato nominale."
  ],
  "frase|Oggetto": [
    "oggetto.m4a",
    "Il complemento oggetto è collegato direttamente a un verbo transitivo e va distinto dal soggetto e dai complementi introdotti da preposizione.\n\nCerca il verbo e controlla se la costruzione ammette un oggetto diretto.\n\nChiedi chi? o che cosa? rispetto al verbo, controllando la frase.\n\nIl nome può avere articolo, attributi e altre parole: una gonna leggera.\n\nUn pronome può essere oggetto: la rifinisce, che indosso.\n\nQuando la trasformazione è naturale, l’oggetto dell’attiva diventa soggetto della passiva."
  ],
  "periodo|Coordinate": [
    "coordinate.m4a",
    "Le coordinate collegano informazioni sullo stesso piano: il tipo di collegamento dipende dal rapporto di significato.\n\nUna coordinata si collega a una principale o a un’altra subordinata sullo stesso piano.\n\nE può aggiungere; ma può contrapporre.\n\nOppure presenta un’alternativa; perciò può introdurre una conclusione.\n\nL’asindeto accosta proposizioni tramite la punteggiatura.\n\nPer classificare una coordinata, individua la proposizione a cui si collega e il senso del legame."
  ],
  "periodo|Relative": [
    "relative.m4a",
    "La relativa si collega a un antecedente e lo precisa; il pronome relativo collega le proposizioni e svolge una funzione nella dipendente.\n\nCerca il nome o il pronome che la relativa precisa.\n\nChe, cui, il quale e dove possono introdurre una relativa.\n\nRicostruisci la relativa: che può essere soggetto o oggetto.\n\nLa relativa può selezionare un gruppo o aggiungere un’informazione.\n\nPuò essere esplicita o, in alcune costruzioni, implicita."
  ],
  "periodo|Causali": [
    "causali.m4a",
    "La causale presenta la ragione di un fatto o di un’affermazione: chiarisce per quale motivo qualcosa avviene.\n\nEsprime la causa o il motivo del fatto nella reggente.\n\nChiedi per quale motivo? e confronta le proposizioni.\n\nHa un modo finito: perché piove, poiché manca il filo.\n\nPuò usare gerundio, participio o per + infinito passato, secondo il contesto.\n\nLa causa spiega un motivo; la finale indica uno scopo."
  ],
  "periodo|Finali": [
    "finali.m4a",
    "La finale indica l’obiettivo di un’azione: ciò che si vuole ottenere, evitare o rendere possibile.\n\nEsprime lo scopo dell’azione o del fatto nella reggente.\n\nChiedi con quale scopo? dopo aver individuato i predicati.\n\nPuò usare affinché o perché con il congiuntivo.\n\nUsa spesso per + infinito; ricava il soggetto dal contesto.\n\nLa finale indica uno scopo; la causale spiega un motivo."
  ],
  "periodo|Temporali": [
    "temporali.m4a",
    "La temporale colloca un evento rispetto a un altro: prima, nello stesso momento oppure dopo.\n\nColloca nel tempo il fatto della reggente o ne indica durata e frequenza.\n\nConfronta i due eventi: uno può precedere, seguire o accompagnare l’altro.\n\nHa un modo finito: quando arriva, prima che arrivi.\n\nPuò usare infinito, gerundio o participio: dopo aver misurato.\n\nQuando può introdurre anche una domanda indiretta; mentre può esprimere contrasto."
  ],
  "frase|Complemento partitivo": [
    "partitivo.m4a",
    "Il complemento partitivo indica l’insieme da cui viene scelta una parte: due degli allievi, il più alto dei tre.\n\nParte scelta → insieme di riferimento: tre delle stoffe.\n\nCerca una quantità, un pronome o un superlativo: due, alcuni, il più alto.\n\nIl gruppo è introdotto soprattutto da di, tra o fra.\n\nDistingui il complemento partitivo dall’articolo partitivo e dal secondo termine di paragone."
  ],
  "frase|Compagnia e unione": [
    "compagnia.m4a",
    "Compagnia e unione indicano chi o che cosa accompagna il soggetto: esco con Amir, esco con lo zaino.\n\nCon una collega: compagnia; con la valigia: unione; con le forbici per tagliare: mezzo.\n\nL’unione indica una cosa portata con sé o unita a un altro elemento.\n\nCerca con, insieme a, assieme a e in compagnia di.\n\nSe l’oggetto serve a compiere l’azione, il complemento è di mezzo, non di unione."
  ],
  "frase|Materia e qualità": [
    "materia.m4a",
    "Il complemento di materia dice di che cosa è fatto qualcosa; quello di qualità descrive una caratteristica di una persona o di una cosa.\n\nDi lana: materia; di grande eleganza: qualità.\n\nLa qualità descrive una caratteristica di una persona o di una cosa.\n\nNon basta la preposizione: confronta fatto di legno con dotato di pazienza.\n\nDistingui qualità riferita al nome e modo riferito al verbo."
  ]
});
    Object.assign(audioLessons, {
  "parole|Ortografia": [
    "ripasso-08.m4a",
    "L’ortografia raccoglie le convenzioni che permettono di scrivere le parole in modo riconoscibile e condiviso.\n\nControlla i gruppi di lettere: manica / maniche, riga / righe.\n\nUna consonante doppia può cambiare la parola: copia / coppia.\n\nDistingue forme come è / e e dà / da; compare in parole come città.\n\nUn’amica ha l’apostrofo; un amico e qual è non lo hanno.\n\nControlla verbo, significato e dizionario nei casi incerti."
  ],
  "parole|Modi verbali": [
    "ripasso-09.m4a",
    "Il modo verbale mostra come presentiamo un fatto: come affermazione, possibilità, richiesta o azione dipendente da un’altra.\n\nConfronta presenta, presenti, presenterebbe e presenta!: cambia il modo e il contesto.\n\nDipende da verbi e congiunzioni: spero che arrivi.\n\nIpotesi, desiderio, cortesia: verrei, vorrei.\n\nIstruzioni e inviti: ascolta; non correre.\n\nInfinito, participio, gerundio: leggere, letto, leggendo."
  ],
  "parole|Ausiliari": [
    "ripasso-11.m4a",
    "Essere e avere aiutano a formare tempi composti e altre costruzioni, ma possono anche avere un significato proprio.\n\nPossono avere significato autonomo o accompagnare un participio passato.\n\nCompare normalmente nei composti attivi transitivi e con molti intransitivi.\n\nCompare con diversi intransitivi, con i riflessivi e nella formazione del passivo.\n\nCon essere guarda il soggetto; con avere controlla i pronomi oggetto anteposti.\n\nConsidera l’infinito e la posizione dei pronomi: si è dovuta alzare / ha dovuto alzarsi."
  ],
  "parole|Transitività": [
    "ripasso-12.m4a",
    "La transitività riguarda la costruzione del verbo: alcuni verbi possono avere un oggetto diretto, altri richiedono rapporti diversi.\n\nPuò reggere direttamente un complemento oggetto: taglia la stoffa.\n\nUn transitivo può comparire senza oggetto espresso: Lia disegna.\n\nNella costruzione considerata non regge un oggetto diretto: arriva, parla con Marta.\n\nUno stesso verbo può cambiare costruzione: cambia la cerniera / il programma cambia.\n\nOsserva costruzione, ausiliare e, quando naturale, trasformazione al passivo."
  ],
  "parole|Passivo": [
    "ripasso-13.m4a",
    "La forma passiva presenta il fatto dal punto di vista di chi o di ciò che riceve l’azione.\n\nL’oggetto dell’attiva può diventare soggetto della passiva.\n\nEssere + participio: è cucita, è stata cucita.\n\nIl participio concorda con il soggetto: le gonne sono cucite.\n\nPuò indicare chi compie l’azione: dalla sarta.\n\nIl verbo concorda con il soggetto: si vende un abito, si vendono abiti."
  ],
  "parole|Riflessivo": [
    "ripasso-14.m4a",
    "Nelle costruzioni riflessive un pronome richiama il soggetto; il rapporto preciso cambia secondo il verbo e la frase.\n\nL’azione ricade direttamente sul soggetto: si pettina.\n\nLa particella indica il destinatario: si allaccia le scarpe.\n\nPiù soggetti compiono l’azione l’uno verso l’altro: si salutano.\n\nAccorgersi è pronominale; si lavora è impersonale; si vendono può essere passivante.\n\nI riflessivi usano normalmente essere e il participio concorda con il soggetto."
  ],
  "parole|Punteggiatura": [
    "ripasso-16.m4a",
    "La punteggiatura organizza il testo e aiuta a capire quali informazioni sono collegate, separate o messe in rilievo.\n\nConclude un enunciato e separa parti del testo.\n\nPuò separare elementi o delimitare un inciso.\n\nPossono introdurre elenco, spiegazione o discorso diretto.\n\nSepara parti collegate o elementi complessi di un elenco.\n\nIl punto interrogativo segnala una domanda diretta; le virgolette delimitano parole riportate."
  ],
  "parole|Formazione delle parole": [
    "ripasso-17.m4a",
    "Le parole possono nascere da altre parole, unendo elementi o aggiungendo parti che ne cambiano significato e categoria.\n\nBase + suffisso: sarta → sartoria; prefisso + base: tagliare → ritagliare.\n\nPrefisso o suffisso: rileggere, bellezza.\n\nDimensione o giudizio: librino, librone, libraccio.\n\nElementi uniti: portapenne, cassaforte."
  ],
  "parole|Significato e registro": [
    "ripasso-18.m4a",
    "Il significato dipende dalle relazioni fra le parole e dal contesto; il registro dipende anche dalla situazione e da chi ci ascolta.\n\nCategoria generale → tessuto; esempi più specifici → velluto, raso.\n\nSinonimi, contrari, iperonimi e iponimi.\n\nSi adatta a interlocutore, scopo, mezzo e situazione.\n\nUsa termini specifici e spiega quelli tecnici se serve."
  ],
  "frase|Soggetto, predicato e oggetto": [
    "ripasso-20.m4a",
    "Una frase si capisce meglio riconoscendo di chi si parla, che cosa viene detto e quale elemento è collegato direttamente al verbo come oggetto.\n\nAttiva: la modellista taglia la stoffa. Passiva: la stoffa è tagliata.\n\nConcorda con il verbo e può agire, ricevere o essere in uno stato.\n\nDipende direttamente da un transitivo: preparo il modello.\n\nIl nome centrale può avere articoli, attributi e complementi."
  ],
  "frase|Termine e specificazione": [
    "ripasso-22.m4a",
    "Il termine indica a chi o a che cosa si rivolge un rapporto; la specificazione precisa il significato di un nome.\n\nIndica spesso il destinatario: consegno il modello a Marta.\n\nLe può significare a lei; la può essere oggetto: la saluto, le parlo.\n\nPrecisa spesso un nome con di: il colore del tessuto.\n\nA può indicare anche luogo; di può indicare materia o insieme partitivo.\n\nCerca la parola da cui il gruppo dipende e interpreta la relazione."
  ],
  "frase|Luogo e tempo": [
    "ripasso-23.m4a",
    "I complementi di luogo e tempo collocano gli eventi nello spazio e nel tempo, distinguendo posizioni, direzioni, momenti e durate.\n\nIndica dove si trova qualcuno o si svolge un fatto.\n\nIndica una destinazione.\n\nIndicano provenienza e passaggio.\n\nColloca un fatto in un momento o periodo.\n\nIndica la durata di un fatto."
  ],
  "frase|Causa, fine, mezzo e modo": [
    "ripasso-24.m4a",
    "Questi complementi spiegano perché accade qualcosa, per quale scopo, con quale strumento e in quale maniera.\n\nIndica il motivo: la prova è rinviata per il maltempo.\n\nIndica lo scopo: prepara gli abiti per la sfilata.\n\nIndica lo strumento o il tramite: misura con il metro.\n\nIndica la maniera: cuce con cura.\n\nUna stessa preposizione può esprimere relazioni diverse."
  ],
  "frase|Agente e passivo": [
    "ripasso-27.m4a",
    "Nella frase passiva il soggetto riceve l’azione; un complemento con da può indicare chi o che cosa la compie.\n\nLa sarta cuce la gonna: la gonna è oggetto.\n\nLa gonna è cucita: la gonna diventa soggetto.\n\nIndica chi compie l’azione: dalla sarta.\n\nIndica una cosa o forza: dalla luce.\n\nLa frase può essere passiva anche senza indicare chi ha compiuto l’azione."
  ],
  "frase|Altri complementi": [
    "ripasso-28.m4a",
    "Alcuni complementi precisano separazione, origine, benefici, mancanze o responsabilità.\n\nPieno di stoffe → abbondanza; privo di stoffe → privazione.\n\nDa quale famiglia o ambiente proviene?\n\nChi riceve il vantaggio o subisce lo svantaggio?\n\nDi che cosa è pieno o privo?\n\nQuale fatto è contestato? Quale pena è inflitta?"
  ],
  "periodo|Principale, coordinate e subordinate": [
    "ripasso-29.m4a",
    "Un periodo collega una o più proposizioni: per capirlo, osserva i predicati e poi i rapporti fra le informazioni.\n\nIndividua i gruppi verbali e separa le proposizioni.\n\nÈ sintatticamente indipendente e può reggere altre proposizioni.\n\nCollega proposizioni sullo stesso piano, anche subordinate fra loro.\n\nUna proposizione dipende da una reggente; segui il legame per stabilire il grado.\n\nUna subordinata può essere esplicita o implicita, secondo il modo del verbo."
  ],
  "periodo|Principale e proposizioni": [
    "ripasso-30.m4a",
    "La principale è il punto di riferimento sintattico del periodo, anche quando non occupa il primo posto.\n\nQuando il tessuto arriva → subordinata; la sarta controlla la misura → principale.\n\nLa principale non dipende da altre proposizioni.\n\nPuò stare prima, dopo o attorno a una subordinata inserita.\n\nCredo è principale anche se una completiva dice che cosa viene creduto."
  ],
  "periodo|Subordinate e gradi": [
    "ripasso-32.m4a",
    "Una subordinata dipende da una reggente; il suo grado indica quanti passaggi la separano dalla principale.\n\nSo → che Lea ha scelto la stoffa → che useremo: primo e secondo grado.\n\nDipende direttamente dalla principale o da una coordinata indipendente.\n\nDipende da una subordinata di primo grado.\n\nQualunque proposizione che abbia una dipendente, anche se è essa stessa subordinata.\n\nDue dipendenti della stessa reggente non formano automaticamente una catena."
  ],
  "periodo|Esplicite e implicite": [
    "ripasso-33.m4a",
    "Una subordinata è esplicita o implicita secondo la forma del suo verbo; la funzione si riconosce invece dal rapporto di significato.\n\nEsplicita: quando ha controllato; implicita: dopo aver controllato.\n\nInfinito, participio o gerundio: di lavorare, finito il lavoro, lavorando.\n\nNell’implicita va ricostruito: non coincide sempre con quello della reggente.\n\nTempo, causa, fine o altro dipendono dal senso, non dal solo modo verbale.\n\nConserva soggetti e rapporti temporali; verifica la costruzione del verbo reggente."
  ],
  "periodo|Completive": [
    "ripasso-34.m4a",
    "Le completive esprimono un contenuto richiesto o precisato dalla reggente: possono fare da soggetto, oggetto o spiegazione di un nome.\n\nCompletano il significato di una costruzione nella reggente.\n\nSvolge funzione di soggetto: è necessario che arrivi.\n\nCompleta un verbo con funzione paragonabile all’oggetto: spero che arrivi.\n\nChiarisce il contenuto di un nome o di un’espressione.\n\nEsprime una domanda nella frase: mi chiedo quando arriverà."
  ],
  "periodo|Interrogative indirette": [
    "ripasso-39.m4a",
    "L’interrogativa indiretta riporta una domanda dentro un’altra frase, senza usare la forma autonoma del discorso diretto.\n\nEsprimono una domanda all’interno di un’altra frase.\n\nPossono iniziare con se, chi, quale, quando, dove, come, perché.\n\nIl verbo è a un modo finito: non so dove lavora.\n\nL’infinito può esprimere la domanda: non so quale scegliere.\n\nSe può indicare una condizione; quando può introdurre una temporale."
  ],
  "periodo|Dichiarative": [
    "ripasso-40.m4a",
    "La dichiarativa precisa il contenuto di un elemento già presente nella reggente, per esempio una certezza, un timore o il pronome questo.\n\nChiarisce il contenuto di un nome, pronome o espressione della reggente.\n\nPuò usare che e un modo finito: la notizia che è arrivato.\n\nPuò usare di + infinito: il desiderio di finire.\n\nL’oggettiva completa un verbo; la dichiarativa chiarisce un elemento espresso.\n\nIndividua la parola di riferimento e spiega il rapporto nel contesto."
  ],
  "periodo|Consecutive": [
    "ripasso-41.m4a",
    "La consecutiva presenta l’effetto che deriva da un fatto, da una qualità o dalla sua intensità.\n\nEsprime una conseguenza o un risultato della reggente.\n\nCosì, tanto, talmente o tale possono annunciare la conseguenza.\n\nHa un modo finito: così sottile che si è strappato.\n\nPuò usare da + infinito: così sottile da rompersi.\n\nLa finale indica uno scopo; perciò può introdurre una coordinata conclusiva."
  ],
  "periodo|Concessive": [
    "ripasso-42.m4a",
    "La concessiva presenta un fatto che farebbe prevedere un risultato diverso da quello espresso nella reggente.\n\nUna circostanza non impedisce il fatto espresso dalla reggente.\n\nBenché o sebbene con il congiuntivo; anche se può usare l’indicativo.\n\nPuò usare pur + gerundio: pur essendo stanca.\n\nUna condizionale esprime una condizione; una concessiva presenta una circostanza non impedente."
  ],
  "periodo|Condizionali e periodo ipotetico": [
    "ripasso-43.m4a",
    "Il periodo ipotetico collega una condizione al risultato che ne dipende: se accade questo, allora accade quello.\n\nProtasi: se il tessuto arrivasse → apodosi: inizieremmo il lavoro.\n\nSe piove, restiamo: indicativo; la condizione è presentata come aperta o verificabile.\n\nSe avessi tempo, verrei: congiuntivo imperfetto e condizionale presente.\n\nSe avessi avuto tempo, sarei venuto: trapassato congiuntivo e condizionale passato.\n\nIl contesto distingue possibilità e irrealtà presente; una condizione passata può avere effetti presenti."
  ],
  "periodo|Comparative": [
    "ripasso-44.m4a",
    "La comparativa confronta una qualità, una quantità o un comportamento con un secondo termine espresso attraverso un’altra proposizione.\n\nEsprime un confronto tra due termini.\n\nPuò indicare maggioranza, uguaglianza o minoranza.\n\nHa un modo finito: più lungo di quanto pensassi.\n\nAlcune costruzioni usano l’infinito: piuttosto che copiare.\n\nControlla se la proposizione confronta due elementi o descrive il modo."
  ],
  "periodo|Modali": [
    "ripasso-45.m4a",
    "La modale spiega come si svolge un’azione: descrive il comportamento o il procedimento seguito.\n\nModo dell’azione → cammina come le hanno mostrato.\n\nCome, nel modo in cui: lavora come gli hanno insegnato.\n\nGerundio: presentò il progetto parlando con calma.\n\nCome se con congiuntivo: agisce come se fosse esperto; anche detto comparativo ipotetico.\n\nLa strumentale mette in rilievo il procedimento che permette un risultato."
  ],
  "periodo|Strumentali": [
    "ripasso-46.m4a",
    "La strumentale indica il mezzo o il procedimento attraverso cui si raggiunge un risultato.\n\nProcedimento → regoliamo il modello confrontando le misure.\n\nConfrontando le misure: l’azione usata come mezzo.\n\nNormalmente implicita, soprattutto con gerundio; anche con e infinito sostantivato.\n\nParlando piano descrive una maniera; confrontando per trovare evidenzia un mezzo.\n\nCon il calibro nomina uno strumento senza formare una proposizione."
  ],
  "periodo|Limitative": [
    "ripasso-47.m4a",
    "La limitativa restringe la validità di un’affermazione a un punto di vista, a un ambito o alle informazioni disponibili.\n\nLimite della conoscenza → per quanto ne so, la sfilata inizierà alle dieci.\n\nPer ciò che riguarda il colore: delimita l’aspetto valutato.\n\nPer quanto, secondo quanto con modo finito, se esprimono un limite.\n\nA giudicare dai disegni: infinito che presenta la base della valutazione.\n\nPer quanto sia difficile, continuo: ostacolo non decisivo, non limite del giudizio."
  ],
  "periodo|Eccettuative": [
    "ripasso-48.m4a",
    "L’eccettuativa presenta un’eccezione: il fatto della reggente vale, tranne nel caso indicato dalla dipendente.\n\nRegola + eccezione → la prova si tiene, salvo che manchi la corrente.\n\nA meno che piova: caso sottratto alla decisione.\n\nA meno che, salvo che, tranne che, spesso con congiuntivo.\n\nTutto fuorché rinunciare: infinito che esprime l’eccezione.\n\nA meno che non piova può equivalere ad a meno che piova."
  ],
  "periodo|Esclusive": [
    "ripasso-49.m4a",
    "L’esclusiva presenta un’azione o una circostanza che non accompagna il fatto espresso nella reggente.\n\nFatto + azione assente → uscì senza spegnere la macchina.\n\nSenza firmarlo: manca la firma.\n\nSenza e infinito, normalmente con soggetto uguale alla reggente.\n\nSenza che e congiuntivo, anche con soggetto diverso.\n\nTutto tranne che rinunciare sottrae un caso a una regola: è eccettuativa."
  ],
  "periodo|Discorso diretto e indiretto": [
    "ripasso-50.m4a",
    "Il discorso diretto conserva le parole come citazione; l’indiretto ne riferisce il contenuto dal punto di vista di chi racconta.\n\nDiretto: «Preparerò il modello». Indiretto: dice che preparerà il modello.\n\nContenuto integrato: Sara dice che ha finito.\n\nIo, mio, qui, domani cambiano secondo chi riferisce, dove e quando.\n\nCon reggente passata: contemporaneità spesso all’imperfetto, anteriorità al trapassato, posteriorità al condizionale passato.\n\nDomande con se o parola interrogativa; richieste con di e infinito o che e congiuntivo."
  ],
  "frase|Denominazione e argomento": [
    "ripasso-51.m4a",
    "Il complemento di denominazione dà un nome proprio; quello di argomento indica il tema di cui si parla, si scrive o si discute.\n\nNome comune + nome proprio: la città di Cremona; tema: un articolo sulla moda.\n\nIl violino di Sara: Sara non è il nome del violino, ma ne indica l’appartenenza.\n\nParliamo di musica: musica è il tema del discorso.\n\nDenominazione soprattutto con di; argomento con di, su, riguardo a, a proposito di.\n\nUn libro sulla musica: tema. Un libro sul tavolo: luogo."
  ],
  "frase|Limitazione e paragone": [
    "ripasso-52.m4a",
    "La limitazione precisa in quale ambito vale un giudizio; il paragone indica il secondo termine di un confronto.\n\nAmbito del giudizio: esperta nel taglio; confronto: più esperta di me.\n\nPiù o meno alto di me: di me è il secondo termine.\n\nTanto alto quanto me: quanto me è il secondo termine.\n\nPiù pratico che elegante: confronto fra qualità dello stesso elemento.\n\nPiù alto di quanto pensassi contiene una comparativa; per quanto ne so una limitativa."
  ],
  "frase|Complementi di misura": [
    "ripasso-53.m4a",
    "I complementi di misura esprimono quantità legate a dimensioni, peso, distanza, età, valore e costo.\n\nDue metri: estensione; due euro pagati: prezzo.\n\nDista due chilometri; un’allieva di quindici anni.\n\nStimato cento euro: valore attribuito.\n\nVenduto per ottanta euro: importo dello scambio.\n\nPiù lungo di tre centimetri: misura dello scarto, non secondo termine di paragone."
  ],
  "frase|Predicativi del soggetto e dell’oggetto": [
    "ripasso-54.m4a",
    "Il predicativo attribuisce una qualità, uno stato o un ruolo a un soggetto o a un oggetto attraverso il verbo.\n\nSembra soddisfatta → qualità del soggetto; considera riuscito il progetto → qualità dell’oggetto.\n\nConsidero Marta affidabile: affidabile riguarda Marta, oggetto.\n\nEleggono Sara rappresentante → Sara è eletta rappresentante: cambia la funzione del predicativo.\n\nIl piano lucido: lucido modifica direttamente il nome.\n\nMarta è stanca: stanca è nome del predicato con la copula essere."
  ],
  "periodo|Altre subordinate": [
    "ripasso-55.m4a",
    "Alcune subordinate indicano un luogo, aggiungono un fatto o mettono in contrasto due azioni. Un inciso può invece interrompere il filo del periodo.\n\nDove lavoro → luogo; oltre a cucire → aggiunta; invece di cucire → contrasto.\n\nL’aggiuntiva affianca un’ulteriore azione.\n\nL’avversativa contrappone due fatti.\n\nRiprende un antecedente e può avere una sfumatura circostanziale.\n\nL’incidentale inserisce un commento nel discorso."
  ],
  "parole|Verbi · indicativo presente": [
    "ripasso-56.m4a",
    "Il presente indicativo presenta fatti attuali, abitudini e verità generali; il contesto precisa quando avviene l’azione.\n\nÈ un tempo semplice: la forma varia secondo la persona.\n\nPuò indicare un fatto attuale, un’abitudine o una proprietà generale.\n\nCon domani può riferirsi al futuro; nel racconto può essere presente storico.\n\nEssere e avere hanno paradigmi propri; andare, fare e dire hanno forme irregolari.\n\nAlcuni usano -isc- in quattro persone: finisco, finisci, finisce, finiscono."
  ],
  "parole|Verbi · indicativo imperfetto": [
    "ripasso-57.m4a",
    "L’imperfetto mostra un fatto passato nel suo svolgimento, come abitudine o come sfondo di un racconto.\n\nÈ un tempo semplice; nei verbi regolari le terminazioni contengono normalmente v.\n\nPuò presentare un’azione nel suo svolgimento o fare da sfondo a un evento.\n\nPuò indicare un’azione ripetuta nel passato: ogni sabato cucivamo.\n\nEssere: ero, eri, era; fare: facevo; dire: dicevo; bere: bevevo.\n\nIl contesto può dare un valore di cortesia o introdurre una situazione immaginaria."
  ],
  "parole|Verbi · indicativo futuro semplice": [
    "ripasso-58.m4a",
    "Il futuro semplice colloca un fatto dopo il momento in cui parliamo e può esprimere anche previsioni o supposizioni.\n\nÈ un tempo semplice: canterò, temerai, dormiremo.\n\nPuò indicare programmi, previsioni e promesse riferiti al futuro.\n\nPuò esprimere un’ipotesi sul presente: sarà occupata.\n\nSarò, avrò, andrò, dirò, verrò.\n\nLa prima e la terza persona singolare portano l’accento: canterò, canterà."
  ],
  "parole|Verbi · indicativo passato remoto": [
    "ripasso-59.m4a",
    "Il passato remoto presenta un evento passato come concluso, spesso separato dal presente nel racconto.\n\nÈ un tempo semplice: cantai, temetti, dormii.\n\nPresenta un fatto passato come concluso nel racconto.\n\nPuò affiancare l’imperfetto, che presenta uno sfondo o un’azione in svolgimento.\n\nAlcuni verbi in -ere ammettono forme alternative: temetti e temei.\n\nEssere: fui; avere: ebbi; dire: dissi; venire: venni."
  ],
  "parole|Verbi · congiuntivo presente": [
    "ripasso-60.m4a",
    "Il congiuntivo presente compare soprattutto in frasi dipendenti che esprimono desideri, opinioni, possibilità o necessità riferiti al presente o al futuro.\n\nÈ un tempo semplice; le tre persone singolari dei modelli regolari coincidono.\n\nCompare in molte subordinate e in alcune frasi indipendenti: spero che arrivi; entri pure.\n\nIl contesto chiarisce se il fatto è contemporaneo o successivo alla reggente.\n\nSia, siamo, siate, siano; abbia, abbiamo, abbiate, abbiano.\n\nAlcuni verbi usano faccia, dica, venga o -isc-: preferisca."
  ],
  "parole|Verbi · congiuntivo imperfetto": [
    "ripasso-61.m4a",
    "Il congiuntivo imperfetto collega molti fatti a una reggente passata e compare nelle ipotesi possibili o irreali del presente.\n\nTempo semplice: cantassi, temessi, dormissi.\n\nPrima e seconda singolare possono coincidere.\n\nDopo una reggente al passato può esprimere contemporaneità o posteriorità.\n\nCompare in condizioni come se avessi tempo.\n\nEssere: fossi; avere: avessi."
  ],
  "parole|Verbi · condizionale presente": [
    "ripasso-62.m4a",
    "Il condizionale presente esprime una conseguenza subordinata a una condizione, un desiderio o una richiesta cortese.\n\nTempo semplice: canterei, temeresti, dormirebbero.\n\nPuò esprimere una conseguenza: se avessi tempo, cucirei.\n\nPuò attenuare una richiesta: vorrei un consiglio.\n\nPuò presentare un’informazione come non confermata.\n\nCucirei è presente; avrei cucito è passato."
  ],
  "parole|Verbi · imperativo presente": [
    "ripasso-63.m4a",
    "L’imperativo serve a dare istruzioni, ordini, inviti e consigli a chi ascolta.\n\nTu: misura; voi: misurate; divieto per tu: non misurare.\n\nPer tu usa canta; per voi cantate; io non ha un imperativo.\n\nIl divieto rivolto a tu usa non più infinito: non correre.\n\nControlla pronomi, forme di cortesia e grafie come di’, dimmi e dà."
  ],
  "parole|Verbi · Uso dei tempi": [
    "ripasso-64.m4a",
    "Per scegliere un tempo verbale considera quando avviene il fatto, come lo osservi e quale rapporto ha con gli altri fatti.\n\nAveva preparato → arrivai: un fatto precedente a un riferimento passato.\n\nDistingui svolgimento, abitudine ed evento delimitato.\n\nUsa i tempi composti per esprimere l’anteriorità al riferimento.\n\nControlla modo, contesto e coerenza del testo, non soltanto gli avverbi."
  ],
  "parole|Verbi · Passivo": [
    "ripasso-65.m4a",
    "Nel passivo il soggetto riceve l’azione: la frase mette in primo piano ciò che viene lavorato, spostato o controllato.\n\nL’oggetto dell’attiva può diventare soggetto della passiva.\n\nEssere + participio: è cucita, è stata cucita.\n\nIl participio concorda con il soggetto: le gonne sono cucite.\n\nVenire nei tempi semplici; andare può esprimere necessità; si può avere valore passivante.\n\nPuò indicare chi compie l’azione oppure rimanere omesso."
  ],
  "parole|Verbi · Riflessivo": [
    "ripasso-66.m4a",
    "Una forma riflessiva collega l’azione al soggetto attraverso mi, ti, si, ci o vi; il significato della frase permette di distinguere i diversi usi.\n\nLa particella è oggetto: Lia si pettina.\n\nLa particella indica il destinatario: Lia si allaccia le scarpe.\n\nPiù soggetti compiono l’azione l’uno verso l’altro: si salutano.\n\nNormalmente usano essere; il participio concorda con il soggetto.\n\nAccorgersi è pronominale; si lavora è impersonale; si vendono può essere passivante."
  ],
  "parole|Verbi · Verbi servili": [
    "ripasso-67.m4a",
    "Potere, dovere e volere accompagnano un infinito e precisano possibilità, necessità o volontà.\n\nServile + infinito → devo tagliare; uso autonomo → devo dieci euro.\n\nLa persona, il modo e il tempo si leggono nel servile.\n\nNei composti controlla l’ausiliare dell’infinito e la posizione dei pronomi.\n\nDistingui l’uso servile da quello autonomo e osserva il significato della negazione."
  ],
  "parole|Verbi · Verbi impersonali": [
    "ripasso-68.m4a",
    "Un verbo impersonale presenta un fatto senza riferirlo a un soggetto determinato: piove, bisogna aspettare, si lavora.\n\nPiove: nessun soggetto personale; si vendono tessuti: costruzione passivante.\n\nI verbi atmosferici sono normalmente alla terza persona singolare.\n\nDistingui si studia da si vendono libri, dove libri è soggetto.\n\nNei composti controlla ausiliare e concordanze: si è lavorato, si è arrivati."
  ],
  "parole|Verbi · indicativo passato prossimo": [
    "ripasso-69.m4a",
    "Il passato prossimo presenta un fatto passato come compiuto e spesso lo mette in rapporto con la situazione presente.\n\nPresente dell’ausiliare + participio: ho cucito; sono partita.\n\nControlla se il verbo richiede avere oppure essere.\n\nCon essere concorda con il soggetto; con le ho viste concorda con il pronome oggetto.\n\nDistingui il fatto concluso dallo sfondo all’imperfetto e dal fatto anteriore al trapassato."
  ],
  "parole|Verbi · indicativo trapassato prossimo": [
    "ripasso-70.m4a",
    "Il trapassato prossimo indica un fatto già compiuto prima di un altro momento passato.\n\nImperfetto dell’ausiliare + participio: avevo preparato, ero partita.\n\nUnisci imperfetto dell’ausiliare e participio: avevo cantato, ero partito.\n\nCon essere accorda il participio al soggetto.\n\nDistingui l’anteriorità compiuta dallo svolgimento espresso dall’imperfetto."
  ],
  "parole|Verbi · indicativo trapassato remoto": [
    "ripasso-71.m4a",
    "Il trapassato remoto indica un fatto compiuto prima di un evento al passato remoto, soprattutto in subordinate temporali della narrazione.\n\nPassato remoto dell’ausiliare + participio: ebbe finito, fu partita.\n\nUnisci passato remoto dell’ausiliare e participio: ebbe cantato, fu partito.\n\nCercalo soprattutto dopo appena, dopo che e non appena.\n\nÈ soprattutto narrativo; non sostituisce liberamente il trapassato prossimo."
  ],
  "parole|Verbi · indicativo futuro anteriore": [
    "ripasso-72.m4a",
    "Il futuro anteriore presenta un fatto che sarà già compiuto prima di un altro momento futuro; può anche esprimere una supposizione sul passato.\n\nFuturo dell’ausiliare + participio: avrò cucito, sarà uscita.\n\nUsa futuro dell’ausiliare e participio: avrò finito, sarò partito.\n\nPuò esprimere una supposizione sul passato: sarà uscito.\n\nControlla ausiliare, accordo e rapporto con il futuro semplice."
  ],
  "parole|Verbi · congiuntivo passato": [
    "ripasso-73.m4a",
    "Il congiuntivo passato presenta un fatto anteriore rispetto a una reggente presente che richiede il congiuntivo.\n\nAusiliare al congiuntivo presente + participio passato.\n\nPuò indicare un fatto precedente a una reggente al presente.\n\nAbbia cucito; sia arrivata.\n\nArrivi è presente; sia arrivata è passato.\n\nCon essere considera il soggetto; con avere verifica i pronomi oggetto anteposti."
  ],
  "parole|Verbi · congiuntivo trapassato": [
    "ripasso-74.m4a",
    "Il congiuntivo trapassato esprime anteriorità rispetto a un passato e compare nelle ipotesi non realizzate del passato.\n\nAusiliare al congiuntivo imperfetto + participio passato.\n\nPuò indicare un fatto precedente a un riferimento passato.\n\nCompare in condizioni non realizzate nel passato: se avessi studiato.\n\nFosse arrivata è congiuntivo; era arrivata è indicativo.\n\nCon essere considera il soggetto; controlla i pronomi oggetto anteposti."
  ],
  "parole|Verbi · condizionale passato": [
    "ripasso-75.m4a",
    "Il condizionale passato presenta una possibilità non realizzata nel passato oppure un fatto futuro visto da un momento passato.\n\nAusiliare al condizionale presente + participio passato.\n\nPuò esprimere una conseguenza non realizzata: avrei cucito.\n\nDisse che sarebbe partita: la partenza è successiva al momento del discorso.\n\nLa scelta dipende dal verbo: avrei cucito, sarei partita.\n\nCon essere il participio concorda normalmente con il soggetto."
  ],
  "parole|Verbi · infinito presente": [
    "ripasso-76.m4a",
    "L’infinito presente nomina un’azione senza indicare da solo chi la compie: cantare, leggere, dormire.\n\nForma semplice e tempo relativo → prometto di cucire domani.\n\nRiconosci -are, -ere e -ire: cantare, temere, dormire.\n\nUsalo dopo servili e nelle costruzioni richieste, come iniziare a leggere.\n\nDistingui cantare da avere cantato; con i pronomi scrivi cantarlo e prepararsi."
  ],
  "parole|Verbi · infinito passato": [
    "ripasso-77.m4a",
    "L’infinito passato presenta un’azione già compiuta rispetto al fatto espresso dalla reggente: avere cantato, essere partito.\n\nAusiliare all’infinito + participio → aver cucito, essere arrivata.\n\nUnisci avere o essere all’infinito e il participio: avere cantato, essere partito.\n\nCon essere concorda con il soggetto: essere arrivata, essere arrivati.\n\nControlla soggetto e anteriorità: dopo aver letto, ma prima di leggere."
  ],
  "parole|Verbi · gerundio presente": [
    "ripasso-78.m4a",
    "Il gerundio presente collega un’azione a un’altra, spesso indicando contemporaneità, modo, mezzo, causa o condizione.\n\nForma semplice → confrontando; osserva il rapporto con la reggente.\n\nUsa -ando o -endo: cantando, temendo, dormendo.\n\nIl soggetto coincide normalmente con quello della reggente e deve essere chiaro.\n\nDistingui contemporaneità e anteriorità; riconosci sto leggendo come azione in corso."
  ],
  "parole|Verbi · gerundio passato": [
    "ripasso-79.m4a",
    "Il gerundio passato collega alla reggente un’azione già compiuta: avendo cantato, essendo partito.\n\nGerundio dell’ausiliare + participio → avendo controllato.\n\nUnisci avendo o essendo al participio: avendo letto, essendo partito.\n\nMantieni chiaro il soggetto condiviso fra gerundio e reggente.\n\nCon essere concorda il participio; con i pronomi scrivi avendolo ed essendosi."
  ]
});
    const audioData = audioLessons[lesson.area + '|' + lesson.topic];
    const audio = audioData ? '<section class="theory-audio"><h3>Ascolta il ripasso</h3><audio controls preload="none" aria-label="Ripasso audio" src="audio/' + esc(audioData[0]) + '"></audio><details><summary>Leggi il testo del ripasso</summary>' + audioData[1].split(/\n\s*\n/).map(p => '<p>' + esc(p) + '</p>').join('') + '</details></section>' : '';
    const text = lesson.sections.map((section, index) => '<section class="theory-part" id="lesson-part-' + index + '"><h3>' + esc(section.title) + '</h3>' + section.text.split(/\n\s*\n/).map(p => '<p>' + esc(p) + '</p>').join('') + (section.examples || []).map(item => example(item)).join('') + table(section) + '</section>').join('');
    host.innerHTML = learningHeader(lesson, 'theory') + '<article class="theory-lesson" data-theory-topic="' + esc(topicValue(lesson)) + '" data-area="' + esc(lesson.area) + '"><div class="theory-anchor"><h3>L’esempio da ricordare</h3>' + example(lesson.anchor) + '<p class="theory-memory">' + esc(lesson.anchor.memory) + '</p></div>' + diagram(lesson) + supportText + audio + translations + '<div class="theory-focus"><h3>Il tuo livello: ' + esc(levelNames[state.level]) + '</h3><p>' + esc(focus.focus) + '</p>' + example(focus.example) + '</div><div id="fullTheory"' + (mode === 'pei' ? ' hidden' : '') + '><p class="theory-lead">' + esc(lesson.lead) + '</p>' + comic + '<h3>Che cosa imparerai</h3>' + list(lesson.objectives) + text + '<section class="theory-part"><h3>Nel tuo laboratorio</h3>' + example(lesson.trackExamples[state.track] || lesson.trackExamples.moda) + '</section><section class="theory-part"><h3>Errori da evitare</h3>' + lesson.pitfalls.map(item => '<div class="theory-pitfall"><p><strong>Da rivedere:</strong> ' + esc(item.mistake) + '</p><p><strong>Correzione:</strong> ' + esc(item.correction) + '</p><p>' + esc(item.why) + '</p></div>').join('') + '</section></div><div class="learning-next"><p>Prova a spiegare la regola senza guardare gli esempi.</p><button id="goReview" type="button" data-learning-go="review">Passa al ripasso</button></div></article>';
    host.querySelector('[data-expand-theory]')?.addEventListener('click', event => { $('#fullTheory').hidden = false; event.currentTarget.hidden = true; window.AtelierTranslation?.updateTheory(host,lesson); });
  }
  function renderReview(lesson) {
    host.innerHTML = learningHeader(lesson, 'review') + '<article class="theory-review" data-theory-topic="' + esc(topicValue(lesson)) + '">' + diagram(lesson) + '<h3>Le cose da ricordare</h3>' + list(lesson.recap) + '<h3>Prova a rispondere</h3><div class="review-questions">' + lesson.review.map((item,index) => '<details><summary>' + esc(item.question) + '</summary><p>' + esc(item.answer) + '</p></details>').join('') + '</div><div class="learning-next"><a href="#teoria/' + slug(lesson) + '">Rileggi la spiegazione</a><button id="goPractice" type="button" data-learning-go="practice">Passa agli esercizi</button></div><p class="deepstrad-reference">Le pillole di grammatica sono in <a href="https://deepstrad.stradilab.org/" target="_blank" rel="noopener noreferrer">Deepstrad</a>.</p></article>';
  }
  function catalogue() {
    const state = bridge.state(), available = new Set(bridge.topics().map(item => item.value));
    const found = lessons.filter(lesson => available.has(topicValue(lesson)) && normalize(lesson.topic + ' ' + lesson.lead).includes(normalize(search)));
    const current = selected();
    host.innerHTML = '<h1 id="theoryHeading">Teoria e ripasso</h1><p>Una lezione per ogni argomento: esempio guida, infografica, spiegazioni e ripasso.</p>' + (current ? '<div class="theory-current"><h2>' + esc(current.topic) + '</h2><p>Livello ' + esc(levelNames[state.level]) + '</p><button type="button" data-theory-slug="' + slug(current) + '">Riprendi la teoria</button></div>' : '') + '<label class="theory-search">Cerca un argomento<input id="theorySearch" type="search" value="' + esc(search) + '" placeholder="Per esempio: articolo, soggetto, causali" aria-controls="theoryCatalogue"></label><p id="theoryCount" role="status">' + found.length + (found.length === 1 ? ' argomento' : ' argomenti') + '</p><div id="theoryCatalogue">' + Object.entries(titles).map(([area,title]) => {const group=found.filter(lesson=>lesson.area===area);return group.length?'<section class="theory-group"><h2>'+esc(title)+'</h2><ul>'+group.map(lesson=>'<li><button type="button" data-theory-slug="'+slug(lesson)+'"><span>'+esc(lesson.topic)+'</span><span class="theory-open" aria-hidden="true">Leggi</span></button></li>').join('')+'</ul></section>':''}).join('') + (!found.length ? '<p>Nessun argomento trovato. Prova una parola più breve.</p>' : '') + '</div><p class="deepstrad-reference">Le pillole di grammatica sono in <a href="https://deepstrad.stradilab.org/" target="_blank" rel="noopener noreferrer">Deepstrad</a>.</p>';
    $('#theorySearch').addEventListener('input', event => {
      search = event.target.value;
      const at = event.target.selectionStart;
      catalogue();
      $('#theorySearch').focus({preventScroll:true});
      $('#theorySearch').setSelectionRange(at, at);
    });
  }
  function render() {
    const hash = location.hash.slice(1);
    const match = hash.match(/^(teoria|ripasso)\/(.+)$/);
    if (match && bySlug.has(match[2])) {
      const lesson = bySlug.get(match[2]);
      choose(lesson);
      if (match[1] === 'ripasso') renderReview(lesson); else renderLesson(lesson);
      window.AtelierTranslation?.updateTheory(host,lesson);
    } else catalogue();
    const state = bridge.state();
    const stage = hash.startsWith('ripasso/') ? 'review' : hash.startsWith('teoria/') ? 'theory' : hash === 'work' ? (state.assessment ? 'assessment' : 'practice') : hash === 'home' || !hash || hash === 'learningSetup' ? 'level' : 'theory';
    flow.hidden = ['progress','teacher'].includes(hash);
    flow.querySelectorAll('button').forEach(button => {
      if (button.dataset.learningGo === stage) button.setAttribute('aria-current','step'); else button.removeAttribute('aria-current');
      button.disabled = !state.topic && !['level','topic'].includes(button.dataset.learningGo);
    });
    if (hash !== lastRoute && ['teoria','ripasso'].some(prefix=>hash.startsWith(prefix+'/'))) { host.tabIndex=-1;host.focus({preventScroll:true});host.scrollIntoView({block:'start'}); }
    lastRoute = hash;
  }
  host.addEventListener('click', event => {
    const lessonButton = event.target.closest('[data-theory-slug]');
    if (lessonButton) { const lesson=bySlug.get(lessonButton.dataset.theorySlug);if(lesson&&choose(lesson))go('theory'); }
    const next = event.target.closest('[data-learning-go]');
    if (next) go(next.dataset.learningGo);
  });
  host.addEventListener('toggle', event => { if(event.target.matches('.review-questions details')) { const lesson=selected(); if(lesson) window.AtelierTranslation?.updateTheory(host,lesson); } }, true);
  for (const selector of ['#topic','#level','#path']) $(selector).addEventListener('change', () => { storeSelection();$('#learningNotice').textContent='';render(); });
  document.addEventListener('atelier-topics-updated', render);
  document.addEventListener('atelier-learning-work', render);
  document.addEventListener('atelier-translation-changed', () => { const lesson=selected(); if(lesson && /^(teoria|ripasso)\//.test(location.hash.slice(1))) window.AtelierTranslation?.updateTheory(host,lesson); });
  window.addEventListener('hashchange', render);
  window.AtelierAdapter.subscribe(() => { restoreSelection();render(); });
  window.AtelierTheory = {start:()=>go('theory'),go,slug,lessons};
  restoreSelection();render();
})();
