// Chapter 4: Another Peek Beyond the Point (decimal multiplication and division)
// No floats: every number is a whole count of ten-thousandths until it is shown.
(function (MC) {
  const { R, P, question } = MC;
  const ONE = 10000;

  // The digits `m` with `places` digits after the point: num(125, 1) is 12.5.
  const num = (m, places) => m * 10 ** (4 - places);
  function show(v) {
    const size = Math.abs(v), rest = size % ONE;
    const tail = String(rest).padStart(4, '0').replace(/0+$/, '');
    return (v < 0 ? '−' : '') + (size - rest) / ONE + (tail ? '.' + tail : '');
  }
  // Digits that do not end in 0, so the decimal places are really there.
  function digits(low, high) {
    let m;
    do { m = R(low, high); } while (m % 10 === 0);
    return m;
  }

  // Wrong options: the point in the wrong place, or one step off in the last digit.
  function ask(q, value, why) {
    let step = 1;
    while (step < ONE && value % (step * 10) === 0) step *= 10;
    const moved = [value * 10, value * 100];
    if (value % 10 === 0) moved.push(value / 10);
    if (value % 100 === 0) moved.push(value / 100);
    const first = P(moved);
    return question(q, value, `${why} Answer: ${show(value)}`, {
      must: [first], wrong: [...moved.filter(w => w !== first), value + step, value - step],
      ok: w => w > 0, step, show
    });
  }
  const places = n => `${n} digit${n > 1 ? 's' : ''} after the point`;

  const multiply = {
    name: 'Wave 1: Multiply', time: 30, count: 5, intro: '',
    make() {
      const k = R(0, 3);
      if (k === 0) {
        const m = digits(11, 99), p = R(1, 2), n = R(2, 9);
        return ask(`${show(num(m, p))} × ${n} = ?`, num(m * n, p),
          `${m} × ${n} = ${m * n}, then keep ${places(p)}.`);
      }
      if (k === 1) {
        const m = digits(11, 99), n = digits(11, 99), r = R(1, 2);
        return ask(`${show(num(m, 1))} × ${show(num(n, r))} = ?`, num(m * n, 1 + r),
          `${m} × ${n} = ${m * n}, then keep ${places(1 + r)}.`);
      }
      if (k === 2) {
        const m = digits(101, 999), p = R(1, 3), zeros = R(1, 3), t = 10 ** zeros;
        return ask(`${show(num(m, p))} × ${t} = ?`, num(m * t, p),
          `For × ${t}, move the point right by ${zeros}.`);
      }
      const m = digits(11, 99), n = R(3, 9);
      return ask(`One pen costs ₹${show(num(m, 1))}. How many rupees do ${n} pens cost?`, num(m * n, 1),
        `${m} × ${n} = ${m * n}, then keep ${places(1)}.`);
    }
  };

  // Every quotient here ends: we build the question backwards from the answer,
  // or divide by 2, 4, 5 or 8.
  const divide = {
    name: 'Wave 2: Divide', time: 35, count: 5,
    intro: 'Now share it out. Watch where the point goes.',
    make() {
      const k = R(0, 4);
      if (k === 0) {
        const d = P([2, 4, 5, 8]);
        let n;
        do { n = R(11, 99); } while (n % d === 0);
        return ask(`${n} ÷ ${d} = ?`, num(n, 0) / d, 'Turn what is left into tenths and keep dividing.');
      }
      if (k === 1) {
        const m = digits(11, 99), p = R(1, 2), d = R(2, 9);
        return ask(`${show(num(m * d, p))} ÷ ${d} = ?`, num(m, p),
          'Divide as usual and put the point when you reach the tenths.');
      }
      if (k === 2) {
        const n = digits(2, 25), p = R(1, 2), r = digits(2, 39), rp = R(0, 1), t = 10 ** p;
        const top = num(n * r, p + rp), bottom = num(n, p);
        return ask(`${show(top)} ÷ ${show(bottom)} = ?`, num(r, rp),
          `Multiply both by ${t}: ${show(top * t)} ÷ ${n}.`);
      }
      if (k === 3) {
        const m = digits(11, 999), p = R(0, 1), zeros = R(1, 3), t = 10 ** zeros;
        return ask(`${show(num(m, p))} ÷ ${t} = ?`, num(m, p + zeros),
          `For ÷ ${t}, move the point left by ${zeros}.`);
      }
      const m = digits(11, 99), d = R(2, 9);
      return ask(`A ribbon ${show(num(m * d, 1))} m long is cut into ${d} equal pieces. Length of each piece in metres?`,
        num(m, 1), `Divide the length by ${d}.`);
    }
  };

  MC.chapter({ id: 4, title: 'Another Peek Beyond the Point', waves: [multiply, divide] });
})(typeof module === 'object' ? require('../lib.js') : window.MC);
