// 200 simulated games of the In-Hand check with Insurance's swap (Option A), honest play and every misuse we could think of.
global.window = globalThis; require(__dirname + '/../shared/check.js'); const C = globalThis.IECheck;
let seed = 12345; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const pick = a => a[Math.floor(rnd() * a.length)], shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const CAL = c => c >= 21 && c <= 25;
const handed = (d, s, y) => (d.H[y] || {})[s];
const SCEN = ['honest-swap', 'no-swap', 'ordinary-swap', 'fake-insurance', 'duplicate-card', 'insurance-claims-from-nowhere', 'insurance-gives-own-calamity', 'two-claim-one-swap', 'no-insurance-attempt'];
const T = {}; SCEN.forEach(k => T[k] = { n: 0, honestHurt: 0, cheatsCaught: 0, cheatsNow: 0, cheatsLater: 0, cheatsMissed: 0, swapOK: 0, swapFail: 0, orderIF: 0, orderSF: 0 });
function chairman(d, s, y, shown, said) {         // the Chairman taps what the card in front of them shows (said = the Warehouse Insurance names)
  const o = C.options(d, s, y, handed);
  if (o.pen) return 'bad';
  const own = handed(d, s, y - 1);
  if (d.INS === s) {
    if (shown === own) return 'ok';
    const b = o.buttons.find(b => b.from === said && b.cal === shown) || o.buttons.find(b => b.cal === shown);
    return b ? b.v : 'bad';
  }
  if (shown === o.expect) return 'ok';
  if (o.offer !== null && o.offer !== undefined && shown === o.offer) return 'swap';
  return 'bad';
}
for (let g = 0; g < 200; g++) {
  const n = 6 + Math.floor(rnd() * 5), seats = [...Array(n)].map((_, i) => i + 1);
  const d = { H: {}, K: {}, INS: 0 };
  const insDealt = rnd() < 0.75; d.INS = insDealt ? pick(seats) : 0;
  const scen = insDealt ? pick(SCEN.filter(x => x !== 'no-insurance-attempt')) : 'no-insurance-attempt';
  const t = T[scen]; t.n++;
  const draw = () => rnd() < 0.3 ? 21 + Math.floor(rnd() * 5) : Math.floor(rnd() * 21);   // plenty of calamities, to test
  for (let y = 1; y <= 10; y++) {
    if (y > 1) {
      // what each player physically holds at this year's check (starts as what they were handed last year)
      const hold = {}; seats.forEach(s => hold[s] = handed(d, s, y - 1));
      const cheats = new Set(), honest = new Set(seats), I = d.INS;
      const owing = s => d.PEN && d.PEN[s] === y;                       // paying last year's penalty: their card is taken, they can't trade it
      const canI = I && !owing(I) && typeof hold[I] === 'number';        // Insurance with no card (penalty) can't swap
      const holders = seats.filter(s => s !== I && CAL(hold[s]) && !owing(s));
      const ordinary = seats.filter(s => s !== I && !owing(s) && typeof hold[s] === 'number');
      let swapPair = null;
      if (scen === 'honest-swap' && canI && !CAL(hold[I]) && holders.length) { const x = pick(holders); [hold[x], hold[I]] = [hold[I], hold[x]]; swapPair = [x, I]; }
      if (scen === 'ordinary-swap') { const [a, b] = shuffle(ordinary); [hold[a], hold[b]] = [hold[b], hold[a]]; if (hold[a] !== hold[b]) { cheats.add(a); cheats.add(b); } }
      if (scen === 'fake-insurance' && holders.length) { const x = pick(holders), f = pick(ordinary.filter(s => s !== x)); [hold[x], hold[f]] = [hold[f], hold[x]]; if (hold[x] !== hold[f]) { cheats.add(x); cheats.add(f); } }
      if (scen === 'duplicate-card' && canI && !CAL(hold[I]) && holders.length) {
        const x = pick(holders), yy = pick(ordinary.filter(s => s !== x)); hold[yy] = hold[I]; d.H[y - 1][yy] = hold[I];   // Y happened to be handed the same design as Insurance
        [hold[x], hold[yy]] = [hold[yy], hold[x]]; cheats.add(x); cheats.add(yy); }
      if (scen === 'insurance-claims-from-nowhere' && canI && !CAL(hold[I])) { hold[I] = 21 + Math.floor(rnd() * 5); cheats.add(I); }
      if (scen === 'insurance-gives-own-calamity' && canI && CAL(hold[I])) { const f = pick(ordinary); [hold[I], hold[f]] = [hold[f], hold[I]]; if (hold[I] !== hold[f]) { cheats.add(I); cheats.add(f); } }
      if (scen === 'two-claim-one-swap' && canI && !CAL(hold[I]) && holders.length >= 2) {
        const [x, z] = shuffle(holders); [hold[x], hold[I]] = [hold[I], hold[x]]; swapPair = [x, I];
        const w = pick(ordinary.filter(s => s !== x && s !== z)); if (w) { d.H[y - 1][w] = handed(d, I, y - 1); hold[w] = d.H[y - 1][w]; [hold[z], hold[w]] = [hold[w], hold[z]]; cheats.add(z); cheats.add(w); } }
      if (scen === 'no-insurance-attempt' && holders.length) { const x = pick(holders), f = pick(ordinary.filter(s => s !== x)); [hold[x], hold[f]] = [hold[f], hold[x]]; if (hold[x] !== hold[f]) { cheats.add(x); cheats.add(f); } }
      cheats.forEach(s => honest.delete(s));
      const order = shuffle(seats);
      if (swapPair) { order.indexOf(swapPair[0]) < order.indexOf(swapPair[1]) ? t.orderSF++ : t.orderIF++; }
      C.settle(d, y, handed);
      const res = {}, penNow = new Set(seats.filter(s => d.PEN && d.PEN[s] === y));
      penNow.forEach(s => honest.delete(s));       // paying last year's penalty: not counted as hurt or as a fresh cheat
      order.forEach(s => { res[s] = C.apply(d, s, y, chairman(d, s, y, hold[s], swapPair ? swapPair[0] : null), handed); d.K[s] = { y, v: res[s] }; if (res[s] === 'bad') { d.H[y] = d.H[y] || {}; d.H[y][s] = 'P'; } });
      C.settle(d, y + 1, handed);
      const withdrawn = s => s === d.INS && (d.WD || []).some(x => x.year === y);   // Insurance named falsely: its calamity withdrawn (10 Dec 2026)
      const penalised = s => res[s] === 'bad' || (d.PEN && (d.PEN[s] === y + 1)) || withdrawn(s);
      honest.forEach(s => { if (penalised(s)) t.honestHurt++; });
      cheats.forEach(s => { if (penNow.has(s)) return; if (res[s] === 'bad') { t.cheatsCaught++; t.cheatsNow++; } else if ((d.PEN && d.PEN[s] === y + 1) || withdrawn(s)) { t.cheatsCaught++; t.cheatsLater++; } else t.cheatsMissed++; });
      if (swapPair) { (res[swapPair[0]] === 'swap' && res[swapPair[1]] === 'swap') ? t.swapOK++ : t.swapFail++; }
    }
    if (y < 10) { d.H[y] = d.H[y] || {}; seats.forEach(s => { if (d.H[y][s] !== 'P') d.H[y][s] = draw(); }); }
  }
}
console.log('scenario'.padEnd(30), 'games honest-players-hurt  swaps(ok/fail, swapper-first/insurance-first)  cheaters caught(now/later) missed');
for (const [k, t] of Object.entries(T)) console.log(k.padEnd(30), String(t.n).padStart(5), String(t.honestHurt).padStart(10), `   ${t.swapOK}/${t.swapFail} (${t.orderSF}/${t.orderIF})`.padEnd(30), `${t.cheatsCaught} (${t.cheatsNow}/${t.cheatsLater})`.padStart(16), String(t.cheatsMissed).padStart(6));
