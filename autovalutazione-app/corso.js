/* Corsi docenti da 10 ore: moduli (contenuti NotebookLM adattati), verifica finale e attestato. */
(() => {
  'use strict';
  const C = window.StradilabCorsi;
  const slug = new URLSearchParams(location.search).get('c');
  const course = C?.find(slug);
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  if (course && course.ready === false) {
    document.querySelector('.course-main').innerHTML = `<div class="notice"><strong>${course.title}: corso in preparazione.</strong> I contenuti saranno disponibili a breve. Torna a <a href="./#corsi-docenti">Didattica e metodi</a>.</div>`;
    return;
  }
  if (!course) {
    document.querySelector('.course-main').innerHTML = '<div class="notice"><strong>Corso non trovato.</strong> Torna a <a href="./#corsi-docenti">Didattica e metodi</a> e scegli un corso.</div>';
    return;
  }

  let user = null;
  let state = {};
  let modules = [];
  let current = null;
  let test = [];
  let attempt = null;
  let followLock = 0;

  document.title = `${course.title} · Corso docenti · Stradivari`;
  $('courseTitle').textContent = course.title;
  $('courseSubtitle').textContent = course.subtitle;
  $('courseHours').textContent = C.hours;
  $('passMark').textContent = C.passMark;

  const key = () => C.storageKey(slug, user?.email);
  function load() {
    state = C.read(slug, user?.email);
    state.modules = state.modules && typeof state.modules === 'object' ? state.modules : {};
  }
  function save() {
    state.updatedAt = new Date().toISOString();
    try { localStorage.setItem(key(), JSON.stringify(state)); } catch (_) { /* spazio esaurito: il corso resta utilizzabile */ }
    render();
  }

  /* ---------- Moduli ---------- */
  const frame = $('courseFrame');
  frame.addEventListener('load', () => {
    const doc = frame.contentDocument;
    if (!doc) return;
    const link = doc.createElement('link');
    link.rel = 'stylesheet'; link.href = new URL('corsi/corso-contenuti.css?v=2', location.href).href;
    doc.head.appendChild(link);
    // L'attestato è gestito solo dal portale: si nascondono i pulsanti equivalenti del sito generato.
    doc.querySelectorAll('button, a').forEach(node => {
      if (/attestat/i.test(node.textContent || '')) node.style.display = 'none';
    });
    modules = findModules(doc);
    if (!current && modules.length) current = modules[0].id;
    // I pulsanti «completato» del sito generato aggiornano anche l'avanzamento del portale.
    doc.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || !/complet/i.test(button.textContent || '')) return;
      const section = button.closest('section[id]');
      if (section && modules.some(item => item.id === section.id)) { state.modules[section.id] = true; save(); }
    });
    // Il modulo corrente segue la lettura.
    if ('IntersectionObserver' in frame.contentWindow) {
      const observer = new frame.contentWindow.IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible && visible.target.id !== current && Date.now() > followLock) { current = visible.target.id; render(); }
      }, {rootMargin: '-20% 0px -60% 0px'});
      modules.forEach(item => observer.observe(item.node));
    }
    render();
    // Alcuni siti completano la struttura dopo il caricamento: si ricontrolla una volta.
    setTimeout(() => { const again = findModules(doc); if (again.length > modules.length) { modules = again; render(); } }, 1500);
  });
  frame.src = course.content;

  function findModules(doc) {
    const seen = new Set();
    let nodes = [...doc.querySelectorAll('section[id], article[id], div[id].module, div[id].section')]
      .filter(node => node.querySelector('h1, h2') && !node.parentElement.closest('section[id], article[id]'));
    if (nodes.length < 3) nodes = [...doc.querySelectorAll('h2')];
    return nodes.map((node, index) => {
      if (!node.id) node.id = `modulo-${index + 1}`;
      const heading = node.matches('h1, h2') ? node : node.querySelector('h1, h2');
      const title = (heading?.textContent || `Modulo ${index + 1}`).replace(/\s+/g, ' ').trim().slice(0, 120);
      return {id: node.id, title, node};
    }).filter(item => !seen.has(item.id) && seen.add(item.id));
  }

  function openModule(id) {
    const item = modules.find(entry => entry.id === id);
    if (!item) return;
    current = id;
    followLock = Date.now() + 1500;
    const doc = frame.contentDocument;
    const trigger = doc.querySelector(`a[href="#${CSS.escape(id)}"], [data-target="${CSS.escape(id)}"], [data-section="${CSS.escape(id)}"], [aria-controls="${CSS.escape(id)}"]`);
    if (trigger) trigger.click();
    item.node.scrollIntoView({behavior: 'auto', block: 'start'});
    render();
  }

  $('moduleList').addEventListener('click', event => {
    const button = event.target.closest('[data-module]');
    if (button) openModule(button.dataset.module);
  });
  $('markModule').addEventListener('click', () => {
    if (!current) return;
    state.modules[current] = !state.modules[current];
    save();
    if (state.modules[current]) {
      const next = modules.find(item => !state.modules[item.id]);
      if (next) openModule(next.id);
    }
  });

  /* ---------- Viste ---------- */
  document.querySelector('.course-steps').addEventListener('click', event => {
    const step = event.target.closest('[data-view]');
    if (step) show(step.dataset.view);
  });
  function show(view) {
    document.querySelectorAll('.course-step').forEach(step => step.classList.toggle('active', step.dataset.view === view));
    document.querySelectorAll('.course-view').forEach(section => { section.hidden = section.id !== `view-${view}`; });
    if (view === 'verifica') renderTest();
    history.replaceState(null, '', `?c=${slug}#${view}`);
  }

  /* ---------- Verifica finale ---------- */
  const shuffle = list => {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
    return copy;
  };
  const indexes = n => [...Array(n).keys()];
  function newAttempt() {
    attempt = {
      order: test.map(item => {
        if (item.type === 'single' || item.type === 'multi') return shuffle(indexes(item.options.length));
        if (item.type === 'match') return shuffle(indexes(item.right.length));
        if (item.type === 'order') return shuffle(indexes(item.steps.length));
        return null;
      }),
      answers: test.map(() => null),
      submitted: false
    };
  }
  fetch(course.test, {cache: 'no-cache'}).then(response => response.ok ? response.json() : Promise.reject()).then(data => {
    test = Array.isArray(data) ? data.filter(valid) : [];
    newAttempt();
    renderTest();
  }).catch(() => { test = []; renderTest(); });

  function valid(item) {
    if (!item || typeof item.q !== 'string') return false;
    if (item.type === 'single' || item.type === 'multi') return Array.isArray(item.options) && Array.isArray(item.answer) && item.answer.every(i => Number.isInteger(i) && i >= 0 && i < item.options.length);
    if (item.type === 'truefalse') return typeof item.answer === 'boolean';
    if (item.type === 'match') return Array.isArray(item.left) && Array.isArray(item.right) && item.left.length === item.right.length;
    if (item.type === 'order') return Array.isArray(item.steps) && item.steps.length > 2;
    return false;
  }

  const labels = {single: 'Una risposta', multi: 'Più risposte corrette', truefalse: 'Vero o falso', match: 'Abbinamento', order: 'Sequenza'};
  function renderTest() {
    const form = $('testForm');
    const done = modules.length && modules.every(item => state.modules[item.id]);
    $('testGate').innerHTML = done
      ? '<strong>Hai completato tutti i moduli.</strong> Rispondi a tutte le domande e poi correggi la verifica.'
      : '<strong>Consiglio:</strong> completa prima i moduli. Puoi comunque provare la verifica, ma l’attestato richiede anche tutti i moduli completati.';
    if (!test.length) { form.innerHTML = '<p class="notice">La verifica non è ancora disponibile.</p>'; return; }
    if (!attempt) newAttempt();
    form.innerHTML = test.map((item, n) => {
      const order = attempt.order[n];
      const given = attempt.answers[n];
      const name = `q${n}`;
      let body = '';
      if (item.type === 'single' || item.type === 'multi') {
        const type = item.type === 'single' ? 'radio' : 'checkbox';
        body = order.map(i => `<label class="test-option"><input type="${type}" name="${name}" value="${i}" ${(given || []).includes(i) ? 'checked' : ''} ${attempt.submitted ? 'disabled' : ''}><span>${esc(item.options[i])}</span></label>`).join('');
      } else if (item.type === 'truefalse') {
        body = [['true', 'Vero'], ['false', 'Falso']].map(([value, label]) => `<label class="test-option inline"><input type="radio" name="${name}" value="${value}" ${given === (value === 'true') ? 'checked' : ''} ${attempt.submitted ? 'disabled' : ''}><span>${label}</span></label>`).join('');
      } else if (item.type === 'match') {
        body = `<div class="test-match">${item.left.map((left, row) => `<label><span>${esc(left)}</span><select name="${name}-${row}" ${attempt.submitted ? 'disabled' : ''}><option value="">Scegli…</option>${order.map(i => `<option value="${i}" ${given?.[row] === i ? 'selected' : ''}>${esc(item.right[i])}</option>`).join('')}</select></label>`).join('')}</div>`;
      } else if (item.type === 'order') {
        body = `<div class="test-order">${order.map(i => `<label><select name="${name}-${i}" ${attempt.submitted ? 'disabled' : ''}><option value="">Posizione</option>${item.steps.map((_, pos) => `<option value="${pos}" ${given?.[i] === pos ? 'selected' : ''}>${pos + 1}°</option>`).join('')}</select><span>${esc(item.steps[i])}</span></label>`).join('')}</div>`;
      }
      const outcome = attempt.submitted ? (score(item, given) ? '<p class="test-feedback ok"><strong>Corretta.</strong> ' : '<p class="test-feedback ko"><strong>Non corretta.</strong> ') + esc(item.explain || '') + solution(item) + '</p>' : '';
      return `<fieldset class="test-item ${attempt.submitted ? (score(item, given) ? 'is-ok' : 'is-ko') : ''}"><legend><span>${String(n + 1).padStart(2, '0')}</span><small>${labels[item.type]}</small></legend><p class="test-q">${esc(item.q)}</p>${body}${outcome}</fieldset>`;
    }).join('') + `<div class="test-actions">${attempt.submitted ? '<button class="btn" type="button" id="retryTest">Nuovo tentativo</button>' : '<button class="btn" type="submit">Correggi la verifica</button>'}<span>${attempt.answers.filter(answered).length}/${test.length} risposte</span></div>`;
    const best = state.test;
    $('testResult').innerHTML = best ? `<div class="test-result ${best.passed ? 'passed' : ''}"><strong>${best.passed ? 'Verifica superata' : 'Verifica non ancora superata'}</strong><span>Miglior risultato: ${best.best}/${test.length} · ultimo tentativo ${esc(best.lastScore)}/${test.length} · tentativi: ${best.attempts}</span></div>` : '';
  }
  function solution(item) {
    if (item.type === 'single' || item.type === 'multi') return ` <em>Risposta: ${item.answer.map(i => esc(item.options[i])).join(' · ')}.</em>`;
    if (item.type === 'truefalse') return ` <em>Risposta: ${item.answer ? 'vero' : 'falso'}.</em>`;
    if (item.type === 'match') return ` <em>${item.left.map((left, i) => `${esc(left)} → ${esc(item.right[i])}`).join(' · ')}.</em>`;
    if (item.type === 'order') return ` <em>Ordine: ${item.steps.map((step, i) => `${i + 1}. ${esc(step)}`).join(' ')}</em>`;
    return '';
  }
  function answered(value) {
    if (value === null || value === undefined) return false;
    if (Array.isArray(value)) return value.length > 0 && value.every(v => v !== null && v !== undefined);
    if (typeof value === 'object') return Object.values(value).length > 0 && Object.values(value).every(v => v !== null && v !== '');
    return true;
  }
  function score(item, given) {
    if (given === null || given === undefined) return false;
    if (item.type === 'single' || item.type === 'multi') {
      const a = [...given].sort().join(','), b = [...item.answer].sort().join(',');
      return a === b;
    }
    if (item.type === 'truefalse') return given === item.answer;
    if (item.type === 'match') return item.left.every((_, row) => given[row] === row);
    if (item.type === 'order') return item.steps.every((_, i) => given[i] === i);
    return false;
  }
  function collect(n) {
    const item = test[n], form = $('testForm'), name = `q${n}`;
    if (item.type === 'single' || item.type === 'multi') {
      const values = [...form.querySelectorAll(`input[name="${name}"]:checked`)].map(input => Number(input.value));
      return values.length ? values : null;
    }
    if (item.type === 'truefalse') {
      const checked = form.querySelector(`input[name="${name}"]:checked`);
      return checked ? checked.value === 'true' : null;
    }
    if (item.type === 'match') {
      const values = {};
      item.left.forEach((_, row) => { const v = form.elements[`${name}-${row}`]?.value; values[row] = v === '' || v === undefined ? null : Number(v); });
      return Object.values(values).some(v => v !== null) ? values : null;
    }
    if (item.type === 'order') {
      const values = {};
      item.steps.forEach((_, i) => { const v = form.elements[`${name}-${i}`]?.value; values[i] = v === '' || v === undefined ? null : Number(v); });
      return Object.values(values).some(v => v !== null) ? values : null;
    }
    return null;
  }
  $('testForm').addEventListener('change', event => {
    const match = event.target.name?.match(/^q(\d+)/);
    if (!match || attempt.submitted) return;
    attempt.answers[Number(match[1])] = collect(Number(match[1]));
    const counter = document.querySelector('.test-actions span');
    if (counter) counter.textContent = `${attempt.answers.filter(answered).length}/${test.length} risposte`;
  });
  $('testForm').addEventListener('submit', event => {
    event.preventDefault();
    test.forEach((_, n) => { attempt.answers[n] = collect(n); });
    const missing = attempt.answers.map((value, n) => answered(value) ? null : n + 1).filter(Boolean);
    if (missing.length) { $('testResult').innerHTML = `<div class="test-result"><strong>Mancano ${missing.length} risposte</strong><span>Domande: ${missing.join(', ')}.</span></div>`; return; }
    attempt.submitted = true;
    const correct = test.reduce((sum, item, n) => sum + (score(item, attempt.answers[n]) ? 1 : 0), 0);
    const previous = state.test || {attempts: 0, best: 0};
    state.test = {attempts: previous.attempts + 1, lastScore: correct, best: Math.max(previous.best || 0, correct), passed: Boolean(previous.passed) || correct >= C.passMark, date: new Date().toISOString()};
    if (state.test.passed && !state.passedAt) state.passedAt = new Date().toLocaleDateString('it-IT', {year: 'numeric', month: 'long', day: 'numeric'});
    save();
    renderTest();
    $('testResult').scrollIntoView({behavior: 'smooth', block: 'center'});
  });
  $('testForm').addEventListener('click', event => {
    if (event.target.id !== 'retryTest') return;
    newAttempt(); renderTest(); window.scrollTo({top: $('view-verifica').offsetTop - 90, behavior: 'smooth'});
  });

  /* ---------- Attestato ---------- */
  function requirements() {
    const done = modules.length > 0 && modules.every(item => state.modules[item.id]);
    return [
      ['Accesso con account docente dell’Istituto', Boolean(user?.isDocente)],
      [`Moduli completati (${modules.filter(item => state.modules[item.id]).length}/${modules.length || '…'})`, done],
      [`Verifica finale superata (almeno ${C.passMark}/30)`, Boolean(state.test?.passed)],
      ['Dichiarazione delle 10 ore', Boolean(state.declared)]
    ];
  }
  $('declaration').addEventListener('change', event => { state.declared = event.target.checked; save(); });
  $('makeCertificate').addEventListener('click', makeCertificate);
  function makeCertificate() {
    if (requirements().some(([, ok]) => !ok)) return;
    const name = user.nome || user.email;
    const date = new Date().toLocaleDateString('it-IT', {year: 'numeric', month: 'long', day: 'numeric'});
    const report = $('pdfReport');
    report.innerHTML = `<article class="pdf-page certificate-page"><header class="certificate-header"><div class="certificate-school">Istituto di Istruzione Superiore “Antonio Stradivari”</div><div class="certificate-city">Cremona</div></header><main><h1>Attestazione di partecipazione al corso</h1><p class="certificate-subtitle">Corso di autoformazione docenti<br><strong>${esc(course.title)}</strong></p><p class="certificate-declaration">Si attesta che</p><h2 class="certificate-name">${esc(name)}</h2><p class="certificate-email">${esc(user.email)}</p><p class="certificate-copy">ha dichiarato di aver svolto il percorso autonomo di autoformazione «${esc(course.title)} — ${esc(course.subtitle)}», comprensivo di studio dei moduli, attività e verifica finale di 30 domande superata con ${state.test.best}/30 risposte corrette.</p><div class="certificate-facts"><div><span>Durata del percorso</span><strong>${C.hours} ore</strong></div><div><span>Verifica finale</span><strong>${state.test.best}/30</strong></div><div><span>Anno scolastico</span><strong>${C.schoolYear}</strong></div><div><span>Data</span><strong>${esc(date)}</strong></div></div><section class="certificate-areas"><h3>Contenuti del percorso</h3><p>${esc(course.areas)}</p></section><p class="certificate-framework">Fonti: ${esc(course.sources)} Contenuti elaborati con NotebookLM e adattati da StradiLab. Percorso riconducibile alla formazione in servizio, previa registrazione e validazione dell’Istituto.</p><section class="certificate-validation"><div><strong>Documento da inserire nel portale Formazione interna</strong><span>L’efficacia amministrativa è subordinata alla registrazione e alla validazione dell’Istituto.</span></div><div class="certificate-signature"><span>Spazio riservato alla validazione</span></div></section></main><footer>Documento generato dal portale “Didattica e metodi” · didattica.stradilab.org</footer></article>`;
    try {
      const bytes = window.StradilabCertificateArchive.pdfBytes(report);
      const url = URL.createObjectURL(new Blob([bytes], {type: 'application/pdf'}));
      const a = document.createElement('a');
      a.href = url; a.download = `Attestato-${slug}-${C.schoolYear.replace('/', '-')}.pdf`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      state.certificateAt = new Date().toISOString(); save();
      $('certificateStatus').textContent = 'Attestato creato. Caricalo nel portale Formazione interna per la validazione.';
    } catch (error) {
      $('certificateStatus').textContent = error.message || 'Non è stato possibile creare il PDF.';
    }
  }

  /* ---------- Render ---------- */
  function render() {
    const doneCount = modules.filter(item => state.modules[item.id]).length;
    $('moduleList').innerHTML = modules.map((item, index) => `<li><button type="button" data-module="${esc(item.id)}" class="${item.id === current ? 'active' : ''} ${state.modules[item.id] ? 'done' : ''}" aria-current="${item.id === current ? 'true' : 'false'}"><span>${state.modules[item.id] ? '✓' : index + 1}</span>${esc(item.title)}</button></li>`).join('');
    const active = modules.find(item => item.id === current);
    $('currentModule').textContent = active ? active.title : 'Contenuti del corso';
    $('markModule').disabled = !active;
    $('markModule').textContent = active && state.modules[active.id] ? 'Modulo completato ✓ (annulla)' : 'Segna il modulo come completato';
    const pct = Math.round((modules.length ? doneCount / modules.length * 80 : 0) + (state.test?.passed ? 20 : 0));
    $('courseProgressBar').style.width = `${pct}%`;
    $('courseProgressLabel').textContent = `${pct}% · ${doneCount}/${modules.length || '…'} moduli · verifica ${state.test?.passed ? 'superata' : 'da svolgere'}`;
    const reqs = requirements();
    $('certificateChecklist').innerHTML = reqs.map(([label, ok]) => `<li class="${ok ? 'ok' : ''}"><span>${ok ? '✓' : '○'}</span>${esc(label)}</li>`).join('');
    $('declaration').checked = Boolean(state.declared);
    $('makeCertificate').disabled = reqs.some(([, ok]) => !ok);
  }

  /* ---------- Accesso ---------- */
  load(); render();
  const initial = location.hash.replace('#', '');
  if (['verifica', 'attestato'].includes(initial)) show(initial);
  const startAuth = () => window.StradilabAuth?.init({
    progetto: '', minimo: 'nessuno', mount: 'sl-login',
    onReady: profile => {
      user = profile; load(); attempt = null; if (test.length) newAttempt();
      $('courseAuth').textContent = `Accesso verificato · ${profile.nome || profile.email} · ${profile.isDocente ? 'docente' : 'alunno'}`;
      render(); renderTest();
    },
    onDenied: () => { $('courseAuth').textContent = 'Accesso non abilitato: puoi seguire il corso come ospite, senza attestato.'; },
    onError: message => { $('courseAuth').textContent = `Accesso non disponibile (${message}). Puoi seguire il corso come ospite.`; }
  });
  if (window.google?.accounts) startAuth(); else window.addEventListener('load', startAuth, {once: true});

  window.StradilabCorso = {state: () => state, modules: () => modules};
})();
