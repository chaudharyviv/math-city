// Chapter 2: Operations with Integers
(function (MC) {
  const { R, fm, sg, question } = MC;

  MC.chapter({ id: 2, title: 'Operations with Integers', waves: [{
    name: 'Wave 1: Integers', time: 15, count: 5, intro: '',
    make() {
      let a = R(-15, 15), b = R(-12, 12);
      const k = R(0, 2);
      if (k === 0) return question(`${sg(a)} + ${sg(b)} = ?`, a + b,
        `Add them on a number line. Answer: ${fm(a + b)}`);
      if (k === 1) return question(`${sg(a)} − ${sg(b)} = ?`, a - b,
        `Subtracting is adding the opposite. Answer: ${fm(a - b)}`);
      a = R(-9, 9);
      b = R(-9, 9);
      return question(`${sg(a)} × ${sg(b)} = ?`, a * b || 0,
        `Same signs give +, different signs give −. Answer: ${fm(a * b || 0)}`);
    }
  }] });
})(typeof module === 'object' ? require('../lib.js') : window.MC);
