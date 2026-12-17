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

  // One entry per chapter file. A chapter with no waves shows as "Coming soon".
  const chapters = [];
  const chapter = c => { chapters.push({ waves: [], ...c }); chapters.sort((a, b) => a.id - b.id); };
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

  const MC = { R, P, fm, sg, shuffle, question, chapters, chapter, starsFor, loadStars, saveStars };
  if (typeof module === 'object') module.exports = MC;
  else window.MC = MC;
})();
