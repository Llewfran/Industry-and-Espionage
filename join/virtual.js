/* Industry & Espionage — the Device in VIRTUAL play (P9, from Devices Rev 0.61).
   The Port clock keeps every card (shared/vgame.js); this Device shows what its Warehouse may see and sends actions.
   Built from the test bed (proto/call), which the designer tried and corrected on 14 Dec 2026.
   Everything here is namespaced (#vx, .vx-*) so it cannot disturb the physical game's screens. */
(function(){
'use strict';
const J = window.IEJ, V = window.IEVGame; if (!J || !V) return;
const $ = id => document.getElementById(id);
const IMG = 'codex/img/';
const WORDS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const SRC = {
  ocean:    { name: 'Sapphire Coast',  code: 'S', col: '#2b5f9e' },
  mountain: { name: 'Argent Peaks',    code: 'A', col: '#9a3324' },
  fields:   { name: 'Verdant Expanse', code: 'V', col: '#c0631c' },
  forest:   { name: 'Umberwild',       code: 'U', col: '#3d6a38' },
  desert:   { name: 'Ember Wastes',    code: 'E', col: '#a87708' }
};
const RCODE = { trade: 'Tr', influence: 'In', ore: 'Or', gold: 'Go', food: 'Fo', citizens: 'Ci', timber: 'Ti', textile: 'Tx', oil: 'Oi', exotics: 'Ex' };
const DCODE = { agriculture: 'a', currency: 'c', literacy: 'l', medicine: 'm', weaponry: 'w' };
const STR = { boom: ['Boom Time', 'BT'], fire: ['FIRE!', 'FI'], theft: ['Theft', 'TH'], espionage: ['Espionage', 'ES'], war: ['War', 'WA'], depression: ['Depression', 'DE'] };
const IND = { banking: 'Banking', cruise: 'Cruise Lines', retail: 'Food Retail', hotels: 'Hotels', fashion: 'Fashion', politics: 'Politics', oil: 'Oil & Gas', property: 'Property Development',
  news: 'Newspapers', weapons: 'Weapons Manufacture', trade: 'International Trade', wonder: 'Industrial Wonder', phil: 'Philanthropist', insurance: 'Insurance', pawn: 'Pawnbroker', det: 'Detective Agency' };
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
const code = (c, up) => !up || !c.k ? SRC[c.s].code : SRC[c.s].code + '-' + (c.k === 'str' ? STR[c.t][1] : RCODE[c.r] + '-' + DCODE[c.d]);   // SOURCE-RESOURCE-DEVELOPMENT
const title = c => !c ? '' : c.k === 'str' ? STR[c.t][0] : c.k === 'res' ? cap(c.r) + ' · ' + cap(c.d) : 'A ' + SRC[c.s].name + ' card';
const isFM = c => c && c.k === 'str' && c.t !== 'boom';
const odd = n => n % 2 === 1;
const esc = s => String(s).replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[ch]);

/* ---------- styles: all under #vx / #vxPanel ---------- */
const css = `
#vx{position:fixed;inset:0;z-index:40;display:none;background:var(--leather,#10241a);color:#f2d48a;font:17px/1.4 "Crimson Text",Georgia,serif}
#vx.on{display:block}
#vx *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
#vx button{font:inherit;color:inherit;cursor:pointer}
#vx .vx-scr{position:absolute;inset:0;display:none;flex-direction:column;overflow:hidden}
#vx .vx-scr.on{display:flex}
#vx .vx-top{padding:calc(env(safe-area-inset-top) + 10px) 14px 8px;text-align:center}
#vx .vx-kick{font:700 11px Cinzel,serif;letter-spacing:.22em;text-transform:uppercase;color:#b8925a}
#vx .vx-t{font:700 24px/1.15 Cinzel,serif;color:#f2d48a}
#vx .vx-sub{font-style:italic;color:#cdb37e}
#vx .vx-btn{display:block;width:100%;min-height:50px;border-radius:12px;border:2px solid #8a6326;background:linear-gradient(#e8c477,#b78a3c);color:#2a1606;font:700 16px Cinzel,serif;letter-spacing:.04em;padding:10px 14px;margin:0}
#vx .vx-btn.ghost{background:transparent;color:#f2d48a;border-color:#6b4517}
#vx .vx-btn.red{background:linear-gradient(#b0392c,#6e1a12);color:#f2d48a;border-color:#c0473a}
#vx .vx-btn:disabled{opacity:.35}
#vx .vx-row{display:flex;gap:10px}#vx .vx-row>*{flex:1}
#vx .vx-pad{padding:0 14px}
#vx .vx-scroll{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 14px 18px}
#vx .vx-hint{font-style:italic;color:#b89a6a;font-size:15px;margin:4px 0}
#vx .vx-panel{border:1px solid #2f5a40;border-radius:12px;padding:10px 12px;margin:10px 0;background:rgba(8,24,16,.55)}
#vx .vx-warn{border:2px solid #e0533f;background:#5a120b;color:#ffd9cf;border-radius:12px;padding:10px 12px;margin:8px 0;font:600 16px/1.35 "Crimson Text",serif}
#vx .vx-warn b{color:#fff;font-family:Cinzel,serif;font-size:15px}
.vx-card{position:relative;width:var(--w,96px);aspect-ratio:3/4;border-radius:8px;flex:0 0 auto;overflow:hidden;box-shadow:0 3px 8px rgba(0,0,0,.55);user-select:none;-webkit-user-select:none}
.vx-card .b{position:absolute;inset:0;background-size:cover;background-position:center}
.vx-card .f{position:absolute;inset:0;background:linear-gradient(#fbf1d8,#ead6a6);display:flex;flex-direction:column;align-items:center;border:2px solid #8a6326;border-radius:8px}
.vx-card .nm{font:700 calc(var(--w,96px)*.125) Cinzel,serif;color:#5a3608;margin-top:6%;text-align:center;line-height:1}
.vx-card .art{width:72%;aspect-ratio:1;margin-top:4%;background-size:contain;background-repeat:no-repeat;background-position:center}
.vx-card .dv{position:absolute;right:6%;bottom:24%;width:30%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#fff8e6 35%,#e3c98e);box-shadow:inset 0 0 0 2px #b08a45,0 2px 4px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center}
.vx-card .dv img{width:78%;height:78%;object-fit:contain}
.vx-card .src{position:absolute;left:0;right:0;bottom:0;height:17%;display:flex;align-items:center;gap:5%;padding:0 6%;color:#fff;font:700 calc(var(--w,96px)*.085) Cinzel,serif}
.vx-card .src i{width:calc(var(--w,96px)*.15);aspect-ratio:1;border-radius:50%;background-size:cover;background-position:center;box-shadow:0 0 0 2px rgba(255,255,255,.75);flex:0 0 auto}
.vx-card .sf{position:absolute;inset:0;background-size:cover;background-position:center}
.vx-card .tag{position:absolute;top:4px;left:4px;background:rgba(18,10,5,.82);color:#f2d48a;font:700 10px Cinzel,serif;padding:2px 5px;border-radius:5px}
.vx-card .mask{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,#3b2410 0 10px,#2a1808 10px 20px);color:#b8925a;font:900 calc(var(--w,96px)*.4) Cinzel,serif}
#vx .vx-inhand{display:flex;gap:14px;align-items:center;justify-content:center;margin:10px 0}
#vx .vx-tgl{display:flex;flex-direction:column;gap:8px}
#vx .vx-tg{border:2px solid #6b4517;border-radius:10px;background:transparent;color:#cdb37e;padding:8px 10px;font:700 13px Cinzel,serif;text-align:left;min-width:150px}
#vx .vx-tg.on{background:#4a2a0c;color:#f2d48a;border-color:#d9b25f}
#vx .vx-bar{display:flex;align-items:center;gap:10px;padding:calc(env(safe-area-inset-top) + 8px) 12px 8px;background:#0c1c14;border-bottom:1px solid #4a2c10}
#vx .vx-bar .ph{flex:1;font:700 14px Cinzel,serif;letter-spacing:.08em}
#vx .vx-bar .tm{font:900 26px Cinzel,serif;color:#f2d48a;min-width:72px;text-align:right}
#vx .vx-bar .tm.late{color:#e88a6a}
#vx .vx-prog{height:4px;background:#3a2410}#vx .vx-prog i{display:block;height:100%;background:#d9b25f;transition:width .9s linear}
#vx .vx-wh{border:1px solid #2f5a40;border-radius:12px;padding:8px 10px 10px;margin:10px 0;background:rgba(8,24,16,.6)}
#vx .vx-wh h3{margin:0 0 6px;font:700 15px Cinzel,serif;display:flex;align-items:center;gap:8px}
#vx .vx-par{font-size:11px;padding:2px 7px;border-radius:8px;border:1px solid}
#vx .vx-par.odd{color:#e3c27a;border-color:#8a6326}#vx .vx-par.even{color:#c9d0d8;border-color:#7d8794}
#vx .vx-wh.me{border-color:#d9b25f;background:rgba(20,50,34,.65)}
#vx .vx-wh.no{opacity:.55}
#vx .vx-cards{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 6px;min-height:40px}
#vx .vx-none{font-style:italic;color:#8a6a3a;padding:8px 0}
#vx .vx-nav{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;background:#0a1710;border-bottom:1px solid #3a2410}
#vx .vx-nav button{flex:0 0 auto;border:1px solid #6b4517;background:transparent;border-radius:8px;padding:4px 10px;font:700 13px Cinzel,serif;color:#cdb37e}
#vx .vx-nav button.me{border-color:#d9b25f;color:#f2d48a}
#vx .vx-foot{padding:10px 12px calc(env(safe-area-inset-bottom) + 10px);background:#0c1c14;border-top:1px solid #4a2c10}
#vx .vx-pline{display:flex;gap:6px;overflow-x:auto;padding:6px 2px}
#vx .vx-ihrow{display:flex;align-items:center;gap:12px;margin:0 0 10px}
#vx .vx-cam{position:relative;margin:10px 0;border-radius:14px;overflow:hidden;border:2px solid #8a6326;background:#000}
#vx .vx-cam video{display:block;width:100%;aspect-ratio:1;object-fit:cover}
#vx .vx-frame{position:absolute;left:18%;top:12%;width:64%;aspect-ratio:1;border:3px solid rgba(242,212,138,.9);border-radius:12px;box-shadow:0 0 0 999px rgba(0,0,0,.35);pointer-events:none}
#vx .vx-tgts{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin-top:8px}
#vx .vx-tgts button{min-height:52px;border-radius:10px;border:2px solid #8a6326;background:#3a2410;color:#f2d48a;font:900 22px Cinzel,serif}
#vx .vx-tgts button:disabled{opacity:.25}
#vx .vx-sheet{position:absolute;inset:0;z-index:60;background:rgba(10,5,2,.72);display:none;align-items:flex-end}
#vx .vx-sheet.on{display:flex}
#vx .vx-sheet .in{width:100%;max-height:88vh;overflow-y:auto;background:#0f2118;border-top:2px solid #8a6326;border-radius:16px 16px 0 0;padding:14px 14px calc(env(safe-area-inset-bottom) + 14px)}
#vx .vx-sheet .in .vx-btn{margin-top:8px}
#vx .vx-full{position:absolute;inset:0;z-index:70;background:var(--leather,#0b1a12);display:none;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:20px;overflow-y:auto}
#vx .vx-full.on{display:flex}
#vx .vx-spin{perspective:1100px}
#vx .vx-flip{position:relative;width:min(70vw,300px);aspect-ratio:3/4;transform-style:preserve-3d;animation:vxspin 7s ease-in-out forwards}
#vx .vx-flip>div{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden}
#vx .vx-flip .fb{transform:rotateY(180deg)}
#vx .vx-flip .vx-card{width:100%}
@keyframes vxspin{0%{transform:rotateY(0)}35%{transform:rotateY(180deg)}55%{transform:rotateY(360deg)}100%{transform:rotateY(540deg)}}
#vx .vx-notes{flex:1;overflow-y:auto;padding:8px 14px;min-height:0}
#vx .vx-note{display:flex;align-items:flex-start;gap:8px;border-bottom:1px solid #3a2410;padding:6px 0;font:600 17px "Crimson Text",serif;color:#efe0bd}
#vx .vx-note .tx{flex:1;word-break:break-word}
#vx .vx-note small{color:#8a6a3a;font-size:12px;margin-right:6px}
#vx .vx-note .del{flex:0 0 auto;border:1px solid #6b4517;background:transparent;color:#c98a6a;border-radius:8px;width:34px;height:30px;font:700 16px serif}
#vx .vx-codes{display:flex;flex-wrap:wrap;gap:5px;padding:8px 12px;background:#0a1710;border-top:1px solid #3a2410;max-height:32vh;overflow-y:auto}
#vx .vx-codes button{border:1px solid #6b4517;background:#2a1808;color:#f2d48a;border-radius:7px;padding:5px 8px;font:700 13px ui-monospace,Menlo,monospace}
#vx .vx-codes button[data-c$="TO-"]{background:#4a2a0c;border-color:#d9b25f;font-family:Cinzel,serif}
#vx .vx-codes .sep{flex-basis:100%;height:0}
#vx .vx-sc{display:inline-block;min-width:1.25em;padding:0 .28em;border-radius:5px;color:#fff;font-weight:700;text-align:center;line-height:1.35}
#vx #vxNoteIn{flex:1;min-height:44px;border-radius:10px;border:1px solid #6b4517;background:#f3e6c8;color:#2a1606;padding:8px 10px;font:600 17px ui-monospace,Menlo,monospace}
#vx .vx-toast{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 90px);transform:translateX(-50%);background:#2a1606;color:#f2d48a;border:1px solid #8a6326;border-radius:10px;padding:8px 14px;z-index:90;max-width:88vw;text-align:center;opacity:0;transition:opacity .25s;pointer-events:none}
#vx .vx-toast.on{opacity:1}
#vx .vx-busy{position:absolute;right:12px;top:calc(env(safe-area-inset-top) + 56px);z-index:80;font:700 12px Cinzel,serif;color:#b8925a;display:none}
#vx .vx-busy.on{display:block}
#vx .vx-ind{display:flex;gap:10px;align-items:center;margin:10px 0 0}
#vx .vx-ind img{width:58px;border-radius:6px;box-shadow:0 2px 6px #000a}
@media (orientation:landscape) and (max-height:600px){
  #vx #vxNotes.on{display:grid;grid-template-columns:1.1fr 1fr;grid-template-rows:auto minmax(0,1fr) auto auto;column-gap:8px}
  #vx #vxNotes .vx-top{grid-column:1/3;padding-top:calc(env(safe-area-inset-top) + 4px);padding-bottom:2px}
  #vx #vxNotes .vx-notes{grid-column:1;grid-row:2/5}
  #vx #vxNotes .vx-codes{grid-column:2;grid-row:2;max-height:none}
  #vx #vxNotes .vx-row.vx-pad{grid-column:2;grid-row:3}
  #vx #vxNotes > .vx-pad:last-child{grid-column:2;grid-row:4}
}
#hMsg,#notice{z-index:95 !important}   /* the Herald's message and notices sit above these screens */
#vx .vx-adv{border-radius:12px;padding:10px 12px;margin:8px 0;border:1px solid #2f5a40;background:rgba(8,24,16,.6);font:600 17px/1.4 "Crimson Text",Georgia,serif;color:#efe0bd}
#vx .vx-adv b{display:block;font:700 11px Cinzel,serif;letter-spacing:.2em;text-transform:uppercase;margin-bottom:3px}
#vx .vx-adv.urgent{border:2px solid #e0533f;background:#5a120b;color:#ffe0d6}#vx .vx-adv.urgent b{color:#ff9a86}
#vx .vx-adv.warn{border-color:#d9b25f;background:rgba(70,60,20,.5)}#vx .vx-adv.warn b{color:#f2d48a}
#vx .vx-adv.good{border-color:#6f9a5a;background:rgba(40,80,30,.45)}#vx .vx-adv.good b{color:#b8e0a0}
#vx .vx-adv.tip b,#vx .vx-adv.info b{color:#cdb37e}
#vx .vx-ic{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle;width:38px;height:38px;margin:2px 2px;cursor:pointer;font-style:normal}
#vx .vx-ic img{max-width:100%;max-height:100%;display:block}
#vx .vx-ic.d{border-radius:50%;background:radial-gradient(circle,#fff8e6 30%,#e7cf98);box-shadow:inset 0 0 0 2px #b08a45}
#vx .vx-ic.d img{width:78%;height:78%;object-fit:contain}
#vx .vx-ic.r img{filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
#vx .vx-ic.s{border-radius:50%;overflow:hidden;box-shadow:0 0 0 2px rgba(255,255,255,.7)}
#vx .vx-ic.s img{width:100%;height:100%;object-fit:cover}
#vx .vx-ic.i,#vx .vx-ic.f{width:34px;height:46px}
#vx .vx-ic.i img,#vx .vx-ic.f img{border-radius:4px;box-shadow:0 2px 4px rgba(0,0,0,.6)}
#vx .vx-hold{position:absolute;left:0;right:0;bottom:0;z-index:75;padding:10px 14px calc(env(safe-area-inset-bottom) + 12px);background:linear-gradient(transparent,#0b1a12 30%)}
#vx .vx-hold[hidden]{display:none}
#vx .vx-hold button{display:block;width:100%;min-height:74px;border-radius:16px;border:3px solid #8a6326;background:linear-gradient(#e8c477,#b78a3c);color:#2a1606;font:900 24px Cinzel,serif;letter-spacing:.14em;
  user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:none}
#vx .vx-hold button.down{background:linear-gradient(#b78a3c,#8a6326);color:#f2d48a;transform:scale(.98)}
#vx #vxCh .vx-scroll{padding-bottom:110px}
#vx .vx-tip{position:fixed;z-index:99;transform:translate(-50%,-100%);background:#2a1606;color:#f2d48a;border:1px solid #8a6326;border-radius:8px;padding:4px 10px;font:600 15px "Crimson Text",serif;pointer-events:none;opacity:0;transition:opacity .2s;white-space:nowrap}
#vx .vx-tip.on{opacity:1}
#vxPanel{width:min(100%,420px);margin:6px auto 2px;border:1px solid #2f5a40;border-radius:14px;padding:10px 12px;background:rgba(8,24,16,.55);display:flex;gap:12px;align-items:center}
#vxPanel[hidden]{display:none}
#vxPanel .vx-pbtns{flex:1;display:flex;flex-direction:column;gap:6px}
#vxPanel .btn{margin:0;min-height:40px;font-size:14px}`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* ---------- the screens ---------- */
const root = document.createElement('div'); root.id = 'vx';
root.innerHTML = `
<section class="vx-scr" id="vxJoin">
  <div class="vx-top"><div class="vx-kick">The Chamber of Brasshaven</div><div class="vx-t">You are in</div><p class="vx-sub" id="vxJoinSub">Your Warehouse is given when the Herald starts the game.</p></div>
  <div class="vx-scroll">
    <div class="vx-panel" style="text-align:center"><div style="font:900 44px Cinzel,serif" id="vxJoinN">–</div><div class="vx-kick">Initiates in the Chamber</div></div>
    <div class="vx-panel" id="vxHPanel" hidden>
      <div class="vx-kick">You are the Herald</div>
      <p class="vx-hint" id="vxHHint">Read the Legend and the Welcome aloud, then start the Challenge.</p>
      <button class="vx-btn" id="vxHOpen">Start the Challenge</button>
      <button class="vx-btn ghost" id="vxHRead" style="margin-top:10px">Read the Welcome again</button>
    </div>
    <button class="vx-btn ghost" id="vxHScan" hidden>Scan the Herald’s code</button>
    <p class="vx-hint" style="text-align:center" id="vxJoinHint">Wait in the Chamber. Your Device will fly you over the Port and show you your number.</p>
  </div>
</section>
<section class="vx-scr" id="vxCh">
  <div class="vx-top"><div class="vx-kick" id="vxChKick">In the Chamber</div><div class="vx-t">Your In-Hand card</div></div>
  <div class="vx-scroll">
    <div class="vx-panel">
      <div class="vx-inhand"><div id="vxIh"></div>
        <div class="vx-tgl" id="vxTgl">
          <div class="vx-kick" style="margin-bottom:2px">Choose what to show</div>
          <button class="vx-tg" data-p="s">Its Source</button>
          <button class="vx-tg" data-p="r">Its Resource</button>
          <button class="vx-tg" data-p="d">Its Development</button>
        </div></div>
      <p class="vx-hint" style="text-align:center" id="vxIhHint">Then hold SHOW. The card shows only while you hold it.</p>
    </div>
    <div class="vx-row"><button class="vx-btn ghost" id="vxNotes1">Note Pad</button></div>
    <div class="vx-row" style="margin-top:10px"><button class="vx-btn ghost" id="vxSwapScan">Scan a swap code</button></div>
    <div class="vx-row" style="margin-top:10px"><button class="vx-btn ghost" id="vxSwapOffer" hidden>Insurance: offer a swap</button></div>
    <button class="vx-btn ghost" id="vxChBack" style="margin-top:16px">Back to the watch</button>
  </div>
</section>
<section class="vx-scr" id="vxScan">
  <div class="vx-top"><div class="vx-kick" id="vxScanKick">Your Call</div><div class="vx-t" id="vxScanT">Go to the Port</div><p class="vx-sub" id="vxScanSub">Alone in the Port, scan the pass at your own Warehouse. The Port opens only for your Device, your Call and your Warehouse.</p></div>
  <div class="vx-scroll">
    <div class="vx-row"><div id="vxScanTime" style="text-align:center;font:900 30px Cinzel,serif"></div></div>
    <button class="vx-btn" id="vxCam">Scan the pass</button>
    <div class="vx-cam" id="vxCamBox" hidden><video id="vxCamV" playsinline muted></video><div class="vx-frame"></div>
      <button class="vx-btn ghost" id="vxCamStop" style="position:absolute;left:12px;right:12px;bottom:8px;width:auto;min-height:40px;background:rgba(18,10,5,.75)">Stop the camera</button></div>
    <p class="vx-warn" id="vxScanBad" hidden></p>
    <div class="vx-panel" id="vxTypeBox" hidden style="text-align:center"><div class="vx-kick">No camera? Type the code under the QR code</div>
      <div class="vx-row" style="margin-top:8px"><input id="vxTypeIn" autocomplete="off" autocapitalize="characters" style="min-height:48px;border-radius:10px;border:1px solid #6b4517;background:#f3e6c8;color:#2a1606;font:700 22px ui-monospace,Menlo,monospace;text-align:center;letter-spacing:.15em">
      <button class="vx-btn" id="vxTypeOk" style="flex:0 0 90px">OK</button></div></div>
    <div class="vx-panel" id="vxScanKeys" style="text-align:center"><div class="vx-kick">No camera? Tap your Warehouse</div><div class="vx-tgts" id="vxScanRow"></div></div>
    <button class="vx-btn ghost" id="vxScanBack">Back</button>
  </div>
</section>
<section class="vx-scr" id="vxPort">
  <div class="vx-bar"><div class="ph" id="vxPh">Ship Through</div><button class="vx-btn ghost" id="vxAsk2" hidden style="width:auto;min-height:36px;padding:4px 10px;font-size:13px">Assistant</button><button class="vx-btn ghost" id="vxNotes2" style="width:auto;min-height:36px;padding:4px 10px;font-size:13px">Notes</button><div class="tm" id="vxTime">2:00</div></div>
  <div class="vx-prog"><i id="vxProg" style="width:100%"></i></div>
  <div id="vxLand" style="display:flex;flex-direction:column;flex:1;min-height:0">
    <div class="vx-nav" id="vxNav"></div>
    <div class="vx-scroll" id="vxLsList"></div>
    <div class="vx-foot"><div class="vx-ihrow" id="vxIhRow"></div><button class="vx-btn" id="vxOpenWh">Open my Warehouse</button></div>
  </div>
  <div id="vxWh" style="display:none;flex-direction:column;flex:1;min-height:0">
    <div class="vx-scroll">
      <div class="vx-ind" id="vxInd"></div>
      <button class="vx-btn ghost" id="vxNoteAll" style="margin:10px 0 0">Note my whole Warehouse</button>
      <div class="vx-wh me"><h3>Inside your Warehouse</h3><div class="vx-cards" id="vxWhCards" style="flex-wrap:wrap"></div><p class="vx-hint" id="vxWhHint"></p></div>
      <div class="vx-wh" id="vxPlBox"><h3>Production Line</h3><div class="vx-pline" id="vxPlCards"></div><p class="vx-hint" id="vxPlHint"></p></div>
      <p class="vx-hint">Tap a card to dispatch it, lay it or note it. Anything you keep stays in your Warehouse.</p>
      <button class="vx-btn red" id="vxLeaveWh" style="margin-top:8px">Leave the Warehouse</button>
      <p class="vx-hint" style="text-align:center" id="vxLeaveHint">Finished early? Draw your In-Hand card now. The next Industrialist still waits for the clock.</p>
    </div>
  </div>
</section>
<section class="vx-scr" id="vxNotes" style="z-index:80;background:var(--leather,#0b1a12)">
  <div class="vx-top"><div class="vx-kick">Private</div><div class="vx-t">Note Pad</div></div>
  <div class="vx-notes" id="vxNoteList"></div>
  <div class="vx-codes" id="vxCodes"></div>
  <div class="vx-row vx-pad" style="padding-top:6px;padding-bottom:6px"><input id="vxNoteIn" placeholder="W4 3S · A-Go-c · W6=Bank?" autocomplete="off"><button class="vx-btn" id="vxAddNote" style="flex:0 0 80px">Add</button></div>
  <div class="vx-pad" style="padding-bottom:calc(env(safe-area-inset-bottom) + 10px)"><button class="vx-btn ghost" id="vxNotesClose">Close</button></div>
</section>
<div class="vx-sheet" id="vxSheet"><div class="in" id="vxSheetIn"></div></div>
<div class="vx-full" id="vxSpin">
  <div class="vx-kick" id="vxSpinK">The Port is closed · your In-Hand card</div>
  <div class="vx-spin"><div class="vx-flip" id="vxFlip"><div class="ff"></div><div class="fb"></div></div></div>
  <p class="vx-sub" style="text-align:center;margin:0" id="vxSpinSub">Carry it to the Chamber. It stays hidden there until you choose to show it.</p>
  <p id="vxSpinT" style="text-align:center;margin:0;font:700 15px Cinzel,serif;color:#f2d48a"></p>
  <button class="vx-btn" id="vxLeave" style="max-width:340px">Leave the Port</button>
</div>
<div class="vx-full" id="vxShowBox" style="pointer-events:none"><div class="vx-kick" id="vxShowTxt"></div><div id="vxShowCard"></div></div>
<div class="vx-hold" id="vxHold" hidden><button id="vxShow">Hold to SHOW</button></div>
<div class="vx-full" id="vxSpyBox"><div class="vx-kick">Espionage</div><div class="vx-t" id="vxSpyT"></div><div class="vx-cards" id="vxSpyCards" style="flex-wrap:wrap;justify-content:center;max-width:94vw"></div><p class="vx-sub" id="vxSpyTime"></p><button class="vx-btn ghost" id="vxSpyDone" style="max-width:340px">Done</button></div>
<div class="vx-full" id="vxSwapBox"></div>
<div class="vx-full" id="vxPactBox"></div>
<div class="vx-full" id="vxGot">
  <div class="vx-kick">The swap is made · your new In-Hand card</div>
  <div class="vx-spin"><div class="vx-flip" id="vxGotFlip"><div class="ff"></div><div class="fb"></div></div></div>
  <p class="vx-sub" style="text-align:center;margin:0">Now it is hidden like any In-Hand card: hold SHOW to show it.</p>
  <button class="vx-btn" id="vxGotDone" style="max-width:340px">Done</button>
</div>
<div class="vx-full" id="vxAdvice" style="justify-content:flex-start;padding-top:calc(env(safe-area-inset-top) + 18px)">
  <div class="vx-kick">For your eyes only</div><div class="vx-t" style="text-align:center">The Assistant</div>
  <div id="vxAdvList" style="width:100%;max-width:440px"></div>
  <div class="vx-row" style="width:100%;max-width:440px"><button class="vx-btn ghost" id="vxAdvAgain">Ask again</button><button class="vx-btn" id="vxAdvClose">Close</button></div>
</div>
<div class="vx-full" id="vxAssist">
  <div class="vx-kick">One choice, once</div><div class="vx-t" style="text-align:center">The Assistant</div>
  <p class="vx-sub" style="text-align:center;max-width:340px">For new or less practised Industrialists. The Port knows every card, so whenever you ask, the Assistant tells you what you still need, where to look for it, what you must not miss and what the year asks of you. It never tells you who holds what.</p>
  <p class="vx-hint" style="text-align:center;max-width:340px">Choose now: you cannot change your mind later. The Port clock shows the Warehouse numbers that request assistance.</p>
  <button class="vx-btn" id="vxAsOn" style="max-width:340px">Activate Assistant</button>
  <button class="vx-btn ghost" id="vxAsOff" style="max-width:340px">No Assistance</button>
</div>
<div class="vx-tip" id="vxTip"></div>
<div class="vx-busy" id="vxBusy">The Port clock…</div>
<div class="vx-toast" id="vxToast"></div>`;
document.body.appendChild(root);

/* the panel on the watch screen */
const panel = document.createElement('div'); panel.id = 'vxPanel'; panel.hidden = true;
panel.innerHTML = `<div id="vxMini"></div><div class="vx-pbtns"><button class="btn" id="vxOpenHand">Your In-Hand card</button><button class="btn ghost" id="vxOpenNotes">Note Pad</button>
  <button class="btn" id="vxAsk" hidden>Assistant</button>
  <button class="btn" id="vxPactOffer" hidden>Offer an Iron Pact</button><button class="btn ghost" id="vxPactScan" hidden>Scan a pact code</button></div>`;
(() => { const f = $('wFacts'); if (f && f.parentNode) f.parentNode.insertBefore(panel, f.nextSibling); })();

/* ---------- a card ---------- */
function cardEl(c, o){
  o = o || {}; const w = o.w || 96, up = o.up !== false;
  const el = document.createElement('div'); el.className = 'vx-card'; el.style.setProperty('--w', w + 'px'); if (c) el.dataset.id = c.id;
  if (!c) { el.innerHTML = `<div class="mask">–</div>`; return el; }
  const S = SRC[c.s], srcBox = `<div class="src" style="background:${S.col}"><i style="background-image:url(${IMG}src_${c.s}.webp)"></i>${S.name}</div>`;
  const back = `<div class="b" style="background-image:url(${IMG}l_${c.s}.jpg)"></div>`;
  if (o.show) {   // the Chamber: only the parts chosen
    const sh = o.show;
    if (sh.r || sh.d) {
      if (c.k === 'str') el.innerHTML = sh.r ? `<div class="sf" style="background-image:url(${IMG}f_${c.t}.jpg)"></div>${sh.s ? srcBox : ''}` : `<div class="mask">?</div>`;
      else el.innerHTML = `<div class="f"><div class="nm">${sh.r ? cap(c.r) : '?'}</div>${sh.r ? `<div class="art" style="background-image:url(${IMG}res_${c.r}.webp)"></div>` : `<div class="art" style="display:flex;align-items:center;justify-content:center;font:900 ${w * .35}px Cinzel,serif;color:#b8925a">?</div>`}${sh.d ? `<div class="dv"><img alt="" src="${IMG}dev_${c.d}.png"></div>` : ''}${sh.s ? srcBox : ''}</div>`;
    } else if (sh.s) el.innerHTML = back;
    else el.innerHTML = `<div class="mask">?<small style="font:700 ${Math.max(9, w * .09)}px Cinzel,serif;letter-spacing:.12em">HIDDEN</small></div>`;
  } else if (!up || !c.k) el.innerHTML = back;
  else if (c.k === 'str') el.innerHTML = `<div class="sf" style="background-image:url(${IMG}f_${c.t}.jpg)"></div>${srcBox}`;
  else el.innerHTML = `<div class="f"><div class="nm">${cap(c.r)}</div><div class="art" style="background-image:url(${IMG}res_${c.r}.webp)"></div><div class="dv"><img alt="" src="${IMG}dev_${c.d}.png"></div>${srcBox}</div>`;
  if (o.tag) el.insertAdjacentHTML('beforeend', `<div class="tag">${o.tag}</div>`);
  return el;
}

/* ---------- state ---------- */
let VW = null, on = false, scr = '', busy = null, showP = { s: false, r: false, d: false };
const seat = () => { const h = J.held(); return h ? h.seat : 0; };
const ST = () => J.state();
const virtual = () => { const s = ST(); return !!s && s.play === 'virtual'; };
const callKey = () => { const s = ST(); return s ? s.year + '-' + s.idx : ''; };
const store = J.store, gk = k => J.gkey(k);
const notes = () => store.get(gk('ie-vnotes')) || [];
function setNotes(a){ store.set(gk('ie-vnotes'), a); backupNotes(); }
/* the Note Pad is kept on the Port clock too (never shown there), so it comes back if this Device dies */
let notesT = 0;
function backupNotes(){ clearTimeout(notesT); notesT = setTimeout(() => { const s = seat(); if (!s) return; let a = notes().slice();
  while (a.length && JSON.stringify(a).length > 2800) a.shift();
  J.send({ t: 'vnotes', seat: s, dev: J.dev, notes: a }); }, 3000); }
const step = () => { const s = store.get(gk('ie-vcall')); return s && s.key === callKey() ? s.step : ''; };
const setStep = st => store.set(gk('ie-vcall'), { key: callKey(), step: st });
try { const v = store.get(gk('ie-vview')); if (v) VW = V.unpack(v); } catch (e) {}

function show(id){ scr = id; $('vxHold').hidden = !(id === 'vxCh' && VW && VW.hand); showUp && typeof showUp === 'function' && showUp(); root.querySelectorAll('.vx-scr').forEach(s => { if (s.id !== 'vxNotes') s.classList.toggle('on', s.id === id); }); root.classList.add('on'); on = true; }
function hideAll(){ stopCam(); closeSheet(); $('vxHold').hidden = true; ['vxGot', 'vxSpin', 'vxShowBox', 'vxSpyBox', 'vxSwapBox', 'vxPactBox', 'vxAssist', 'vxAdvice'].forEach(i => $(i).classList.remove('on')); $('vxNotes').classList.remove('on'); root.classList.remove('on'); on = false; scr = ''; }
let tT; function toast(t){ $('vxToast').textContent = t; $('vxToast').classList.add('on'); clearTimeout(tT); tT = setTimeout(() => $('vxToast').classList.remove('on'), 2800); }
function sheet(html){ $('vxSheetIn').innerHTML = html; $('vxSheet').classList.add('on'); }
function closeSheet(){ $('vxSheet').classList.remove('on'); }
$('vxSheet').addEventListener('click', e => { if (e.target === $('vxSheet')) closeSheet(); });
function note(t){ const a = notes(); a.push({ y: Math.min(10, (ST() || {}).year || 1), t }); setNotes(a); toast('Noted: ' + t); renderNotes(); }

/* ---------- talking to the Port clock ---------- */
let nonceN = 0;
function ask(){ if (!seat() || !J.link()) return; J.send({ t: 'vq', seat: seat(), dev: J.dev, nonce: 'q' + (++nonceN) }); }
let askT = null; const askSoon = () => { clearTimeout(askT); askT = setTimeout(ask, 300); };
function act(op, a, cb){
  if (!seat()) return;
  if (busy) { toast('One moment: the Port clock is answering.'); return; }
  if (!J.link()) { toast('Not linked to the Port clock. Wait a moment.'); return; }
  const nonce = 'a' + Date.now().toString(36) + (++nonceN);
  busy = { nonce, cb, at: Date.now(), op, a };
  $('vxBusy').classList.add('on');
  J.send({ t: 'va', seat: seat(), dev: J.dev, nonce, op, a: a || {} });
  busy.timer = setTimeout(() => {   // no answer: send the same action again (the clock answers a repeat without doing it twice)
    if (!busy || busy.nonce !== nonce) return;
    J.send({ t: 'va', seat: seat(), dev: J.dev, nonce, op, a: a || {} });
    busy.timer = setTimeout(() => { if (busy && busy.nonce === nonce) { busy = null; $('vxBusy').classList.remove('on'); toast('No answer from the Port clock. Try again.'); } }, 7000);
  }, 6000);
}
const WHY = {
  notyourcall: 'It is not your Call.', locked: 'The Port is locked: your time to act is over.', landclosed: 'The Landside has closed for this Call.',
  nocard: 'That card is no longer there.', fire: 'FIRE! never moves.', parity: 'The conveyors will not carry that.', nohand: 'You hold no card to play.',
  lockedcard: 'That card can never be traded on.', notwh: 'Open your Warehouse first.', yearten: 'In Year Ten nothing can be shipped.',
  twomax: 'Only two cards may be dispatched from your Warehouse in a Call.', fmstays: 'Force Majeure inside a Warehouse never moves.',
  notyet: 'Production begins in Year Five.', laidenough: 'You have laid all you may this year.', illegal: 'Force Majeure can never enter your Production Line.',
  target: 'Choose another Warehouse.', onceayear: 'Insurance may swap only once a year.', nocode: 'That swap code is not open. Ask for a new one.',
  self: 'That is your own swap code.', taken: 'Someone else is already answering that swap.', notfm: 'Insurance may take only a Force Majeure. No swap.',
  own: 'Insurance cannot take back a card it gave.', inport: 'Swap in the Chamber, not during your Call.', notins: 'Only Insurance may offer a swap.',
  nooffer: 'There is nothing open to accept.', pacted: 'You have already made your Iron Pact: one handshake each.', notwonder: 'Only the Industrial Wonder records this.',
  notdet: 'Only the Detective Agency names the Industries.', notnow: 'Not now.', gone: 'The swap could not be made.', over: 'The Decade is over.', seat: 'This Device holds no Warehouse.', op: 'The Port clock did not understand.'
};
const why = w => { const m = /^laymore:(\d+)$/.exec(w || ''); return m ? 'Lay ' + m[1] + ' more card' + (+m[1] === 1 ? '' : 's') + ' in your Production Line first.' : WHY[w] || 'Not allowed.'; };

function onView(m){
  if (m.seat !== seat() || m.dev !== J.dev) return;
  if (m.none) { VW = null; return; }
  const prev = VW;
  try { VW = V.unpack(m.v); } catch (e) { return; }
  store.set(gk('ie-vview'), m.v);
  if (busy && m.nonce === busy.nonce) {
    const b = busy; busy = null; clearTimeout(b.timer); $('vxBusy').classList.remove('on');
    if (m.r && !m.r.ok) { soundRefuse(); toast(why(m.r.why)); }
    if (b.cb) try { b.cb(m.r || {}, prev); } catch (e) { console.error(e); }
  }
  if (m.r && m.r.done) {
    if (m.r.kind === 'pact' || (!m.r.kind && prev && prev.pact)) { renderPact.done = true; toast('Your Iron Pact is made. It binds you both.'); }
    else { renderSwap.done = true; setTimeout(swapGot, 50); }
  }
  renderAll(prev);
}

/* ---------- the watch panel and the Chamber ---------- */
function renderPanel(){
  const vis = virtual() && !!seat();
  panel.hidden = !vis; if (!vis) return;
  const mini = $('vxMini'); mini.innerHTML = '';
  mini.appendChild(cardEl(VW && VW.hand, { w: 54, show: { s: false, r: false, d: false } }));
  if (!(VW && VW.hand)) mini.firstChild.innerHTML = '<div class="mask" style="font-size:12px;letter-spacing:.1em">NONE</div>';
  const over = !!(VW && VW.over), assisted = store.get(gk('ie-vassist')) === 'on';
  $('vxAsk').hidden = !assisted; $('vxAsk2').hidden = !assisted;
  $('vxPactOffer').hidden = $('vxPactScan').hidden = !over || !!VW.pacted;
  $('vxOpenHand').hidden = over;
  if (over && VW.pacted) { $('vxMini').innerHTML = '<div class="vx-kick" style="max-width:90px;text-align:center">Iron Pact made</div>'; }
}
function renderChamber(){
  const c = VW && VW.hand, box = $('vxIh'); box.innerHTML = '';
  const s = ST();
  $('vxChKick').textContent = 'In the Chamber' + (s ? ' · Year ' + WORDS[Math.min(10, s.year)] : '');
  if (!c) {
    box.appendChild(cardEl(null, { w: 120 })); $('vxTgl').style.display = 'none'; $('vxHold').hidden = true;
    $('vxIhHint').textContent = s && s.year === 1 && !(VW && VW.ph === 'done') ? 'Initiates arrive empty-handed. Your first card is drawn as you leave the Port.' : 'You hold no In-Hand card.';
  } else {
    $('vxTgl').style.display = ''; $('vxHold').hidden = scr !== 'vxCh';
    const strc = c.k === 'str';
    root.querySelector('.vx-tg[data-p="r"]').textContent = strc ? 'The card' : 'Its Resource';
    root.querySelector('.vx-tg[data-p="d"]').hidden = strc; if (strc) showP.d = false;
    root.querySelectorAll('.vx-tg').forEach(b => b.classList.toggle('on', !!showP[b.dataset.p]));
    box.appendChild(cardEl(c, { w: 120, show: {} }));   // always hidden here: it shows only while SHOW is held
    $('vxIhHint').textContent = (c.locked ? 'Taken in your swap: it cannot be swapped again. ' : '') + 'Choose what to show, then hold SHOW. The card shows only while you hold it, and always truly.';
  }
  $('vxSwapOffer').hidden = !(VW && VW.ins);
  $('vxSwapOffer').disabled = !!(VW && VW.insUsed);
  $('vxSwapOffer').textContent = VW && VW.insUsed ? 'Insurance: swapped this year' : 'Insurance: offer a swap';
}
root.querySelectorAll('.vx-tg').forEach(b => b.addEventListener('click', () => { const p = b.dataset.p; showP[p] = !showP[p]; renderChamber(); }));
/* SHOW: the chosen parts appear only while the button is held down; let go and the card hides again (designer, 15 Dec) */
function showDown(e){
  e.preventDefault();
  const p = showP, c = VW && VW.hand; if (!c) return;
  if (!p.s && !p.r && !p.d) { toast('Choose what to show first'); return; }
  try { $('vxShow').setPointerCapture(e.pointerId); } catch (x) {}
  $('vxShowCard').innerHTML = ''; $('vxShowCard').appendChild(cardEl(c, { w: Math.min(innerWidth * .72, 320, innerHeight * .5), show: p }));
  $('vxShowTxt').textContent = [p.s && 'Its Source', p.r && (c.k === 'str' ? 'The card' : 'Its Resource'), p.d && 'Its Development'].filter(Boolean).join(' · ');
  $('vxShowBox').classList.add('on'); $('vxShow').classList.add('down'); $('vxShow').textContent = 'Showing…';
}
function showUp(){ $('vxShowBox').classList.remove('on'); $('vxShowCard').innerHTML = ''; $('vxShow').classList.remove('down'); $('vxShow').textContent = 'Hold to SHOW'; }
$('vxShow').addEventListener('pointerdown', showDown);
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => $('vxShow').addEventListener(t, showUp));
$('vxShow').addEventListener('contextmenu', e => e.preventDefault());
document.addEventListener('visibilitychange', showUp);
$('vxOpenHand').addEventListener('click', () => { J.wake(); renderChamber(); show('vxCh'); ask(); });
$('vxOpenNotes').addEventListener('click', () => { J.wake(); openNotes(); });
$('vxChBack').addEventListener('click', () => { hideAll(); });

