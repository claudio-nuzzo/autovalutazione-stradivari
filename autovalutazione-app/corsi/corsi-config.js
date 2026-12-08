/* Corsi di autoformazione docenti da 10 ore: contenuti generati con NotebookLM e adattati da StradiLab. */
(function (w) {
  w.StradilabCorsi = {
    passMark: 21,
    hours: 10,
    schoolYear: '2026/27',
    list: [
      {
        slug: 'digcomp',
        title: 'DigComp 3.0 a scuola',
        subtitle: 'Competenze digitali, intelligenza artificiale e pensiero critico',
        content: 'corsi/digcomp-3-0.html',
        test: 'corsi/digcomp-3-0-verifica.json',
        sources: 'Webinar di L. Redaelli, A. Tosolini, L. Biancato; G. Adorni e S. Troia; C. De Napoli, L. De Biaggi, A. Rucci (Deascuola); quadro DigComp 3.0, JRC 2025.',
        areas: 'Le 5 aree e le 21 competenze DigComp 3.0 · livelli di padronanza · IA trasversale · valutazione di processo · attività per la classe · Linee guida e governance d’istituto.'
      },
      {
        slug: 'ia-scuola',
        title: 'Intelligenza artificiale a scuola',
        subtitle: 'Che cosa si può fare e che cosa è vietato: D.M. 215/2026, AI Act, GDPR',
        content: 'corsi/ia-scuola.html',
        test: 'corsi/ia-scuola-verifica.json',
        sources: 'Webinar e documenti sul D.M. 215/2026, sul Regolamento europeo sull’IA (AI Act) e sulle Linee guida ministeriali.',
        areas: 'Quadro normativo europeo e nazionale · usi consentiti, ad alto rischio e vietati · protezione dei dati · ruolo del docente e degli organi collegiali · progettazione di attività conformi.'
      },
      {
        slug: 'pratiche',
        ready: false,
        title: 'Pratiche didattiche alle superiori',
        subtitle: 'Gestione della classe, inclusione, competenze socio-emotive',
        content: 'corsi/pratiche-didattiche.html',
        test: 'corsi/pratiche-didattiche-verifica.json',
        sources: 'Webinar 2025-2026 di Erickson, Zanichelli, Deascuola e Scuola Oltre su gestione della classe, PEI, competenze non cognitive, benessere e intercultura.',
        areas: 'Gestione della classe e clima d’aula · benessere del docente · competenze socio-emotive (L. 22/2025) · PEI e inclusione · intercultura e disuguaglianze · didattica attiva.'
      }
    ],
    find(slug) { return this.list.find(course => course.slug === slug) || null; },
    storageKey(slug, email) {
      return `stradilab-corso:v1:${email ? String(email).toLowerCase() : 'ospite'}:${slug}`;
    },
    read(slug, email) {
      try { return JSON.parse(localStorage.getItem(this.storageKey(slug, email)) || 'null') || {}; }
      catch (_) { return {}; }
    }
  };
})(window);
