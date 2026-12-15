/* Industry & Espionage — the Assistant (virtual play only, designer 15 Dec 2026).
   A player who chose "Activate Assistant" may ask for guidance at any time. The Port clock knows every card, so it can
   advise: what you still need, where it may be found, what you must not miss, when your Production Line begins, whether
   your Trade Block partner is in play. It never names another Warehouse or another player's cards.
   advise(G, w, S) — G: the virtual game (shared/vgame.js), w: the Warehouse, S: window.IEScore (shared/score.js).
   Returns [{ k: 'urgent' | 'warn' | 'good' | 'tip' | 'info', t: text }], most pressing first. */
(function (root) {
'use strict';
const DEV_SOURCES = { agriculture: ['ocean', 'fields'], currency: ['mountain', 'desert'], literacy: ['fields', 'forest'], medicine: ['ocean', 'desert'], weaponry: ['mountain', 'forest'] };
const RES_SOURCE = { trade: 'ocean', influence: 'ocean', ore: 'mountain', gold: 'mountain', food: 'fields', citizens: 'fields', timber: 'forest', textile: 'forest', oil: 'desert', exotics: 'desert' };
const NAME = { ocean: 'the Sapphire Coast', mountain: 'the Argent Peaks', fields: 'the Verdant Expanse', forest: 'the Umberwild', desert: 'the Ember Wastes' };
const FM = { theft: 'Theft', espionage: 'Espionage', war: 'War', depression: 'Depression', fire: 'FIRE!' };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const list = a => a.length <= 1 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

/* how many of each symbol a set of cards carries (a card's face is its Resource AND its Development; Boom Time copies the card before it in a line) */
function symbols(cards, line){
  const n = {}; let prev = null;
  cards.forEach(c => {
    let x = c;
    if (line && c.k === 'str' && c.t === 'boom') x = prev;
    if (x && x.k === 'res') { n[x.r] = (n[x.r] || 0) + 1; n[x.d] = (n[x.d] || 0) + 1; }
    if (line) prev = x;
  });
  return n;
}
const add = (a, b) => { const r = Object.assign({}, a); Object.keys(b).forEach(k => r[k] = (r[k] || 0) + b[k]); return r; };

function advise(G, w, S){
  const out = [], y = Math.min(G.year, 11), ind = G.ind[w], I = (S && S.INDUSTRIES[ind]) || {}, say = (k, t) => out.push({ k, t });
  if (!ind) return [{ k: 'info', t: 'The Assistant has nothing to say yet.' }];
  if (G.year === 1 && G.call[w] && (G.call[w].ph === 'wait' || G.call[w].ph === 'land'))   // you meet your Industry when you first open your Warehouse
    return [{ k: 'tip', t: 'Your Industry waits inside your Warehouse: you will meet it when you open your Warehouse at your first Call. Ask me again after that.' },
      { k: 'tip', t: 'Read Start Here and In the Chamber · In the Port in the Player Aids before your Call. Your first Call: scan your pass, open your Warehouse, look, and dispatch up to two cards you do not need.' }];
  const hand = G.hand[w], wh = G.wh[w], pl = G.pl[w], land = G.land[w];
  // what is yours: Warehouse, Production Line, the In-Hand card, and your own Landside (yours at the Clearing)
  const mine = wh.concat(land, hand ? [hand] : []);
  const have = add(symbols(pl, true), symbols(mine.filter(c => !(c.k === 'str' && c.t === 'boom')), false));
  const inLine = symbols(pl, true);
  // where the rest of the cards are (never who holds them): other Warehouses, Landsides and hands, or still in the deck
  const others = [], deck = G.deck;
  for (let x = 1; x <= G.n; x++) if (x !== w) { others.push(...G.wh[x], ...G.land[x]); if (G.hand[x]) others.push(G.hand[x]); }
  const where = sym => { const has = c => c.k === 'res' && (c.r === sym || c.d === sym); return { held: others.filter(has).length, deck: deck.filter(has).length }; };
  const sourcesFor = sym => DEV_SOURCES[sym] || [RES_SOURCE[sym]];
  const yearsLeft = Math.max(0, 9 - y);   // conveyors run to Year Nine

  /* 1 · the Essentials */
  if (I.need) {
    const miss = Object.keys(I.need).map(s => ({ s, n: I.need[s] - (have[s] || 0) })).filter(m => m.n > 0);
    if (miss.length) {
      const words = miss.map(m => cap(m.s) + (m.n > 1 ? ' ×' + m.n : ''));
      if (y >= 9) say('urgent', 'Warning: you MUST still get ' + list(words) + ' or ' + I.name + ' will score nothing. ' + (y === 9 ? 'This is the last year anything can be shipped to you.' : 'Nothing more can be shipped: only what is already yours can be laid.'));
      else if (y >= 5) say('urgent', 'You urgently require ' + list(words) + '. Without every Essential in your Production Line, ' + I.name + ' scores nothing.');
      else say('warn', 'You still need ' + list(words) + ' for your Essentials.');
      const srcs = Array.from(new Set(miss.flatMap(m => sourcesFor(m.s)))).map(s => NAME[s]);
      if (y <= 9) say('tip', 'Negotiate with the other Industrialists, and look out for cards from ' + list(srcs) + '.');
      miss.forEach(m => { const p = where(m.s);
        if (!p.held && !p.deck) say('urgent', 'No ' + cap(m.s) + ' card is left anywhere in the game. ' + I.name + ' cannot complete its Essentials this Decade.');
        else if (y <= 9 && !p.deck) say('warn', 'Every ' + cap(m.s) + ' still in play is held by other Industrialists: you must bargain for it.');
        else if (y <= 8 && !p.held && p.deck) say('info', cap(m.s) + ' is still to come from the deck: watch what others draw.'); });
    } else {
      const sc = I.per ? I.per[0] : null;
      say('good', 'Well done: you hold every Essential' + (y >= 5 && Object.keys(I.need).some(s => (inLine[s] || 0) < I.need[s]) ? ' (lay them all in your Production Line before the Decade ends)' : '') + '. ' +
        (sc ? (y >= 10 ? 'Lay every ' + cap(sc) + ' you hold: ' + I.per[1] + ' points each.' : 'Now focus on gathering more ' + cap(sc) + ': ' + I.per[1] + ' points each.')
          : I.pairs ? (y >= 10 ? 'Lay every Timber and Ore pair you hold: ' + I.pairs + ' points a pair.' : 'Now gather Timber and Ore in pairs: ' + I.pairs + ' points a pair.')
          : I.flat ? 'Your Industry is worth ' + I.flat + ' if every Essential reaches your Production Line.' : ''));
      if (sc && y <= 9) say('tip', cap(sc) + ' comes from ' + NAME[RES_SOURCE[sc]] + '.');
    }
  }
  if (I.news) { const l = have.literacy || 0; const next = l < 3 ? 3 : l < 5 ? 5 : l < 7 ? 7 : l < 9 ? 9 : 0;
    say(next ? 'warn' : 'good', 'Newspapers score from Literacy: you hold ' + l + '. ' + (next ? 'Reach ' + next + ' for the next step (3 = 5, 5 = 11, 7 = 17, 9 or more = 23).' : 'You have the most it can score: 23.'));
    say('tip', 'Literacy comes from ' + NAME.fields + ' and ' + NAME.forest + '.'); }
  if (I.wonder) {
    const lands = new Set(mine.concat(pl).map(c => c.s)), devs = ['medicine', 'agriculture', 'literacy', 'currency', 'weaponry'].filter(d => !(have[d] > 0));
    const missL = ['ocean', 'mountain', 'fields', 'forest', 'desert'].filter(s => !lands.has(s)).map(s => NAME[s]);
    if (missL.length || devs.length) say(y >= 5 ? 'urgent' : 'warn', 'The Wonder needs a card from every Source and every Development, ten cards at least. Still missing: ' + list(missL.concat(devs.map(cap))) + '.');
    else say('good', 'Every Source and every Development is within reach. Remember to record Land or Resource at your Year Nine Call.');
  }
  if (I.phil) { const n = wh.length + pl.length + land.length; const t = S.PHIL_TARGET(G.n);
    say(n > 6 ? 'warn' : 'good', 'The Philanthropist scores ' + t + ' less every card you hold: you hold ' + n + ' (about ' + Math.max(0, t - n) + ' now). Ship out all you can, and stay hidden: a known Philanthropist is buried in cards.'); }
  if (I.ins) { const fm = pl.filter(c => c.k === 'str' && c.t !== 'boom').length + wh.filter(c => c.k === 'str' && c.t !== 'boom').length;
    say('tip', 'Insurance scores 5 for every Force Majeure in its Production Line. You hold ' + fm + '. Use your swap, once a year, to take another Industrialist’s Force Majeure.'); }
  if (I.pawn) { const n = mine.concat(pl).filter(c => c.k === 'res' || c.t === 'boom').length;
    say('tip', 'The Pawnbroker scores every Resource and Boom Time it holds, less 3: you hold ' + n + '. Gather cards; keep Force Majeure away, its penalties count.'); }
  if (I.det) say('tip', 'Watch who goes to the Port, what they ask for and what they refuse. At your Year Ten Call you name every other Warehouse’s Industry: note your guesses as the Decade goes.');

  /* 2 · your Trade Block partner */
  const blk = (S.BLOCKS || []).find(b => b.includes(ind));
  if (blk) { const partner = blk[0] === ind ? blk[1] : blk[0], inPlay = Object.keys(G.ind).some(x => +x !== w && G.ind[x] === partner), pn = S.INDUSTRIES[partner].name;
    if (y <= 10) say(inPlay ? 'good' : 'info', inPlay ? 'Your Trade Block partner, ' + pn + ', is in play and can be found in the Chamber. Enquire discreetly: hint at what you are, never say it outright, or the whole Chamber will know.'
      : 'Your Trade Block partner, ' + pn + ', is not in play this Decade. You stand alone: do not waste your handshake.'); }

  /* 3 · your In-Hand card and your Warehouse */
  if (hand && y <= 9) {
    if (hand.k === 'str' && hand.t !== 'boom') {
      if (ind === 'insurance') say('tip', 'Your In-Hand card is ' + FM[hand.t] + ': keep it, it will score in your Production Line.');
      else if (hand.t === 'fire') say('info', 'Your In-Hand card is FIRE!: it goes into your Warehouse at your next Call. It costs nothing.');
      else if (hand.t === 'espionage') say('tip', 'Your In-Hand card is Espionage: at your Call you may look inside one Warehouse. Choose one you suspect.');
      else if (hand.t === 'theft') say('tip', 'Your In-Hand card is Theft: play it at your Call on a Landside holding a Source you need. Left in your Warehouse it costs 1.');
      else say('warn', 'Your In-Hand card is ' + FM[hand.t] + ': ship it on at your Call, or it costs ' + (hand.t === 'war' ? (ind === 'weapons' ? 'nothing (it is worth +2 to Weapons Manufacture)' : '2') : '3') + ' in your Warehouse.');
    } else if (hand.k === 'res' && I.need) {
      const useful = (I.need[hand.r] || 0) > 0 || (I.need[hand.d] || 0) > 0 || (I.per && I.per[0] === hand.r) || (I.pairs && (hand.r === 'timber' || hand.r === 'ore'));
      say('info', 'Your In-Hand card, ' + cap(hand.r) + ' · ' + cap(hand.d) + ', ' + (useful ? 'is useful to you: keep it for your Warehouse.' : 'does little for you: offer it to someone who needs it.'));
    } else if (hand.t === 'boom') say('tip', 'Boom Time copies the card laid before it: lay it right after your best card.');
  }
  const stuck = wh.filter(c => c.k === 'str' && (c.t === 'war' || c.t === 'depression' || c.t === 'theft'));
  if (stuck.length && ind !== 'insurance' && ind !== 'phil') say('info', 'Your Warehouse holds ' + list(stuck.map(c => FM[c.t])) + '. It can never move again; its penalty counts at the Reveal.');
  if (wh.some(c => c.spy)) say('warn', 'Someone has spied on your Warehouse: they know what you hold.');

  /* 4 · the shape of the Decade */
  if (y <= 2) say('tip', 'Read Start Here and your Industry in the Player Aids. Find out who needs what you hold: every card you ship can buy a favour.');
  else if (y === 3 || y === 4) say('tip', 'Prepare for the Production Line: at the end of Year Five you lay five cards. Aim to hold your Essentials by then.');
  else if (y === 5) say('warn', 'This year you lay five cards in your Production Line. Lay your Essentials first; Boom Time after your best card. If time runs out, the Port lays a random card for you.');
  else if (y >= 6 && y <= 8) say('tip', 'Lay one card each year. The Production Lines are on the Chamber screen: watch which lines stop growing.');
  else if (y === 9) say('warn', 'Year Nine is the last year the conveyors run. Ship, trade and settle your deals now.');
  else if (y === 10) say('warn', 'Year Ten: no shipping. Lay your Year Ten card and every other scoring card you hold.' + (blk ? ' Then find your Iron Pact partner.' : ''));
  else if (y > 10 && blk) say('tip', 'Make your Iron Pact now, on your phones, if you have found your partner. One handshake only.');
  const rank = { urgent: 0, warn: 1, good: 2, tip: 3, info: 4 };
  return out.sort((a, b) => rank[a.k] - rank[b.k]);
}
const api = { advise, symbols };
if (typeof module === 'object' && module.exports) module.exports = api;
root.IEAssistant = api;
})(typeof self !== 'undefined' ? self : this);
