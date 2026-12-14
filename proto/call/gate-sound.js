/* The Iron Gate's sound, made in the browser (no sound files).
   gateSound(ctx, t0) plays on any AudioContext (or an OfflineAudioContext, to render it to a file):
   0.00 s  a heavy key slides into the lock
   0.50 s  the key turns: ratchet, then the tumbler's clack
   1.20 s  the steel bolt is drawn back, scraping
   1.95 s  the bolt slams home: a deep, ringing iron thud
   2.30 s  the heavy wooden door groans open, its weight rumbling
   4.80 s  the door comes to rest against stone: a deep wooden boom
   Low notes are doubled an octave and two up, so phone speakers that cannot play deep bass still make it felt.
   Everything runs through a stone-hall echo and a compressor. */
(function (root) {
  'use strict';

  function hall(a, secs, damp) {   // a synthetic impulse response: decaying, darkening noise
    const n = Math.floor(a.sampleRate * secs), ir = a.createBuffer(2, n, a.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch); let lp = 0;
      for (let i = 0; i < n; i++) {
        const t = i / n, env = Math.pow(1 - t, 3.2) * (i < a.sampleRate * 0.012 ? i / (a.sampleRate * 0.012) : 1);
        lp += ((Math.random() * 2 - 1) - lp) * (damp + (1 - damp) * (1 - t) * 0.6);
        d[i] = lp * env;
      }
    }
    const c = a.createConvolver(); c.buffer = ir; return c;
  }

  function noiseBuf(a, secs, colour) {   // white, pink-ish or brown noise
    const n = Math.max(1, Math.floor(a.sampleRate * secs)), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      if (colour === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
      else if (colour === 'pink') { last = 0.97 * last + 0.03 * w; d[i] = (w * 0.3 + last * 3); }
      else d[i] = w;
    }
    return b;
  }

  function env(g, t, a1, peak, hold, rel) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a1);
    g.gain.setValueAtTime(peak, t + a1 + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a1 + hold + rel);
  }

  function burst(a, out, t, dur, type, freq, q, peak, colour, sweepTo) {   // filtered noise, one shot
    const s = a.createBufferSource(); s.buffer = noiseBuf(a, dur + 0.05, colour);
    const f = a.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    const g = a.createGain(); env(g, t, Math.min(0.004, dur / 4), peak, 0, dur);
    s.connect(f); f.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.05);
  }

  function ping(a, out, t, freq, dur, peak, type) {   // a struck resonance
    const o = a.createOscillator(), g = a.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t);
    env(g, t, 0.002, peak, 0, dur); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + 0.05);
  }

  function boom(a, out, t, f0, f1, dur, peak, drive) {   // a deep thud, with harmonics a phone can play
    [[1, 1], [2, 0.55], [3, 0.28], [4, 0.14]].forEach(([h, k]) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(f0 * h, t); o.frequency.exponentialRampToValueAtTime(f1 * h, t + dur * 0.5);
      env(g, t, 0.006, peak * k, 0.02, dur / Math.sqrt(h));
      if (drive) { const ws = a.createWaveShaper(), c = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; c[i] = Math.tanh(x * drive); } ws.curve = c; o.connect(ws); ws.connect(g); }
      else o.connect(g);
      g.connect(out); o.start(t); o.stop(t + dur + 0.1);
    });
  }

  function scrape(a, out, t, dur, peak, res) {   // metal on metal: rough noise through ringing bands, trembling
    const s = a.createBufferSource(); s.buffer = noiseBuf(a, dur + 0.1, 'white');
    const trem = a.createGain(); trem.gain.value = 0.6;
    const lfo = a.createOscillator(), lfoG = a.createGain(); lfo.type = 'sawtooth'; lfo.frequency.setValueAtTime(19, t); lfo.frequency.linearRampToValueAtTime(31, t + dur); lfoG.gain.value = 0.4;
    lfo.connect(lfoG); lfoG.connect(trem.gain);
    const mix = a.createGain(); env(mix, t, 0.06, peak, dur - 0.16, 0.1);
    s.connect(trem);
    res.forEach(([f, q, k, f2]) => { const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(f, t); bp.frequency.linearRampToValueAtTime(f2 || f, t + dur); bp.Q.value = q;
      const g = a.createGain(); g.gain.value = k; trem.connect(bp); bp.connect(g); g.connect(mix); });
    mix.connect(out); s.start(t); s.stop(t + dur + 0.1); lfo.start(t); lfo.stop(t + dur + 0.1);
  }

  function creak(a, out, t, dur, peak) {   // wood under strain: stick-slip pulses through the door's resonances
    const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    let next = 0, rate = 42;
    for (let i = 0; i < n; i++) {
      const p = i / n;
      rate = 30 + 26 * Math.sin(p * Math.PI * 1.3) + 8 * Math.sin(p * 23);   // the groan rises and falls
      if (i >= next) { d[i] = 1 - Math.random() * 0.35; next = i + Math.floor(a.sampleRate / rate * (0.82 + Math.random() * 0.36)); }
    }
    const s = a.createBufferSource(); s.buffer = b;
    const mix = a.createGain(); env(mix, t, 0.35, peak, dur - 0.9, 0.55);
    [[190, 7, 1.0], [330, 9, 0.9], [610, 10, 0.55], [1050, 12, 0.3], [1720, 14, 0.12]].forEach(([f, q, k]) => {
      const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q;
      const g = a.createGain(); g.gain.value = k; s.connect(bp); bp.connect(g); g.connect(mix);
    });
    mix.connect(out); s.start(t); s.stop(t + dur + 0.05);
  }

  function rumble(a, out, t, dur, peak) {   // the door's weight moving: deep, slow
    const s = a.createBufferSource(); s.buffer = noiseBuf(a, dur + 0.1, 'brown');
    const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 160; lp.Q.value = 0.9;
    const g = a.createGain(); env(g, t, 0.5, peak, dur - 1.1, 0.6);
    s.connect(lp); lp.connect(g); g.connect(out); s.start(t); s.stop(t + dur + 0.1);
    const o = a.createOscillator(), og = a.createGain(); o.frequency.setValueAtTime(52, t); o.frequency.linearRampToValueAtTime(44, t + dur);
    env(og, t, 0.6, peak * 0.35, dur - 1.2, 0.6); o.connect(og); og.connect(out); o.start(t); o.stop(t + dur + 0.1);
    const o2 = a.createOscillator(), og2 = a.createGain(); o2.frequency.setValueAtTime(104, t); o2.frequency.linearRampToValueAtTime(88, t + dur);
    env(og2, t, 0.6, peak * 0.18, dur - 1.2, 0.6); o2.connect(og2); og2.connect(out); o2.start(t); o2.stop(t + dur + 0.1);
  }

  function gateSound(a, t0) {
    const t = (t0 == null ? a.currentTime + 0.05 : t0);
    // the chain: dry + stone hall → compressor → out
    const comp = a.createDynamicsCompressor(); comp.threshold.value = -20; comp.knee.value = 12; comp.ratio.value = 5; comp.attack.value = 0.004; comp.release.value = 0.25;
    const master = a.createGain(); master.gain.value = 1.15; comp.connect(master); master.connect(a.destination);
    const dry = a.createGain(); dry.gain.value = 0.9; dry.connect(comp);
    const verb = hall(a, 2.6, 0.18), wet = a.createGain(); wet.gain.value = 0.42; verb.connect(wet); wet.connect(comp);
    const out = a.createGain(); out.connect(dry); out.connect(verb);

    // 1. the key slides in: a scratch along the wards, three small catches, and it seats
    burst(a, out, t, 0.28, 'bandpass', 4200, 3, 0.10, 'white', 2600);
    [0.06, 0.13, 0.21].forEach((d, i) => { burst(a, out, t + d, 0.03, 'highpass', 2500, 0.7, 0.22, 'white'); ping(a, out, t + d, 3100 - i * 260, 0.05, 0.05, 'triangle'); });
    burst(a, out, t + 0.32, 0.05, 'bandpass', 1800, 2, 0.35, 'white'); ping(a, out, t + 0.32, 1240, 0.12, 0.1, 'triangle'); boom(a, out, t + 0.32, 180, 150, 0.12, 0.12);

    // 2. the key turns: a ratchet slowing under load, then the tumbler throws with a heavy clack
    [0.50, 0.60, 0.69, 0.77, 0.84].forEach((d, i) => { burst(a, out, t + d, 0.035, 'bandpass', 2600 - i * 180, 4, 0.30, 'white'); ping(a, out, t + d, 1900 - i * 120, 0.06, 0.06, 'triangle'); });
    const clack = t + 0.98;
    burst(a, out, clack, 0.09, 'lowpass', 4200, 0.7, 0.9, 'white');
    [[880, 0.35, 0.18], [1390, 0.28, 0.12], [2210, 0.2, 0.06]].forEach(([f, d, k]) => ping(a, out, clack, f, d, k, 'triangle'));
    boom(a, out, clack, 160, 110, 0.25, 0.5, 2.5);

    // 3. the steel bolt is drawn back: a long, rough metal scrape over a low grind
    scrape(a, out, t + 1.20, 0.72, 0.55, [[620, 14, 1.0, 700], [1480, 16, 0.7, 1650], [2950, 18, 0.35, 3200], [240, 6, 0.6, 260]]);
    rumble(a, out, t + 1.20, 0.75, 0.25);

    // 4. the bolt slams home: a deep iron thud that rings
    const slam = t + 1.95;
    boom(a, out, slam, 120, 48, 0.9, 1.0, 3);
    burst(a, out, slam, 0.18, 'lowpass', 1400, 0.8, 0.9, 'white');
    [[392, 1.5, 0.22], [587, 1.2, 0.16], [933, 0.9, 0.12], [1531, 0.7, 0.07], [2417, 0.5, 0.04]].forEach(([f, d, k]) => ping(a, out, slam, f, d, k, 'sine'));

    // 5. the heavy wooden door groans open, its weight rumbling under it
    creak(a, out, t + 2.30, 2.45, 0.85);
    rumble(a, out, t + 2.20, 2.65, 0.7);
    burst(a, out, t + 2.30, 0.4, 'bandpass', 160, 1.2, 0.35, 'brown');   // it breaks free

    // 6. the door comes to rest: a deep wooden boom, felt more than heard
    const rest = t + 4.80;
    boom(a, out, rest, 95, 42, 1.2, 1.0, 2.2);
    burst(a, out, rest, 0.3, 'lowpass', 520, 0.9, 0.95, 'pink');
    [[180, 0.6, 0.25], [262, 0.45, 0.18], [415, 0.3, 0.1]].forEach(([f, d, k]) => ping(a, out, rest, f, d, k, 'sine'));
    return 6.2;   // seconds, with the echo
  }

  root.gateSound = gateSound;
})(window);