/* ---------- sound ---------- */
/* a card goes onto the conveyor: the machine clank (shared/sfx/ship-clank.mp3) */
function doorSwing(){ try { window.IESfx && IESfx.play(J.ac(), 'door-swing', 0, 1); } catch (e) {} }   // the Warehouse door swings open (Door Swing B, designer 20 Dec)
function clankShip(){ try { window.IESfx && (IESfx.play(J.ac(), 'card-move', 0, 1) || IESfx.play(J.ac(), 'ship-clank', 0, .8)); } catch (e) {} }   // a card moves: Slide and click (designer, 20 Dec)
function soundRefuse(){ const a = J.ac(); if (!a) return; const t = a.currentTime + 0.02;
  [0, 0.22].forEach(d => { const o = a.createOscillator(), g = a.createGain(); o.type = 'square'; o.frequency.value = 110; g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(0.08, t + d + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.18); o.connect(g); g.connect(a.destination); o.start(t + d); o.stop(t + d + 0.2); }); }

/* ---------- the camera: an Order Pass (#t=…) at the Warehouse, or a swap code (IE-SWAP:…) ---------- */
let cam = null, camT = 0, camMode = '', lastBad = 0;
function typedCode(){ const v = ($('vxTypeIn').value || '').trim().toUpperCase(); if (!v) return; $('vxTypeIn').value = '';
  scanned(camMode === 'swap' ? 'IE-SWAP:' + v : 'IE-PACT:' + v); }
