/* Industry & Espionage — the virtual game's rules engine (P9, 14 Dec 2026).
   The Port clock (the Master app) holds the whole game here; phones hold no cards. Pure data in, data out:
   the clock saves G with its own state, applies each phone's action with act(), and sends each phone view(G, w).
   Rules from the Game Bible (canon v1.11a with P1–P8) and the P9 design draft:
   - 2 cards per Source per player, 3 into each Warehouse, then 1 Boom Time and 1 Force Majeure per player: 9 draws each.
   - A Call: Ship Through (own Landside and the In-Hand card), open the Warehouse (the In-Hand card goes in),
     Dispatch up to two, lay (Year Five: five; Six to Nine: one; Ten: one or more), leave; the In-Hand card is drawn.
   - Odd ships only to Even and Even only to Odd, never to your own Warehouse. FIRE! never moves.
     Force Majeure inside a Warehouse never moves. The Clearing sweeps every Landside into its Warehouse.
   - Year Ten: no Ship Through, no Dispatch, no draw.
   - Theft (from hand or own Landside) onto any other Landside (not a shipment, so Odd/Even does not bind it; designer 15 Dec):
     one card taken blind, by its Source, onto your own Landside.
   - Espionage (from hand): look inside one Warehouse; the card is left there (P9).
   - Insurance: swap its In-Hand card for another player's In-Hand Force Majeure, once a year; it may then use that card
     like any Force Majeure (ship it, place it, play it), but never swap it again.
   - Time runs out before the year's compulsory cards are laid: the app lays random legal cards from the Warehouse (designer 15 Dec).
   - After Year Ten: the Iron Pacts, phone to phone (one handshake each, binding); then the Great Reveal from what the app holds. */
