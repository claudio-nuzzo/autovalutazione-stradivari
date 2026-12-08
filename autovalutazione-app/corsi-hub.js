/* Sezione «Corsi docenti · 10 ore»: schede dei corsi con avanzamento letto dal dispositivo. */
(() => {
  const C = window.StradilabCorsi;
  if (!C) return;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
  function render() {
    const email = window.StradivariUser?.email;
    const grid = document.getElementById('corsiGrid');
    if (!grid) return;
    grid.innerHTML = C.list.map(course => {
      if (course.ready === false) return `<article class="corso-card is-soon"><div class="corso-card-top"><span class="app-number">CORSO · ${C.hours} ORE · IN PREPARAZIONE</span><h3>${esc(course.title)}</h3><p>${esc(course.subtitle)}</p></div><p class="corso-card-areas">${esc(course.areas)}</p><div class="corso-card-foot"><span class="corso-status">Disponibile a breve</span></div></article>`;
      const state = C.read(course.slug, email);
      const done = Object.values(state.modules || {}).filter(Boolean).length;
      const passed = Boolean(state.test?.passed);
      const status = state.certificateAt ? 'Attestato creato' : passed ? `Verifica superata · ${state.test.best}/30` : done ? `${done} moduli completati` : 'Da iniziare';
      return `<article class="corso-card"><div class="corso-card-top"><span class="app-number">CORSO · ${C.hours} ORE · VERIFICA 30 DOMANDE</span><h3>${esc(course.title)}</h3><p>${esc(course.subtitle)}</p></div><p class="corso-card-areas">${esc(course.areas)}</p><div class="corso-card-foot"><span class="corso-status ${passed ? 'ok' : ''}">${esc(status)}</span><a class="btn" href="corso.html?c=${encodeURIComponent(course.slug)}">${done || passed ? 'Riprendi il corso' : 'Inizia il corso'} →</a></div></article>`;
    }).join('');
  }
  function visibility() {
    const teacher = document.body.dataset.profile === 'docente' || localStorage.getItem('stradivari-profile') === 'docente';
    document.querySelectorAll('.corsi-docenti-tab, .corsi-docenti-label, .course-base-note').forEach(node => { node.hidden = !teacher; });
    if (!teacher && document.getElementById('tab-corsi-docenti')?.classList.contains('active')) document.querySelector('[data-tab="studio"]')?.click();
  }
  document.addEventListener('profilechange', () => { visibility(); render(); });
  document.addEventListener('stradivari-login', render);
  document.addEventListener('stradivari-drive-restored', render);
  window.addEventListener('pageshow', render);
  visibility(); render();
})();
