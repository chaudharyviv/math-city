// Chapter 7: Finding the Unknown (equations wave and boss)
(function (MC) {
  const { R, fm, question } = MC;

  const equations = {
    name: 'Wave 1: Equations', time: 20, count: 5, intro: '',
    make() {
      const x = R(2, 12), m = R(2, 6), b = R(1, 15);
      return question(`${m}x + ${b} = ${m * x + b}.  x = ?`, x,
        `Take ${b} from both sides: ${m}x = ${m * x}. Divide by ${m}: x = ${x}`);
    }
  };

  const boss = {
    name: 'BOSS: Algebrotron', time: 25, count: 10, boss: true,
    intro: '👹 <b>Algebrotron</b> is here.<br>Every right answer takes 10% of his health.',
    make() {
      const x = R(2, 10), k = R(0, 2), m = R(2, 7), b = R(1, 12);
      if (k === 0) return question(`${m}x − ${b} = ${fm(m * x - b)}.  x = ?`, x,
        `Add ${b} to both sides, then divide by ${m}: x = ${x}`);
      if (k === 1) return question(`${m}(x + ${b}) = ${m * (x + b)}.  x = ?`, x,
        `Divide by ${m}: x + ${b} = ${x + b}. So x = ${x}`);
      return question(`If x = ${x}, then ${m}x + ${b} = ?`, m * x + b,
        `Put ${x} in place of x: ${m} × ${x} + ${b} = ${m * x + b}`);
    }
  };

  MC.chapter({ id: 7, title: 'Finding the Unknown', waves: [equations, boss] });
})(typeof module === 'object' ? require('../lib.js') : window.MC);
