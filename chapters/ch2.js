// Chapter 2: Operations with Integers
(function (MC) {
  const { R, P, fm, sg, question } = MC;

  // One wrong option is always the answer with the opposite sign (unless it is 0).
  function ask(q, value, why) {
    value = value || 0; // turn -0 into 0
    return question(q, value, `${why} Answer: ${fm(value)}`, { must: value ? [-value] : [] });
  }
  const nonZero = (low, high) => R(low, high) * P([-1, 1]);

  const basics = {
    name: 'Wave 1: Integers', time: 15, count: 5, intro: '',
    make() {
      const a = R(-15, 15), b = R(-12, 12), k = R(0, 2);
      if (k === 0) return ask(`${sg(a)} + ${sg(b)} = ?`, a + b, 'Add them on a number line.');
      if (k === 1) return ask(`${sg(a)} − ${sg(b)} = ?`, a - b, 'Subtracting is adding the opposite.');
      const c = R(-9, 9), d = R(-9, 9);
      return ask(`${sg(c)} × ${sg(d)} = ?`, c * d, 'Same signs give +, different signs give −.');
    }
  };

  const mixed = {
    name: 'Wave 2: Divide', time: 25, count: 5,
    intro: 'Now the robots use division and brackets.',
    make() {
      const k = R(0, 3);
      if (k === 0 || k === 1) {
        const b = nonZero(2, 12), r = R(-12, 12), a = r * b || 0;
        if (k === 0) return ask(`${sg(a)} ÷ ${sg(b)} = ?`, r, 'Same signs give +, different signs give −.');
        const c = R(-12, 12);
        return ask(`${sg(a)} ÷ ${sg(b)} + ${sg(c)} = ?`, r + c, 'Divide first, then add.');
      }
      if (k === 2) {
        const a = nonZero(2, 9), b = R(-12, 12), c = R(-12, 12);
        return ask(`${sg(a)} × (${sg(b)} + ${sg(c)}) = ?`, a * (b + c), 'Work out the bracket first.');
      }
      const a = nonZero(1, 5), b = nonZero(2, 5), c = nonZero(2, 5);
      return ask(`${sg(a)} × ${sg(b)} × ${sg(c)} = ?`, a * b * c, 'Count the minus signs: an odd number gives −, an even number gives +.');
    }
  };

  MC.chapter({ id: 2, title: 'Operations with Integers', waves: [basics, mixed] });
})(typeof module === 'object' ? require('../lib.js') : window.MC);
