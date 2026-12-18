// Chapter 2: Operations with Integers
(function (MC) {
  const { R, P, fm, sg, question, whoIsWrong, fit, wave } = MC;

  // One wrong option is always the answer with the opposite sign (unless it is 0).
  function ask(q, value, why) {
    value = value || 0; // turn -0 into 0
    return question(q, value, `${why} Answer: ${fm(value)}`, { must: value ? [-value] : [] });
  }
  const nonZero = (low, high) => R(low, high) * P([-1, 1]);
  const SIGNS = 'Same signs give +, different signs give −.';
  const PEOPLE = ['Riya', 'Aman', 'Zoya', 'Dev', 'Neha', 'Kabir', 'Arjun', 'Sana'];

  // ---- Wave 1
  const addSubtract = {
    id: '2.1', time: 15,
    make() {
      const a = R(-15, 15), b = R(-12, 12);
      if (R(0, 1)) return ask(`${sg(a)} + ${sg(b)} = ?`, a + b, 'Add them on a number line.');
      return ask(`${sg(a)} − ${sg(b)} = ?`, a - b, 'Subtracting is adding the opposite.');
    }
  };

  const multiplyDivide = {
    id: '2.2', time: 15,
    make() {
      if (R(0, 1)) {
        const a = R(-9, 9), b = R(-9, 9);
        return ask(`${sg(a)} × ${sg(b)} = ?`, a * b, SIGNS);
      }
      const b = nonZero(2, 12), r = R(-12, 12);
      return ask(`${sg(r * b)} ÷ ${sg(b)} = ?`, r, SIGNS);
    }
  };

  const missingNumber = {
    id: '2.3', time: 25,
    make() {
      const k = R(0, 3);
      if (k === 0) {
        const a = R(-12, 12), x = R(-12, 12);
        return ask(`${sg(a)} + □ = ${fm(a + x)}. What is □?`, x, 'Take the first number away from the answer.');
      }
      if (k === 1) {
        const a = R(-12, 12), x = R(-12, 12);
        return ask(`${sg(a)} − □ = ${fm(a - x)}. What is □?`, x, 'Start from the first number and take the answer away.');
      }
      if (k === 2) {
        const a = nonZero(2, 9), x = nonZero(2, 9);
        return ask(`${sg(a)} × □ = ${fm(a * x)}. What is □?`, x, 'Divide the answer by the first number.');
      }
      const x = nonZero(2, 9), r = nonZero(2, 9);
      return ask(`${sg(r * x)} ÷ □ = ${fm(r)}. What is □?`, x, 'Divide the first number by the answer.');
    }
  };

  const sumAndDifference = {
    id: '2.4', time: 35,
    make() {
      const first = R(-15, 20), second = R(-15, 20);
      return ask(`Two numbers add to ${fm(first + second)}. First minus second is ${fm(first - second)}. What is the first number?`,
        first, `Add the two facts: twice the first number is ${fm(2 * first)}. Halve it.`);
    }
  };

  const temperature = {
    id: '2.5', time: 45,
    make() {
      let start, drop, hours;
      do { start = R(2, 8); drop = R(1, 4); hours = R(2, 10); } while (start - drop * hours > -1 || start - drop * hours < -20);
      return ask(`In Leh it is ${start}°C at 6 pm. It drops ${drop}°C every hour. Temperature after ${hours} hours in °C?`,
        start - drop * hours, `It falls ${drop * hours}°C in ${hours} hours: ${start} − ${drop * hours}.`);
    }
  };

  // ---- Wave 2
  const quizMarks = {
    id: '2.6', time: 45,
    make() {
      const [right, wrong] = P([[5, 2], [4, 1], [3, 2], [6, 2]]), got = R(2, 12), missed = R(2, 12);
      return ask(`Cricket quiz: +${right} if right, −${wrong} if wrong. ${P(PEOPLE)}: ${got} right, ${missed} wrong. Total score?`,
        right * got - wrong * missed, `${got} × ${right} − ${missed} × ${wrong}.`);
    }
  };

  const profitLoss = {
    id: '2.7', time: 45,
    make() {
      const profit = R(5, 9), loss = R(3, 6), pens = 5 * R(4, 10), books = 5 * R(4, 12);
      return ask(`Profit ₹${profit} per pen, loss ₹${loss} per book. Sold ${pens} pens, ${books} books. Total in ₹? (loss is −)`,
        profit * pens - loss * books, `Profit ${profit * pens}, loss ${loss * books}. Profit − loss.`);
    }
  };

  const trainPosition = {
    id: '2.8', time: 45,
    make() {
      let forward, back;
      do { forward = 5 * R(8, 40); back = 5 * R(8, 40); } while (forward === back);
      return ask(`A train goes ${forward} m forward, then ${back} m back. Position from the start in m? (back is −)`,
        forward - back, `Forward is +, back is −: ${forward} − ${back}.`);
    }
  };

  const brackets = {
    id: '2.9', time: 25,
    make() {
      const k = R(0, 2);
      if (k === 0) {
        const a = nonZero(2, 9), b = R(-12, 12), c = R(-12, 12);
        return ask(`${sg(a)} × (${sg(b)} + ${sg(c)}) = ?`, a * (b + c), 'Work out the bracket first.');
      }
      if (k === 1) {
        const b = nonZero(2, 12), r = R(-12, 12), c = R(-12, 12);
        return ask(`${sg(r * b)} ÷ ${sg(b)} + ${sg(c)} = ?`, r + c, 'Divide first, then add.');
      }
      const a = nonZero(1, 5), b = nonZero(2, 5), c = nonZero(2, 5);
      return ask(`${sg(a)} × ${sg(b)} × ${sg(c)} = ?`, a * b * c, 'Count the minus signs: an odd number gives −, an even number gives +.');
    }
  };

  const fixTheMistake = {
    id: '2.10', time: 45,
    make() {
      const who = P(PEOPLE), k = R(0, 2);
      if (k === 0) {
        const a = nonZero(2, 9), b = nonZero(2, 9);
        return ask(`${who} says ${sg(a)} × ${sg(b)} = ${fm(-a * b)}. What is the correct answer?`, a * b, SIGNS);
      }
      if (k === 1) {
        const a = R(-9, 9), b = R(2, 9);
        return ask(`${who} says ${sg(a)} − ${sg(-b)} = ${fm(a - b)}. What is the correct answer?`, a + b, 'Subtracting a negative is adding.');
      }
      const b = nonZero(2, 9), r = nonZero(2, 9);
      return ask(`${who} says ${sg(r * b)} ÷ ${sg(b)} = ${fm(-r)}. What is the correct answer?`, r, SIGNS);
    }
  };

  function statement() {
    const k = R(0, 3), a = R(-9, 9), b = R(-9, 9);
    if (k === 0) return [`${sg(a)}+${sg(b)}`, a + b];
    if (k === 1) return [`${sg(a)}−${sg(b)}`, a - b];
    if (k === 2) return [`${sg(a)}×${sg(b)}`, a * b];
    const d = nonZero(2, 9), r = R(-9, 9);
    return [`${sg(r * d)}÷${sg(d)}`, r];
  }

  const whoIsWrongTemplate = {
    id: '2.11', time: 60,
    make() {
      return fit(() => {
        const wrongAt = R(0, 3);
        const lines = Array.from({ length: 4 }, (_, i) => {
          const [text, value] = statement(), v = value || 0;
          return `${text}=${fm(i === wrongAt ? (v ? -v : 1) : v)}`;
        });
        return whoIsWrong(lines, wrongAt, 'Check each one. Same signs give +, different signs give −.');
      });
    }
  };

  MC.chapter({
    id: 2, title: 'Operations with Integers', waves: [
      wave({ name: 'Wave 1: Integers', time: 15, count: 5, intro: '',
        templates: [addSubtract, multiplyDivide, missingNumber, sumAndDifference, temperature] }),
      wave({ name: 'Wave 2: Real life', time: 25, count: 5, intro: 'Now the robots ask real-life questions.',
        templates: [quizMarks, profitLoss, trainPosition, brackets, fixTheMistake, whoIsWrongTemplate] })
    ]
  });
})(typeof module === 'object' ? require('../lib.js') : window.MC);