$('vxTypeOk').addEventListener('click', typedCode);
$('vxTypeIn').addEventListener('keydown', e => { if (e.key === 'Enter') typedCode(); });
async function startCam(){
  J.ac(); $('vxScanBad').hidden = true;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { bad('This browser cannot use the camera here.' + (camMode === 'pass' ? ' Tap your Warehouse below instead.' : '')); return; }
  try { cam = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); }
  catch (e) { bad('The camera was not allowed. On an iPhone: Settings › Safari › Camera › Allow.' + (camMode === 'pass' ? ' Or tap your Warehouse below.' : '')); return; }
  const v = $('vxCamV'); v.setAttribute('playsinline', ''); v.muted = true; v.srcObject = cam; await v.play().catch(() => {});
  $('vxCamBox').hidden = false; $('vxCam').hidden = true;
  const det = ('BarcodeDetector' in window) ? new BarcodeDetector({ formats: ['qr_code'] }) : null;
  const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
  const look = async () => { if (!cam) return; let text = null;
    try {
      if (det) { const r = await det.detect(v); if (r.length) text = r[0].rawValue; }
      else if (window.jsQR && v.videoWidth) { const w = 480, h = Math.round(w * v.videoHeight / v.videoWidth); cv.width = w; cv.height = h; cx.drawImage(v, 0, 0, w, h);
        const r = jsQR(cx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'attemptBoth' }); if (r) text = r.data; }
    } catch (e) {}
    if (text) scanned(text);
    if (cam) camT = setTimeout(look, 180); };
  look();
}
function stopCam(){ clearTimeout(camT); if (cam) cam.getTracks().forEach(t => t.stop()); cam = null; $('vxCamBox').hidden = true; $('vxCam').hidden = false; }
function bad(msg){ soundRefuse(); try { navigator.vibrate && navigator.vibrate([200, 80, 200]); } catch (e) {} $('vxScanBad').textContent = msg; $('vxScanBad').hidden = false; }
function scanned(text){
  if (camMode === 'herald') {
    const m = /IE-HERALD:([A-Za-z0-9]+)/.exec(text);
    if (m) { stopCam(); sendOnce('vherald', { code: m[1] }); joinScreen(); return; }
    if (Date.now() - lastBad > 2500) { lastBad = Date.now(); bad('That is not the Herald’s code.'); } return;
  }
  if (camMode === 'pact') {
    const m = /IE-PACT:([A-Za-z0-9]+)/.exec(text);
    if (m) { stopCam(); act('pactJoin', { code: m[1] }, r => { if (r.ok) renderPact(); else hideAll(); }); return; }
    if (Date.now() - lastBad > 2500) { lastBad = Date.now(); bad('That is not a pact code.'); } return;
  }
  if (camMode === 'swap') {
    const m = /IE-SWAP:([A-Za-z0-9]+)/.exec(text);
    if (m) { stopCam(); joinSwap(m[1]); return; }
    if (Date.now() - lastBad > 2500) { lastBad = Date.now(); bad('That is not a swap code.'); } return;
  }
  const m = /[#&?]t=([A-Za-z0-9]+)/.exec(text), n = m ? J.passOf(m[1]) : 0;
  if (n && n === seat()) { stopCam(); gate(); return; }
  if (Date.now() - lastBad < 2500) return; lastBad = Date.now();
  bad(!n ? 'That code is not a Warehouse pass.' : 'That is Warehouse ' + n + '’s pass, not yours. The Port stays shut.');
}
$('vxCam').addEventListener('click', startCam);
$('vxCamStop').addEventListener('click', stopCam);
$('vxScanBack').addEventListener('click', () => { stopCam(); if (camMode === 'swap') { renderChamber(); show('vxCh'); } else if (camMode === 'herald') joinScreen(); else hideAll(); });
$('vxScanRow').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; J.ac();
  if (+b.dataset.w !== seat()) { bad('That is not your Warehouse. The Port stays shut.'); return; } gate(); });

