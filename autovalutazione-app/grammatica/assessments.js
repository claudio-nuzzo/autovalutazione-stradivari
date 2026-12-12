(() => {
  'use strict';

  const defaults = {
    parole: 'Articolo',
    frase: 'Soggetto, predicato e oggetto',
    periodo: 'Principale, coordinate e subordinate'
  };
  const text = value => typeof value === 'string' && value.trim() !== '';
  const normalize = value => String(value ?? '').trim().toLocaleLowerCase('it').replace(/[’‘`]/g, "'").replace(/\s+/g, ' ');

  function defaultTopic(item) {
    return defaults[item.area] || '';
  }

  // These are exactly the three response shapes understood by engine.grade.
  function isGradable(item) {
    if (!item || item.custom || !text(item.id) || !text(item.prompt)) return false;
    if (item.kind === 'multipart') return Array.isArray(item.fields) && item.fields.length >= 2 && item.fields.length <= 8
      && item.fields.every(field => field && /^[a-z0-9-]+$/.test(field.id || '') && text(field.prompt) && /_{2,}/.test(field.prompt)
        && text(field.solution) && text(field.feedback) && Array.isArray(field.answers) && field.answers.length > 0 && field.answers.every(text))
      && new Set(item.fields.map(field => field.id)).size === item.fields.length;
    if (item.kind === 'choice') {
      return Array.isArray(item.options) && item.options.length >= 2 && item.options.every(text)
        && new Set(item.options.map(normalize)).size === item.options.length
        && Number.isInteger(item.answer) && item.answer >= 0 && item.answer < item.options.length;
    }
    if (item.kind === 'exact') return Array.isArray(item.answers) && item.answers.length > 0 && item.answers.every(text);
    if (item.kind === 'tokens') {
      return Array.isArray(item.tokens) && item.tokens.length > 0 && item.tokens.every(text)
        && Array.isArray(item.answer) && item.answer.length > 0
        && new Set(item.answer).size === item.answer.length
        && item.answer.every(index => Number.isInteger(index) && index >= 0 && index < item.tokens.length);
    }
    return false;
  }

  // A quoted solution in the instructions is useful practice, but not a final test.
  function isIndependent(item) {
    if (item.assessmentEligible === false) return false;
    if (item.kind === 'multipart') return item.fields.every(field => isIndependent({kind:'exact', prompt:field.prompt, answers:field.answers}));
    if (item.kind !== 'exact') return true;
    const quoted = [...item.prompt.matchAll(/«([^»]+)»/g)].map(match => normalize(match[1]));
    return !item.answers.some(answer => {
      const value = normalize(answer);
      if (quoted.includes(value)) return true;
      if (!/_{2,}/.test(item.prompt)) return false;
      const literal = value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const word = new RegExp('(?:^|[^\\p{L}\\p{N}])' + literal + '(?=$|[^\\p{L}\\p{N}])', 'u');
      if (new RegExp('infinito\\s+(?:presente|passato)\\s+di\\s+' + literal + '(?=$|[^\\p{L}\\p{N}])', 'u').test(normalize(item.prompt))) return true;
      return quoted.some(segment => !/_{2,}/.test(segment) && word.test(segment));
    });
  }

  function hash(value) {
    let result = 2166136261;
    for (const char of value) result = Math.imul(result ^ char.charCodeAt(0), 16777619);
    return result >>> 0;
  }

  function lemma(item) {
    return normalize(item.lemma || item.verb || (/^Verbi:/i.test(item.topic || '') ? item.topic.match(/ di (\S+)$/i)?.[1] : ''));
  }

  // Repeated copies of the same question must not inflate a short assessment.
  function signature(item) {
    return JSON.stringify([item.kind, normalize(item.prompt), (item.options || item.tokens || []).map(normalize)]);
  }

  function select({bank = [], area, topicGroup, path = 'standard', track = 'moda', curated = true, eligible = () => true} = {}) {
    const group = topicGroup || defaults[area] || '';
    const additionalVerbSets = {'Tempi verbali':'tempi-verbali-v2','Ausiliari':'ausiliari-v2','Transitività':'transitivita-v2','Passivo':'passivo-principale-v3','Verbi · Passivo':'passivo-v2','Riflessivo':'riflessivo-principale-v3','Verbi · Riflessivo':'riflessivo-v2','Verbi · Verbi servili':'servili-v2','Verbi · indicativo presente':'indicativo-presente-v2','Verbi · indicativo imperfetto':'indicativo-imperfetto-v2','Verbi · indicativo passato prossimo':'indicativo-passato-prossimo-v2','Verbi · indicativo trapassato prossimo':'indicativo-trapassato-prossimo-v2','Verbi · indicativo passato remoto':'indicativo-passato-remoto-v2','Verbi · indicativo trapassato remoto':'indicativo-trapassato-remoto-v2','Verbi · indicativo futuro semplice':'indicativo-futuro-semplice-v2','Verbi · indicativo futuro anteriore':'indicativo-futuro-anteriore-v2','Verbi · congiuntivo presente':'congiuntivo-presente-v2','Verbi · congiuntivo imperfetto':'congiuntivo-imperfetto-v2','Verbi · congiuntivo passato':'congiuntivo-passato-v2','Verbi · congiuntivo trapassato':'congiuntivo-trapassato-v2','Verbi · condizionale presente':'condizionale-presente-v2','Verbi · condizionale passato':'condizionale-passato-v2','Verbi · imperativo presente':'imperativo-presente-v2','Verbi · infinito presente':'infinito-presente-v2','Verbi · gerundio presente':'gerundio-presente-v2','Verbi · infinito passato':'infinito-passato-v2','Verbi · gerundio passato':'gerundio-passato-v2','Verbi · Verbi impersonali':'impersonali-v2','Verbi · Uso dei tempi':'uso-tempi-v2'};
    const additionalVerbKey = curated && path === 'standard' && area === 'parole' ? additionalVerbSets[group] : undefined;
    if (additionalVerbKey) {
      const test = bank.filter(item => item.assessmentSet === additionalVerbKey+'-pilota' && item.assessmentOnly === true && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b)=>a.assessmentOrder-b.assessmentOrder);
      const multi = bank.filter(item => item.assessmentSet === additionalVerbKey+'-multipart' && item.assessmentOnly === true && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b)=>a.assessmentOrder-b.assessmentOrder);
      if (test.length === 20 && new Set(test.map(item=>item.id)).size === 20 && multi.length === 4 && new Set([...test,...multi].map(item=>item.id)).size === 24) return {items:[...multi,...test],suggestedMinutes:30,label:'Verifica finale · '+group};
    }
    const additionalGrammarSets = {'frase|Oggetto':'oggetto-v2','frase|Agente e passivo':'agente-causa-efficiente-v2','periodo|Discorso diretto e indiretto':'discorso-v2','parole|Punteggiatura':'punteggiatura-v2','parole|Interiezioni':'interiezioni-v2','parole|Formazione delle parole':'formazione-v2','frase|Complemento partitivo':'partitivo-v2','frase|Soggetto, predicato e oggetto':'spo-v2','periodo|Principale e proposizioni':'principale-proposizioni-v2','periodo|Coordinate':'coordinate-v2','periodo|Modali':'modali-v2','periodo|Comparative':'comparative-v2','periodo|Subordinate e gradi':'subordinate-gradi-v2','periodo|Esplicite e implicite':'esplicite-implicite-v2','parole|Significato e registro':'significato-registro-v2','frase|Altri complementi':'altri-complementi-v2','periodo|Strumentali':'strumentali','periodo|Limitative':'limitative','periodo|Eccettuative':'eccettuative','periodo|Esclusive':'esclusive'};
    const additionalGrammarKey = curated && path === 'standard' ? additionalGrammarSets[area+'|'+group] : undefined;
    if (additionalGrammarKey) {
      const test = bank.filter(item => item.assessmentSet === additionalGrammarKey+'-pilota' && item.assessmentOnly === true && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b)=>a.assessmentOrder-b.assessmentOrder);
      const multi = bank.filter(item => item.assessmentSet === additionalGrammarKey+'-multipart' && item.assessmentOnly === true && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b)=>a.assessmentOrder-b.assessmentOrder);
      if (test.length === 20 && new Set(test.map(item=>item.id)).size === 20 && multi.length === 4 && new Set([...test,...multi].map(item=>item.id)).size === 24) return {items:[...multi,...test],suggestedMinutes:30,label:'Verifica finale · '+group};
    }
    const verbModePilot = curated && path === 'standard' && area === 'parole' && group === 'Modi verbali'
      ? bank.filter(item => item.assessmentSet === 'modi-verbali-v2-pilota' && item.assessmentOnly === true && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    const verbModeMultipart = curated && path === 'standard' && area === 'parole' && group === 'Modi verbali'
      ? bank.filter(item => item.assessmentSet === 'modi-verbali-v2-multipart' && item.assessmentOnly === true && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (verbModePilot.length === 20 && new Set(verbModePilot.map(item => item.id)).size === 20 && verbModeMultipart.length === 4 && new Set([...verbModePilot, ...verbModeMultipart].map(item => item.id)).size === 24) {
      return {items:[...verbModeMultipart,...verbModePilot], suggestedMinutes:30,label:'Verifica finale · '+group};
    }
    const pilot = curated && path === 'standard' && area === 'parole' && group === 'Articolo'
      ? bank.filter(item => item.assessmentSet === 'articolo-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const articleMultipart = curated && path === 'standard' && area === 'parole' && group === 'Articolo'
      ? bank.filter(item => item.assessmentSet === 'articolo-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (pilot.length === 20 && new Set(pilot.map(item => item.id)).size === 20 && articleMultipart.length === 4 && new Set([...pilot, ...articleMultipart].map(item => item.id)).size === 24) {
      return {items: [...articleMultipart, ...pilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (pilot.length === 20 && new Set(pilot.map(item => item.id)).size === 20) {
      return {items: pilot, suggestedMinutes: Math.ceil(pilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const nounPilot = curated && path === 'standard' && area === 'parole' && group === 'Nome'
      ? bank.filter(item => item.assessmentSet === 'nome-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const nounMultipart = curated && path === 'standard' && area === 'parole' && group === 'Nome'
      ? bank.filter(item => item.assessmentSet === 'nome-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (nounPilot.length === 20 && new Set(nounPilot.map(item => item.id)).size === 20 && nounMultipart.length === 4 && new Set([...nounPilot, ...nounMultipart].map(item => item.id)).size === 24) {
      return {items: [...nounMultipart, ...nounPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (nounPilot.length === 20 && new Set(nounPilot.map(item => item.id)).size === 20) {
      return {items: nounPilot, suggestedMinutes: Math.ceil(nounPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const spellingPilot = curated && path === 'standard' && area === 'parole' && group === 'Ortografia'
      ? bank.filter(item => item.assessmentSet === 'ortografia-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const spellingMultipart = curated && path === 'standard' && area === 'parole' && group === 'Ortografia'
      ? bank.filter(item => item.assessmentSet === 'ortografia-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (spellingPilot.length === 20 && new Set(spellingPilot.map(item => item.id)).size === 20 && spellingMultipart.length === 4 && new Set([...spellingPilot, ...spellingMultipart].map(item => item.id)).size === 24) {
      return {items: [...spellingMultipart, ...spellingPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (spellingPilot.length === 20 && new Set(spellingPilot.map(item => item.id)).size === 20) {
      return {items: spellingPilot, suggestedMinutes: Math.ceil(spellingPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const adjectivePilot = curated && path === 'standard' && area === 'parole' && group === 'Aggettivo'
      ? bank.filter(item => item.assessmentSet === 'aggettivo-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const adjectivePilotMultipart = curated && path === 'standard' && area === 'parole' && group === 'Aggettivo'
      ? bank.filter(item => item.assessmentSet === 'aggettivo-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (adjectivePilot.length === 20 && new Set(adjectivePilot.map(item => item.id)).size === 20 && adjectivePilotMultipart.length === 4 && new Set([...adjectivePilot, ...adjectivePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...adjectivePilotMultipart, ...adjectivePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (adjectivePilot.length === 20 && new Set(adjectivePilot.map(item => item.id)).size === 20) {
      return {items: adjectivePilot, suggestedMinutes: Math.ceil(adjectivePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const pronounPilot = curated && path === 'standard' && area === 'parole' && group === 'Pronomi'
      ? bank.filter(item => item.assessmentSet === 'pronomi-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const pronounPilotMultipart = curated && path === 'standard' && area === 'parole' && group === 'Pronomi'
      ? bank.filter(item => item.assessmentSet === 'pronomi-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (pronounPilot.length === 20 && new Set(pronounPilot.map(item => item.id)).size === 20 && pronounPilotMultipart.length === 4 && new Set([...pronounPilot, ...pronounPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...pronounPilotMultipart, ...pronounPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (pronounPilot.length === 20 && new Set(pronounPilot.map(item => item.id)).size === 20) {
      return {items: pronounPilot, suggestedMinutes: Math.ceil(pronounPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const conjunctionPilot = curated && path === 'standard' && area === 'parole' && group === 'Congiunzioni'
      ? bank.filter(item => item.assessmentSet === 'congiunzioni-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const conjunctionPilotMultipart = curated && path === 'standard' && area === 'parole' && group === 'Congiunzioni'
      ? bank.filter(item => item.assessmentSet === 'congiunzioni-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (conjunctionPilot.length === 20 && new Set(conjunctionPilot.map(item => item.id)).size === 20 && conjunctionPilotMultipart.length === 4 && new Set([...conjunctionPilot, ...conjunctionPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...conjunctionPilotMultipart, ...conjunctionPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (conjunctionPilot.length === 20 && new Set(conjunctionPilot.map(item => item.id)).size === 20) {
      return {items: conjunctionPilot, suggestedMinutes: Math.ceil(conjunctionPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const subjectPilot = curated && path === 'standard' && area === 'frase' && group === 'Soggetto e predicato'
      ? bank.filter(item => item.assessmentSet === 'soggetto-predicato-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const subjectPilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Soggetto e predicato'
      ? bank.filter(item => item.assessmentSet === 'soggetto-predicato-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (subjectPilot.length === 20 && new Set(subjectPilot.map(item => item.id)).size === 20 && subjectPilotMultipart.length === 4 && new Set([...subjectPilot, ...subjectPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...subjectPilotMultipart, ...subjectPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (subjectPilot.length === 20 && new Set(subjectPilot.map(item => item.id)).size === 20) {
      return {items: subjectPilot, suggestedMinutes: Math.ceil(subjectPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const relativePilot = curated && path === 'standard' && area === 'periodo' && group === 'Relative'
      ? bank.filter(item => item.assessmentSet === 'relative-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const relativePilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Relative'
      ? bank.filter(item => item.assessmentSet === 'relative-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (relativePilot.length === 20 && new Set(relativePilot.map(item => item.id)).size === 20 && relativePilotMultipart.length === 4 && new Set([...relativePilot, ...relativePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...relativePilotMultipart, ...relativePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (relativePilot.length === 20 && new Set(relativePilot.map(item => item.id)).size === 20) {
      return {items: relativePilot, suggestedMinutes: Math.ceil(relativePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const prepositionPilot = curated && path === 'standard' && area === 'parole' && group === 'Preposizioni'
      ? bank.filter(item => item.assessmentSet === 'preposizioni-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const prepositionPilotMultipart = curated && path === 'standard' && area === 'parole' && group === 'Preposizioni'
      ? bank.filter(item => item.assessmentSet === 'preposizioni-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (prepositionPilot.length === 20 && new Set(prepositionPilot.map(item => item.id)).size === 20 && prepositionPilotMultipart.length === 4 && new Set([...prepositionPilot, ...prepositionPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...prepositionPilotMultipart, ...prepositionPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (prepositionPilot.length === 20 && new Set(prepositionPilot.map(item => item.id)).size === 20) {
      return {items: prepositionPilot, suggestedMinutes: Math.ceil(prepositionPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const adverbPilot = curated && path === 'standard' && area === 'parole' && group === 'Avverbi'
      ? bank.filter(item => item.assessmentSet === 'avverbi-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const adverbPilotMultipart = curated && path === 'standard' && area === 'parole' && group === 'Avverbi'
      ? bank.filter(item => item.assessmentSet === 'avverbi-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (adverbPilot.length === 20 && new Set(adverbPilot.map(item => item.id)).size === 20 && adverbPilotMultipart.length === 4 && new Set([...adverbPilot, ...adverbPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...adverbPilotMultipart, ...adverbPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (adverbPilot.length === 20 && new Set(adverbPilot.map(item => item.id)).size === 20) {
      return {items: adverbPilot, suggestedMinutes: Math.ceil(adverbPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const causePurposePilot = curated && path === 'standard' && area === 'frase' && group === 'Causa, fine, mezzo e modo'
      ? bank.filter(item => item.assessmentSet === 'cfmm-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const causePurposePilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Causa, fine, mezzo e modo'
      ? bank.filter(item => item.assessmentSet === 'cfmm-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (causePurposePilot.length === 20 && new Set(causePurposePilot.map(item => item.id)).size === 20 && causePurposePilotMultipart.length === 4 && new Set([...causePurposePilot, ...causePurposePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...causePurposePilotMultipart, ...causePurposePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (causePurposePilot.length === 20 && new Set(causePurposePilot.map(item => item.id)).size === 20) {
      return {items: causePurposePilot, suggestedMinutes: Math.ceil(causePurposePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const placeTimePilot = curated && path === 'standard' && area === 'frase' && group === 'Luogo e tempo'
      ? bank.filter(item => item.assessmentSet === 'luogo-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const placeTimePilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Luogo e tempo'
      ? bank.filter(item => item.assessmentSet === 'luogo-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (placeTimePilot.length === 20 && new Set(placeTimePilot.map(item => item.id)).size === 20 && placeTimePilotMultipart.length === 4 && new Set([...placeTimePilot, ...placeTimePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...placeTimePilotMultipart, ...placeTimePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (placeTimePilot.length === 20 && new Set(placeTimePilot.map(item => item.id)).size === 20) {
      return {items: placeTimePilot, suggestedMinutes: Math.ceil(placeTimePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const causalPilot = curated && path === 'standard' && area === 'periodo' && group === 'Causali'
      ? bank.filter(item => item.assessmentSet === 'causali-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const causalPilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Causali'
      ? bank.filter(item => item.assessmentSet === 'causali-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (causalPilot.length === 20 && new Set(causalPilot.map(item => item.id)).size === 20 && causalPilotMultipart.length === 4 && new Set([...causalPilot, ...causalPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...causalPilotMultipart, ...causalPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (causalPilot.length === 20 && new Set(causalPilot.map(item => item.id)).size === 20) {
      return {items: causalPilot, suggestedMinutes: Math.ceil(causalPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const finalPilot = curated && path === 'standard' && area === 'periodo' && group === 'Finali'
      ? bank.filter(item => item.assessmentSet === 'finali-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const finalPilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Finali'
      ? bank.filter(item => item.assessmentSet === 'finali-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (finalPilot.length === 20 && new Set(finalPilot.map(item => item.id)).size === 20 && finalPilotMultipart.length === 4 && new Set([...finalPilot, ...finalPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...finalPilotMultipart, ...finalPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (finalPilot.length === 20 && new Set(finalPilot.map(item => item.id)).size === 20) {
      return {items: finalPilot, suggestedMinutes: Math.ceil(finalPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const temporalPilot = curated && path === 'standard' && area === 'periodo' && group === 'Temporali'
      ? bank.filter(item => item.assessmentSet === 'temporali-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const temporalPilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Temporali'
      ? bank.filter(item => item.assessmentSet === 'temporali-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (temporalPilot.length === 20 && new Set(temporalPilot.map(item => item.id)).size === 20 && temporalPilotMultipart.length === 4 && new Set([...temporalPilot, ...temporalPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...temporalPilotMultipart, ...temporalPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (temporalPilot.length === 20 && new Set(temporalPilot.map(item => item.id)).size === 20) {
      return {items: temporalPilot, suggestedMinutes: Math.ceil(temporalPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const consecutivePilot = curated && path === 'standard' && area === 'periodo' && group === 'Consecutive'
      ? bank.filter(item => item.assessmentSet === 'consecutive-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const consecutivePilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Consecutive'
      ? bank.filter(item => item.assessmentSet === 'consecutive-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (consecutivePilot.length === 20 && new Set(consecutivePilot.map(item => item.id)).size === 20 && consecutivePilotMultipart.length === 4 && new Set([...consecutivePilot, ...consecutivePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...consecutivePilotMultipart, ...consecutivePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (consecutivePilot.length === 20 && new Set(consecutivePilot.map(item => item.id)).size === 20) {
      return {items: consecutivePilot, suggestedMinutes: Math.ceil(consecutivePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const concessivePilot = curated && path === 'standard' && area === 'periodo' && group === 'Concessive'
      ? bank.filter(item => item.assessmentSet === 'concessive-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const concessivePilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Concessive'
      ? bank.filter(item => item.assessmentSet === 'concessive-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (concessivePilot.length === 20 && new Set(concessivePilot.map(item => item.id)).size === 20 && concessivePilotMultipart.length === 4 && new Set([...concessivePilot, ...concessivePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...concessivePilotMultipart, ...concessivePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (concessivePilot.length === 20 && new Set(concessivePilot.map(item => item.id)).size === 20) {
      return {items: concessivePilot, suggestedMinutes: Math.ceil(concessivePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const conditionalPilot = curated && path === 'standard' && area === 'periodo' && group === 'Condizionali e periodo ipotetico'
      ? bank.filter(item => item.assessmentSet === 'condizionali-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const conditionalPilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Condizionali e periodo ipotetico'
      ? bank.filter(item => item.assessmentSet === 'condizionali-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (conditionalPilot.length === 20 && new Set(conditionalPilot.map(item => item.id)).size === 20 && conditionalPilotMultipart.length === 4 && new Set([...conditionalPilot, ...conditionalPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...conditionalPilotMultipart, ...conditionalPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (conditionalPilot.length === 20 && new Set(conditionalPilot.map(item => item.id)).size === 20) {
      return {items: conditionalPilot, suggestedMinutes: Math.ceil(conditionalPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const questionPilot = curated && path === 'standard' && area === 'periodo' && group === 'Interrogative indirette'
      ? bank.filter(item => item.assessmentSet === 'interrogative-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const questionPilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Interrogative indirette'
      ? bank.filter(item => item.assessmentSet === 'interrogative-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (questionPilot.length === 20 && new Set(questionPilot.map(item => item.id)).size === 20 && questionPilotMultipart.length === 4 && new Set([...questionPilot, ...questionPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...questionPilotMultipart, ...questionPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (questionPilot.length === 20 && new Set(questionPilot.map(item => item.id)).size === 20) {
      return {items: questionPilot, suggestedMinutes: Math.ceil(questionPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const completivePilot = curated && path === 'standard' && area === 'periodo' && group === 'Completive'
      ? bank.filter(item => item.assessmentSet === 'completive-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const completivePilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Completive'
      ? bank.filter(item => item.assessmentSet === 'completive-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (completivePilot.length === 20 && new Set(completivePilot.map(item => item.id)).size === 20 && completivePilotMultipart.length === 4 && new Set([...completivePilot, ...completivePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...completivePilotMultipart, ...completivePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (completivePilot.length === 20 && new Set(completivePilot.map(item => item.id)).size === 20) {
      return {items: completivePilot, suggestedMinutes: Math.ceil(completivePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const declarativePilot = curated && path === 'standard' && area === 'periodo' && group === 'Dichiarative'
      ? bank.filter(item => item.assessmentSet === 'dichiarative-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const declarativePilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Dichiarative'
      ? bank.filter(item => item.assessmentSet === 'dichiarative-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (declarativePilot.length === 20 && new Set(declarativePilot.map(item => item.id)).size === 20 && declarativePilotMultipart.length === 4 && new Set([...declarativePilot, ...declarativePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...declarativePilotMultipart, ...declarativePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (declarativePilot.length === 20 && new Set(declarativePilot.map(item => item.id)).size === 20) {
      return {items: declarativePilot, suggestedMinutes: Math.ceil(declarativePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const mainCoordinatePilot = curated && path === 'standard' && area === 'periodo' && group === 'Principale, coordinate e subordinate'
      ? bank.filter(item => item.assessmentSet === 'principale-coordinate-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const mainCoordinatePilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Principale, coordinate e subordinate'
      ? bank.filter(item => item.assessmentSet === 'principale-coordinate-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (mainCoordinatePilot.length === 20 && new Set(mainCoordinatePilot.map(item => item.id)).size === 20 && mainCoordinatePilotMultipart.length === 4 && new Set([...mainCoordinatePilot, ...mainCoordinatePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...mainCoordinatePilotMultipart, ...mainCoordinatePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (mainCoordinatePilot.length === 20 && new Set(mainCoordinatePilot.map(item => item.id)).size === 20) {
      return {items: mainCoordinatePilot, suggestedMinutes: Math.ceil(mainCoordinatePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const termPilot = curated && path === 'standard' && area === 'frase' && group === 'Termine e specificazione'
      ? bank.filter(item => item.assessmentSet === 'termine-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const termPilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Termine e specificazione'
      ? bank.filter(item => item.assessmentSet === 'termine-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (termPilot.length === 20 && new Set(termPilot.map(item => item.id)).size === 20 && termPilotMultipart.length === 4 && new Set([...termPilot, ...termPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...termPilotMultipart, ...termPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (termPilot.length === 20 && new Set(termPilot.map(item => item.id)).size === 20) {
      return {items: termPilot, suggestedMinutes: Math.ceil(termPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const attributePilot = curated && path === 'standard' && area === 'frase' && group === 'Attributo e apposizione'
      ? bank.filter(item => item.assessmentSet === 'attributo-apposizione-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const attributePilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Attributo e apposizione'
      ? bank.filter(item => item.assessmentSet === 'attributo-apposizione-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (attributePilot.length === 20 && new Set(attributePilot.map(item => item.id)).size === 20 && attributePilotMultipart.length === 4 && new Set([...attributePilot, ...attributePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...attributePilotMultipart, ...attributePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (attributePilot.length === 20 && new Set(attributePilot.map(item => item.id)).size === 20) {
      return {items: attributePilot, suggestedMinutes: Math.ceil(attributePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const predicativePilot = curated && path === 'standard' && area === 'frase' && group === 'Predicativi del soggetto e dell’oggetto'
      ? bank.filter(item => item.assessmentSet === 'predicativi-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const predicativePilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Predicativi del soggetto e dell’oggetto'
      ? bank.filter(item => item.assessmentSet === 'predicativi-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (predicativePilot.length === 20 && new Set(predicativePilot.map(item => item.id)).size === 20 && predicativePilotMultipart.length === 4 && new Set([...predicativePilot, ...predicativePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...predicativePilotMultipart, ...predicativePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (predicativePilot.length === 20 && new Set(predicativePilot.map(item => item.id)).size === 20) {
      return {items: predicativePilot, suggestedMinutes: Math.ceil(predicativePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const companyPilot = curated && path === 'standard' && area === 'frase' && group === 'Compagnia e unione'
      ? bank.filter(item => item.assessmentSet === 'compagnia-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const companyPilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Compagnia e unione'
      ? bank.filter(item => item.assessmentSet === 'compagnia-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (companyPilot.length === 20 && new Set(companyPilot.map(item => item.id)).size === 20 && companyPilotMultipart.length === 4 && new Set([...companyPilot, ...companyPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...companyPilotMultipart, ...companyPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (companyPilot.length === 20 && new Set(companyPilot.map(item => item.id)).size === 20) {
      return {items: companyPilot, suggestedMinutes: Math.ceil(companyPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const materialPilot = curated && path === 'standard' && area === 'frase' && group === 'Materia e qualità'
      ? bank.filter(item => item.assessmentSet === 'materia-qualita-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const materialPilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Materia e qualità'
      ? bank.filter(item => item.assessmentSet === 'materia-qualita-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (materialPilot.length === 20 && new Set(materialPilot.map(item => item.id)).size === 20 && materialPilotMultipart.length === 4 && new Set([...materialPilot, ...materialPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...materialPilotMultipart, ...materialPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (materialPilot.length === 20 && new Set(materialPilot.map(item => item.id)).size === 20) {
      return {items: materialPilot, suggestedMinutes: Math.ceil(materialPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const designationPilot = curated && path === 'standard' && area === 'frase' && group === 'Denominazione e argomento'
      ? bank.filter(item => item.assessmentSet === 'denominazione-argomento-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const designationPilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Denominazione e argomento'
      ? bank.filter(item => item.assessmentSet === 'denominazione-argomento-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (designationPilot.length === 20 && new Set(designationPilot.map(item => item.id)).size === 20 && designationPilotMultipart.length === 4 && new Set([...designationPilot, ...designationPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...designationPilotMultipart, ...designationPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (designationPilot.length === 20 && new Set(designationPilot.map(item => item.id)).size === 20) {
      return {items: designationPilot, suggestedMinutes: Math.ceil(designationPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const limitationPilot = curated && path === 'standard' && area === 'frase' && group === 'Limitazione e paragone'
      ? bank.filter(item => item.assessmentSet === 'limitazione-paragone-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const limitationPilotMultipart = curated && path === 'standard' && area === 'frase' && group === 'Limitazione e paragone'
      ? bank.filter(item => item.assessmentSet === 'limitazione-paragone-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (limitationPilot.length === 20 && new Set(limitationPilot.map(item => item.id)).size === 20 && limitationPilotMultipart.length === 4 && new Set([...limitationPilot, ...limitationPilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...limitationPilotMultipart, ...limitationPilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (limitationPilot.length === 20 && new Set(limitationPilot.map(item => item.id)).size === 20) {
      return {items: limitationPilot, suggestedMinutes: Math.ceil(limitationPilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const measurePilot = curated && path === 'standard' && area === 'frase' && group === 'Complementi di misura'
      ? bank.filter(item => item.assessmentSet === 'misura-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const measureMultipart = curated && path === 'standard' && area === 'frase' && group === 'Complementi di misura'
      ? bank.filter(item => item.assessmentSet === 'misura-v2-multipart' && item.assessmentOnly === true && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (measurePilot.length === 20 && new Set(measurePilot.map(item => item.id)).size === 20 && measureMultipart.length === 4 && new Set([...measurePilot, ...measureMultipart].map(item => item.id)).size === 24) {
      return {items: [...measureMultipart, ...measurePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (measurePilot.length === 20 && new Set(measurePilot.map(item => item.id)).size === 20) {
      return {items: measurePilot, suggestedMinutes: Math.ceil(measurePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const otherSubordinatePilot = curated && path === 'standard' && area === 'periodo' && group === 'Altre subordinate'
      ? bank.filter(item => item.assessmentSet === 'altre-subordinate-v2-pilota' && item.assessmentOnly === true
          && !item.pei && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item))
          .sort((a, b) => a.assessmentOrder - b.assessmentOrder) : [];
    const otherSubordinatePilotMultipart = curated && path === 'standard' && area === 'periodo' && group === 'Altre subordinate'
      ? bank.filter(item => item.assessmentSet === 'altre-subordinate-v2-multipart' && item.assessmentOnly === true && !item.pei
          && isGradable(item) && isIndependent(item) && (!item.track || item.track === track) && eligible(item)).sort((a,b) => a.assessmentOrder-b.assessmentOrder) : [];
    if (otherSubordinatePilot.length === 20 && new Set(otherSubordinatePilot.map(item => item.id)).size === 20 && otherSubordinatePilotMultipart.length === 4 && new Set([...otherSubordinatePilot, ...otherSubordinatePilotMultipart].map(item => item.id)).size === 24) {
      return {items: [...otherSubordinatePilotMultipart, ...otherSubordinatePilot.slice(0,12)], suggestedMinutes:30, label:'Verifica finale · '+group};
    }
    if (otherSubordinatePilot.length === 20 && new Set(otherSubordinatePilot.map(item => item.id)).size === 20) {
      return {items: otherSubordinatePilot, suggestedMinutes: Math.ceil(otherSubordinatePilot.reduce((n, item) => n + (item.minutes || 2), 0)), label: 'Verifica finale · ' + group};
    }
    const limit = path === 'pei' ? 3 : ['l2', 'dsa'].includes(path) ? 6 : 8;
    const seed = [area, group, path, track].join('|');
    const seenIds = new Set(), seenQuestions = new Set();
    const candidates = (Array.isArray(bank) ? bank : []).filter(item =>
      isGradable(item) && isIndependent(item) && item.area === area && (item.topicGroup || defaultTopic(item)) === group
      && (path === 'pei' ? item.pei === true && item.assessmentOnly === true : !item.pei && !item.assessmentOnly)
      && (!item.track || item.track === track) && eligible(item)
    ).map(item => ({item, rank: hash(seed + '|' + item.id)}))
      .sort((a, b) => Number(b.item.track === track) - Number(a.item.track === track)
        || a.rank - b.rank || a.item.id.localeCompare(b.item.id, 'it'))
      .filter(({item}) => {
        const question = signature(item);
        if (seenIds.has(item.id) || seenQuestions.has(question)) return false;
        seenIds.add(item.id);
        seenQuestions.add(question);
        return true;
      });

    const items = [], levels = new Map(), kinds = new Map(), verbs = new Map();
    const count = (map, key) => map.get(key) || 0;
    while (items.length < limit && candidates.length) {
      let best = 0, bestScore = Infinity;
      candidates.forEach(({item}, index) => {
        // Visit different verbs before further persons of an already seen verb.
        // Include several levels and response mechanics where the topic permits.
        const verb = lemma(item);
        const score = (verb ? count(verbs, verb) * 12 : 0)
          + count(levels, item.level) * 3 + count(kinds, item.kind) * 2;
        const firstTrack = items.length === 0 && candidates.some(candidate => candidate.item.track === track);
        if (firstTrack && item.track !== track) return;
        if (score < bestScore) { best = index; bestScore = score; }
      });
      const {item} = candidates.splice(best, 1)[0];
      items.push(item);
      for (const [map, key] of [[levels, item.level], [kinds, item.kind], [verbs, lemma(item)]]) map.set(key, count(map, key) + 1);
    }
    if (path === 'pei' && items.length < 3) return {items: [], suggestedMinutes: 0, label: 'Verifica finale · ' + group};
    const minutes = items.reduce((sum, item) => sum + (Number.isFinite(item.minutes) && item.minutes > 0 ? item.minutes : 2), 0);
    return {items, suggestedMinutes: Math.max(3, Math.min(20, Math.ceil(minutes))), label: 'Verifica finale · ' + group};
  }

  // A cross-topic mock uses only independent, automatically gradable questions.
  // Each area contributes equally; no solved PEI example enters an assessment.
  function selectMock({bank = [], path = 'standard', track = 'moda', level = 1, eligible = () => true} = {}) {
    const areas = ['parole', 'frase', 'periodo'];
    const target = path === 'pei' ? 1 : ['l2', 'dsa'].includes(path) ? 2 : 4;
    const chosenLevel = path === 'pei' ? 1 : Number(level);
    if (![1, 2, 3].includes(chosenLevel)) return {items: [], suggestedMinutes: 0};
    const seenIds = new Set(), seenQuestions = new Set(), items = [];
    for (const area of areas) {
      const groups = new Map(), kinds = new Map();
      const candidates = bank.filter(item => item && item.area === area && item.level === chosenLevel
        && (path === 'pei' ? item.pei === true && item.assessmentOnly === true : !item.pei && !item.assessmentOnly)
        && item.topicGroup !== 'Suoni e sillabe' && (!item.track || item.track === track) && eligible(item)
        && isGradable(item) && isIndependent(item)
        && !/esempio svolto|risposta del modello|esempio da osservare|soluzione modello/i.test(item.prompt))
        .map(item => ({item, rank: hash(['mock', area, path, track, chosenLevel, item.id].join('|'))}))
        .sort((a,b) => a.rank - b.rank || a.item.id.localeCompare(b.item.id, 'it'));
      const selected = [];
      while (selected.length < target && candidates.length) {
        let best = -1, score = Infinity;
        candidates.forEach(({item}, index) => {
          const sig = signature(item);
          if (seenIds.has(item.id) || seenQuestions.has(sig)) return;
          const group = item.topicGroup || defaultTopic(item);
          const n = (groups.get(group) || 0) * 4 + (kinds.get(item.kind) || 0);
          if (n < score) { score = n; best = index; }
        });
        if (best < 0) break;
        const {item} = candidates.splice(best, 1)[0];
        seenIds.add(item.id); seenQuestions.add(signature(item)); selected.push(item);
        const group = item.topicGroup || defaultTopic(item);
        groups.set(group, (groups.get(group) || 0) + 1);
        kinds.set(item.kind, (kinds.get(item.kind) || 0) + 1);
      }
      if (selected.length !== target) return {items: [], suggestedMinutes: 0};
      items.push(...selected);
    }
    return {items, suggestedMinutes: Math.max(5, Math.min(30, Math.ceil(items.reduce((n, item) => n + (Number(item.minutes) || 2), 0))))};
  }

  window.ATELIER_ASSESSMENTS = {select, selectMock, defaultTopic, isGradable, isIndependent};
})();
