/* The Iron Gate (redrawn 20 Dec 2026): two riveted iron gate leaves with a brass lock plate and a heavy steel bolt,
   in front of the harbour of Brasshaven at dusk. A brass key comes to the lock and turns, the lock's gears run,
   the bolt is drawn back with a jolt, and the gates swing inward onto the warm light of the Port as the view pushes through.
   Timed to the sounds: the recorded Iron Gate (physical play) or Key Turn B, Bolt slide B and Door Swing B (virtual play).
   IronGate.play({ ctx, title, sub, open, warehouse, onDone }): ctx an unlocked AudioContext (or none: silent); onDone after about 4.3 s.
   Used by the Devices at the start of each Call, and by the test bed when the right Warehouse pass is scanned. */
(function (root) {
  'use strict';
  const base = (document.currentScript && document.currentScript.src || '').replace(/iron-gate\.js.*$/, '');
  const CSS = `#ieGate{position:fixed;inset:0;z-index:85;background:#050302;display:none;overflow:hidden;perspective:1400px}
#ieGate.on{display:block}
#ieGate .gstage{position:absolute;inset:0;transform-style:preserve-3d;transition:transform 2.7s cubic-bezier(.5,0,.3,1)}
#ieGate.open .gstage{transform:scale(1.22)}
#ieGate .port{position:absolute;inset:-6%;background:url(${base}dusk.jpg) 30% 45%/cover;filter:brightness(.55) saturate(1.1);transition:filter 2.4s .4s}
#ieGate.open .port{filter:brightness(1.05) saturate(1.15)}
#ieGate .light{position:absolute;inset:0;background:radial-gradient(ellipse 60% 55% at 50% 50%,rgba(255,214,140,.85),rgba(255,170,80,.25) 45%,transparent 72%);opacity:.25;transition:opacity 2.2s .3s}
#ieGate.open .light{opacity:1}
#ieGate .seam{position:absolute;top:0;bottom:0;left:50%;width:4px;margin-left:-2px;background:linear-gradient(transparent,rgba(255,200,120,.9) 20%,rgba(255,220,150,1) 50%,rgba(255,200,120,.9) 80%,transparent);opacity:0;filter:blur(2px);transition:opacity .5s;z-index:3}
#ieGate.unbolt .seam{opacity:.75}
#ieGate.open .seam{opacity:0}
#ieGate .leaf{position:absolute;top:0;bottom:0;width:50%;z-index:2;transition:transform 2.5s cubic-bezier(.55,.02,.4,1);transform-style:preserve-3d;
  background:
    radial-gradient(ellipse 30% 18% at 22% 28%,rgba(126,62,22,.30),transparent 70%),
    radial-gradient(ellipse 26% 22% at 70% 72%,rgba(110,58,24,.26),transparent 70%),
    radial-gradient(ellipse 40% 12% at 50% 96%,rgba(90,50,20,.35),transparent 70%),
    repeating-linear-gradient(0deg,rgba(255,255,255,.018) 0 1px,transparent 1px 3px),
    repeating-linear-gradient(90deg,rgba(0,0,0,.05) 0 2px,transparent 2px 7px),
    linear-gradient(90deg,#17181b,#33353a 26%,#2a2c30 62%,#141517);
  box-shadow:inset 0 0 90px rgba(0,0,0,.85)}
#ieGate .leaf.l{left:0;transform-origin:left center;box-shadow:inset 0 0 90px rgba(0,0,0,.85),inset -3px 0 0 #0b0b0c}
#ieGate .leaf.r{right:0;transform-origin:right center;box-shadow:inset 0 0 90px rgba(0,0,0,.85),inset 3px 0 0 #0b0b0c}
#ieGate.open .leaf.l{transform:rotateY(-96deg)}
#ieGate.open .leaf.r{transform:rotateY(96deg)}
#ieGate .pn{position:absolute;left:12%;right:12%;border-radius:4px;
  background:linear-gradient(135deg,rgba(255,255,255,.05),rgba(0,0,0,.25)),linear-gradient(90deg,#222327,#2d2f33 50%,#1d1e21);
  box-shadow:inset 0 0 0 2px #0d0e10,inset 0 0 0 7px #34363b,inset 0 0 0 9px #111214,inset 0 0 40px rgba(0,0,0,.8),0 1px 0 rgba(255,255,255,.07)}
#ieGate .pn::before,#ieGate .pn::after{content:"";position:absolute;left:4px;right:4px;height:12px;background:radial-gradient(circle at 50% 50%,#8c8f96 0 2.6px,#3d3f44 3.4px 4.2px,transparent 5px) 0 0/22px 12px repeat-x}
#ieGate .pn::before{top:-2px}#ieGate .pn::after{bottom:-2px}
#ieGate .pn.a{top:6%;height:24%}#ieGate .pn.b{top:38%;height:24%}#ieGate .pn.c{top:70%;height:24%}
#ieGate .strap{position:absolute;left:0;right:0;height:34px;z-index:1;
  background:radial-gradient(circle at 50% 50%,#e0c07a 0 3px,#6b4a16 4px 5px,transparent 6px) 10px 0/40px 34px repeat-x,linear-gradient(#4a3a22,#2b2114 40%,#17110a);
  box-shadow:0 5px 12px rgba(0,0,0,.75),inset 0 2px 0 rgba(255,220,150,.25),inset 0 -2px 0 rgba(0,0,0,.6)}
#ieGate .strap.t{top:2.5%}#ieGate .strap.m{top:32%}#ieGate .strap.u{top:64%}#ieGate .strap.bt{bottom:2.5%}
#ieGate .leaf.l .ring{position:absolute;right:16%;top:50%;width:58px;height:58px;margin-top:-29px;border-radius:50%;border:7px solid #3b3d42;box-shadow:0 4px 10px rgba(0,0,0,.8),inset 0 0 0 2px #0e0f10,0 0 0 2px #0e0f10;z-index:2}
#ieGate .staple{position:absolute;top:50%;width:40px;height:74px;margin-top:-37px;border-radius:7px;z-index:4;
  background:linear-gradient(90deg,#1e1f22,#6f727a 45%,#2b2c30);box-shadow:0 6px 14px rgba(0,0,0,.85),inset 0 0 0 3px #141518;transition:opacity .5s}
#ieGate .s1{left:12%}#ieGate .s2{left:41%}#ieGate .s3{left:63%}
#ieGate .bolt{position:absolute;top:50%;left:8%;width:66%;height:34px;margin-top:-17px;border-radius:17px;z-index:5;
  background:linear-gradient(#e4e5ea,#9a9ca4 22%,#55575e 55%,#2b2c31 80%,#1a1b1e);box-shadow:0 8px 16px rgba(0,0,0,.85),inset 0 2px 0 rgba(255,255,255,.6);
  transition:transform .62s cubic-bezier(.45,0,.55,1),opacity .5s}
#ieGate .bolt::before{content:"";position:absolute;left:30%;top:-34px;width:24px;height:46px;border-radius:12px 12px 5px 5px;background:linear-gradient(90deg,#2f3035,#b9bbc3 45%,#3a3b40);box-shadow:0 4px 8px rgba(0,0,0,.75)}
#ieGate .bolt::after{content:"";position:absolute;right:-4px;top:3px;width:12px;height:28px;border-radius:6px;background:linear-gradient(#9fa1a8,#4a4c52)}
#ieGate.unbolt .bolt{transform:translateX(-46%)}
#ieGate.open .bolt,#ieGate.open .staple,#ieGate.open .lock{opacity:0}
#ieGate .lock{position:absolute;top:50%;left:68%;width:150px;height:210px;margin:-105px 0 0 -75px;z-index:6;transition:opacity .45s}
#ieGate .lock svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 10px 16px rgba(0,0,0,.85))}
#ieGate .gear{transform-box:fill-box;transform-origin:center}
#ieGate.turn .gear.g1{animation:ieg1 1.1s cubic-bezier(.4,0,.3,1) forwards}
#ieGate.turn .gear.g2{animation:ieg2 1.1s cubic-bezier(.4,0,.3,1) forwards}
@keyframes ieg1{to{transform:rotate(200deg)}}@keyframes ieg2{to{transform:rotate(-300deg)}}
#ieGate .key{transform-box:fill-box;transform-origin:50% 86%;opacity:0;transform:translate(26px,70px) scale(1.7) rotate(-12deg);transition:transform .34s cubic-bezier(.3,0,.2,1),opacity .2s}
#ieGate.keyin .key{opacity:1;transform:none}
#ieGate.turn .key{transform:rotate(-90deg);transition:transform .3s cubic-bezier(.6,0,.35,1)}
#ieGate.turn2 .key{transform:rotate(-180deg);transition:transform .3s cubic-bezier(.6,0,.35,1)}
#ieGate .gt{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 6vh);text-align:center;z-index:8;font:900 clamp(26px,7vw,40px) "Cinzel",serif;color:#f2d48a;text-shadow:0 2px 12px #000,0 0 2px #000;letter-spacing:.08em;transition:opacity .6s}
#ieGate .gs{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 8vh);text-align:center;z-index:8;font:italic 600 20px "Crimson Text",serif;color:#efe0bd;text-shadow:0 2px 8px #000,0 0 14px #000}
#ieGate .puff{position:absolute;bottom:-40px;width:220px;height:220px;border-radius:50%;z-index:7;opacity:0;pointer-events:none;background:radial-gradient(circle,rgba(255,244,228,.75),rgba(255,244,228,0) 68%)}
#ieGate .puff.p1{left:22%}#ieGate .puff.p2{left:48%}#ieGate .puff.p3{left:66%;bottom:20%}
#ieGate.open .puff{animation:iepuff 2.4s ease-out forwards}
#ieGate.open .puff.p2{animation-delay:.2s}#ieGate.open .puff.p3{animation-delay:.5s}
@keyframes iepuff{0%{opacity:0;transform:scale(.3)}18%{opacity:.85}100%{opacity:0;transform:translateY(-200px) scale(2.6)}}
#ieGate.shake .gstage{animation:gshake .38s}
@keyframes gshake{20%{transform:translate(4px,-2px)}40%{transform:translate(-4px,2px)}60%{transform:translate(2px,1px)}80%{transform:translate(-1px,-1px)}}
@media (max-height:520px){#ieGate .lock{transform:scale(.66)}#ieGate .bolt{height:26px;margin-top:-13px}#ieGate .staple{height:56px;margin-top:-28px}#ieGate .gt{top:3vh}#ieGate .gs{bottom:5vh}}
@media (prefers-reduced-motion:reduce){#ieGate .gear,#ieGate .puff{animation:none!important}}`;
  // a gear outline: n teeth between radii r0 (root) and r1 (tip), centred on (cx, cy)
  function gear(cx, cy, n, r0, r1){ let d = ''; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, w = Math.PI / n * .55;
    [[a - w * 1.2, r0], [a - w * .6, r1], [a + w * .6, r1], [a + w * 1.2, r0]].forEach(([t, r], k) => { d += (i || k ? 'L' : 'M') + (cx + r * Math.sin(t)).toFixed(1) + ' ' + (cy - r * Math.cos(t)).toFixed(1); }); }
    return d + 'Z'; }
  const LOCK = `<svg viewBox="0 0 150 210" aria-hidden="true">
<defs><radialGradient id="ieBr" cx="38%" cy="28%" r="80%"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".35" stop-color="#d9ac52"/><stop offset=".75" stop-color="#8d5e1f"/><stop offset="1" stop-color="#4a3008"/></radialGradient>
<linearGradient id="ieBr2" x1="0" x2="1"><stop offset="0" stop-color="#6b4517"/><stop offset=".5" stop-color="#f4d68c"/><stop offset="1" stop-color="#6b4517"/></linearGradient>
<radialGradient id="ieSt" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#d9dbe2"/><stop offset=".6" stop-color="#6e7078"/><stop offset="1" stop-color="#2b2c31"/></radialGradient></defs>
<path d="M75 4 C108 4 132 22 138 52 L146 104 L138 156 C132 188 108 206 75 206 C42 206 18 188 12 156 L4 104 L12 52 C18 22 42 4 75 4Z" fill="url(#ieBr)" stroke="#3a2606" stroke-width="3"/>
<path d="M75 14 C102 14 122 30 127 54 L134 104 L127 154 C122 180 102 196 75 196 C48 196 28 180 23 154 L16 104 L23 54 C28 30 48 14 75 14Z" fill="none" stroke="#5a3c10" stroke-width="1.5" opacity=".8"/>
${[[30,40],[120,40],[22,104],[128,104],[30,168],[120,168],[75,22],[75,188]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="url(#ieSt)" stroke="#2a1a04" stroke-width="1"/>`).join('')}
<path class="gear g1" d="${gear(48, 62, 12, 15, 20)}" fill="url(#ieBr2)" stroke="#3a2606" stroke-width="1.5"/><circle cx="48" cy="62" r="5" fill="#3a2606"/>
<path class="gear g2" d="${gear(103, 150, 10, 11, 15.5)}" fill="url(#ieBr2)" stroke="#3a2606" stroke-width="1.5"/><circle cx="103" cy="150" r="4" fill="#3a2606"/>
<circle cx="75" cy="100" r="30" fill="#2a1a04" opacity=".35"/><circle cx="75" cy="100" r="26" fill="url(#ieBr)" stroke="#3a2606" stroke-width="2"/>
<path d="M75 84 a10 10 0 0 1 6 18 l5 20 h-22 l5 -20 a10 10 0 0 1 6 -18z" fill="#0d0702"/>
<g class="key"><rect x="70" y="72" width="10" height="44" rx="3" fill="url(#ieBr2)" stroke="#4a3008" stroke-width="1"/>
 <path d="${gear(75, 52, 10, 17, 22)}" fill="url(#ieBr2)" stroke="#4a3008" stroke-width="1.5"/><circle cx="75" cy="52" r="9" fill="#2a1a04"/><circle cx="75" cy="52" r="5" fill="url(#ieBr)"/>
 <rect x="66" y="72" width="18" height="6" rx="2" fill="#c99a45" stroke="#4a3008" stroke-width="1"/></g>
