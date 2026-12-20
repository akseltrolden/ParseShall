const newRandom = (n) => Math.ceil(Math.random() * n);
const rolld = (n) => {
  return Math.ceil(newRandom(n));
};
const OOR = 999999999999999;
const HRP = 999331;
const rollPrime = (n) => {
  let doc = "n to string and then char 0 to last";
  let ns = n.toString();
  let nsl = ns.length;
  let nsFirst = ns.charAt(0);
  let nsLast = ns.slice(1, nsl);
  let nns = nsLast + nsFirst;
  return nns.valueOf();
};
const checkPrime = (n) => {
  let doc = "takes n and checks modulo decimal to find prime";
  let d = 0;
  let isPrime = "FALSE";
  for (i = 2; i < 10; i++) {
    if (n > OOR) {
      isPrime = "out of range";
      break;
    } else if (n % i == 0 && n != i) {
      d = i;
      isPrime = "FALSE";
      console.log("divisible by " + d);
      break;
    } else if (n % i != 0) {
      isPrime = "TRUE";
    }
  }
  console.log("Is it prime? " + isPrime);
  return isPrime;
};
const nextPrime = (n) => {
  let doc = "take prime n and finds next prime up to OOR";
  n = n + 1;
  for (j = n; j < OOR; j++) {
    console.log(j);
    if (checkPrime(j) === "TRUE") {
      return j;
    }
  }
};
const nextPrimes = (n, t) => {
  let doc = "take number and find next t primes";
  const pl = [];
  pl[0] = nextPrime(n);
  for (h = 1; h < t; h++) {
    pl[h] = nextPrime(pl[h - 1]);
  }
  console.log(pl);
};
const findRPrime = (n) => {
  let doc =
    "takes nextPrime(n), rollPrimes it and checkPrimes the rolled prime";
  let np = nextPrime(n);
  let nps = np.toString();
  let npl = nps.length;
  const rp = [];
  rp[0] = rollPrime(np);
  for (k = 1; k < npl; k++) {
    rp[k] = rollPrime(rp[k - 1]);
  }
  for (m = 0; m < npl; m++) {
    if (checkPrime(rp[m]) === "FALSE") {
      console.log("not a rolling prime");
      break;
    } else {
      console.log("is a rolling prime");
    }
  }
  console.log(rp);
};
const SL2 = () => {
  switch (Math.ceil(newRandom(29))) {
    case 0:
      return "error";
      break;
    case 1:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/a/aid">aid</a>';
      break;
    case 2:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/a/alchemical-allocation">alchemical allocation</a>';
      break;
    case 3:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/a/alter-self">alter self</a>';
      break;
    case 4:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/b/barkskin">bearskin</a>';
      break;
    case 5:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/b/bear-s-endurance">bears endurance</a>';
      break;
    case 6:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/b/blur">blur</a>';
      break;
    case 7:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/b/bull-s-strength">bull’s strength</a>';
      break;
    case 8:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/c/cat-s-grace">cat’s grace</a>';
      break;
    case 9:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/c/cure-moderate-wounds">cure moderate wounds</a>';
      break;
    case 10:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/d/darkvision">darkvision</a>';
      break;
    case 11:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/d/delay-poison">delay poison</a>';
      break;
    case 12:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/d/detect-thoughts">detect thoughts</a>';
      break;
    case 13:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/e/eagle-s-splendor">eagle’s splendor</a>';
      break;
    case 14:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/e/elemental-touch">elemental touch*</a>';
      break;
    case 15:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/f/false-life">false life</a>';
      break;
    case 16:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/f/fire-breath">fire breath*</a>';
      break;
    case 17:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/f/fox-s-cunning">fox’s cunning</a>';
      break;
    case 18:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/i/invisibility">invisibility</a>';
      break;
    case 19:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/l/levitate">levitate</a>';
      break;
    case 20:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/o/owl-s-wisdom">owl’s wisdom</a>';
      break;
    case 21:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/p/perceive-cues">perceive cues*</a>';
      break;
    case 22:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/p/protection-from-arrows">protection from arrows</a>';
      break;
    case 23:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/r/resist-energy">resist energy</a>';
      break;
    case 24:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/r/restoration">restoration</a>';
      break;
    case 25:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/s/see-invisibility">see invisibility</a>';
      break;
    case 26:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/s/spider-climb">spider climb</a>';
      break;
    case 27:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/t/transmute-potion-to-poison">transmute potion to poison*</a>';
      break;
    case 28:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/u/undetectable-alignment">undetectable alignment</a>';
      break;
    case 29:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/v/vomit-swarm">vomit swarm*</a>';
      break;
  }
};
const SL3 = () => {
  switch (Math.ceil(newRandom(29))) {
    case 0:
      return "error";
      break;
    case 1:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/a/absorbing-touch">absorbing-touch</a>';
      break;
    case 2:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/a/amplify-elixir">amplify-elixir</a>';
      break;
    case 3:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/a/arcane-arcane-sight">arcane sight</a>';
      break;
    case 4:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/b/beast-shape-i">beast shape I</a>';
      break;
    case 5:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/b/bloodhound">bloodhound</a>';
      break;
    case 6:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/c/cure-serious-wounds">cure serious wounds</a>';
      break;
    case 7:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/d/displacement">displacement</a>';
      break;
    case 8:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/d/draconic-resevoir">draconic resevoir</a>';
      break;
    case 9:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells//elemental-aura">elemental aura</a>';
      break;
    case 10:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/f/fly">fly</a>';
      break;
    case 11:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/g/gaseous-form">gaseous form</a>';
      break;
    case 12:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/h/haste">haste</a>';
      break;
    case 13:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/e/eagle-s-splendor">eagle’s splendor</a>';
      break;
    case 14:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/e/elemental-touch">elemental touch*</a>';
      break;
    case 15:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/f/false-life">false life</a>';
      break;
    case 16:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/f/fire-breath">fire breath*</a>';
      break;
    case 17:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/f/fox-s-cunning">fox’s cunning</a>';
      break;
    case 18:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/i/invisibility">invisibility</a>';
      break;
    case 19:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/l/levitate">levitate</a>';
      break;
    case 20:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/o/owl-s-wisdom">owl’s wisdom</a>';
      break;
    case 21:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/p/perceive-cues">perceive cues*</a>';
      break;
    case 22:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/p/protection-from-arrows">protection from arrows</a>';
      break;
    case 23:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/r/resist-energy">resist energy</a>';
      break;
    case 24:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/r/restoration">restoration</a>';
      break;
    case 25:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/s/see-invisibility">see invisibility</a>';
      break;
    case 26:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/s/spider-climb">spider climb</a>';
      break;
    case 27:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/t/transmute-potion-to-poison">transmute potion to poison*</a>';
      break;
    case 28:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/u/undetectable-alignment">undetectable alignment</a>';
      break;
    case 29:
      return '<a href="https://www.d20pfsrd.com/magic/all-spells/v/vomit-swarm">vomit swarm*</a>';
      break;
  }
};
const K = (a) => (b) => a; //kestral lx.ly.x = constant
const S = (f) => (g) => (n) => g(n)(f(g)); //starling lx.ly.lz.(x z(y z))
const I = (a) => a; //idiot lx.x
const KI = (K) => (S) => K(S(K(K))); //a => b => b kite lx.ly.y
const B = (S) => (K) => S(K)(S)(K); //bluebird lx.ly.lz.(x (y z))
const M = (f) => f(f); //mockingbird
const KM = (K) => (M) => K(M);
const J = (a) => (b) => (c) => (d) => a(b)(a(d(c)));
const Ii = (a) => (b) => a(b);
const C = (a) => (f) => (b) => f(b)(a); //cardinal lx.ly.lz.(x z y)
const Bb = (f) => (g) => (a) => (b) => f(g(a)(b));
const T = (a) => (f) => f(a); //thrush
const W = (a) => (b) => a(b)(b);
const V = (a) => (b) => (f) => f(a)(b);
const U = (a) => (b) => b(a(b)(b));
const O = (a) => (b) => b(a)(b);
const Z = (g) => (x) => g((v) => x(x)(v))((x) => g((v) => x(x)(v)));
