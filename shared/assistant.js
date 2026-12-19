/* Industry & Espionage — the Assistant (virtual play only, designer 15 Dec 2026).
   A player who chose "Activate Assistant" may ask for guidance at any time. The Port clock knows every card, so it can
   advise: what you still need, where it may be found, what you must not miss, when your Production Line begins, and
   whether your Iron Pact is in play, never which Industry (offered only in Basic and Balanced games). It never names another Warehouse or another player's cards.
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

/* pictures, not words: [[d:currency]] a Development, [[r:oil]] a Resource, [[s:mountain]] a Source, [[i:banking]] an Industry card,
   [[f:war]] a Stranger Card; the Device draws each as its picture, and a tap shows its name. A count is drawn as that many pictures. */
const DEVS = ['agriculture', 'currency', 'literacy', 'medicine', 'weaponry'];
const ic = (sym, n) => Array(Math.max(1, n || 1)).fill('[[' + (DEVS.includes(sym) ? 'd' : 'r') + ':' + sym + ']]').join('');
const src = s => '[[s:' + s + ']]';

function advise(G, w, S){
  const out = [], y = Math.min(G.year, 11), ind = G.ind[w], I = (S && S.INDUSTRIES[ind]) || {}, say = (k, t) => out.push({ k, t });
  if (!ind) return [{ k: 'info', t: 'Nothing to say yet.' }];
  if (G.year === 1 && G.call[w] && (G.call[w].ph === 'wait' || G.call[w].ph === 'land'))   // you meet your Industry when you first open your Warehouse
    return [{ k: 'tip', t: 'Your Industry waits inside your Warehouse. Open it at your first Call, then ask me again.' },
      { k: 'tip', t: 'Before your Call read Start Here in the Player Aids. At the Port: scan your pass, open your Warehouse, dispatch up to two cards you do not need.' }];
  const hand = G.hand[w], wh = G.wh[w], pl = G.pl[w], land = G.land[w];
  const mine = wh.concat(land, hand ? [hand] : []);
  const have = add(symbols(pl, true), symbols(mine.filter(c => !(c.k === 'str' && c.t === 'boom')), false));
  const inLine = symbols(pl, true);
  const others = [], deck = G.deck;
  for (let x = 1; x <= G.n; x++) if (x !== w) { others.push(...G.wh[x], ...G.land[x]); if (G.hand[x]) others.push(G.hand[x]); }
  const where = sym => { const has = c => c.k === 'res' && (c.r === sym || c.d === sym); return { held: others.filter(has).length, deck: deck.filter(has).length }; };
  const sourcesFor = sym => DEV_SOURCES[sym] || [RES_SOURCE[sym]];
  const me = '[[i:' + ind + ']]';

  /* 1 · the Essentials */
  if (I.need) {
    const miss = Object.keys(I.need).map(s => ({ s, n: I.need[s] - (have[s] || 0) })).filter(m => m.n > 0);
    if (miss.length) {
      const pics = miss.map(m => ic(m.s, m.n)).join('');
      if (y >= 9) say('urgent', 'You MUST still get ' + pics + ' or ' + me + ' scores nothing.' + (y === 9 ? ' Last year to ship.' : ' Nothing more can be shipped.'));
      else if (y >= 5) say('urgent', 'You urgently require ' + pics + ' for ' + me + '.');
      else say('warn', 'You still need ' + pics);
      if (y <= 9) say('tip', 'Negotiate, and look out for ' + Array.from(new Set(miss.flatMap(m => sourcesFor(m.s)))).map(src).join(''));
      const held = miss.filter(m => { const p = where(m.s); return p.held && !p.deck; }), soon = miss.filter(m => { const p = where(m.s); return !p.held && p.deck; }),
        gone = miss.filter(m => { const p = where(m.s); return !p.held && !p.deck; });
      if (gone.length) say('urgent', 'Gone from the game: ' + gone.map(m => ic(m.s)).join('') + ' ' + me + ' cannot be completed.');
      if (held.length && y <= 9) say('warn', 'Only other Industrialists hold ' + held.map(m => ic(m.s)).join('') + ' Bargain for them.');
      if (soon.length && y <= 8) say('info', 'Still in the deck: ' + soon.map(m => ic(m.s)).join('') + ' Watch what others draw.');
    } else {
      const sc = I.per ? I.per[0] : null;
      const unlaid = y >= 5 && Object.keys(I.need).some(s => (inLine[s] || 0) < I.need[s]);
      say('good', 'Well done: every Essential of ' + me + ' is yours.' + (unlaid ? ' Lay them all in your Production Line.' : ''));
      if (sc) say('tip', (y >= 10 ? 'Lay every ' : 'Now gather more ') + ic(sc) + ' = ' + I.per[1] + ' each' + (y <= 9 ? ', from ' + src(RES_SOURCE[sc]) : ''));
      else if (I.pairs) say('tip', (y >= 10 ? 'Lay every pair ' : 'Now gather pairs ') + ic('timber') + ic('ore') + ' = ' + I.pairs + ' each' + (y <= 9 ? ', from ' + src('forest') + src('mountain') : ''));
      else if (I.flat) say('tip', me + ' = ' + I.flat + ' when every Essential is in your Production Line.');
    }
  }
  if (I.news) { const l = have.literacy || 0, next = l < 3 ? 3 : l < 5 ? 5 : l < 7 ? 7 : l < 9 ? 9 : 0, pts = { 3: 5, 5: 11, 7: 17, 9: 23 };
    say(next ? 'warn' : 'good', 'You hold ' + (l ? ic('literacy', l) : 'no ' + ic('literacy')) + (next ? ' Get ' + ic('literacy', next - l) + ' more for ' + pts[next] + '.' : ' = 23, the most it can score.'));
    if (y <= 9) say('tip', 'Look out for ' + src('fields') + src('forest')); }
  if (I.wonder) {
    const lands = new Set(mine.concat(pl).map(c => c.s)), devs = DEVS.filter(d => !(have[d] > 0));
    const missL = ['ocean', 'mountain', 'fields', 'forest', 'desert'].filter(s => !lands.has(s));
    if (missL.length || devs.length) say(y >= 5 ? 'urgent' : 'warn', me + ' still needs ' + missL.map(src).join('') + devs.map(d => ic(d)).join(''));
    else say('good', 'Every Source and Development for ' + me + ' is yours. Record Land or Resource at your Year Nine Call.');
  }
  if (I.phil) { const n = wh.length + pl.length + land.length, t = S.PHIL_TARGET(G.n);
    say(n > 6 ? 'warn' : 'good', me + ' = ' + t + ' less every card you hold. You hold ' + n + ': about ' + Math.max(0, t - n) + ' now. Ship out all you can, and stay hidden.'); }
  if (I.ins) { const fm = pl.concat(wh).filter(c => c.k === 'str' && c.t !== 'boom').length;
    say('tip', me + ' = 5 for each [[f:theft]][[f:war]][[f:depression]][[f:fire]] in your Production Line. You hold ' + fm + '. Swap for one, once a year.'); }
  if (I.pawn) { const n = mine.concat(pl).filter(c => c.k === 'res' || c.t === 'boom').length, inL = pl.filter(c => c.k === 'res' || c.t === 'boom').length;
    say('tip', me + ' = the legal cards in your Production Line, less 5: ' + inL + ' there, ' + n + ' held in all. Hoard, lay what you like, and lay the rest in Year Ten: nothing left in your Warehouse scores. Keep [[f:war]][[f:depression]][[f:theft]] away.'); }
  if (I.det) say('tip', me + ': watch who goes to the Port and what they ask for. Note a guess for every Warehouse: you name them all at Year Ten.');

  /* 2 · your Iron Pact */
  const blk = (S.BLOCKS || []).find(b => b.includes(ind));
  if (blk && y <= 10) { const partner = blk[0] === ind ? blk[1] : blk[0];
    const inPlay = Object.keys(G.ind).some(x => +x !== w && G.ind[x] === partner);   // the Assistant is offered only in Basic and Balanced games (19 Dec 2026)
    say(inPlay ? 'good' : 'info', inPlay ? 'Your Iron Pact is in play, somewhere in the Chamber. Look for it, but hint, never tell: keep your Industry secret and do not share too much.'
      : 'Your Iron Pact is not in play. Do not bother looking: keep your Industry secret, share little, and keep your handshake.'); }   // 19 Dec 2026: never names the Industry

  /* 3 · your In-Hand card and your Warehouse */
  if (hand && y <= 9) {
    const card = hand.k === 'str' ? '[[f:' + hand.t + ']]' : ic(hand.r) + ic(hand.d);
    if (hand.k === 'str' && hand.t !== 'boom') {
      if (ind === 'insurance') say('tip', 'In hand ' + card + ' Keep it: it scores in your Production Line.');
      else if (hand.t === 'fire') say('info', 'In hand ' + card + ' It goes into your Warehouse at your next Call. It costs nothing.');
      else if (hand.t === 'espionage') say('tip', 'In hand ' + card + ' At your Call, look inside one Warehouse you suspect.');
      else if (hand.t === 'theft') say('tip', 'In hand ' + card + ' Play it on a Landside showing a Source you need. Kept, it costs 1.');
      else say('warn', 'In hand ' + card + ' Ship it on at your Call, or it costs ' + (hand.t === 'war' ? (ind === 'weapons' ? 'nothing (+2 to you)' : '2') : '3') + '.');
    } else if (hand.k === 'res' && I.need) {
      const useful = (I.need[hand.r] || 0) > 0 || (I.need[hand.d] || 0) > 0 || (I.per && I.per[0] === hand.r) || (I.pairs && (hand.r === 'timber' || hand.r === 'ore'));
      say('info', 'In hand ' + card + (useful ? ' Useful: keep it.' : ' Little use to you: offer it to someone who needs it.'));
    } else if (hand.t === 'boom') say('tip', 'In hand [[f:boom]] It copies the card laid before it: lay it after your best card.');
  }
  const stuck = wh.filter(c => c.k === 'str' && (c.t === 'war' || c.t === 'depression' || c.t === 'theft'));
  if (stuck.length && ind !== 'insurance' && ind !== 'phil') say('info', 'Stuck in your Warehouse: ' + stuck.map(c => '[[f:' + c.t + ']]').join('') + ' Its penalty counts at the Reveal.');
  if (wh.some(c => c.spy)) say('warn', '[[f:espionage]] Someone has spied on your Warehouse: they know what you hold.');

  /* 4 · the shape of the Decade */
  if (y <= 2) say('tip', 'Find out who needs what you hold: every card you ship can buy a favour.');
  else if (y === 3 || y === 4) say('tip', 'Prepare for the Production Line: at Year Five you lay five cards. Hold your Essentials by then.');
  else if (y === 5) say('warn', 'This year lay five: Essentials first, [[f:boom]] after your best card. If time runs out, the Port lays for you.');
  else if (y >= 6 && y <= 8) say('tip', 'Lay one card each year. Watch the Production Lines on the Chamber screen.');
  else if (y === 9) say('warn', 'Year Nine: the last year the conveyors run. Ship, trade and settle your deals now.');
  else if (y === 10) say('warn', 'Year Ten: no shipping. Lay your Year Ten card and every scoring card you hold.' + (blk ? ' Then find your Iron Pact.' : ''));
  else if (y > 10 && blk) say('tip', 'Make your Iron Pact now, on your Devices. One handshake only.');
  const rank = { urgent: 0, warn: 1, good: 2, tip: 3, info: 4 };
  return out.sort((a, b) => rank[a.k] - rank[b.k]);
}
const api = { advise, symbols };
if (typeof module === 'object' && module.exports) module.exports = api;
root.IEAssistant = api;
})(typeof self !== 'undefined' ? self : this);
