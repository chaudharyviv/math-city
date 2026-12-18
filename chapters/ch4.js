// Chapter 4: Another Peek Beyond the Point (decimal multiplication and division)
// No floats: every number is a whole count of ten-thousandths until it is shown.
(function (MC) {
  const { R, P, question, whoIsWrong, fit, wave } = MC;
  const ONE = 10000;

  // The digits `m` with `places` digits after the point: num(125, 1) is 12.5.
  const num = (m, places) => m * 10 ** (4 - places);
  function show(v) {
    const size = Math.abs(v), rest = size % ONE;
    const tail = String(rest).padStart(4, '0').replace(/0+$/, '');
    return (v < 0 ? '−' : '') + (size - rest) / ONE + (tail ? '.' + tail : '');
  }
  // Money always shows rupees and paise: 201.00, 141.25. `v` must be a whole number of paise.
  function showMoney(v) {
    return Math.floor(v / ONE) + '.' + String((v % ONE) / 100).padStart(2, '0');
  }
  // Digits that do not end in 0, so the decimal places are really there.
  function digits(low, high) {
    let m;
    do { m = R(low, high); } while (m % 10 === 0);
    return m;
  }
  const places = n => `${n} digit${n > 1 ? 's' : ''} after the point`;

  // Wrong options: the point in the wrong place, or one step off in the last digit.
  // `extra` are wrong options that must appear (a common mistake, or the claim in "who is wrong").
  function ask(q, value, why, { extra = [], format = show, fits = () => true } = {}) {
    let step = 1;
    while (step < ONE && value % (step * 10) === 0) step *= 10;
    if (format === showMoney) step = 100;
    const moved = [value * 10, value * 100];
    if (value % 10 === 0) moved.push(value / 10);
    if (value % 100 === 0) moved.push(value / 100);
    const usable = moved.filter(fits);
    const first = P(usable);
    return question(q, value, `${why} Answer: ${format(value)}`, {
      must: [first, ...extra], wrong: [...usable.filter(w => w !== first), value + step, value - step],
      ok: w => w > 0 && fits(w), step, show: format
    });
  }

  // ---- Wave 1: Multiply
  const multiply = {
    id: '4.1', time: 30,
    make() {
      if (R(0, 1)) {
        const m = digits(11, 99), p = R(1, 2), n = R(2, 9);
        return ask(`${show(num(m, p))} × ${n} = ?`, num(m * n, p),
          `${m} × ${n} = ${m * n}, then keep ${places(p)}.`);
      }
      const m = digits(11, 99), n = digits(11, 99), r = R(1, 2);
      return ask(`${show(num(m, 1))} × ${show(num(n, r))} = ?`, num(m * n, 1 + r),
        `${m} × ${n} = ${m * n}, then keep ${places(1 + r)}.`);
    }
  };

  const timesTen = {
    id: '4.2', time: 20,
    make() {
      const m = digits(101, 999), p = R(1, 3), zeros = R(1, 3), t = 10 ** zeros;
      return ask(`${show(num(m, p))} × ${t} = ?`, num(m * t, p), `For × ${t}, move the point right by ${zeros}.`);
    }
  };

  const money = {
    id: '4.3', time: 45,
    make() {
      let paise, tenths;
      do {
        paise = R(1000, 9999);
        tenths = R(0, 1) ? 10 * R(2, 9) : R(15, 65);
      } while ((paise * tenths) % 10 !== 0);  // the cost must end in at most 2 decimal places
      const price = paise * 100, weight = tenths * 1000, value = paise * tenths * 10;
      return ask(`${P(['Oranges', 'Apples', 'Tomatoes', 'Onions', 'Mangoes'])} cost ₹${showMoney(price)} per kg. What do ${show(weight)} kg cost in ₹?`,
        value, `${showMoney(price)} × ${show(weight)}: multiply, then keep the decimal places.`,
        { format: showMoney, fits: w => w % 100 === 0 });
    }
  };

  const rain = {
    id: '4.4', time: 35,
    make() {
      const rate = digits(11, 69), hours = R(0, 1) ? R(2, 9) * 10 : digits(15, 65);
      const hourValue = num(hours, 1);
      return ask(`It rains ${show(num(rate, 1))} mm each hour in ${P(['Mumbai', 'Chennai', 'Kochi', 'Shillong'])}. How many mm fall in ${show(hourValue)} hours?`,
        num(rate, 1) * hourValue / ONE, `${rate} × ${hours} = ${rate * hours}, then keep the decimal places.`);
    }
  };

  const useTheFact = {
    id: '4.5', time: 35,
    make() {
      const a = digits(101, 999), b = digits(11, 999), pa = R(1, 2), pb = R(1, 2);
      return ask(`${a} × ${b} = ${a * b}. So ${show(num(a, pa))} × ${show(num(b, pb))} = ?`, num(a * b, pa + pb),
        `Same digits as ${a * b}. Keep ${places(pa + pb)}.`);
    }
  };

  const fixMultiply = {
    id: '4.6', time: 45,
    make() {
      const m = digits(2, 9), n = digits(2, 9), pm = R(1, 2), pn = 1;
      const value = num(m * n, pm + pn), claim = P([value * 10, value % 10 === 0 ? value / 10 : value * 100]);
      return ask(`${P(['Isha', 'Aman', 'Zoya', 'Dev'])} says ${show(num(m, pm))} × ${show(num(n, pn))} = ${show(claim)}. What is the correct answer?`,
        value, `${m} × ${n} = ${m * n}. Count the decimal places in both numbers: ${pm + pn}.`, { extra: [claim] });
    }
  };

  const mixed = {
    id: '4.13', time: 40,
    make() {
      const a = digits(101, 999), n = R(2, 9), b = digits(11, 99);
      const first = num(a, 1), second = num(b, 2), value = first + n * second;
      const mistake = (first + n * ONE) * second / ONE;
      return ask(`${show(first)} + ${n} × ${show(second)} = ?`, value,
        `Multiply first: ${n} × ${show(second)} = ${show(n * second)}. Then add ${show(first)}.`, { extra: [mistake] });
    }
  };

  // ---- Wave 2: Divide. Every quotient here ends.
  const divide = {
    id: '4.7', time: 35,
    make() {
      const k = R(0, 3);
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
        return ask(`${show(top)} ÷ ${show(bottom)} = ?`, num(r, rp), `Multiply both by ${t}: ${show(top * t)} ÷ ${n}.`);
      }
      const m = digits(11, 999), p = R(0, 1), zeros = R(1, 3), t = 10 ** zeros;
      return ask(`${show(num(m, p))} ÷ ${t} = ?`, num(m, p + zeros), `For ÷ ${t}, move the point left by ${zeros}.`);
    }
  };

  const missingNumber = {
    id: '4.8', time: 30,
    make() {
      const k = R(0, 2);
      if (k === 0) {
        const a = digits(11, 99), x = P([10, 100, 1000]);
        return ask(`${a} ÷ □ = ${show(num(a, 0) / x)}. What is □?`, num(x, 0), `${a} ÷ ${show(num(a, 0) / x)}: the point moved ${String(x).length - 1} place(s).`);
      }
      if (k === 1) {
        const m = digits(11, 999), p = R(1, 3), zeros = R(1, 2), t = 10 ** zeros;
        return ask(`□ × ${t} = ${show(num(m, p) * t)}. What is □?`, num(m, p), `Move the point left by ${zeros}.`);
      }
      const r = digits(2, 39), x = digits(2, 12), p = R(0, 1);
      const bottom = num(x, p);
      return ask(`${show(num(r, 1) * bottom / ONE)} ÷ □ = ${show(num(r, 1))}. What is □?`, bottom,
        `Divide ${show(num(r, 1) * bottom / ONE)} by ${show(num(r, 1))}.`);
    }
  };

  const cyclist = {
    id: '4.9', time: 45,
    make() {
      let speed, tenths;
      do { speed = R(100, 250); tenths = R(12, 45); } while ((speed * tenths) % 10 !== 0);
      const distance = speed * tenths * 100;
      return ask(`A cyclist rides ${show(distance)} km in ${show(num(tenths, 1))} hours. What is the speed in km per hour?`,
        num(speed, 1), `Speed = distance ÷ time = ${show(distance)} ÷ ${show(num(tenths, 1))}.`);
    }
  };

  const runRate = {
    id: '4.10', time: 45,
    make() {
      const overs = P([5, 8, 10, 16, 20, 25, 50]), runs = R(overs * 5, overs * 12);
      return ask(`A team scores ${runs} runs in ${overs} overs. How many runs per over?`, runs * ONE / overs,
        `${runs} ÷ ${overs}. Keep dividing after the point.`);
    }
  };

  const ribbon = {
    id: '4.11', time: 35,
    make() {
      const m = digits(11, 99), d = R(2, 9);
      return ask(`A ribbon ${show(num(m * d, 1))} m long is cut into ${d} equal pieces. Length of each piece in metres?`,
        num(m, 1), `Divide the length by ${d}.`);
    }
  };

  const whoIsWrongTemplate = {
    id: '4.12', time: 60,
    make() {
      return fit(() => {
        const wrongAt = R(0, 3);
        const lines = Array.from({ length: 4 }, (_, i) => {
          let left, value;
          if (R(0, 1)) {
            const a = digits(2, 9), b = R(2, 9);
            left = `${show(num(a, 1))}×${b}`; value = num(a * b, 1);
          } else {
            const r = digits(2, 9), d = R(2, 9);
            left = `${show(num(r * d, 1))}÷${d}`; value = num(r, 1);
          }
          const shown = i === wrongAt ? (value % 10 === 0 && R(0, 1) ? value / 10 : value * 10) : value;
          return `${left}=${show(shown)}`;
        });
        return whoIsWrong(lines, wrongAt, 'Check the decimal places. Moving the point changes the answer by 10 times.');
      });
    }
  };

  MC.chapter({
    id: 4, title: 'Another Peek Beyond the Point', waves: [
      wave({ name: 'Wave 1: Multiply', time: 30, count: 5, intro: '',
        templates: [multiply, timesTen, money, rain, useTheFact, fixMultiply, mixed] }),
      wave({ name: 'Wave 2: Divide', time: 35, count: 5, intro: 'Now share it out. Watch where the point goes.',
        templates: [divide, missingNumber, cyclist, runRate, ribbon, whoIsWrongTemplate] })
    ]
  });
})(typeof module === 'object' ? require('../lib.js') : window.MC);
