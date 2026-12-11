/* Industry & Espionage — the In-Hand check, with Insurance's swap (canon v1.10, Option A: the two halves are linked).
   Pure logic on the Chairman's record d; the Chairman's device draws the buttons and keeps the record.
     d.INS        the Warehouse that received Insurance (0 = not dealt, undefined = not recorded)
     d.KX[y][s]   the check result in year y: 'ok' | 'bad' | 'swap'
     d.SW[y]      Insurance's swap in year y: { from: swapper, cal: the Force Majeure card, closed, voided }
     d.PEN[s]     the year a void swap is punished at that Warehouse's Call
   Rules
     - Only a player who was handed a Force Majeure card (FIRE! included) may swap, only with Insurance, once a year,
       and never for a Force Majeure card of Insurance's own.
     - The swapper shows the card that was handed to Insurance; Insurance shows a Force Majeure card and tells the Chairman,
       privately in the Port, which Warehouse it came from. Insurance's word settles every claim that year.
     - Swapper first: the claim is accepted for now. Insurance's Call settles it: the Warehouse Insurance names keeps
       its swap; any other claim (or every claim, if Insurance shows its own card) is void.
     - Insurance first: only the Warehouse it named may then show Insurance's card; anyone else is simply wrong.
     - Insurance named falsely (10 Dec 2026): if the Warehouse it named does not show Insurance's old card at its Call
       (or never comes to show it), the Force Majeure card Insurance took is withdrawn from Insurance's Warehouse and leaves the
       game; nothing else happens to Insurance. The Chairman withdraws it privately, after the Call (at the Clearing).
       Recorded in d.WD: [{ seat, cal, year, done }].
     - Any other void claim (a player who showed Insurance's card without being named) is treated as a wrong card at
       that Warehouse's next Call: the card they hold is taken back, no shipping, no draw. In Year Ten there is no next
       Call: the Chairman removes the card before the Reveal. */
(function (root) {
  const CAL = c => typeof c === 'number' && c >= 21 && c <= 25;
  const CALNAME = { 21: 'Theft', 22: 'Espionage', 23: 'War', 24: 'Depression', 25: 'FIRE!' };

  function sw(d, y) { d.SW = d.SW || {}; return d.SW[y] || null; }
  function kx(d, y) { return ((d.KX || {})[y]) || {}; }
  function punish(d, s, y) { d.PEN = d.PEN || {}; d.PEN[s] = y + 1; }
  function withdraw(d, w, yy) {                       // Insurance named falsely: its Force Majeure card leaves the game
    if (w.withdrawn) return; w.withdrawn = true; w.settled = true;
    d.WD = d.WD || []; d.WD.push({ seat: d.INS, cal: w.cal, year: yy, done: false });
  }

  /* settle earlier years: Insurance named a source who never showed Insurance's card, so Insurance's claim is void */
  function settle(d, y, handed) {
    const I = d.INS; if (!I) return [];
    const out = [];
    Object.keys(d.SW || {}).map(Number).filter(yy => yy < y).forEach(yy => {
      const w = d.SW[yy]; if (!w || w.closed || w.settled) return;
      w.settled = true;
      if (w.from && !w.withdrawn) { withdraw(d, w, yy); out.push({ year: yy, seat: I, withdraw: true, why: 'Insurance named a Warehouse that never showed its card' }); }
    });
    return out;
  }

  /* the Force Majeure card holders who could still be the source of Insurance's Force Majeure card this year */
  function sources(d, y, handed) {
    const I = d.INS, K = kx(d, y), w = sw(d, y) || {}, out = [];
    for (let s = 1; s <= 10; s++) {
      if (s === I || !CAL(handed(d, s, y - 1))) continue;
      if (K[s] === undefined || (w.claims || []).includes(s)) out.push(s);
    }
    return out;
  }

  /* what the Chairman sees at Warehouse s's check in year y */
  function options(d, s, y, handed) {
    if (y < 2) return { none: true };
    const I = d.INS, prev = handed(d, s, y - 1), w = sw(d, y) || {}, K = kx(d, y);
    if (d.PEN && d.PEN[s] === y) return {
      pen: true, expect: null,
      note: 'Last year this Warehouse claimed a swap with Insurance that never happened. Take back the card they hold: it leaves the game. No shipping and no draw this year.',
      buttons: [{ v: 'bad', label: 'Card taken back' }]
    };
    if (I && s === I) {
      const b = [{ v: 'ok', label: '✓ It matches' }, { v: 'bad', label: '✗ Wrong or missing' }];
      if (typeof prev === 'number' && !CAL(prev)) sources(d, y, handed).forEach(x => b.push({ v: 'from:' + x, from: x, cal: handed(d, x, y - 1),
        claimed: (w.claims || []).includes(x), label: CALNAME[handed(d, x, y - 1)] + ' from Warehouse ' + x }));
      const claims = (w.claims || []);
      return { expect: prev, buttons: b, note: typeof prev === 'number' && !CAL(prev)
        ? 'Insurance may show its own card, or a Force Majeure card it took in a swap. If a Force Majeure card: ask it, privately, which Warehouse it came from, and tap that one.' + (claims.length ? ' Already claimed this year by Warehouse ' + claims.join(' and ') + '.' : '')
        : 'Insurance drew a Force Majeure card itself: it may not swap it away.' };
    }
    const b = [{ v: 'ok', label: '✓ It matches' }, { v: 'bad', label: '✗ Wrong or missing' }];
    const ic = I ? handed(d, I, y - 1) : undefined;
    const offer = I && CAL(prev) && typeof ic === 'number' && !CAL(ic) && K[I] !== 'ok' && !(w.from && w.from !== s);
    if (offer) b.push({ v: 'swap', label: '✓ the card handed to Insurance (a swap)', card: ic });
    return { expect: prev, offer: offer ? ic : null, buttons: b };
  }

  /* record the Chairman's answer; returns 'ok' | 'bad' | 'swap' as the check result */
  function apply(d, s, y, v, handed) {
    d.SW = d.SW || {}; d.KX = d.KX || {}; d.KX[y] = d.KX[y] || {};
    const I = d.INS; let w = d.SW[y]; if (!w) w = d.SW[y] = { claims: [] }; w.claims = w.claims || [];   // a Decade begun before this change
    let res = v;
    if (I && s === I) {
      if (v === 'ok') { w.claims.forEach(x => { punish(d, x, y); (w.voided = w.voided || []).push(x); }); w.closed = true; }      // nobody swapped: every claim was false
      else if (v.startsWith('from:')) {
        const x = +v.slice(5); w.from = x; w.cal = handed(d, x, y - 1); res = 'swap';
        w.claims.filter(c => c !== x).forEach(c => { punish(d, c, y); (w.voided = w.voided || []).push(c); });
        if (w.claims.includes(x)) w.closed = true;
      }
    } else if (v === 'swap') {
      w.claims.push(s);
      if (w.from === s) w.closed = true;
    } else if (I && w.from === s && !w.closed) {
      withdraw(d, w, y);                               // the Warehouse Insurance named shows something else: Insurance named falsely
    }
    d.KX[y][s] = res;
    return res;
  }

  root.IECheck = { options, apply, settle, CAL, CALNAME };   // d.WD: Force Majeure cards to withdraw from Insurance's Warehouse
})(typeof window !== 'undefined' ? window : globalThis);