/* ---------- your Call: go to the Port, scan the pass, the Iron Gate ---------- */
function myCall(){
  if (!virtual()) return;
  const st0 = step();
  if (st0 === 'port' || st0 === 'reveal') { openPort(); return; }
  camMode = 'pass'; $('vxScanBad').hidden = true; $('vxTypeBox').hidden = true;
  $('vxScanKick').textContent = 'Your Call · Year ' + WORDS[Math.min(10, (ST() || {}).year || 1)];
  $('vxScanT').textContent = 'Go to the Port'; $('vxCam').textContent = 'Scan the pass';
  $('vxScanSub').textContent = 'Alone in the Port, scan the pass at your own Warehouse. The Port opens only for your Device, your Call and your Warehouse.';
  $('vxScanKeys').hidden = false;
  $('vxScanRow').innerHTML = Array.from({ length: (ST() || {}).players || 10 }, (_, i) => `<button data-w="${i + 1}">${i + 1}</button>`).join('');
  setStep('scan'); show('vxScan');
  try { navigator.vibrate && navigator.vibrate([400, 200, 400]); } catch (e) {}
}
function gate(){
  stopCam(); setStep('port');
  const go = () => { act('enter', {}, () => openPort()); };
  if (window.IronGate) IronGate.play({ ctx: J.ac(), sub: 'Warehouse ' + seat() + ' · your Call', warehouse: true, onDone: go }); else go();
}
let portTimer = 0, revealShown = '';
function openPort(){
  show('vxPort'); renderPort(); clearInterval(portTimer); portTimer = setInterval(tickPort, 250); tickPort();
  if (!VW || VW.ph === 'wait') ask();
}
function tickPort(){
  if (scr !== 'vxPort' && !$('vxSpin').classList.contains('on')) { clearInterval(portTimer); return; }
  const k = J.me(), s = ST(); if (!s) return;
  const total = s.callSec || 120, left = Math.max(0, k.inPort ? k.left : 0);
  const sec = Math.ceil(left); $('vxTime').textContent = Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
  $('vxTime').classList.toggle('late', left <= 30); $('vxProg').style.width = (left / total * 100) + '%';
  if ($('vxSpin').classList.contains('on')) {
    $('vxSpinT').textContent = !k.inPort ? 'Your Call is over. Return to the Chamber.' : (VW && VW.early ? 'You left early. ' + sec + ' s left in your Call.' : 'Your Call ends in ' + sec + ' s. Leave the Port.');
  }
  if (k.inPort && left <= 15.5 && VW && VW.ph !== 'locked' && VW.ph !== 'done' && !busy && Date.now() - (tickPort.asked || 0) > 1500) { tickPort.asked = Date.now(); ask(); }
}

