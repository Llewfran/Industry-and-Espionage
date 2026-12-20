/* The Iron Gate: heavy wooden doors with iron straps, a steel bolt and a brass lock. A key turns, the bolt is pulled,
   the doors drag open onto the light of the Port, timed to gateSound (shared/gate-sound.js).
   IronGate.play({ ctx, title, sub, open, onDone }): ctx an unlocked AudioContext (or none: silent); onDone after about 4.3 s.
   Used by the phones at the start of each Call, and by the test bed when the right Warehouse pass is scanned. */
(function (root) {
  'use strict';
  const CSS = `#ieGate{position:fixed;inset:0;z-index:85;background:#050302;display:none;overflow:hidden;perspective:1600px}
#ieGate.on{display:block}
#ieGate .door{position:absolute;top:0;bottom:0;width:50%;transition:transform 2.3s cubic-bezier(.45,.05,.55,.95);transform-style:preserve-3d;
  background:
    linear-gradient(90deg,rgba(0,0,0,.35),rgba(255,220,160,.05) 40%,rgba(0,0,0,.45)),
    repeating-linear-gradient(0deg,rgba(0,0,0,.10) 0 2px,transparent 2px 9px,rgba(255,230,190,.04) 9px 10px,transparent 10px 17px),
    repeating-linear-gradient(90deg,#5b3a1b 0 56px,#2a170a 56px 59px,#6a4522 59px 61px,#4e3116 61px 118px,#2a170a 118px 121px,#5f3d1d 121px 123px);
  box-shadow:inset 0 0 60px rgba(0,0,0,.75)}
#ieGate .door::before,#ieGate .door::after{content:"";position:absolute;left:0;right:0;height:46px;
  background:radial-gradient(circle at 50% 50%,#9a9aa2 0 5px,#3a3a40 6px 7px,transparent 8px) 0 0/58px 46px repeat-x,linear-gradient(#55555b,#2b2b30 45%,#1a1a1e);
  box-shadow:0 4px 10px rgba(0,0,0,.7),inset 0 2px 0 rgba(255,255,255,.18)}
#ieGate .door::before{top:13%}
#ieGate .door::after{bottom:13%}
#ieGate .l{left:0;transform-origin:left center;border-right:3px solid #120a04}
#ieGate .r{right:0;transform-origin:right center;border-left:3px solid #120a04}
#ieGate.open .l{transform:rotateY(-100deg)}
#ieGate.open .r{transform:rotateY(100deg)}
#ieGate .staple{position:absolute;top:50%;width:46px;height:64px;margin-top:-32px;border-radius:6px;background:linear-gradient(90deg,#2a2a2e,#6d6d74 50%,#2a2a2e);box-shadow:0 5px 12px rgba(0,0,0,.8),inset 0 0 0 3px #19191c;z-index:2;transition:opacity .4s}
#ieGate .s1{left:14%}#ieGate .s2{left:36%}#ieGate .s3{right:14%}
#ieGate .bolt{position:absolute;top:50%;left:10%;width:62%;height:30px;margin-top:-15px;border-radius:6px;background:linear-gradient(#c9c9d0,#6e6e76 40%,#3a3a40 70%,#222226);box-shadow:0 6px 14px rgba(0,0,0,.8),inset 0 2px 0 rgba(255,255,255,.5);
  transition:transform .62s cubic-bezier(.4,0,.6,1),opacity .4s;z-index:3}
#ieGate .bolt::after{content:"";position:absolute;left:58%;top:-26px;width:22px;height:40px;border-radius:11px 11px 4px 4px;background:linear-gradient(90deg,#3a3a40,#a0a0a8,#3a3a40);box-shadow:0 3px 6px rgba(0,0,0,.7)}
#ieGate.unbolt .bolt{transform:translateX(-58%)}
#ieGate.open .bolt,#ieGate.open .staple,#ieGate.open .plate{opacity:0}
#ieGate .plate{position:absolute;top:50%;right:18%;width:96px;height:132px;margin-top:-66px;border-radius:12px;z-index:4;transition:opacity .5s;
  background:radial-gradient(circle at 40% 30%,#e7c36b,#a7792c 45%,#5a3c10);box-shadow:0 8px 18px rgba(0,0,0,.85),inset 0 0 0 4px #3a2606,inset 0 0 0 7px #c9a04a}
#ieGate .plate::before{content:"";position:absolute;left:50%;top:44px;width:24px;height:24px;margin-left:-12px;border-radius:50%;background:#120a02}
#ieGate .plate::after{content:"";position:absolute;left:50%;top:60px;width:10px;height:30px;margin-left:-5px;background:#120a02;border-radius:0 0 4px 4px}
#ieGate .key{position:absolute;left:50%;top:56px;width:0;height:0;z-index:5;transform-origin:0 0;transform:translateZ(0)}
#ieGate .key i{position:absolute;left:-7px;top:-70px;width:14px;height:62px;border-radius:3px;background:linear-gradient(90deg,#6e4c14,#e2bd62,#6e4c14);box-shadow:0 2px 4px rgba(0,0,0,.6)}
#ieGate .key b{position:absolute;left:-23px;top:-112px;width:46px;height:46px;border-radius:50%;border:9px solid #c8a04a;box-shadow:0 3px 6px rgba(0,0,0,.6),inset 0 0 0 2px #7a5414,0 0 0 2px #7a5414;background:transparent}
#ieGate .key{opacity:0;transform:translateY(-40px) scale(1.15);transition:transform .32s cubic-bezier(.4,0,.2,1),opacity .2s}
#ieGate.keyin .key{opacity:1;transform:translateY(0) scale(1)}
#ieGate.turn .key{transform:rotate(90deg);transition:transform .42s cubic-bezier(.6,0,.4,1)}
#ieGate .gt{position:absolute;left:0;right:0;top:calc(env(safe-area-inset-top) + 6vh);text-align:center;z-index:6;font:900 clamp(26px,7vw,40px) "Cinzel",serif;color:#f2d48a;text-shadow:0 2px 12px #000,0 0 2px #000;letter-spacing:.06em;transition:opacity .6s}
#ieGate .gs{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 8vh);text-align:center;z-index:6;font:italic 600 20px "Crimson Text",serif;color:#efe0bd;text-shadow:0 2px 8px #000}
#ieGate .light{position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(255,214,140,.6),rgba(255,180,90,.18) 45%,transparent 70%);opacity:0;transition:opacity 2s .6s}
#ieGate.open .light{opacity:1}
#ieGate.shake{animation:gshake .35s}
@keyframes gshake{20%{transform:translate(3px,-2px)}40%{transform:translate(-3px,2px)}60%{transform:translate(2px,1px)}80%{transform:translate(-1px,-1px)}}
`;
  let timers = [];
  function ensure() {
    if (document.getElementById('ieGate')) return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const g = document.createElement('div'); g.id = 'ieGate'; g.setAttribute('aria-hidden', 'true');
    g.innerHTML = '<div class="light"></div><div class="door l"></div><div class="door r"></div><div class="staple s1"></div><div class="staple s2"></div><div class="staple s3"></div>'
      + '<div class="bolt"></div><div class="plate"><div class="key"><b></b><i></i></div></div><div class="gt"></div><div class="gs"></div>';
    document.body.appendChild(g);
  }
  function stop() { timers.forEach(clearTimeout); timers = []; const g = document.getElementById('ieGate'); if (g) g.className = ''; }
  function play(o) {
    o = o || {}; ensure(); stop();
    const g = document.getElementById('ieGate'), gt = g.querySelector('.gt'), gs = g.querySelector('.gs');
    gt.textContent = o.title || 'THE IRON GATE'; gt.style.opacity = 1; gs.textContent = o.sub || '';
    g.className = 'on';
    // the Port's Iron Gate in virtual play (designer, 20 Dec): Key Turn B, Bolt slide B, Door Swing B, on the key, bolt and door below;
    // Door Swing B plays again when the player opens their own Warehouse (join/virtual.js)
    const seq = o.warehouse && o.ctx && root.IESfx && ['key-turn', 'bolt-slide', 'door-swing'].every(n => root.IESfx.ready(n));
    if (seq) { try { if (o.ctx.state === 'suspended') o.ctx.resume(); root.IESfx.play(o.ctx, 'key-turn', 0, 1); root.IESfx.play(o.ctx, 'bolt-slide', .75, 1); root.IESfx.play(o.ctx, 'door-swing', 1.6, 1); } catch (e) {} }
    else if (o.ctx && root.gateSound) { try { if (o.ctx.state === 'suspended') o.ctx.resume(); root.gateSound(o.ctx); } catch (e) {} }
    const at = (ms, f) => timers.push(setTimeout(f, ms)), buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
    at(0, () => g.classList.add('keyin'));                                    // the key is in the lock
    at(90, () => g.classList.add('turn'));                                    // it turns: two clicks and the clack
    at(510, () => buzz(30));
    at(750, () => g.classList.add('unbolt'));                                 // the bolt is pulled
    at(1370, () => { g.classList.add('shake'); buzz([70]); });                // and stops
    at(1650, () => { g.classList.add('open'); gs.textContent = o.open || 'The Port is open.'; buzz([15, 50, 15, 50, 15, 50, 15]); });   // the door drags open
    at(3900, () => { gt.style.opacity = 0; });
    at(4300, () => { g.className = ''; timers = []; if (o.onDone) o.onDone(); });
  }
  root.IronGate = { play, stop };
  if (root.IESfx) root.IESfx.load(['key-turn', 'bolt-slide', 'door-swing']);
})(window);