(function (root) {
'use strict';

const SOURCES = {
  ocean:    { res: ['trade', 'influence'], dev: ['medicine', 'agriculture'] },
  mountain: { res: ['ore', 'gold'],        dev: ['weaponry', 'currency'] },
  fields:   { res: ['food', 'citizens'],   dev: ['agriculture', 'literacy'] },
  forest:   { res: ['timber', 'textile'],  dev: ['literacy', 'weaponry'] },
  desert:   { res: ['oil', 'exotics'],     dev: ['currency', 'medicine'] }
};
const SRC_KEYS = Object.keys(SOURCES);
const FM_POOL = ['fire', 'fire', 'fire', 'fire', 'fire', 'theft', 'theft', 'espionage', 'war', 'depression'];
const odd = n => n % 2 === 1;

function rngFrom(seed){   // small seeded generator (mulberry32) so a game can be replayed in tests
  let a = (seed >>> 0) || 1;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function shuffle(a, rnd){ for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* a new Decade: n Warehouses (6 to 10; 11 to 15 in virtual play), inds = one Industry key per Warehouse (dealt here at random) */
function create(opts){
  const n = opts.players, rnd = opts.rng || (opts.seed != null ? rngFrom(opts.seed) : Math.random);
  if (!(n >= 2 && n <= 15)) throw new Error('players');   // 11 to 15: virtual only (19 Dec 2026)
  let uid = 0;
  const G = { v: 1, n, year: 1, ind: {}, deck: [], wh: {}, land: {}, pl: {}, hand: {}, call: {}, start: {}, draws: {}, swap: null, insYear: 0, log: [], uid: 0,
    wrec: {}, dguess: {}, pact: null, pacts: [] };
  // the Source decks: 5 copies of each of the 4 designs per Source; 2 per player from each into the Resource Deck
  let res = [];
  SRC_KEYS.forEach(s => {
    const deck = [];
    SOURCES[s].res.forEach(r => SOURCES[s].dev.forEach(d => { for (let c = 0; c < Math.max(5, Math.ceil(n / 2)); c++) deck.push({ k: 'res', r, d, s }); }));
    shuffle(deck, rnd); res = res.concat(deck.slice(0, 2 * n));
  });
  shuffle(res, rnd);
  res.forEach(c => c.id = ++uid);
  for (let w = 1; w <= n; w++){ G.wh[w] = res.splice(0, 3); G.start[w] = G.wh[w].map(c => c.id); G.land[w] = []; G.pl[w] = []; G.hand[w] = null; G.draws[w] = []; }
  const extra = [];
  for (let i = 0; i < n; i++) extra.push({ id: ++uid, k: 'str', t: 'boom', s: SRC_KEYS[Math.floor(rnd() * 5)] });
  let fmp = []; while (fmp.length < n) fmp = fmp.concat(shuffle(FM_POOL.slice(), rnd));   // past 10 Warehouses a second pool is shuffled in
  fmp.slice(0, n).forEach(t => extra.push({ id: ++uid, k: 'str', t, s: SRC_KEYS[Math.floor(rnd() * 5)] }));
  G.deck = shuffle(res.concat(extra), rnd);
  G.uid = uid;
  const inds = shuffle((opts.inds || []).slice(0, n), rnd);
  for (let w = 1; w <= n; w++) G.ind[w] = inds[w - 1] || null;
  newYear(G);
  return G;
}
function newYear(G){ for (let w = 1; w <= G.n; w++) G.call[w] = { ph: 'wait', ihUsed: false, disp: 0, laid: 0, sent: [], spy: null, drew: 0, auto: [] }; }

const isFM = c => c && c.k === 'str' && c.t !== 'boom';
const isFire = c => c && c.k === 'str' && c.t === 'fire';
const canShip = (G, from, to) => to >= 1 && to <= G.n && to !== from && odd(to) !== odd(from);
const legalLay = (G, w, c) => !!c && (!isFM(c) || G.ind[w] === 'insurance');
/* how many cards this Call must lay: Year Five five (or all its legal cards), Six to Ten one; the Philanthropist
   and the Pawnbroker may choose not to lay from Year Six (v1.11a) */
function mustLay(G, w){
  const y = G.year; if (y < 5) return 0;
  if (G.ind[w] === 'pawn') return 0;   // 19 Dec 2026: the Pawnbroker is a mimic: it may lay none, in any year from Year Five
  if (y >= 6 && G.ind[w] === 'phil') return 0;
  const want = y === 5 ? 5 : 1, C = G.call[w];
  const legal = G.wh[w].filter(c => legalLay(G, w, c)).length;
  return Math.max(0, Math.min(want - C.laid, legal));
}
const mayLay = (G, w) => { const y = G.year, C = G.call[w]; return y >= 5 && (y === 10 || G.ind[w] === 'pawn' || C.laid < (y === 5 ? 5 : 1)); };   // …or as many as it likes

function take(arr, id){ const i = arr.findIndex(c => c.id === id); return i < 0 ? null : arr.splice(i, 1)[0]; }
const inPact = (G, w) => (G.pacts || []).some(p => p.a === w || p.b === w);
function fail(why){ return { ok: false, why }; }
function logIt(G, w, what, extra){ G.log.push(Object.assign({ y: G.year, w, what }, extra || {})); }

/* ---------- the Port: one Call ---------- */
function enter(G, w){
  const C = G.call[w]; if (C.ph !== 'wait') return;
  const h = G.hand[w];
  if (!h) C.ihUsed = true;                                                    // Year One: Initiates arrive empty-handed
  else if (isFire(h)) { G.wh[w].push(h); G.hand[w] = null; C.ihUsed = true; logIt(G, w, 'fire-in'); }   // FIRE! is shown and goes in
  C.ph = 'land';
  if (G.year === 10) openWh(G, w);                                            // Year Ten: no Ship Through
}
function openWh(G, w){
  const C = G.call[w]; if (C.ph !== 'land') return;
  if (!C.ihUsed && G.hand[w]) { G.wh[w].push(G.hand[w]); G.hand[w] = null; }
  C.ihUsed = true; C.ph = 'wh';
}
function lock(G, w, rnd){
  rnd = rnd || Math.random;
  const C = G.call[w];
  if (C.ph === 'wait') enter(G, w);
  if (C.ph === 'land') openWh(G, w);
  if (C.ph !== 'wh') return;
  // the lays this Call still owes are made for the player: random legal cards from the Warehouse
  let need = mustLay(G, w);
  while (need-- > 0){ const legal = G.wh[w].filter(x => legalLay(G, w, x)); if (!legal.length) break; const c = legal[Math.floor(rnd() * legal.length)]; take(G.wh[w], c.id); G.pl[w].push(Object.assign(c, { ly: G.year })); C.laid++; C.auto.push(c.id); }
  // the Industrial Wonder that has not set its line by the end of its Year Ten Call: every place not marked as a Source counts by its face (designer, 16 Dec)
  if (G.year === 10 && G.ind[w] === 'wonder' && !G.wrec[w]) { G.wrec[w] = Array(10).fill('F'); logIt(G, w, 'wrecauto', {}); }
  if (G.year <= 9 && !C.drew){ const c = G.deck.pop(); if (c){ G.hand[w] = c; C.drew = c.id; G.draws[w].push({ y: G.year, id: c.id }); } }
  C.ph = 'locked';
}
function finish(G, w){ lock(G, w); if (G.call[w].ph === 'locked') G.call[w].ph = 'done'; }
/* the Herald restarted this Call: back into the Warehouse (the Landside has closed; the card drawn is kept) */
function reopen(G, w){ const C = G.call[w]; if (C.ph === 'locked' || C.ph === 'done') C.ph = 'wh'; }
/* after the last Call: every Call finished, then the Clearing */
function clearing(G){
  for (let w = 1; w <= G.n; w++) finish(G, w);
  for (let w = 1; w <= G.n; w++){ G.wh[w] = G.wh[w].concat(G.land[w]); G.land[w] = []; }
  if (G.swap) G.swap = null;
  G.year++; newYear(G);
}

/* every action a phone may ask for. ctx.inPort: this Warehouse's Call is running now; ctx.locked: the last 15 seconds */
function act(G, w, op, a, ctx){
  a = a || {}; ctx = ctx || {};
  const C = G.call[w]; if (!C) return fail('seat');
  const port = ['enter', 'ship', 'place', 'theft', 'spy', 'open', 'dispatch', 'lay', 'leave'];
  if (port.includes(op)){
    if (!ctx.inPort) return fail('notyourcall');
    if (G.year > 10) return fail('over');
    if (op === 'enter'){ enter(G, w); return { ok: true }; }
    if (C.ph === 'wait') enter(G, w);
    if (ctx.locked || C.ph === 'locked' || C.ph === 'done') return fail('locked');
  }
  const to = +a.to, me = w;
  switch (op){
    case 'ship': {   // Ship Through from your own Landside
      if (C.ph !== 'land') return fail('landclosed');
      const c = G.land[w].find(x => x.id === +a.id); if (!c) return fail('nocard');
      if (isFire(c)) return fail('fire');
      if (!canShip(G, me, to)) return fail('parity');
      take(G.land[w], c.id); G.land[to].push(c); C.sent.push(c.id); logIt(G, w, 'ship', { id: c.id, to });
      return { ok: true };
    }
    case 'place': {   // the In-Hand card onto another Landside
      if (C.ph !== 'land') return fail('landclosed');
      const c = G.hand[w]; if (!c || C.ihUsed) return fail('nohand');
      if (isFire(c)) return fail('fire');
      if (!canShip(G, me, to)) return fail('parity');
      G.hand[w] = null; C.ihUsed = true; G.land[to].push(c); C.sent.push(c.id); logIt(G, w, 'place', { id: c.id, to });
      return { ok: true };
    }
    case 'theft': {   // from hand (a.from = 'hand') or from your own Landside (a.from = card id)
      if (C.ph !== 'land') return fail('landclosed');
      let card;
      if (a.from === 'hand'){ card = G.hand[w]; if (!card || C.ihUsed || card.t !== 'theft') return fail('nohand'); }
      else { card = G.land[w].find(x => x.id === +a.from); if (!card || card.t !== 'theft') return fail('nocard'); }
      if (!(to >= 1 && to <= G.n) || to === me) return fail('target');
      let stolen = null;
      if (G.land[to].length){ stolen = take(G.land[to], +a.take); if (!stolen) return fail('nocard'); }
      if (a.from === 'hand'){ G.hand[w] = null; C.ihUsed = true; } else take(G.land[w], card.id);
      G.land[to].push(card); C.sent.push(card.id);
      if (stolen){ G.land[w].push(stolen); }
      logIt(G, w, 'theft', { to, got: stolen ? stolen.id : 0 });
      return { ok: true, stolen: stolen ? stolen.s : null };
    }
    case 'spy': {   // Espionage from hand: look inside one Warehouse; the card stays there
      if (C.ph !== 'land') return fail('landclosed');
      const c = G.hand[w]; if (!c || C.ihUsed || c.t !== 'espionage') return fail('nohand');
      if (!(to >= 1 && to <= G.n) || to === w) return fail('target');
      C.spy = { w: to, cards: G.wh[to].map(x => Object.assign({}, x)) };
      G.hand[w] = null; C.ihUsed = true; G.wh[to].push(Object.assign(c, { spy: true })); logIt(G, w, 'spy', { to });
      return { ok: true };
    }
    case 'open': { if (C.ph !== 'land') return fail('notland'); openWh(G, w); return { ok: true }; }
    case 'dispatch': {
      if (C.ph !== 'wh') return fail('notwh');
      if (G.year >= 10) return fail('yearten');
      if (C.disp >= 2) return fail('twomax');
      const c = G.wh[w].find(x => x.id === +a.id); if (!c) return fail('nocard');
      if (isFM(c)) return fail('fmstays');
      if (!canShip(G, me, to)) return fail('parity');
      take(G.wh[w], c.id); G.land[to].push(c); C.disp++; C.sent.push(c.id); logIt(G, w, 'dispatch', { id: c.id, to });
      return { ok: true };
    }
    case 'lay': {
      if (C.ph !== 'wh') return fail('notwh');
      if (G.year < 5) return fail('notyet');
      if (!mayLay(G, w)) return fail('laidenough');
      const c = G.wh[w].find(x => x.id === +a.id); if (!c) return fail('nocard');
      if (!legalLay(G, w, c)) return fail('illegal');
      take(G.wh[w], c.id); G.pl[w].push(Object.assign(c, { ly: G.year })); C.laid++; logIt(G, w, 'lay', { id: c.id });
      return { ok: true };
    }
    case 'leave': {
      if (C.ph === 'land') openWh(G, w);
      const need = mustLay(G, w); if (need > 0) return fail('laymore:' + need);
      lock(G, w); C.early = true; return { ok: true };
    }
    /* the Insurance swap, in the Chamber, phone to phone through the clock */
    case 'swapOffer': {
      if (G.ind[w] !== 'insurance') return fail('notins');
      if (ctx.inPort) return fail('inport');
      if (G.insYear === G.year) return fail('onceayear');
      const h = G.hand[w]; if (!h || h.locked) return fail('nohand');
      G.swap = { ins: w, code: a.code || String(Math.floor(Math.random() * 1e9)), other: 0, ok: {} };
      return { ok: true, code: G.swap.code };
    }
    case 'swapJoin': {
      const S = G.swap; if (!S || S.code !== String(a.code)) return fail('nocode');
      if (S.ins === w) return fail('self');
      if (S.other && S.other !== w) return fail('taken');
      const h = G.hand[w]; if (!h) return fail('nohand');
      if (!isFM(h)) return fail('notfm');
      if (h.fromIns === S.ins) return fail('own');
      S.other = w; S.ok = {}; return { ok: true };
    }
    case 'swapAccept': case 'swapRefuse': {
      const S = G.swap; if (!S || (w !== S.ins && w !== S.other) || !S.other) return fail('nooffer');
      if (op === 'swapRefuse'){ G.swap = null; return { ok: true }; }
      S.ok[w] = true;
      if (S.ok[S.ins] && S.ok[S.other]){
        const a1 = G.hand[S.ins], b1 = G.hand[S.other];
        if (!a1 || !b1 || !isFM(b1)){ G.swap = null; return fail('gone'); }
        G.hand[S.ins] = Object.assign(b1, { locked: true }); G.hand[S.other] = Object.assign(a1, { fromIns: S.ins });
        G.insYear = G.year; logIt(G, S.ins, 'swap', { with: S.other, got: b1.id, gave: a1.id }); G.swap = null;
        return { ok: true, done: true };
      }
      return { ok: true };
    }
    /* the Industrial Wonder records, for positions 1 to 10, whether each counts as its Source ('S') or its face ('F') (P6): at its Year Nine or Ten Call */
    case 'wrec': {
      if (G.ind[w] !== 'wonder') return fail('notwonder');
      if (!ctx.inPort || (G.year !== 9 && G.year !== 10) || C.ph === 'locked' || C.ph === 'done') return fail('notnow');
      const r = Array.isArray(a.rec) ? a.rec.slice(0, 10).map(x => x === 'S' ? 'S' : 'F') : null; if (!r) return fail('op');
      G.wrec[w] = r; return { ok: true };
    }
    /* the Detective Agency names every other Warehouse's Industry at its Year Ten Call (v1.11); a Warehouse may be left unnamed */
    case 'dnames': {
      if (G.ind[w] !== 'det') return fail('notdet');
      if (!ctx.inPort || G.year !== 10 || C.ph === 'locked' || C.ph === 'done') return fail('notnow');
      const g = {}; Object.keys(a.g || {}).forEach(k => { const x = +k; if (x >= 1 && x <= G.n && x !== w && typeof a.g[k] === 'string' && a.g[k]) g[x] = a.g[k].slice(0, 12); });
      G.dguess[w] = g; return { ok: true };
    }
    /* the Iron Pacts, after Year Ten: one phone offers a pact code, the other scans it, both accept. One handshake each, and it binds */
    case 'pactOffer': {
      if (G.year <= 10) return fail('notyet');
      if (inPact(G, w)) return fail('pacted');
      G.pact = { a: w, code: String(a.code || Math.floor(Math.random() * 1e9)), b: 0, ok: {} };
      return { ok: true, code: G.pact.code };
    }
    case 'pactJoin': {
      const P = G.pact; if (!P || P.code !== String(a.code)) return fail('nocode');
      if (P.a === w) return fail('self'); if (P.b && P.b !== w) return fail('taken');
      if (inPact(G, w)) return fail('pacted');
      P.b = w; P.ok = {}; return { ok: true };
    }
    case 'pactAccept': case 'pactRefuse': {
      const P = G.pact; if (!P || !P.b || (w !== P.a && w !== P.b)) return fail('nooffer');
      if (op === 'pactRefuse'){ G.pact = null; return { ok: true }; }
      P.ok[w] = true;
      if (P.ok[P.a] && P.ok[P.b]){ G.pacts.push({ a: P.a, b: P.b }); G.pact = null; return { ok: true, done: true }; }
      return { ok: true };
    }
    case 'pactCancel': { if (G.pact && (G.pact.a === w || G.pact.b === w)) G.pact = null; return { ok: true }; }
    case 'swapCancel': { if (G.swap && (G.swap.ins === w || G.swap.other === w)) G.swap = null; return { ok: true }; }
  }
  return fail('op');
}

/* what one Warehouse may see. In the Chamber: its In-Hand card. In the Port: every Landside (Sources only but its own),
   and once open its own Warehouse and Production Line. */
function view(G, w, ctx){
  ctx = ctx || {};
  const C = G.call[w] || {}, inPort = !!ctx.inPort, port = inPort || C.ph === 'locked';
  const v = { w, n: G.n, year: G.year, ph: C.ph || 'wait', hand: G.hand[w] || null, ihUsed: !!C.ihUsed, disp: C.disp || 0, laid: C.laid || 0,
    need: G.year <= 10 ? mustLay(G, w) : 0, mayLay: G.year <= 10 ? mayLay(G, w) : false, drew: 0, early: !!C.early, auto: C.auto || [],
    ins: G.ind[w] === 'insurance', insUsed: G.insYear === G.year, swap: null,
    pacted: inPact(G, w), pact: null, over: G.year > 10 };
  if (G.pact && (G.pact.a === w || G.pact.b === w)){
    const P = G.pact; v.pact = { role: w === P.a ? 'a' : 'b', code: w === P.a ? P.code : null, joined: !!P.b, ok: !!P.ok[w], theyOk: !!P.ok[w === P.a ? P.b : P.a] };
  }
  if (G.swap && (G.swap.ins === w || G.swap.other === w)){
    const S = G.swap, other = w === S.ins ? S.other : S.ins;
    // Insurance sees the Force Majeure it would take; the other player never sees Insurance's card through the app (designer, 15 Dec):
    // Insurance may show it, or not, in the Chamber, as it chooses
    v.swap = { role: w === S.ins ? 'ins' : 'other', code: w === S.ins ? S.code : null, offer: w === S.ins && S.other ? G.hand[other] : null, mine: G.hand[w], ok: !!S.ok[w], theyOk: !!S.ok[other] };
  }
  if (port){
    v.ind = G.ind[w];
    v.land = {}; for (let x = 1; x <= G.n; x++) v.land[x] = x === w ? G.land[x] : G.land[x].map(c => ({ id: c.id, s: c.s }));
    v.sent = C.sent || [];
    v.spy = C.spy;
    if (C.ph === 'wh' || C.ph === 'locked' || C.ph === 'done'){ v.wh = G.wh[w]; v.pl = G.pl[w]; }
    if (C.drew) v.drew = C.drew;
    if (G.ind[w] === 'wonder' && (G.year === 9 || G.year === 10)) v.wrec = G.wrec[w] || null;
    if (G.ind[w] === 'det' && G.year === 10) v.dguess = G.dguess[w] || {};
  }
  return v;
}
/* everything the Great Reveal needs, in the form shared/score.js reads: per Warehouse its Industry, its line as card numbers,
   what is left inside (with each Force Majeure counted), the Wonder's record and the Detective's names; and the Iron Pacts */
const SCORE_CARDS = ['trade-agriculture','trade-medicine','influence-agriculture','influence-medicine','ore-weaponry','ore-currency','gold-weaponry','gold-currency',
  'food-agriculture','food-literacy','citizens-agriculture','citizens-literacy','timber-literacy','timber-weaponry','textile-literacy','textile-weaponry',
  'oil-currency','oil-medicine','exotics-currency','exotics-medicine'];
const FM_NUM = { theft: 21, espionage: 22, war: 23, depression: 24, fire: 25 };
const cardNum = c => c.k === 'res' ? SCORE_CARDS.indexOf(c.r + '-' + c.d) : c.t === 'boom' ? 20 : FM_NUM[c.t];
function reveal(G){
  const W = {}, S0 = {};
  for (let w = 1; w <= G.n; w++){
    const inside = G.wh[w].concat(G.land[w]), cnt = t => inside.filter(c => c.t === t).length;
    W[w] = { ind: G.ind[w], done: true, counted: true, line: G.pl[w].map(c => ({ c: cardNum(c) })),
      wh: { total: inside.length, fire: cnt('fire'), war: cnt('war'), dep: cnt('depression'), theft: cnt('theft'), esp: cnt('espionage') } };
    if (G.ind[w] === 'wonder') W[w].rec = G.wrec[w] || [];
    if (G.ind[w] === 'det') W[w].guess = G.dguess[w] || {};
    const all = {}; [].concat(G.wh[w], G.pl[w], G.land[w], ...Object.values(G.wh), ...Object.values(G.pl), ...Object.values(G.land), G.deck, Object.values(G.hand).filter(Boolean)).forEach(c => all[c.id] = c);
    S0[w] = (G.start[w] || []).map(id => all[id] ? cardNum(all[id]) : null);
  }
  return { W, S0, pacts: (G.pacts || []).slice() };
}

/* the Production Lines for the Port clock's screen: Sources only, with Warehouse numbers */
function lines(G){ const r = {}; for (let w = 1; w <= G.n; w++) r[w] = G.pl[w].map(c => c.s); return r; }

/* ---------- small messages: the relay carries a few kilobytes at most, so cards travel as short codes ----------
   a card: id.L<body>[*][^][@year]  L = Source letter (S A V U E); body = Resource + Development (Goc) or a Stranger Card (BT FI TH ES WA DE);
   * = locked (Insurance's swapped card), ^ = left by a spy, @5 = laid in Year Five. A card seen only by its back: id.L */
const SL = { ocean: 'S', mountain: 'A', fields: 'V', forest: 'U', desert: 'E' }, LS = { S: 'ocean', A: 'mountain', V: 'fields', U: 'forest', E: 'desert' };
const RC = { trade: 'Tr', influence: 'In', ore: 'Or', gold: 'Go', food: 'Fo', citizens: 'Ci', timber: 'Ti', textile: 'Tx', oil: 'Oi', exotics: 'Ex' };
const DC = { agriculture: 'a', currency: 'c', literacy: 'l', medicine: 'm', weaponry: 'w' };
const TC = { boom: 'BT', fire: 'FI', theft: 'TH', espionage: 'ES', war: 'WA', depression: 'DE' };
const inv = o => Object.keys(o).reduce((r, k) => (r[o[k]] = k, r), {});
const CR = inv(RC), CD = inv(DC), CT = inv(TC);
function packCard(c){ if (!c) return null;
  if (!c.k) return c.id + '.' + SL[c.s];
  return c.id + '.' + SL[c.s] + (c.k === 'res' ? RC[c.r] + DC[c.d] : TC[c.t]) + (c.locked ? '*' : '') + (c.spy ? '^' : '') + (c.ly ? '@' + c.ly : ''); }
function unpackCard(x){ if (!x) return null;
  const m = /^(\d+)\.([SAVUE])(?:([A-Z][a-z])([aclmw])|([A-Z]{2}))?(\*)?(\^)?(?:@(\d+))?$/.exec(x); if (!m) return null;
  const c = { id: +m[1], s: LS[m[2]] };
  if (m[3]) Object.assign(c, { k: 'res', r: CR[m[3]], d: CD[m[4]] }); else if (m[5]) Object.assign(c, { k: 'str', t: CT[m[5]] });
  if (m[6]) c.locked = true; if (m[7]) c.spy = true; if (m[8]) c.ly = +m[8]; return c; }
function pack(v){
  const o = Object.assign({}, v), pc = packCard, all = a => a ? a.map(pc) : a;
  o.hand = pc(v.hand); o.wh = all(v.wh); o.pl = all(v.pl);
  if (v.land){ o.land = {}; for (const k in v.land) o.land[k] = all(v.land[k]); }
  if (v.spy) o.spy = { w: v.spy.w, cards: all(v.spy.cards) };
  if (v.swap) o.swap = Object.assign({}, v.swap, { offer: pc(v.swap.offer), mine: pc(v.swap.mine) });
  if (v.top) o.top = SL[v.top];
  return o; }
function unpack(o){
  const v = Object.assign({}, o), up = unpackCard, all = a => a ? a.map(up) : a;
  v.hand = up(o.hand); v.wh = all(o.wh); v.pl = all(o.pl);
  if (o.land){ v.land = {}; for (const k in o.land) v.land[k] = all(o.land[k]); }
  if (o.spy) v.spy = { w: o.spy.w, cards: all(o.spy.cards) };
  if (o.swap) v.swap = Object.assign({}, o.swap, { offer: up(o.swap.offer), mine: up(o.swap.mine) });
  if (o.top) v.top = LS[o.top];
  return v; }

const api = { reveal, cardNum, pack, unpack, packCard, unpackCard, create, act, view, lock, finish, reopen, clearing, lines, mustLay, canShip, isFM, rngFrom, SOURCES };
if (typeof module === 'object' && module.exports) module.exports = api;
root.IEVGame = api;
})(typeof self !== 'undefined' ? self : this);
