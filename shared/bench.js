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
})();
