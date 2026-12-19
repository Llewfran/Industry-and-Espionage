/* Industry & Espionage — test bench switch (14 Dec 2026; &net=1 added 15 Dec).
   Opened as  …/?bench=<name>  a page keeps its saved data apart from every other page in this browser
   (so ten test phones are ten players, and a test game never touches the real Port clock's saved Decade),
   and talks to the other test pages directly, inside this browser, instead of through the internet relay.
   Without ?bench= this file does nothing. Loaded first, before any other script of the page. */
(function () {
  'use strict';
  var m = /[?&]bench=([A-Za-z0-9_-]{1,24})/.exec(location.search);
  if (!m) return;
  var P = 'bench-' + m[1] + ':', S = Storage.prototype, get = S.getItem, set = S.setItem, rem = S.removeItem, key = S.key;
  S.getItem = function (k) { return get.call(this, P + k); };
  S.setItem = function (k, v) { return set.call(this, P + k, v); };
  S.removeItem = function (k) { return rem.call(this, P + k); };
  S.key = function (i) { var all = [], n; for (var j = 0; j < this.length; j++) { n = key.call(this, j); if (n && n.indexOf(P) === 0) all.push(n.slice(P.length)); } return all[i] == null ? null : all[i]; };
  if (!/[?&]net=1\b/.test(location.search)) window.__IE_RELAY = 'local';   // &net=1: the internet relay, so real phones can join the same game
  window.__IE_BENCH = m[1];
  /* &warp=N (test platform only, 19 Dec 2026): time runs N times faster in this page, from the shared start &w0=<ms>, so the
     clock and every Device keep the same time. window.__IE_WARP_SET(n) changes the speed live (the platform's speed control). */
  var wm = /[?&]warp=(\d+(?:\.\d+)?)/.exec(location.search), w0m = /[?&]w0=(\d+)/.exec(location.search);
  if (wm) {
    var RD = Date, rn = RD.now.bind(RD), W = +wm[1] || 1, r0 = w0m ? +w0m[1] : rn(), t0 = r0;
    var now = function () { return t0 + (rn() - r0) * W; };
    var WD = function () {
      if (!(this instanceof WD)) return new RD(now()).toString();
      if (!arguments.length) return new RD(now());
      return new (Function.prototype.bind.apply(RD, [null].concat([].slice.call(arguments))))();
    };
    WD.prototype = RD.prototype; WD.now = now; WD.parse = RD.parse; WD.UTC = RD.UTC; window.Date = WD;
    var pn = performance.now.bind(performance), p0 = pn(), pt0 = p0, pW = W;
    performance.now = function () { return pt0 + (pn() - p0) * pW; };
    var st = window.setTimeout, si = window.setInterval;
    window.setTimeout = function (f, d) { var a = [].slice.call(arguments, 2); return st.apply(window, [f, (+d || 0) / W].concat(a)); };
    window.setInterval = function (f, d) { var a = [].slice.call(arguments, 2); return si.apply(window, [f, Math.max(4, (+d || 0) / W)].concat(a)); };
    window.__IE_WARP = function () { return W; };
    window.__IE_WARP_SET = function (n) { t0 = now(); r0 = rn(); pt0 = performance.now(); p0 = pn(); W = pW = Math.max(0.25, +n || 1); };
  }
})();
