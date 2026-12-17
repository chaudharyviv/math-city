// Chapter 3: Finding Common Ground (HCF and LCM)
(function (MC) {
  const { R, question } = MC;
  const hcf = (a, b) => b ? hcf(b, a % b) : a;
  const positive = w => w > 0;

  function primes(n) {
    const out = [];
    for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; }
    return out.join(' × ');
  }
  const split = (a, b) => `${a} = ${primes(a)} and ${b} = ${primes(b)}.`;

  // Two different numbers whose HCF is known in advance.
  function pair() {
    const g = R(3, 12);
    let m, n;
    do { m = R(2, 9); n = R(2, 9); } while (hcf(m, n) !== 1);
    return [g * m, g * n, g];
  }

  function askHcf(a, b, g, q) {
    const smaller = [];
    for (let d = 2; d < g; d++) if (g % d === 0) smaller.push(d);
    return question(q, g, `${split(a, b)} Shared primes give HCF = ${g}`,
      { wrong: [...smaller, a * b / g, Math.abs(a - b), 2 * g], ok: positive });
  }

  function askLcm(q) {
    let a, b;
    do { a = R(3, 12); b = R(3, 12); } while (a === b);
    const g = hcf(a, b), l = a * b / g;
    return question(q(a, b), l, `${split(a, b)} Take each prime the most times: LCM = ${l}`,
      { wrong: [g, a * b, 2 * l, a + b, l - Math.min(a, b)], ok: positive });
  }

  const hcfWave = {
    name: 'Wave 1: HCF', time: 30, count: 5, intro: '',
    make() {
      const k = R(0, 2), [a, b, g] = pair();
      if (k === 0) return askHcf(a, b, g, `What is the HCF of ${a} and ${b}?`);
      if (k === 1) return askHcf(a, b, g,
        `Square tiles must cover a ${a} ft by ${b} ft floor exactly. Biggest tile side in ft?`);
      return askHcf(a, b, g,
        `Pack ${a} kg and ${b} kg of rice separately in equal bags, none left. Heaviest bag in kg?`);
    }
  };

  const lcmWave = {
    name: 'Wave 2: LCM', time: 30, count: 5,
    intro: 'The vault has a second lock. Crack it with LCM.',
    make() {
      const k = R(0, 2);
      if (k === 0) return askLcm((a, b) => `What is the LCM of ${a} and ${b}?`);
      if (k === 1) return askLcm((a, b) =>
        `Strips of ${a} cm and ${b} cm make two torans of equal length. Shortest length in cm?`);
      return askLcm((a, b) =>
        `Idli on multiples of ${a}, vada on multiples of ${b}. First number to get both?`);
    }
  };

  MC.chapter({ id: 3, title: 'Finding Common Ground', waves: [hcfWave, lcmWave] });
})(typeof module === 'object' ? require('../lib.js') : window.MC);