</svg>`;
  let timers = [];
  function ensure() {
    if (document.getElementById('ieGate')) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const g = document.createElement('div'); g.id = 'ieGate'; g.setAttribute('aria-hidden', 'true');
    const leaf = side => `<div class="leaf ${side}"><div class="pn a"></div><div class="pn b"></div><div class="pn c"></div><div class="strap t"></div><div class="strap m"></div><div class="strap u"></div><div class="strap bt"></div>${side === 'l' ? '<div class="ring"></div>' : ''}</div>`;
    g.innerHTML = '<div class="gstage"><div class="port"></div><div class="light"></div>' + leaf('l') + leaf('r') + '<div class="seam"></div>'
      + '<div class="staple s1"></div><div class="staple s2"></div><div class="staple s3"></div><div class="bolt"></div><div class="lock">' + LOCK + '</div>'
      + '<div class="puff p1"></div><div class="puff p2"></div><div class="puff p3"></div></div><div class="gt"></div><div class="gs"></div>';
    document.body.appendChild(g);
  }
  function stop() { timers.forEach(clearTimeout); timers = []; const g = document.getElementById('ieGate'); if (g) g.className = ''; }
  function play(o) {
    o = o || {}; ensure(); stop();
    const g = document.getElementById('ieGate'), gt = g.querySelector('.gt'), gs = g.querySelector('.gs');
    gt.textContent = o.title || 'THE IRON GATE'; gt.style.opacity = 1; gs.textContent = o.sub || '';
    g.className = 'on';
    // the Port's Iron Gate in virtual play (designer, 20 Dec): Key Turn B, Bolt slide B, Door Swing B, on the key, bolt and gates below;
    // Door Swing B plays again when the player opens their own Warehouse (join/virtual.js)
    const seq = o.warehouse && o.ctx && root.IESfx && ['key-turn', 'bolt-slide', 'door-swing'].every(n => root.IESfx.ready(n));
    if (seq) { try { if (o.ctx.state === 'suspended') o.ctx.resume(); root.IESfx.play(o.ctx, 'key-turn', 0, 1); root.IESfx.play(o.ctx, 'bolt-slide', .75, 1); root.IESfx.play(o.ctx, 'door-swing', 1.6, 1); } catch (e) {} }
    else if (o.ctx && root.gateSound) { try { if (o.ctx.state === 'suspended') o.ctx.resume(); root.gateSound(o.ctx); } catch (e) {} }
    const at = (ms, f) => timers.push(setTimeout(f, ms)), buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
    at(30, () => g.classList.add('keyin'));                                   // the key comes to the lock
    at(380, () => g.classList.add('turn'));                                   // it turns, and the lock's gears run
    at(500, () => buzz(30));
    at(690, () => g.classList.add('turn2'));                                  // a second turn
    at(750, () => g.classList.add('unbolt'));                                 // the bolt is drawn back; light shows at the seam
    at(1370, () => { g.classList.add('shake'); buzz([70]); });                // and stops with a jolt
    at(1650, () => { g.classList.add('open'); gs.textContent = o.open || 'The Port is open.'; buzz([15, 50, 15, 50, 15, 50, 15]); });   // the gates swing in
    at(3900, () => { gt.style.opacity = 0; });
    at(4300, () => { g.className = ''; timers = []; if (o.onDone) o.onDone(); });
  }
  root.IronGate = { play, stop };
  if (root.IESfx) root.IESfx.load(['key-turn', 'bolt-slide', 'door-swing']);
})(window);
