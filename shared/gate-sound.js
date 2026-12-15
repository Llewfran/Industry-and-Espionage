/* The Iron Gate's sound, made in the browser (no sound files). Plain and mechanical, no tones:
   0.00 s  a key turns in the lock: two dry clicks and the lock's clack
   0.75 s  a steel bolt is pulled back: a rough metal slide, stopping with a dull thunk
   1.65 s  a heavy door drags open across a stone floor
   Built from noise shaped sample by sample (friction is rough, irregular noise), through a few filters,
   in a small stone room. gateSound(ctx, t0) works on an AudioContext or an OfflineAudioContext. */
(function (root) {
  'use strict';
  const rnd = () => Math.random() * 2 - 1;

  /* a buffer filled by f(i, t, n) */
  function buf(a, secs, f) {
    const n = Math.max(1, Math.floor(a.sampleRate * secs)), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = f(i, i / a.sampleRate, n);
    return b;
  }
  /* play a buffer through a chain of filters: [type, freq, Q, gainDb] */
  function play(a, out, t, b, filters, level) {
    const s = a.createBufferSource(); s.buffer = b; let node = s;
    (filters || []).forEach(([type, f, q, g]) => { const bq = a.createBiquadFilter(); bq.type = type; bq.frequency.value = f; bq.Q.value = q || 0.7; if (g != null) bq.gain.value = g; node.connect(bq); node = bq; });
    const v = a.createGain(); v.gain.value = level; node.connect(v); v.connect(out); s.start(t);
  }
  /* a struck piece of metal or wood: a short noise impulse ringing through narrow bands (no oscillators) */
  function knock(a, out, t, bands, decay, level) {
    const b = buf(a, 0.006, (i, s, n) => rnd() * (1 - i / n));
    bands.forEach(([f, q, k]) => {
      const s = a.createBufferSource(); s.buffer = b;
      const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
      const g = a.createGain(); g.gain.setValueAtTime(level * k, t); g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
      s.connect(bp); bp.connect(g); g.connect(out); s.start(t);
    });
    play(a, out, t, buf(a, 0.012, (i, s, n) => rnd() * Math.pow(1 - i / n, 2)), [['highpass', 1500, 0.7]], level * 0.6);   // the tick itself
  }
  /* friction: noise whose loudness jitters irregularly (stick and slip), with an overall envelope */
  function friction(a, secs, grainHz, rough, shape) {
    let g = 1, next = 0, target = 1;
    return buf(a, secs, (i, s, n) => {
      if (i >= next) { target = 1 - rough * Math.random(); next = i + Math.floor(a.sampleRate / (grainHz * (0.5 + Math.random()))); }
      g += (target - g) * 0.02;
      return rnd() * g * shape(i / n);
    });
  }
  /* a small stone room: short, dark echo */
  function room(a) {
    const n = Math.floor(a.sampleRate * 0.9), ir = a.createBuffer(2, n, a.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let lp = 0; for (let i = 0; i < n; i++) { lp += (rnd() - lp) * 0.35; d[i] = lp * Math.pow(1 - i / n, 4); } }
    const cv = a.createConvolver(); cv.buffer = ir; return cv;
  }

  function gateSound(a, t0) {
    const t = t0 == null ? a.currentTime + 0.05 : t0;
    // the recorded gate (latch, iron bolt, heavy door: shared/sfx/iron-gate.mp3), laid on the same timing; else the one made in code
    if (root.IESfx && root.IESfx.play(a, 'iron-gate', Math.max(0, t - a.currentTime), 1)) return 4.6;
    const comp = a.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = 0.003; comp.release.value = 0.2;
    const master = a.createGain(); master.gain.value = 1.1; comp.connect(master); master.connect(a.destination);
    const out = a.createGain(), dry = a.createGain(), wet = a.createGain(), rv = room(a);
    dry.gain.value = 1; wet.gain.value = 0.22; out.connect(dry); dry.connect(comp); out.connect(rv); rv.connect(wet); wet.connect(comp);

    // 1. the key turns: a little grind as it starts, two dry clicks of the wards, then the lock throws
    play(a, out, t, friction(a, 0.32, 140, 0.8, p => Math.sin(Math.PI * p)), [['bandpass', 2600, 1.2]], 0.10);
    knock(a, out, t + 0.12, [[2900, 25, 0.5], [4300, 30, 0.3]], 0.04, 0.5);
    knock(a, out, t + 0.27, [[2700, 25, 0.5], [4100, 30, 0.3]], 0.04, 0.55);
    knock(a, out, t + 0.46, [[1450, 18, 0.7], [2350, 22, 0.5], [3600, 28, 0.3], [600, 6, 0.8], [950, 9, 0.6]], 0.10, 1.0);   // clack

    // 2. the bolt is pulled: steel sliding in its brackets, rough and a little uneven, then it stops
    const slide = t + 0.75, sl = 0.62;
    const bolt = friction(a, sl, 90, 0.75, p => Math.min(1, p * 8) * (0.75 + 0.25 * Math.sin(p * 9)) * (p > 0.9 ? (1 - p) * 10 : 1));
    play(a, out, slide, bolt, [['bandpass', 1300, 1.1], ['peaking', 2800, 4, 4], ['peaking', 700, 2.5, 5]], 0.6);
    play(a, out, slide, bolt, [['lowpass', 420, 0.8]], 0.55);                                   // the body of the bolt
    knock(a, out, slide + sl, [[210, 8, 0.9], [480, 10, 0.5], [1300, 14, 0.25]], 0.16, 1.0);   // it stops: a dull thunk
    play(a, out, slide + sl, buf(a, 0.08, (i, s, n) => rnd() * Math.pow(1 - i / n, 3)), [['lowpass', 700, 0.7]], 0.9);

    // 3. the door drags across the stone floor: a low, gritty scrape, heavy and slow
    const door = t + 1.65, dl = 2.3;
    const drag = friction(a, dl, 26, 0.9, p => Math.min(1, p * 5) * (0.8 + 0.2 * Math.sin(p * 13 + 1)) * Math.min(1, (1 - p) * 4));
    play(a, out, door, drag, [['lowpass', 900, 0.7], ['peaking', 220, 1.2, 7], ['peaking', 520, 2, 3]], 0.95);
    play(a, out, door, friction(a, dl, 160, 0.95, p => Math.min(1, p * 6) * Math.min(1, (1 - p) * 4)), [['bandpass', 2400, 0.9]], 0.12);   // grit
    play(a, out, door + dl - 0.12, buf(a, 0.25, (i, s, n) => rnd() * Math.pow(1 - i / n, 2)), [['lowpass', 260, 0.8]], 0.7);   // it settles
    return 4.6;
  }

  root.gateSound = gateSound;
  if (root.IESfx) root.IESfx.load('iron-gate');
})(window);