function renderPort(){
  if (!VW) return;
  const ph = VW.ph;
  if (ph === 'locked' || ph === 'done') { showReveal(); return; }
  if ($('vxSpin').classList.contains('on')) { $('vxSpin').classList.remove('on'); revealShown = ''; setStep('port'); toast('The Herald has restarted your Call: every card is back where it was when your Call began.'); }
  const wh = ph === 'wh';
  $('vxLand').style.display = wh ? 'none' : 'flex'; $('vxWh').style.display = wh ? 'flex' : 'none';
  $('vxPh').textContent = wh ? (VW.year >= 10 ? 'Year Ten · your Warehouse' : 'Dispatch · your Warehouse') : 'Ship Through · the Landsides';
  if (wh) renderWh(); else renderLand();
}
const yearOne = () => false;   // the Cardinal Rule is read in the Welcome (P7): Odd and Even show from Year One
function targets(cb, label, ok){
  const me = seat(), n = VW.n;
  const fine = t => t !== me && (yearOne() || odd(t) !== odd(me)) && (!ok || ok(t));
  sheet(`<div class="vx-kick">${label}</div><p class="vx-hint">${yearOne() ? 'Never to your own Warehouse.' : (odd(me) ? 'Odd ships only to Even' : 'Even ships only to Odd') + '; never to your own Warehouse.'}</p>
    <div class="vx-tgts">${Array.from({ length: n }, (_, i) => i + 1).map(w => `<button data-w="${w}" ${fine(w) ? '' : 'disabled'}>${w}</button>`).join('')}</div>
    <button class="vx-btn ghost" id="vxShX">Cancel</button>`);
  $('vxSheetIn').querySelectorAll('.vx-tgts button').forEach(b => b.onclick = () => { closeSheet(); cb(+b.dataset.w); });
  $('vxShX').onclick = closeSheet;
}
function renderLand(){
  const me = seat(), n = VW.n, nav = $('vxNav'), list = $('vxLsList'); nav.innerHTML = ''; list.innerHTML = '';
  const order = [me].concat(Array.from({ length: n }, (_, i) => i + 1).filter(w => w !== me));
  const sent = VW.sent || [];
  order.forEach(w => {
    const b = document.createElement('button'); b.textContent = w === me ? 'Mine · ' + w : 'W' + w; if (w === me) b.className = 'me';
    b.onclick = () => $('vxLs' + w).scrollIntoView({ behavior: 'smooth', block: 'start' }); nav.appendChild(b);
    const no = !yearOne() && w !== me && odd(w) === odd(me);
    const box = document.createElement('div'); box.className = 'vx-wh' + (w === me ? ' me' : '') + (no ? ' no' : ''); box.id = 'vxLs' + w;
    box.innerHTML = `<h3>${w === me ? 'Your Landside' : 'Warehouse ' + w + ' · Landside'}${yearOne() ? '' : ` <span class="vx-par ${odd(w) ? 'odd' : 'even'}">${odd(w) ? 'Odd' : 'Even'}</span>`}${no ? '<span class="vx-hint" style="margin:0 0 0 auto;font-size:12px">you cannot ship here</span>' : ''}</h3><div class="vx-cards"></div>`;
    const row = box.querySelector('.vx-cards'), pile = (VW.land && VW.land[w]) || [];
    if (!pile.length) row.innerHTML = '<div class="vx-none">Nothing placed here this year.</div>';
    pile.forEach(c => { const up = w === me; const el = cardEl(c, { up, w: up ? 96 : 66, tag: sent.includes(c.id) ? 'from you' : '' }); el.onclick = () => landCard(c, w); row.appendChild(el); });
    list.appendChild(box);
  });
  const row = $('vxIhRow'); row.innerHTML = '';
  const ih = VW.hand;
  if (VW.ihUsed || !ih) row.innerHTML = `<div class="vx-hint">${VW.year === 1 && !ih ? 'Initiates arrive empty-handed: no In-Hand card this year.' : 'Your In-Hand card has been placed.'}</div>`;
  else { const el = cardEl(ih, { w: 58 }); el.onclick = inHandSheet; row.appendChild(el);
    row.insertAdjacentHTML('beforeend', `<div><div class="vx-kick">In hand</div><div style="font:700 15px Cinzel,serif">${title(ih)}</div><div class="vx-hint" style="margin:0">Tap the card to play or place it.</div></div>`); }
}
function landCard(c, w){
  if (!VW || VW.ph !== 'land') return;
  const me = seat();
  if (w !== me) {
    sheet(`<div class="vx-kick">Warehouse ${w} · Landside</div><p>A face-down card from the <b>${SRC[c.s].name}</b>.</p>
      <button class="vx-btn ghost" id="vxNt">Note it (W${w} ${SRC[c.s].code})</button><button class="vx-btn ghost" id="vxShX">Close</button>`);
    $('vxNt').onclick = () => { note('W' + w + ' ' + SRC[c.s].code); closeSheet(); }; $('vxShX').onclick = closeSheet; return;
  }
  const fire = c.t === 'fire', thief = c.t === 'theft';
  sheet(`<div class="vx-kick">On your Landside</div><div style="display:flex;justify-content:center" id="vxShC"></div>
    <p class="vx-hint" style="text-align:center">${fire ? 'FIRE! never moves.' : 'Ship it through now, or leave it: at the Clearing it goes into your Warehouse.'}</p>
    ${thief ? '<button class="vx-btn red" id="vxThf">Play Theft on a rival Landside</button>' : ''}
    ${fire ? '' : '<button class="vx-btn" id="vxShp">Ship Through to…</button>'}
    <button class="vx-btn ghost" id="vxNt">Note it (${code(c, true)})</button><button class="vx-btn ghost" id="vxShX">Leave it here</button>`);
  $('vxShC').appendChild(cardEl(c, { w: 130 }));
  if ($('vxShp')) $('vxShp').onclick = () => targets(t => act('ship', { id: c.id, to: t }, r => { if (r.ok) clankShip(), toast(title(c) + ' shipped through to Warehouse ' + t); }), 'Ship Through: ' + title(c));
  if ($('vxThf')) $('vxThf').onclick = () => theft(c.id);
  $('vxNt').onclick = () => { note(code(c, true) + ' (my Landside)'); closeSheet(); }; $('vxShX').onclick = closeSheet;
}
function inHandSheet(){
  const c = VW.hand; if (!c) return; const t = c.k === 'str' ? c.t : null;
  const btns = [];
  if (t === 'theft') btns.push('<button class="vx-btn red" id="vxIhT">Play Theft on a rival Landside</button>');
  if (t === 'espionage') btns.push('<button class="vx-btn red" id="vxIhS">Play Espionage on a Warehouse</button>');
  if (t !== 'fire') btns.push('<button class="vx-btn" id="vxIhP">Place it on another Landside…</button>');
  btns.push('<button class="vx-btn ghost" id="vxIhK">Put it into my Warehouse</button>');
  sheet(`<div class="vx-kick">Your In-Hand card</div><div style="display:flex;justify-content:center" id="vxShC"></div>${btns.join('')}<button class="vx-btn ghost" id="vxShX">Not yet</button>`);
  $('vxShC').appendChild(cardEl(c, { w: 130 }));
  if ($('vxIhP')) $('vxIhP').onclick = () => targets(w => act('place', { to: w }, r => { if (r.ok) toast(title(c) + ' placed on Warehouse ' + w + '’s Landside'); }), 'Place your In-Hand card');
  $('vxIhK').onclick = () => { closeSheet(); openWhAsk(); };
  if ($('vxIhT')) $('vxIhT').onclick = () => theft('hand');
  if ($('vxIhS')) $('vxIhS').onclick = spy;
  $('vxShX').onclick = closeSheet;
}
/* Theft: onto a Landside you may ship to; one of its cards taken blind, by its Source, onto your own Landside */
function theft(from){
  const me = seat();
  sheet(`<div class="vx-kick">Theft · choose a rival Landside</div><p class="vx-hint">Any Warehouse but your own: Theft is not a shipment.</p>
    <div class="vx-tgts">${Array.from({ length: VW.n }, (_, i) => i + 1).map(w => `<button data-w="${w}" ${w === me ? 'disabled' : ''}>${w}</button>`).join('')}</div>
    <button class="vx-btn ghost" id="vxShX">Cancel</button>`);
  $('vxShX').onclick = closeSheet;
  $('vxSheetIn').querySelectorAll('.vx-tgts button').forEach(b => b.onclick = () => { closeSheet(); steal(+b.dataset.w); });
  function steal(w){
    const pile = (VW.land && VW.land[w]) || [];
    if (!pile.length) { act('theft', { from, to: w }, r => { if (r.ok) toast('Theft placed on Warehouse ' + w + '’s Landside. There was nothing to take.'); }); return; }
    sheet(`<div class="vx-kick">Warehouse ${w} · take one, blind</div><p class="vx-hint">You see only their Sources.</p><div class="vx-cards" id="vxThC" style="flex-wrap:wrap;justify-content:center"></div><button class="vx-btn ghost" id="vxShX">Cancel</button>`);
    $('vxShX').onclick = closeSheet;
    pile.forEach(c => { const el = cardEl(c, { up: false, w: 80 }); el.onclick = () => { closeSheet(); act('theft', { from, to: w, take: c.id }, r => { if (r.ok) toast('Stolen: a ' + SRC[c.s].name + ' card is now on your Landside'); }); }; $('vxThC').appendChild(el); });
  }
}
/* Espionage: look inside one Warehouse; the card is left there */
function spy(){
  const n = VW.n, me = seat();
  sheet(`<div class="vx-kick">Espionage · whose Warehouse?</div><p class="vx-hint">You will see inside it. Your Espionage card is then left there.</p><div class="vx-tgts">${Array.from({ length: n }, (_, i) => i + 1).map(w => `<button data-w="${w}" ${w === me ? 'disabled' : ''}>${w}</button>`).join('')}</div><button class="vx-btn ghost" id="vxShX">Cancel</button>`);
  $('vxShX').onclick = closeSheet;
  $('vxSheetIn').querySelectorAll('.vx-tgts button').forEach(b => b.onclick = () => { closeSheet(); act('spy', { to: +b.dataset.w }, r => { if (r.ok) showSpy(); }); });
}
function showSpy(){
  const sp = VW && VW.spy; if (!sp) return;
  $('vxSpyT').textContent = 'Inside Warehouse ' + sp.w; $('vxSpyCards').innerHTML = '';
  if (!sp.cards.length) $('vxSpyCards').innerHTML = '<div class="vx-none">It is empty.</div>';
  sp.cards.forEach(c => { const el = cardEl(c, { w: 76 }); el.onclick = () => note('W' + sp.w + ' ' + code(c, true)); $('vxSpyCards').appendChild(el); });
  $('vxSpyBox').classList.add('on');
  $('vxSpyTime').textContent = 'Tap a card to note it. Take as long as you like: it is your own time in the Port.';
  clearInterval(showSpy.iv); showSpy.iv = setInterval(() => { if (VW && (VW.ph === 'locked' || VW.ph === 'done')) { clearInterval(showSpy.iv); $('vxSpyBox').classList.remove('on'); } }, 1000);
  toast('Your Espionage is left inside Warehouse ' + sp.w);
}
$('vxSpyDone').addEventListener('click', () => { clearInterval(showSpy.iv); $('vxSpyBox').classList.remove('on'); });
function openWhAsk(){
  const ih = VW.hand && !VW.ihUsed ? VW.hand : null;
  sheet(`<div class="vx-kick">Open your Warehouse</div><div class="vx-warn"><b>⚠ You cannot go back to the Landside.</b><br>Once your Warehouse opens, every Landside closes for this Call: no more Ship Through.</div>${ih ? `<div class="vx-warn"><b>⚠ Your In-Hand card has not been placed.</b><br>${title(ih)} will go into your Warehouse. You cannot ship it through once the Landside closes.</div>` : ''}<button class="vx-btn" id="vxOk">Open my Warehouse</button><button class="vx-btn ghost" id="vxShX">Not yet</button>`);
  $('vxShX').onclick = closeSheet;
  $('vxOk').onclick = () => { closeSheet(); act('open', {}, r => { if (r && r.ok) doorSwing(); }); };
}
$('vxOpenWh').addEventListener('click', openWhAsk);

