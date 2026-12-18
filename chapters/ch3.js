// Chapter 3: Finding Common Ground (HCF and LCM)
(function (MC) {
  const { R, P, question, whoIsWrong, fit, wave } = MC;
  const hcf = (a, b) => b ? hcf(b, a % b) : a;
  const lcm = (a, b) => a * b / hcf(a, b);
  const positive = w => w > 0;
  const PEOPLE = ['Neha', 'Aman', 'Zoya', 'Dev', 'Riya', 'Kabir', 'Arjun', 'Sana'];

  function primes(n) {
    const out = [];
    for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; }
    return out;
  }
  const split = (a, b) => `${a} = ${primes(a).join(' × ')} and ${b} = ${primes(b).join(' × ')}.`;

  // Two different numbers with no common factor.
  function coprimePair(low, high) {
    let m, n;
    do { m = R(low, high); n = R(low, high); } while (m === n || hcf(m, n) !== 1);
    return [m, n];
  }

  // Two different numbers whose HCF is between gLow and gHigh.
  function pair(gLow, gHigh, mHigh) {
    const g = R(gLow, gHigh), [m, n] = coprimePair(2, mHigh);
    return [g * m, g * n, g];
  }

  function askHcf(q, a, b, g) {
    const smaller = [];
    for (let d = 1; d < g; d++) if (g % d === 0) smaller.push(d);
    return question(q, g, `${split(a, b)} Shared primes give HCF = ${g}`,
      { wrong: [...smaller, lcm(a, b), Math.abs(a - b), 2 * g], ok: positive });
  }

  function askLcm(q, a, b) {
    const g = hcf(a, b), l = lcm(a, b);
    return question(q, l, `${split(a, b)} Take each prime the most times: LCM = ${l}`,
      { wrong: [g, a * b, 2 * l, a + b, l - Math.min(a, b)], ok: positive });
  }

  // ---- Wave 1: HCF
  const hcfDirect = {
    id: '3.1', time: 30,
    make() { const [a, b, g] = pair(3, 15, 11); return askHcf(`What is the HCF of ${a} and ${b}?`, a, b, g); }
  };

  const primeFactor = {
    id: '3.2', time: 30,
    make() {
      let factors;
      do {
        factors = [];
        const count = R(2, 5);
        for (let i = 0; i < count; i++) factors.push(P([2, 3, 5, 7, 11, 13]));
      } while (new Set(factors).size < 2 || factors.reduce((x, y) => x * y) > 840);
      const number = factors.reduce((x, y) => x * y);
      const hidden = factors.splice(R(0, factors.length - 1), 1)[0];
      const shown = factors.sort((x, y) => x - y);
      return question(`${number} = ${[...shown, '□'].join(' × ')}. What is □?`, hidden,
        `${shown.join(' × ')} × ${hidden} = ${number}. Divide ${number} by ${shown.join(' × ')}.`,
        { wrong: [1, 2, 3, 4, 5, 6, 7, 9, 10], ok: positive });
    }
  };

  const kits = {
    id: '3.3', time: 45,
    make() {
      const [a, b, g] = pair(2, 10, 9);
      return askHcf(`A coach packs ${a} bats and ${b} balls into identical kits, none left over. Most kits?`, a, b, g);
    }
  };

  const pens = {
    id: '3.4', time: 45,
    make() {
      const [a, b, g] = pair(5, 15, 9);
      return askHcf(`Asha has ₹${a}, Ravi ₹${b}. Both spend all on same-priced pens. Highest price in ₹?`, a, b, g);
    }
  };

  const tilesOrRice = {
    id: '3.5', time: 35,
    make() {
      const [a, b, g] = pair(3, 12, 9);
      if (R(0, 1)) return askHcf(`Square tiles must cover a ${a} ft by ${b} ft floor exactly. Biggest tile side in ft?`, a, b, g);
      return askHcf(`Pack ${a} kg and ${b} kg of rice separately in equal bags, none left. Heaviest bag in kg?`, a, b, g);
    }
  };

  const fixHcf = {
    id: '3.6', time: 45,
    make() {
      const [a, b, g] = pair(2, 9, 6), l = lcm(a, b);
      const smaller = [];
      for (let d = 1; d < g; d++) if (g % d === 0) smaller.push(d);
      const claim = P([l, ...smaller]);
      return askHcf(`${P(PEOPLE)} says the HCF of ${a} and ${b} is ${claim}. What is the correct HCF?`, a, b, g);
    }
  };

  // ---- Wave 2: LCM
  const lcmDirect = {
    id: '3.7', time: 30,
    make() { const [a, b] = distinct(3, 20); return askLcm(`What is the LCM of ${a} and ${b}?`, a, b); }
  };

  function distinct(low, high) {
    let a, b;
    do { a = R(low, high); b = R(low, high); } while (a === b);
    return [a, b];
  }

  const trains = {
    id: '3.8', time: 45,
    make() {
      const g = R(2, 9), [m, n] = coprimePair(2, 9), a = g * m, b = g * n;
      return askLcm(`Pune trains leave every ${a} min, Nashik trains every ${b}. Minutes till both leave again?`, a, b);
    }
  };

  const rainAndWind = {
    id: '3.9', time: 45,
    make() {
      const [a, b] = distinct(2, 20);
      return askLcm(`Rain is checked every ${a} days, wind every ${b} days. Both done today. Days till both again?`, a, b);
    }
  };

  const toranOrIdli = {
    id: '3.10', time: 35,
    make() {
      const [a, b] = distinct(3, 20);
      if (R(0, 1)) return askLcm(`Strips of ${a} cm and ${b} cm make two torans of equal length. Shortest length in cm?`, a, b);
      return askLcm(`Idli on multiples of ${a}, vada on multiples of ${b}. First number to get both?`, a, b);
    }
  };

  const otherNumber = {
    id: '3.11', time: 45,
    make() {
      const g = R(2, 9), [m, n] = coprimePair(2, 9), a = g * m, other = g * n, l = g * m * n;
      return question(`Two numbers have HCF ${g} and LCM ${l}. One is ${a}. What is the other?`, other,
        `HCF × LCM = product of the numbers: ${g} × ${l} = ${g * l}. Divide by ${a}.`,
        { wrong: [l, g, l - a, a + g, l / g], ok: positive });
    }
  };

  const whoIsWrongTemplate = {
    id: '3.12', time: 60,
    make() {
      return fit(() => {
        const wrongAt = R(0, 3);
        const lines = Array.from({ length: 4 }, (_, i) => {
          const [a, b] = pair(2, 5, 5), isHcf = R(0, 1);
          const right = isHcf ? hcf(a, b) : lcm(a, b), other = isHcf ? lcm(a, b) : hcf(a, b);
          return `${isHcf ? 'HCF' : 'LCM'}(${a},${b})=${i === wrongAt ? other : right}`;
        });
        return whoIsWrong(lines, wrongAt, 'HCF is the biggest shared factor. LCM is the first shared multiple. HCF is never bigger than LCM.');
      });
    }
  };

  MC.chapter({
    id: 3, title: 'Finding Common Ground', waves: [
      wave({ name: 'Wave 1: HCF', time: 30, count: 5, intro: '',
        templates: [hcfDirect, primeFactor, kits, pens, tilesOrRice, fixHcf] }),
      wave({ name: 'Wave 2: LCM', time: 30, count: 5, intro: 'The vault has a second lock. Crack it with LCM.',
        templates: [lcmDirect, trains, rainAndWind, toranOrIdli, otherNumber, whoIsWrongTemplate] })
    ]
  });
})(typeof module === 'object' ? require('../lib.js') : window.MC);
