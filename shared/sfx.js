/* Recorded sounds (shared/sfx/*.mp3), played through the page's AudioContext.
   IESfx.load(names) fetches and decodes them once; IESfx.play(ctx, name, at, vol, offset) returns false
   if the sound is not ready, so the caller can fall back to the sound made in code.
   Sources and credits: shared/sfx/CREDITS.md */
(function (root) {
  const base = (document.currentScript && document.currentScript.src || '').replace(/sfx\.js.*$/, 'sfx/');
  const BUF = {}, LOADING = {};
  let dec = null;
  const decoder = () => { if (!dec) { try { dec = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } return dec; };
  function load(names, ctx) {
    (Array.isArray(names) ? names : [names]).forEach(n => {
      if (BUF[n] || LOADING[n]) return;
      LOADING[n] = fetch(base + n + '.mp3').then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status))
        .then(ab => new Promise((ok, no) => { const a = ctx || decoder(); if (!a) return no(); const p = a.decodeAudioData(ab, ok, no); if (p && p.then) p.then(ok, no); }))
        .then(b => { BUF[n] = b; }).catch(() => {}).then(() => { delete LOADING[n]; });
    });
  }
  const ready = n => !!BUF[n];
  const dur = n => BUF[n] ? BUF[n].duration : 0;
  function play(ctx, n, at, vol, offset) {
    const b = BUF[n]; if (!ctx || !b) return false;
    try {
      if (ctx.state === 'suspended') ctx.resume();
      const s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = b; g.gain.value = vol == null ? 1 : vol; s.connect(g); g.connect(ctx.destination);
      const off = Math.max(0, offset || 0); if (off >= b.duration) return true;
      s.start(ctx.currentTime + (at || 0), off);
      play.last = s; return true;
    } catch (e) { return false; }
  }
  root.IESfx = { load, play, ready, dur };
})(typeof window !== 'undefined' ? window : this);