function renderWh(){
  const box = $('vxWhCards'); box.innerHTML = '';
  const cs = VW.wh || [], y = VW.year;
  $('vxInd').innerHTML = VW.ind ? `<img alt="" src="${IMG}i_${VW.ind}.jpg"><div><div class="vx-kick">Your Industry</div><div style="font:700 17px Cinzel,serif">${esc(IND[VW.ind] || VW.ind)}</div></div>` : '';
  if (!cs.length) box.innerHTML = '<div class="vx-none">Your Warehouse is empty.</div>';
  cs.forEach(c => { const el = cardEl(c, { w: 92, tag: c.spy ? 'left by a spy' : '' }); el.onclick = () => whCard(c); box.appendChild(el); });
  const hints = [];
  if (y <= 9) hints.push('Dispatched ' + VW.disp + ' of 2.');
  else hints.push('Year Ten: nothing can be dispatched.');
  if (y >= 5) hints.push(VW.need > 0 ? 'Lay ' + VW.need + ' more in your Production Line. If time runs out first, the Port lays a random legal card from your Warehouse for you and closes.' : y === 10 ? 'You may lay any more legal cards.' : VW.ind === 'pawn' ? 'You may lay as many legal cards as you like, or none.' : 'Laying done for this year.');
  $('vxWhHint').textContent = hints.join(' ');
  let extra = $('vxExtra'); if (!extra) { extra = document.createElement('div'); extra.id = 'vxExtra'; $('vxPlBox').after(extra); }
  extra.innerHTML = '';
  if (VW.ind === 'wonder' && (y === 9 || y === 10)) {   // designer, 16 Dec: in Year Ten the Wonder must set its Production Line during its Call
    const must = y === 10 && !VW.wrec;
    extra.innerHTML = `<div class="vx-panel"${must ? ' style="border-color:#e0a040;box-shadow:0 0 0 2px rgba(224,160,64,.5)"' : ''}><div class="vx-kick">The Industrial Wonder · ${y === 10 ? 'set your Production Line' : 'Land or Resource?'}</div><p class="vx-hint">${y === 10 ? 'Before your Call ends, lay what you will, then set your line: for each of the first ten places, its Source or its face. If time runs out first, every place not set as a Source is turned and counts by its face.' : 'For each of the first ten places in your line, record now whether it counts as its Source or its face. You may change it at your Year Ten Call.'}${VW.wrec ? ' Recorded.' : ''}</p><button class="vx-btn" id="vxWrec">${VW.wrec ? 'Change your line' : 'Set your Production Line'}</button></div>`;
    if (must && !renderWh.wonderTold) { renderWh.wonderTold = true; toast('Industrial Wonder: set your Production Line before your Call ends.'); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} }
  }
  if (VW.ind === 'det' && y === 10) { const k = Object.keys(VW.dguess || {}).length; extra.innerHTML = `<div class="vx-panel"><div class="vx-kick">The Detective Agency · your names</div><p class="vx-hint">Name the Industry of every other Warehouse, in private. ${k ? k + ' named.' : 'None named yet.'} A Warehouse left unnamed neither scores nor costs.</p><button class="vx-btn" id="vxDet">${k ? 'Change your names' : 'Name the Industries'}</button></div>`; }
  if ($('vxWrec')) $('vxWrec').onclick = wonderSheet;
  if ($('vxDet')) $('vxDet').onclick = detSheet;
  const pl = $('vxPlCards'); pl.innerHTML = '';
  (VW.pl || []).forEach((c, i) => pl.appendChild(cardEl(c, { up: !!renderWh.up, w: 58, tag: String(i + 1) })));
  pl.onclick = () => { renderWh.up = !renderWh.up; renderWh(); };
  $('vxPlBox').style.display = y >= 5 ? '' : 'none';
  $('vxPlHint').textContent = y >= 5 ? ((VW.pl || []).length ? (renderWh.up ? 'Face up, for your eyes only. Tap the line to turn it face down. ' : 'Face down, in the order laid. Tap the line to see its faces. ') : '') + 'Tap a card in your Warehouse to lay it at the end of the line.' : '';
  $('vxLeaveHint').textContent = y >= 10 ? 'Finished? Leave the Warehouse: your last Call is done.' : 'Finished early? Draw your In-Hand card now. The next Industrialist still waits for the clock.';
  if (cs.some(c => c.spy) && !renderWh.said) { renderWh.said = callKey(); toast('Your Warehouse is compromised: someone spied on it'); }
}
function wonderSheet(){
  const line = VW.pl || [], rec = (VW.wrec || []).slice(); while (rec.length < 10) rec.push('F');
  const draw = () => {
    sheet(`<div class="vx-kick">Land or Resource?</div><p class="vx-hint">Tap a place to switch it. <b>Source</b>: the card counts as its Land. <b>Face</b>: its Resource and Development. Never both.</p>
      <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:8px">${rec.map((r, i) => `<button data-i="${i}" style="border:2px solid ${r === 'S' ? '#d9b25f' : '#6b4517'};border-radius:10px;background:${r === 'S' ? '#4a2a0c' : 'transparent'};padding:4px;color:#f2d48a"><div style="font:700 12px Cinzel,serif">${i + 1}</div><div class="vxwc"></div><div style="font:700 12px Cinzel,serif">${r === 'S' ? 'Source' : 'Face'}</div></button>`).join('')}</div>
      <button class="vx-btn" id="vxOk">Record</button><button class="vx-btn ghost" id="vxShX">Cancel</button>`);
    $('vxSheetIn').querySelectorAll('[data-i]').forEach(b => { const i = +b.dataset.i, c = line[i];
      b.querySelector('.vxwc').appendChild(c ? cardEl(c, { w: 46, up: rec[i] !== 'S' }) : Object.assign(document.createElement('div'), { textContent: 'not laid', style: 'font:italic 12px serif;color:#8a6a3a;padding:18px 0' }));
      b.onclick = () => { rec[i] = rec[i] === 'S' ? 'F' : 'S'; draw(); }; });
    $('vxShX').onclick = closeSheet;
    $('vxOk').onclick = () => { closeSheet(); act('wrec', { rec }, r => { if (r.ok) toast('Your line is recorded.'); }); };
  };
  draw();
}
const IND_CODES = Object.keys(IND);
function detSheet(){
  const g = Object.assign({}, VW.dguess || {}), me = seat();
  sheet(`<div class="vx-kick">The Detective Agency · name the Industries</div><p class="vx-hint">Each right name scores; each wrong one costs 1; every name right wins outright.</p>
    ${Array.from({ length: VW.n }, (_, i) => i + 1).filter(w => w !== me).map(w => `<div style="display:flex;align-items:center;gap:10px;margin:6px 0"><b style="font:900 20px Cinzel,serif;width:36px;text-align:center">${w}</b>
      <select data-w="${w}" style="flex:1;min-height:42px;border-radius:8px;background:#f3e6c8;color:#2a1606;font:600 16px 'Crimson Text',serif"><option value="">Leave unnamed</option>${IND_CODES.map(k => `<option value="${k}" ${g[w] === k ? 'selected' : ''}>${IND[k]}</option>`).join('')}</select></div>`).join('')}
    <button class="vx-btn" id="vxOk">Record my names</button><button class="vx-btn ghost" id="vxShX">Cancel</button>`);
  $('vxShX').onclick = closeSheet;
  $('vxOk').onclick = () => { const out = {}; $('vxSheetIn').querySelectorAll('select').forEach(s => { if (s.value) out[s.dataset.w] = s.value; }); closeSheet(); act('dnames', { g: out }, r => { if (r.ok) toast('Your names are recorded.'); }); };
}
$('vxNoteAll').addEventListener('click', () => { const cs = (VW && VW.wh) || []; if (!cs.length) { toast('Your Warehouse is empty'); return; } note('W' + seat() + ': ' + cs.map(c => code(c, true)).join(', ')); });
function whCard(c){
  if (!VW || VW.ph !== 'wh') return;
  const fm = isFM(c), y = VW.year;
  const canLay = y >= 5 && VW.mayLay && (!fm || VW.ind === 'insurance');
  const canShip = !fm && y <= 9 && VW.disp < 2;
  sheet(`<div class="vx-kick">In your Warehouse</div><div style="display:flex;justify-content:center" id="vxShC"></div>
    <p class="vx-hint" style="text-align:center">${c.spy ? 'Left here by a spy. Your Warehouse is compromised.' : fm ? 'Force Majeure inside a Warehouse never moves.' : !canShip && y <= 9 ? 'You have dispatched two cards this Call.' : ''}</p>
    ${canShip ? '<button class="vx-btn" id="vxShp">Dispatch to…</button>' : ''}${canLay ? '<button class="vx-btn" id="vxLay">Lay in my Production Line</button>' : ''}
    <button class="vx-btn ghost" id="vxNt">Note it (${code(c, true)})</button><button class="vx-btn ghost" id="vxShX">Keep it</button>`);
  $('vxShC').appendChild(cardEl(c, { w: 130 }));
  if ($('vxShp')) $('vxShp').onclick = () => targets(w => act('dispatch', { id: c.id, to: w }, r => { if (r.ok) clankShip(), toast(title(c) + ' dispatched to Warehouse ' + w); }), 'Dispatch: ' + title(c));
  if ($('vxLay')) $('vxLay').onclick = () => { closeSheet(); act('lay', { id: c.id }, r => { if (r.ok) clankShip(), toast(title(c) + ' laid, position ' + (VW.pl || []).length); }); };
  $('vxNt').onclick = () => { note(code(c, true) + ' (my Warehouse)'); closeSheet(); }; $('vxShX').onclick = closeSheet;
}
$('vxLeaveWh').addEventListener('click', () => {
  const last = VW && VW.year >= 10;
  if (last && VW.ind === 'wonder' && !VW.wrec) { toast('Set your Production Line first: Source or face, for each place.'); wonderSheet(); return; }
  sheet(`<div class="vx-kick">Leave the Warehouse</div><p>Your Call ends for you now: you cannot come back to the Warehouse.${last ? '' : ' Your In-Hand card is drawn at once.'}</p><p class="vx-hint">The next Industrialist still waits for the clock.</p><button class="vx-btn red" id="vxOk">Leave the Warehouse</button><button class="vx-btn ghost" id="vxShX">Stay</button>`);
  $('vxShX').onclick = closeSheet;
  $('vxOk').onclick = () => { closeSheet(); act('leave', {}); };
});

/* the last 15 seconds (or Leave the Warehouse): the Port locks and the In-Hand card spins in */
function showReveal(){
  closeSheet(); $('vxSpyBox').classList.remove('on');
  const key = callKey();
  if (revealShown === key && $('vxSpin').classList.contains('on')) return;
  revealShown = key; setStep('reveal');
  const c = VW.hand, f = $('vxFlip');
  f.querySelector('.ff').innerHTML = ''; f.querySelector('.fb').innerHTML = '';
  const w = Math.min(innerWidth * .7, 300);
  if (VW.year >= 10 || !VW.drew || !c) {
    $('vxSpinK').textContent = VW.year >= 10 ? 'Your last Call is done' : 'The Port is closed';
    $('vxSpinSub').textContent = VW.year >= 10 ? 'No card is drawn in Year Ten. The Great Reveal awaits.' : 'No card was drawn.';
    f.style.display = 'none';
  } else {
    $('vxSpinK').textContent = 'The Port is closed · your In-Hand card';
    $('vxSpinSub').textContent = 'Carry it to the Chamber. It stays hidden there until you choose to show it.';
    f.style.display = '';
    f.querySelector('.ff').appendChild(cardEl(c, { up: false, w })); f.querySelector('.fb').appendChild(cardEl(c, { w }));
    f.style.animation = 'none'; void f.offsetWidth; f.style.animation = '';
    // every In-Hand card gets the same music (Da Vinci, 6.5 s, to the end of the spin), so no one can hear what was drawn (designer, 20 Dec)
    try { window.IESfx && IESfx.play(J.ac(), 'inhand', 0, .85); } catch (e) {}
  }
  const auto = (VW.auto || []).length;
  if (auto) toast('Time ran out: the Port laid ' + auto + ' card' + (auto === 1 ? '' : 's') + ' in your Production Line for you.');
  try { navigator.vibrate && navigator.vibrate([150, 80, 150]); } catch (e) {}
  $('vxSpin').classList.add('on');
}
$('vxLeave').addEventListener('click', leavePort);
function leavePort(){
  $('vxSpin').classList.remove('on'); clearInterval(portTimer); showP = { s: false, r: false, d: false };
  setStep('left'); renderWh.up = false; hideAll(); renderPanel();
}

