// Shared helpers for the chapter files. Loads in the browser and in Node.
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = a => a[R(0, a.length - 1)];
  const fm = n => String(n).replace('-', '−');
  const sg = n => n < 0 ? `(−${-n})` : String(n);
  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const OFFSETS = [-10, -5, -3, -2, -1, 1, 2, 3, 5, 10];

  // Builds a question with four options that all differ in value. Values are whole
  // numbers; `show` turns them into text. `must` options are always included,
  // `wrong` holds likely mistakes, and any gap is filled with numbers `step`
  // apart from the answer. `ok` rejects silly values.
  function question(q, value, why, { wrong = [], must = [], ok = () => true, step = 1, show = fm } = {}) {
    const set = new Set([value, ...must]);
    for (const w of shuffle(wrong.filter(ok))) if (set.size < 4) set.add(w);
    while (set.size < 4) {
      const w = value + P(OFFSETS) * step;
      if (ok(w)) set.add(w);
    }
    return { q, options: [...set].map(show), answer: 0, why };
  }

  // "Who is wrong?": four statements, one false. The options are the four names.
  const NAMES = ['Asha', 'Ravi', 'Meena', 'Kabir', 'Isha', 'Dev', 'Zoya', 'Aman'];
  function whoIsWrong(statements, wrongAt, why) {
    const names = shuffle(NAMES).slice(0, 4);  // four different names, in a new order each time
    const q = 'Who is wrong? ' + statements.map((s, i) => `${names[i]}: ${s}`).join(', ');
    return { q, options: [names[wrongAt], ...names.filter((_, i) => i !== wrongAt)], answer: 0, why };
  }

  // Questions must stay short enough for the phone screen and the AI allowlist.
  const MAX_LENGTH = 100;
  function fit(make) {
    for (let i = 0; i < 500; i++) {
      const q = make();
      if (q.q.length <= MAX_LENGTH) return q;
    }
    throw new Error('could not make a short enough question');
  }

  // A wave draws from its templates, never the same one twice in a row.
  // A template may set its own `time`; otherwise the wave's time is used.
  function wave(def) {
    let last = null;
    const w = {
      ...def,
      make() {
        const pool = def.templates.filter(t => t !== last);
        last = P(pool.length ? pool : def.templates);
        const seen = recent(w.chapterId);
        let q = last.make();
        // Asked in the last 30? Roll again, at most 20 times, then accept so it can never loop.
        for (let tries = 0; tries < MAX_REROLLS && seen.includes(q.q); tries++) q = last.make();
        remember(w.chapterId, q.q);
        q.template = last.id;
        if (last.time) q.time = last.time;
        return q;
      }
    };
    return w;
  }

  // The last 30 questions per chapter, kept in localStorage so they survive a reload.
  // Storage can be missing or blocked: then the list lives in memory for this visit.
  const REMEMBER = 30, MAX_REROLLS = 20, RECENT_KEY = 'mathcity.recent.';
  let storage = null;
  const memory = {};
  const useStorage = s => { storage = s; for (const id in memory) delete memory[id]; };
  function recent(id) {
    if (!memory[id]) {
      let saved = [];
      try { saved = JSON.parse(storage.getItem(RECENT_KEY + id)); } catch (e) {}
      memory[id] = Array.isArray(saved) ? saved.filter(x => typeof x === 'string').slice(-REMEMBER) : [];
    }
    return memory[id];
  }
  function remember(id, text) {
    const list = recent(id);
    list.push(text);
    if (list.length > REMEMBER) list.splice(0, list.length - REMEMBER);
    try { storage.setItem(RECENT_KEY + id, JSON.stringify(list)); } catch (e) {}
  }

  // One entry per chapter file. A chapter with no waves shows as "Coming soon".
  const chapters = [];
  const chapter = c => {
    for (const w of c.waves || []) w.chapterId = c.id;
    chapters.push({ waves: [], ...c });
    chapters.sort((a, b) => a.id - b.id);
  };

  // Best stars (1 to 3) per chapter. Storage can be blocked or hold junk, so
  // every access is guarded and the game carries on without it.
  const KEY = 'mathcity.stars';
  const starsFor = accuracy => accuracy >= 90 ? 3 : accuracy >= 75 ? 2 : 1;
  function loadStars(store) {
    const out = {};
    try {
      const saved = JSON.parse(store.getItem(KEY));
      for (let id = 1; id <= 7; id++) if ([1, 2, 3].includes(saved[id])) out[id] = saved[id];
    } catch (e) {}
    return out;
  }
  function saveStars(store, all, id, stars) {
    if (stars > (all[id] || 0)) {
      all[id] = stars;
      try { store.setItem(KEY, JSON.stringify(all)); } catch (e) {}
    }
  }

  const MC = { R, P, fm, sg, shuffle, question, whoIsWrong, fit, wave, useStorage, chapters, chapter, starsFor, loadStars, saveStars };
  if (typeof module === 'object') module.exports = MC;
  else window.MC = MC;
})();