/* ---------- the Insurance swap, Device to Device through the clock ---------- */
$('vxSwapOffer').addEventListener('click', () => {
  if (!VW || !VW.hand) { toast('You hold no In-Hand card to swap.'); return; }
  const c = Math.random().toString(36).slice(2, 8).toUpperCase();
  act('swapOffer', { code: c }, r => { if (r.ok) renderSwap(); });
});
$('vxSwapScan').addEventListener('click', () => {
  camMode = 'swap'; $('vxScanBad').hidden = true; $('vxScanKeys').hidden = true; $('vxTypeBox').hidden = false;
  $('vxScanKick').textContent = 'Insurance swap'; $('vxScanT').textContent = 'Scan the swap code'; $('vxCam').textContent = 'Scan the swap code';
  $('vxScanSub').textContent = 'Only for a swap with Insurance, in the Chamber. Insurance may take only a Force Majeure from you.';
  show('vxScan'); startCam();
});
function joinSwap(c){ act('swapJoin', { code: c }, r => { if (r.ok) renderSwap(); else { renderChamber(); show('vxCh'); } }); }
const FMS = ['theft', 'war', 'depression', 'fire', 'espionage'];
function renderSwap(){
  const b = $('vxSwapBox'), s = VW && VW.swap;
  if (!s) { if (b.classList.contains('on')) { b.classList.remove('on'); if (!renderSwap.done) toast('The swap is closed.'); } renderSwap.done = false; renderChamber(); return; }
  if (s.role === 'ins' && !s.offer) {
    b.innerHTML = `<div class="vx-kick">Insurance · once a year</div><div class="vx-t" style="text-align:center">Offer a swap</div>
      <p class="vx-sub" style="text-align:center;max-width:340px;margin:0">You may take only a <b>Force Majeure</b>:</p>
      <div style="display:flex;justify-content:center;margin:2px 0 6px">${FMS.map((t, i) => `<div class="vx-card" style="--w:56px;margin-left:${i ? -16 : 0}px;transform:rotate(${(i - 2) * 6}deg)"><div class="sf" style="background-image:url(${IMG}f_${t}.jpg)"></div></div>`).join('')}</div>
      <div id="vxSwQ" style="background:#f3e3bd;border-radius:8px;padding:8px;width:min(62vw,230px)"></div>
      <p class="vx-sub" style="text-align:center;max-width:340px">The other Industrialist taps <b>Scan a swap code</b> and scans this. Your own card stays hidden: show it to them, or not, as you choose.</p>
      <button class="vx-btn ghost" id="vxSwX" style="max-width:340px">Cancel</button>`;
    $('vxSwQ').innerHTML = J.qr('IE-SWAP:' + s.code) + `<div style="text-align:center;font:700 20px ui-monospace,Menlo,monospace;letter-spacing:.2em;color:#2a1606;margin-top:4px">${esc(s.code)}</div>`;
    const sv = $('vxSwQ').querySelector('svg'); if (sv) { sv.style.width = '100%'; sv.style.height = 'auto'; sv.style.display = 'block'; }
    $('vxSwX').onclick = () => act('swapCancel', {}, () => { b.classList.remove('on'); renderSwap.done = true; });
  } else if (s.role === 'ins') {
    // Insurance sees the Force Majeure it would take
    b.innerHTML = `<div class="vx-kick">Their Force Majeure</div><div id="vxSwC"></div>
      <p class="vx-sub" style="text-align:center;max-width:340px">You take <b>${title(s.offer)}</b> for your In-Hand card. You cannot swap it again.</p>
      <p class="vx-hint" style="text-align:center">${s.ok ? 'You have accepted. Waiting for the other Device…' : s.theyOk ? 'They have accepted.' : 'Both Devices must accept.'}</p>
      <button class="vx-btn" id="vxSwOk" style="max-width:340px" ${s.ok ? 'disabled' : ''}>Accept the swap</button><button class="vx-btn ghost" id="vxSwNo" style="max-width:340px">Refuse</button>`;
    $('vxSwC').appendChild(cardEl(s.offer, { w: 150 }));
  } else {
    // the other player decides without seeing Insurance's card (unless Insurance chose to show it)
    b.innerHTML = `<div class="vx-kick">Insurance offers a swap</div><div class="vx-t" style="text-align:center">Your Force Majeure for Insurance’s card</div>
      <div id="vxSwC" style="display:flex;gap:16px;align-items:center;justify-content:center"></div>
      <p class="vx-sub" style="text-align:center;max-width:340px">Insurance’s card stays hidden unless they have shown it to you. You see it only once the swap is made. Your call.</p>
      <p class="vx-hint" style="text-align:center">${s.ok ? 'You have accepted. Waiting for Insurance…' : s.theyOk ? 'Insurance has accepted.' : 'Both Devices must accept.'}</p>
      <button class="vx-btn" id="vxSwOk" style="max-width:340px" ${s.ok ? 'disabled' : ''}>Accept the swap</button><button class="vx-btn ghost" id="vxSwNo" style="max-width:340px">Refuse</button>`;
    $('vxSwC').appendChild(cardEl(s.mine, { w: 96 }));
    $('vxSwC').insertAdjacentHTML('beforeend', '<div style="font:900 30px Cinzel,serif">⇄</div>');
    $('vxSwC').appendChild(cardEl(null, { w: 96 })); $('vxSwC').lastChild.innerHTML = '<div class="mask">?</div>';
  }
  if ($('vxSwOk')) $('vxSwOk').onclick = () => act('swapAccept', {}, r => { if (r.done) renderSwap.done = true; });   // onView shows the new card
  if ($('vxSwNo')) $('vxSwNo').onclick = () => act('swapRefuse', {}, () => { renderSwap.done = true; $('vxSwapBox').classList.remove('on'); toast('No swap.'); });
  b.classList.add('on'); show('vxCh'); $('vxHold').hidden = true;
}
/* the swap is made: each Device sees its new card whole, once, as it spins in; then it is hidden like any In-Hand card */
function swapGot(){
  const c = VW && VW.hand; if (!c) return;
  $('vxSwapBox').classList.remove('on');
  const f = $('vxGotFlip'), w = Math.min(innerWidth * .7, 300);
  f.querySelector('.ff').innerHTML = ''; f.querySelector('.fb').innerHTML = '';
  f.querySelector('.ff').appendChild(cardEl(c, { up: false, w })); f.querySelector('.fb').appendChild(cardEl(c, { w }));
  f.style.animation = 'none'; void f.offsetWidth; f.style.animation = '';
  $('vxGot').classList.add('on'); root.classList.add('on'); on = true; $('vxHold').hidden = true;
}
$('vxGotDone').addEventListener('click', () => { $('vxGot').classList.remove('on'); renderChamber(); show('vxCh'); });
/* ---------- the Iron Pacts, after Year Ten: Device to Device ---------- */
$('vxPactOffer').addEventListener('click', () => { J.wake(); const c = Math.random().toString(36).slice(2, 8).toUpperCase(); act('pactOffer', { code: c }, r => { if (r.ok) renderPact(); }); });
$('vxPactScan').addEventListener('click', () => {
  J.wake(); camMode = 'pact'; $('vxScanBad').hidden = true; $('vxScanKeys').hidden = true; $('vxTypeBox').hidden = false;
  $('vxScanKick').textContent = 'The Iron Pact'; $('vxScanT').textContent = 'Scan the pact code'; $('vxCam').textContent = 'Scan the pact code';
  $('vxScanSub').textContent = 'The other Industrialist of your Iron Pact shows the pact code on their Device. One handshake each, and it binds.';
  show('vxScan'); startCam();
});
function renderPact(){
  const b = $('vxPactBox'), p = VW && VW.pact;
  if (!p) { if (b.classList.contains('on')) { b.classList.remove('on'); if (!renderPact.done) toast('The pact offer is closed.'); hideAll(); } renderPact.done = false; renderPanel(); return; }
  if (p.role === 'a' && !p.joined) {
    b.innerHTML = `<div class="vx-kick">The Iron Pact</div><div class="vx-t" style="text-align:center">Offer your hand</div>
      <div id="vxPcQ" style="background:#f3e3bd;border-radius:8px;padding:8px;width:min(70vw,260px)"></div>
      <p class="vx-sub" style="text-align:center;max-width:340px">The other Industrialist taps <b>Scan a pact code</b> and scans this. You both accept. One handshake each, and it binds: if either of you scores nothing, so do both.</p>
      <button class="vx-btn ghost" id="vxPcX" style="max-width:340px">Cancel</button>`;
    $('vxPcQ').innerHTML = J.qr('IE-PACT:' + p.code) + `<div style="text-align:center;font:700 20px ui-monospace,Menlo,monospace;letter-spacing:.2em;color:#2a1606;margin-top:4px">${esc(p.code)}</div>`; const sv = $('vxPcQ').querySelector('svg'); if (sv) { sv.style.width = '100%'; sv.style.height = 'auto'; sv.style.display = 'block'; }
    $('vxPcX').onclick = () => act('pactCancel', {}, () => { renderPact.done = true; b.classList.remove('on'); hideAll(); });
  } else {
    b.innerHTML = `<div class="vx-kick">The Iron Pact</div><div class="vx-t" style="text-align:center">Shake hands</div>
      <p class="vx-sub" style="text-align:center;max-width:340px">You and the Industrialist beside you bind your fortunes: both receive your combined score, or both score nothing. Only the Trade Blocks count; any other pair is ignored and each scores alone.</p>
      <p class="vx-hint" style="text-align:center">${p.ok ? 'You have accepted. Waiting for the other Industrialist…' : p.theyOk ? 'The other Industrialist has accepted.' : 'Both Devices must accept.'}</p>
      <button class="vx-btn" id="vxPcOk" style="max-width:340px" ${p.ok ? 'disabled' : ''}>Accept the Iron Pact</button><button class="vx-btn ghost" id="vxPcNo" style="max-width:340px">Refuse</button>`;
    $('vxPcOk').onclick = () => act('pactAccept', {}, r => { if (r.done) { renderPact.done = true; toast('Your Iron Pact is made. It binds you both.'); } });
    $('vxPcNo').onclick = () => act('pactRefuse', {}, () => { renderPact.done = true; b.classList.remove('on'); hideAll(); toast('No pact.'); });
  }
  b.classList.add('on'); root.classList.add('on'); on = true;
}

/* ---------- the start of virtual play: join, the Herald, the Port opens, the Assistant ---------- */
const waits = {};
function sendOnce(t, extra, tries){   // a message the clock answers with t + '-r'; sent again until it does
  const nonce = t + Date.now().toString(36) + (++nonceN); waits[t] = nonce;
  const go = (k) => { if (waits[t] !== nonce || k > (tries || 6)) return; if (J.link()) J.send(Object.assign({ t, dev: J.dev, nonce }, extra || {})); setTimeout(() => go(k + 1), 5000); };
  go(1); return nonce;
}
const isHeraldPre = () => { const s = ST(); return !!s && !!s.hdev && s.hdev === J.dev; };
function joinScreen(){
  if (seat()) return;
  store.set(gk('ie-vjoined'), true);
  if (!waits.vjoin) sendOnce('vjoin', {});
  camMode = ''; renderJoin(); show('vxJoin');
}
function renderJoin(){
  const s = ST() || {}, h = isHeraldPre(), read = J.hRead().includes('welcome'), n = s.vjoined || 0;
  $('vxJoinN').textContent = n ? (s.players ? n + ' of ' + s.players : n) : '–';
  $('vxHPanel').hidden = !h; $('vxHScan').hidden = true;   // the Herald scans the code on the Port clock with the Device's own camera
  $('vxHOpen').hidden = !read; $('vxHRead').hidden = !read; $('vxHOpen').disabled = s.need > 0; $('vxHOpen').textContent = s.need > 0 ? 'Waiting for ' + s.need + ' more to join' : 'Start the Challenge';
  $('vxHHint').textContent = read ? 'When the Chamber is ready, start the Challenge: every Device flies over the Port and shows its number.' : 'Read the Legend and the Welcome aloud to the Chamber.';
  if (h && !read && !renderJoin.shown && document.getElementById('hMsg').hidden) { renderJoin.shown = true; J.readHerald('welcome'); }   // the Welcome opens by itself
  $('vxJoinHint').textContent = s.vopen ? 'The Challenge has begun. Your Warehouse is on its way…' : 'Wait in the Chamber. When the Herald starts the Challenge, your Device flies you over the Port and shows you your number.';
}
$('vxHScan').addEventListener('click', () => {
  J.wake(); camMode = 'herald'; $('vxScanBad').hidden = true; $('vxScanKeys').hidden = true;
  $('vxScanKick').textContent = 'The Herald'; $('vxScanT').textContent = 'Scan the Herald’s code'; $('vxCam').textContent = 'Scan the Herald’s code';
  $('vxScanSub').textContent = 'The Port clock shows the Herald’s code when Add the Herald is tapped.';
  show('vxScan'); startCam();
});
$('vxHRead').addEventListener('click', () => { J.wake(); J.readHerald('welcome'); });
document.getElementById('hmDone') && document.getElementById('hmDone').addEventListener('click', () => setTimeout(() => { if (scr === 'vxJoin') renderJoin(); }, 50));
$('vxHOpen').addEventListener('click', () => { $('vxHOpen').disabled = true; sendOnce('hdeal', {}, 3); setTimeout(renderJoin, 8000); });
let presented = false;
function vStart(s){
  if (!J.vjoin || seat()) return;
  if (s.vopen && !presented) { presented = true; hideAll(); J.present(0); return; }   // the Port is open: fly over it
  if (store.get(gk('ie-vjoined')) && !presented && (scr === 'vxJoin' || !on)) { if (scr !== 'vxJoin') joinScreen(); else renderJoin(); }
}
function onMsg(m){
  if (waits[m.t.replace(/-r$/, '')] === m.nonce) delete waits[m.t.replace(/-r$/, '')];
  if (m.t === 'vjoin-r' && !m.ok) toast(m.why === 'sealed' ? 'The Port is already open: no one can join now.' : m.why === 'full' ? 'The Chamber is full.' : 'The Port clock refused.');
  if (m.t === 'vherald-r') toast(m.ok ? 'You are the Herald. Read the Welcome to the Chamber.' : m.why === 'notjoined' ? 'The Port is already open.' : 'That Herald’s code has expired: scan the one on the Port clock now.');
  if (m.t === 'hdeal-r') { if (m.ok) toast('The Challenge has begun.'); else { toast(m.why === 'few' ? 'Not everyone has joined yet. The host can change the number of players on the Port clock.' : 'The Port clock refused.'); renderJoin(); } }
  if (m.t === 'vassist-r' && m.ok) { store.set(gk('ie-vassist'), m.on ? 'on' : 'off'); $('vxAssist').classList.remove('on'); if (!scr) { root.classList.remove('on'); on = false; } toast(m.on ? 'The Assistant is with you: tap Assistant whenever you want guidance.' : 'No Assistance: you play on your own.'); renderPanel(); J.heraldCue(); }
  if (scr === 'vxJoin') renderJoin();
}
/* the Assistant's guidance, worked out by the Port clock, which knows every card */
/* the Assistant speaks in pictures, as the Industries aid does: [[d:…]] Development, [[r:…]] Resource, [[s:…]] Source,
   [[i:…]] Industry card, [[f:…]] Stranger Card. A tap on a picture shows its name. */
function pics(t){
  return esc(t).replace(/\[\[([drsif]):([a-z]+)\]\]/g, (m, k, v) => {
    const n = k === 's' ? (SRC[v] || {}).name : k === 'i' ? IND[v] : k === 'f' ? (STR[v] || [])[0] : cap(v);
    const src = k === 'd' ? `dev_${v}.png` : k === 'r' ? `res_${v}.webp` : k === 's' ? `src_${v}.webp` : k === 'i' ? `i_${v}.jpg` : `f_${v}.jpg`;
    return `<i class="vx-ic ${k}" data-n="${esc(n || v)}"><img alt="${esc(n || v)}" src="${IMG}${src}"></i>`;
  });
}
$('vxAdvList') && document.addEventListener('click', e => { const i = e.target.closest && e.target.closest('.vx-ic'); if (!i) return;
  const tip = $('vxTip'); tip.textContent = i.dataset.n; const r = i.getBoundingClientRect();
  tip.style.left = (r.left + r.width / 2) + 'px'; tip.style.top = (r.top - 6) + 'px'; tip.classList.add('on'); clearTimeout(pics.t); pics.t = setTimeout(() => tip.classList.remove('on'), 1800); });
const ADV_K = { urgent: 'Urgent', warn: 'Take care', good: 'Well done', tip: 'Advice', info: 'Note' };
function askAdvice(){
  J.wake();
  $('vxAdvList').innerHTML = '<p class="vx-hint" style="text-align:center">The Assistant is thinking…</p>';
  $('vxAdvice').classList.add('on'); root.classList.add('on'); on = true;
  act('assist', {}, r => {
    if (!r.ok) { $('vxAdvList').innerHTML = '<p class="vx-hint" style="text-align:center">' + (r.why === 'noassist' ? 'This Warehouse did not request assistance.' : 'No answer from the Port clock.') + '</p>'; return; }
    $('vxAdvList').innerHTML = (r.advice || []).map(a => `<div class="vx-adv ${a.k}"><b>${ADV_K[a.k] || ''}</b>${pics(a.t)}</div>`).join('') || '<p class="vx-hint">Nothing to add.</p>';
  });
}
$('vxAsk').addEventListener('click', askAdvice); $('vxAsk2').addEventListener('click', askAdvice);
$('vxAdvAgain').addEventListener('click', askAdvice);
$('vxAdvClose').addEventListener('click', () => { $('vxAdvice').classList.remove('on'); if (!scr) { root.classList.remove('on'); on = false; } });

/* after the fly-over and the name: one choice, once */
function askAssist(){
  if (!J.vjoin || !seat() || store.get(gk('ie-vassist')) || $('vxAssist').classList.contains('on')) return;
  if ((ST() || {}).noassist) { store.set(gk('ie-vassist'), 'off'); return; }   // an Advanced game offers no Assistant (designer, 19 Dec 2026)
  const nb = document.getElementById('nameBox'), w = document.getElementById('sWatch');
  if (!w || !w.classList.contains('on') || (nb && !nb.hidden)) return;
  root.classList.add('on'); on = true; $('vxAssist').classList.add('on');
}
const pickAssist = v => { $('vxAsOn').disabled = $('vxAsOff').disabled = true; sendOnce('vassist', { seat: seat(), on: v }); setTimeout(() => { $('vxAsOn').disabled = $('vxAsOff').disabled = false; }, 6000); };
$('vxAsOn').addEventListener('click', () => pickAssist(true));
$('vxAsOff').addEventListener('click', () => pickAssist(false));
setInterval(askAssist, 1500);

/* ---------- the Note Pad ---------- */
function codes(){
  const n = (ST() || {}).players || 10;
  return [['SHIP TO-', 'DISPATCH TO-'], ['S', 'A', 'V', 'U', 'E'], ['Tr', 'In', 'Or', 'Go', 'Fo', 'Ci', 'Ti', 'Tx', 'Oi', 'Ex'], ['a', 'c', 'l', 'm', 'w'], ['BT', 'FI', 'TH', 'ES', 'WA', 'DE'],
    Array.from({ length: n }, (_, i) => 'W' + (i + 1)),
    ['=Bank?', '=Crui?', '=Food?', '=Hotl?', '=Fash?', '=Polt?', '=Oil?', '=Prop?', '=News?', '=Weap?', '=Trad?', '=Wond?', '=Phil?', '=Insu?', '=Pawn?', '=Det?']];
}
const SCOL = {}; Object.values(SRC).forEach(x => SCOL[x.code] = x.col);
function buildCodes(){ $('vxCodes').innerHTML = codes().map(g => g.map(c => `<button data-c="${c}"${SCOL[c] ? ` style="background:${SCOL[c]};border-color:${SCOL[c]};color:#fff"` : ''}>${c}</button>`).join('') + '<span class="sep"></span>').join(''); }
$('vxCodes').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = $('vxNoteIn'), c = b.dataset.c;
  const v = i.value, src = /(^|[\s,(:])[SAVUE]$/.test(v), resEnd = /(^|-)(Tr|In|Or|Go|Fo|Ci|Ti|Tx|Oi|Ex)$/.test(v);
  const isRes = /^(Tr|In|Or|Go|Fo|Ci|Ti|Tx|Oi|Ex|BT|FI|TH|ES|WA|DE)$/.test(c), isDev = /^[aclmw]$/.test(c);
  const join = (src && isRes) || (resEnd && isDev) ? '-' : (v && !/[\s=-]$/.test(v) && !/^=/.test(c) ? ' ' : '');
  i.value = v + join + c; i.focus(); });
function renderNotes(){
  const a = notes();
  $('vxNoteList').innerHTML = a.length ? a.map((n, i) => `<div class="vx-note"><div class="tx"><small>Year ${WORDS[n.y] || n.y}</small>${esc(n.t).replace(/[^\s,]+/g, w => '<span style="white-space:nowrap">' + w.replace(/^(\(?)(\d*)([SAVUE])(?=-|$|[),:])/, (m, p, k, l) => p + k + `<b class="vx-sc" style="background:${SCOL[l]}">${l}</b>`) + '</span>')}</div><button class="del" data-i="${i}" aria-label="Delete this line">×</button></div>`).join('')
    + '<button class="vx-btn ghost" id="vxClear" style="margin:12px 0 4px">Clear the whole page</button>' : '<p class="vx-hint">Nothing yet. Tap any card to note it, or write your own below.</p>';
  $('vxNoteList').scrollTop = 1e6;
}
$('vxNoteList').addEventListener('click', e => {
  const d = e.target.closest('.del'); if (d) { const a = notes(); a.splice(+d.dataset.i, 1); setNotes(a); renderNotes(); return; }
  if (e.target.id === 'vxClear') {
    if (e.target.dataset.arm && Date.now() - e.target.dataset.arm < 4000) { setNotes([]); renderNotes(); toast('The Note Pad is clear'); return; }
    e.target.dataset.arm = Date.now(); e.target.textContent = 'Tap again to clear every note'; }
});
function openNotes(){ buildCodes(); renderNotes(); root.classList.add('on'); on = true; $('vxNotes').classList.add('on'); }
$('vxNotes1').addEventListener('click', openNotes); $('vxNotes2').addEventListener('click', openNotes);
$('vxNotesClose').addEventListener('click', () => { $('vxNotes').classList.remove('on'); if (!scr) { root.classList.remove('on'); on = false; } });
$('vxAddNote').addEventListener('click', () => { const v = $('vxNoteIn').value.trim(); if (!v) return; const a = notes(); a.push({ y: Math.min(10, (ST() || {}).year || 1), t: v }); setNotes(a); $('vxNoteIn').value = ''; renderNotes(); });
$('vxNoteIn').addEventListener('keydown', e => { if (e.key === 'Enter') $('vxAddNote').click(); });

/* ---------- everything follows the clock ---------- */
function renderAll(prev){
  renderPanel();
  if (scr === 'vxCh') renderChamber();
  if (scr === 'vxPort') renderPort();
  if (VW && VW.spy && (!prev || !prev.spy) && scr === 'vxPort') showSpy();
  if (VW && VW.swap) renderSwap(); else if ($('vxSwapBox').classList.contains('on')) renderSwap();
  if (VW && VW.pact) renderPact(); else if ($('vxPactBox').classList.contains('on')) renderPact();
}
let lastSig = '', wasIn = false;
function onState(s, k){
  if (s && s.play === 'virtual' && J.vjoin && !seat()) { vStart(s); return; }
  if (!s || s.play !== 'virtual' || !k || !k.h) { panel.hidden = true; if (on && !$('vxNotes').classList.contains('on')) hideAll(); return; }
  const sig = [s.year, s.phase, s.idx].join('|');
  if (sig !== lastSig) { lastSig = sig; askSoon(); }
  if (s.phase === 'done' && !(VW && VW.over)) askSoon();
  renderPanel();
  if (k.inPort && !wasIn) myCall();
  if (k.inPort && !on && step() !== 'left') myCall();
  if (!k.inPort && wasIn) {   // the Call is over: back to the Chamber, whatever was open
    if ($('vxSpin').classList.contains('on')) { setTimeout(() => { if (!J.me().inPort) leavePort(); }, 6000); }
    else if (scr === 'vxPort' || scr === 'vxScan') leavePort();
  }
  wasIn = !!k.inPort;
}
J.onLive(() => askSoon());
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && virtual()) askSoon(); });

window.IEV = { onView, onState, onMsg, joinScreen, myCall, isOpen: () => on, _view: () => VW };
if (J.vjoin && !seat() && J.vj && !J.hz) setTimeout(joinScreen, 300);   // the test bench: scan in at once
else if (J.vjoin && !seat() && J.hz) { store.set(gk('ie-vjoined'), true); setTimeout(() => { joinScreen(); sendOnce('vherald', { code: J.hz }); }, 300); }   // the Herald's code was scanned
else if (J.vjoin && !seat() && store.get(gk('ie-vjoined'))) setTimeout(joinScreen, 300);   // reopened before the Port opened: back to the waiting screen
window.IEVtestJoin = c => { stopCam(); joinSwap(c); };   // test hooks: a scanned swap or pact code
window.IEVtestPact = c => { stopCam(); act('pactJoin', { code: c }, r => { if (r.ok) renderPact(); }); };
})();
