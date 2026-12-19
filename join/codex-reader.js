/* Industry & Espionage — The Code on a Device (formerly the Herald’s Code; P6, 13 Dec 2026).
   The printed Code, rebuilt as chapters with tabs, large type and scrolling. Each printed page is a fragment
   with a hashed name (join/codex/<hash>.html), fetched only once the Device has earned it.
   Used by the player's Device (join/index.html) and by the PC test bench (join/preview.html → codex-test.html).
   Built by tools/build_codex_phone.py, which rewrites the PAGE map below. */
(function () {
'use strict';
const BUILD = 'b2959c780a';
const PAGE = {"3": "7fa1ef284232c6af", "5": "b2abb1bf7a8d042e", "6": "cad922f02bf0baa1", "7": "2531cf0322eb6224", "8": "05751ca26cf5f16b", "9": "e3233406e1d142cf", "10": "5d841c751ad10d77", "11": "67c8d975a259257d", "12": "2a77760d954086fd", "13": "471fff65793ec35d", "14": "5dd496415a3bdb81", "15": "45c8fbd63b27cae2", "16": "45b8d7f3d8b23ef7", "17": "71ac494897ea7de9", "19": "4b9e342b728aac77", "20": "aac7de82fa5bfa8a", "21": "64602b6edf9bf904", "22": "55fc7ab0d908598f", "23": "93bd225d012b3b6b", "24": "7ac64eb9fed4bd5a", "25": "c9d6392b23ce5186", "26": "f3442d381288876e", "27": "4fa0ce0ba2e7b986", "28": "df3bd352029e8ca2"};

/* virtual play (P9): these pages have their own edition (join/codex/v_*.html, built by tools/virtual_aids/build.py) */
const VPAGE = { 20: 'v_port', 21: 'v_fm1', 22: 'v_fm2', 23: 'v_decade', 24: 'v_pl', 25: 'v_ix', 26: 'v_start', 28: 'v_tb' };

/* the chapters, in the order the tabs show them; `until` is what a sealed tab says */
const GROUP = {"pre": [3], "p1": [5, 6, 7, 8], "p2": [9, 10, 11, 12], "p3": [13], "p4": [14], "p5": [15], "p6": [16], "p7": [17], "lands": [19], "port": [20], "fm": [21, 22], "decade": [23], "pl": [24], "inds": [25], "start": [26], "gazette": [27], "tb": [28]};
const G = k => GROUP[k] || [];
const CHAPTERS = [
  { id: 'pre',    tab: 'Before the Welcome', title: 'Before the Welcome',           pages: G('pre'), until: 'the Herald\u2019s card is scanned', next: 'p1', herald: true },
  { id: 'start',  tab: 'Start Here',       title: 'Start Here · How to Play',            pages: G('start'), until: 'the start', aid: 'Start Here · How to Play' },
  { id: 'port',   tab: 'Chamber & Port',   title: 'In the Chamber · In the Port', pages: G('port'), until: 'the start', aid: 'In the Chamber · In the Port' },
  { id: 'decade', tab: 'The Decade',       title: 'The Shape of the Decade',      pages: G('decade'), until: 'the start', aid: 'The Shape of the Decade' },
  { id: 'gazette',tab: 'Five Sources',     title: 'The Five Sources',             pages: G('gazette'), until: 'the start', aid: 'The Five Sources' },
  { id: 'lands',  tab: 'What Each Source', title: 'What Each Source May Provide', pages: G('lands'), until: 'the start', aid: 'What Each Source May Provide' },
  { id: 'fm',     tab: 'Stranger Cards',   title: 'The Stranger Cards',        pages: G('fm'), until: 'the start', aid: 'The Stranger Cards' },
  { id: 'inds',   tab: 'Industries',       title: 'The Industries',               pages: G('inds'), until: 'the start', aid: 'The Industries' },
  { id: 'tb',     tab: 'Trade Blocks',     title: 'The Trade Blocks',             pages: G('tb'), until: 'the start', aid: 'The Trade Blocks' },
  { id: 'pl',     tab: 'Production Line',  title: 'The Production Line',         pages: G('pl'), until: 'the start', aid: 'The Production Line' },
  { id: 'p1',     tab: 'I · Welcome',      title: 'Proclamation I · The Welcome',   pages: G('p1'), until: 'the end of the Welcome', herald: true },
  { id: 'p2',     tab: 'II · The Pin',     title: 'Proclamation II · The Honour of the Pin', pages: G('p2'), until: 'the end of the Welcome', herald: true },
  { id: 'p3',     tab: 'III · Warning',    title: 'Proclamation III · The Warning', pages: G('p3'), until: 'the end of the Welcome', herald: true },
  { id: 'p4',     tab: 'IV · Year Five',   title: 'Proclamation IV · Year Five',    pages: G('p4'), until: 'the end of the Welcome', herald: true },
  { id: 'p5',     tab: 'V · Procession',   title: 'Proclamation V · The Silent Procession', pages: G('p5'), until: 'the end of the Welcome', herald: true },
  { id: 'p6',     tab: 'VI · Year Ten',    title: 'Proclamation VI · Year Ten',     pages: G('p6'), until: 'the end of the Welcome', herald: true },
  { id: 'p7',     tab: 'VII · Reveal',     title: 'Proclamation VII · The Great Reveal', pages: G('p7'), until: 'the end of the Welcome', herald: true }];

/* which pages a player holds (P7: everything from the end of the Welcome, as the Player Aids are uncovered then):
   Chamber & Port, Scoring and Lands when the Herald sends them at the end of the Welcome (or when Year One opens, if not sent); the Welcome itself once Year One opens;
   the Honour of the Pin and the Stranger Cards from Year Two; the Warning and the Decade from Year Three; and so on */
function pagesAt(k) {          // P7 (13 Dec 2026): no partial reveals; the whole Code at the end of the Welcome
  // 14 Dec 2026: every Player Aid from the start of the game. The Code is retired: its proclamations reach the Herald's Device only, at their cue
  const p = []; CHAPTERS.filter(c => c.aid).forEach(c => p.push(...c.pages));
  return Array.from(new Set(p)).sort((a, b) => a - b);
}

const CSS = `
.cxw{position:fixed;inset:0;z-index:38;background:#120a05;display:flex;flex-direction:column;--cxf:19px}
.cxw[hidden]{display:none}
.cxtop{display:flex;align-items:center;gap:8px;padding:calc(env(safe-area-inset-top) + 10px) 12px 8px;background:#120a05}
.cxtop .cxh{flex:1;min-width:0}
.cxtop .cxk{font:700 11px "Cinzel",serif;letter-spacing:.3em;text-transform:uppercase;color:#c9973f}
.cxtop .cxt{font:700 19px "Cinzel",serif;color:#f2d48a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cxb{min-height:46px;min-width:46px;padding:0 12px;border-radius:12px;border:2px solid #6b4517;background:rgba(201,151,63,.12);color:#f2d48a;font:700 15px "Cinzel",serif;cursor:pointer}
.cxtabs{display:flex;gap:8px;overflow-x:auto;padding:4px 12px 10px;background:#120a05;border-bottom:1px solid #4d300c;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.cxtabs::-webkit-scrollbar{display:none}
.cxtab{flex:none;min-height:44px;padding:0 14px;border-radius:22px;border:2px solid #6b4517;background:#2a1606;color:#f2d48a;font:700 14px "Cinzel",serif;letter-spacing:.03em;cursor:pointer;position:relative;white-space:nowrap}
.cxtab.on{background:#c9973f;color:#2a1606;border-color:#f2d48a}
.cxtab.sealed{opacity:.45;border-style:dashed}
.cxtab.new::after{content:"";position:absolute;top:4px;right:6px;width:9px;height:9px;border-radius:50%;background:#ffcf6e;box-shadow:0 0 8px #ffcf6e}
.cxbody{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:14px 12px calc(env(safe-area-inset-bottom) + 24px)}
.cxpage{background:#f3e6c8;color:#2a1606;border-radius:10px;border:2px solid #6b4517;padding:18px 16px 20px;margin:0 0 16px;box-shadow:0 6px 18px rgba(0,0,0,.5);
  font:400 var(--cxf)/1.5 "Crimson Text",Georgia,serif;overflow-wrap:break-word}
.cxpage p{margin:0 0 .75em}
.cxpage strong,.cxpage b{color:#3b1c08;font-weight:600}
.cxpage .kicker,.cxpage .hdr{font:700 calc(var(--cxf)*.62) "Cinzel",serif;letter-spacing:.22em;text-transform:uppercase;color:#8a5a1c;margin:0 0 .6em;display:block}
.cxpage h2{font:700 calc(var(--cxf)*1.12)/1.25 "Cinzel",serif;color:#6e1f16;margin:.9em 0 .4em;letter-spacing:.02em}
.cxpage h2.ph{font-size:calc(var(--cxf)*1.3);margin-top:.1em;color:#3b1c08}
.cxpage h2:first-child{margin-top:0}
.cxpage .rule{height:2px;background:linear-gradient(90deg,transparent,#8a5a1c,transparent);margin:.4em 0 .9em}
.cxpage .lead{font-size:calc(var(--cxf)*1.12);font-style:italic}
.cxpage .cue{font-style:italic;color:#6b4a22;border-left:4px solid #c9973f;padding:.2em 0 .2em .7em;margin:0 0 .8em}
.cxpage .closing{font:700 calc(var(--cxf)*.95) "Cinzel",serif;text-align:center;color:#6e1f16;margin-top:1em}
.cxpage .cap{font-style:italic;text-align:center;color:#5a3a1a}
.cxpage .center{text-align:center}
.cxpage .note-box,.cxpage .note{border:2px solid #8a5a1c;background:rgba(255,240,200,.6);padding:.6em .8em;margin:.8em 0;font-style:italic;border-radius:8px}
.cxpage .note{border:0;background:none;padding:0;font-style:normal}
.cxpage .note b{display:block;font:700 calc(var(--cxf)*.8) "Cinzel",serif;color:#6e1f16}
.cxpage .row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:.8em 0}
.cxpage .card{width:calc(33.3% - 7px);min-width:92px;max-width:200px;text-align:center}
.cxpage .row .card{flex:0 1 auto}
.cxpage .card img{width:100%;display:block;border-radius:6px;box-shadow:0 3px 8px rgba(40,20,5,.55)}
.cxpage .card span{display:block;font:700 calc(var(--cxf)*.6) "Cinzel",serif;letter-spacing:.08em;text-transform:uppercase;color:#5a3410;margin-top:4px}
.cxpage > .card{margin:.6em auto;width:70%;max-width:320px}
.cxpage .anatomy{display:flex;flex-direction:column;align-items:center;gap:10px;margin:.8em 0}
.cxpage .anatomy .card{width:55%}
.cxpage .anatomy .note{text-align:center!important}
.cxpage .htp{display:grid;grid-template-columns:1fr;gap:10px;margin:.4em 0 10px}
.cxpage .hs{border:1px solid #b39568;border-radius:8px;background:rgba(255,247,225,.45);padding:.5em .8em .3em}
.cxpage .hs .ht{font:700 calc(var(--cxf)*.95) "Cinzel",serif;font-variant:small-caps;color:#7a1a12;border-bottom:1px solid #b39568;margin-bottom:.35em;padding-bottom:.15em}
.cxpage .hs ul{margin:.2em 0 .4em;padding-left:1.2em}
.cxpage .intro{text-align:center}
.cxpage .gaz{text-align:center;font-style:italic;border-top:1px solid #8d6a36;border-bottom:1px solid #8d6a36;padding:.25em 0;margin:.3em 0 .8em}
.cxpage .cols5{display:grid;grid-template-columns:1fr;gap:14px}
.cxpage .cols5 .col{display:grid;grid-template-columns:30% 1fr;gap:10px;align-items:start}
.cxpage .cols5 .cn{grid-column:1/-1;font:700 calc(var(--cxf)*.85) "Cinzel",serif;text-transform:uppercase;letter-spacing:.08em;color:#7a1a12}
.cxpage .cols5 img{width:100%;border-radius:6px;box-shadow:0 2px 5px rgba(0,0,0,.45)}
.cxpage .cols5 p{margin:0}
.cxpage .plaque{border:3px double #8a5a1c;border-radius:10px;background:linear-gradient(#f9eccd,#ead3a0);text-align:center;padding:.8em;margin:1em 0}
.cxpage .plaque .t{font:700 calc(var(--cxf)*.7) "Cinzel",serif;letter-spacing:.2em;text-transform:uppercase;color:#8a5a1c}
.cxpage .plaque .big{font:900 calc(var(--cxf)*1.4)/1.2 "Cinzel Decorative","Cinzel",serif;color:#3b1c08;margin:.2em 0}
.cxpage .plaque .s{font-style:italic;color:#4a2e0e}
.cxpage .pairs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:.8em 0}
.cxpage .pair{text-align:center;font:600 calc(var(--cxf)*.78)/1.25 "Crimson Text",serif}
.cxpage .pair .two{display:flex;align-items:center;justify-content:center;gap:4px;margin-bottom:4px}
.cxpage .pair img{width:44%;border-radius:5px;box-shadow:0 2px 6px rgba(0,0,0,.45)}
.cxpage .pair .x{color:#8a5a1c;font-size:18px}
.cxpage .fm{display:grid;grid-template-columns:30% 1fr;gap:12px;align-items:start;margin:0 0 1em}
.cxpage .fm .card{width:100%;min-width:0}
.cxpage .fm .fmn{font:700 calc(var(--cxf)*1.05) "Cinzel",serif;color:#6e1f16;margin-bottom:.2em}
.cxpage .twocol{display:block}
.cxpage ol.steps{list-style:none;padding:0;margin:.6em 0 1em;counter-reset:s}
.cxpage ol.steps li{counter-increment:s;position:relative;padding-left:2.2em;margin:0 0 .7em;min-height:1.7em}
.cxpage ol.steps li::before{content:counter(s);position:absolute;left:0;top:.05em;width:1.55em;height:1.55em;border-radius:50%;background:#c9973f;border:2px solid #3b210b;
  display:flex;align-items:center;justify-content:center;font:700 calc(var(--cxf)*.8) "Cinzel",serif;color:#2a1606;box-sizing:border-box}
.cxpage .cues{list-style:none;padding:0}
.cxpage table{width:100%;border-collapse:collapse;margin:.6em 0 1em}
.cxpage table.grid th,.cxpage table.grid td{border:1px solid rgba(110,70,25,.45);padding:.3em .25em;text-align:center;font-size:calc(var(--cxf)*.85)}
.cxpage table.grid th{background:#4a2a0c;color:#f2d48a;font:700 calc(var(--cxf)*.7) "Cinzel",serif}
.cxpage table.grid td.sec{font-weight:600;text-align:left}
.cxpage table.stack,.cxpage table.stack tbody,.cxpage table.stack tr,.cxpage table.stack td{display:block;width:auto}
.cxpage table.stack tr.head{display:none}
.cxpage table.stack tr{border:2px solid rgba(110,70,25,.5);border-radius:8px;background:rgba(255,248,228,.7);padding:.55em .75em;margin:0 0 .6em}
.cxpage table.stack tr.grp{background:#4a2a0c;border-color:#4a2a0c;color:#f2d48a;font:700 calc(var(--cxf)*.85) "Cinzel",serif;letter-spacing:.12em;text-transform:uppercase;padding:.35em .75em}
.cxpage table.stack td{padding:.1em 0;border:0}
.cxpage table.stack td.title{font:700 calc(var(--cxf)*1.02) "Cinzel",serif;color:#6e1f16;margin-bottom:.2em}
.cxpage table.stack td.topic.title{font:italic 600 var(--cxf) inherit;font-family:inherit;color:#4a2c10}
.cxpage table.stack td[data-label]::before{content:attr(data-label);display:block;font:700 calc(var(--cxf)*.58) "Cinzel",serif;letter-spacing:.16em;text-transform:uppercase;color:#8a5a1c;margin-top:.35em}
.cxpage td.ind sup{font-size:.6em}
.cxpage .opener{text-align:center;padding:1.2em .5em}
.cxpage .okick{font:700 calc(var(--cxf)*.65) "Cinzel",serif;letter-spacing:.3em;text-transform:uppercase;color:#8a5a1c}
.cxpage .onum{font:900 calc(var(--cxf)*3) "Cinzel Decorative","Cinzel",serif;color:#6e1f16;line-height:1.1}
.cxpage .ottl{font:900 calc(var(--cxf)*1.6)/1.15 "Cinzel Decorative","Cinzel",serif;color:#3b1c08;margin:.2em 0 .5em}
.cxpage .osub{font-style:italic;color:#5a3a1a}
.cxseal{text-align:center;color:#cfb27a;padding:48px 18px;font:400 19px/1.5 "Crimson Text",serif}
.cxseal .wax{width:96px;height:96px;margin:0 auto 18px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#c0473a,#7a1f16 60%,#3e0d08);
  display:flex;align-items:center;justify-content:center;color:#f2d48a;font:900 30px "Cinzel Decorative",serif;box-shadow:0 6px 18px rgba(0,0,0,.6)}
.cxseal b{display:block;font:700 22px "Cinzel",serif;color:#f2d48a;margin-bottom:6px}
#cxTabs[hidden]{display:none!important}
.cxnext{display:flex;gap:10px;justify-content:space-between;margin:6px 0 0}
.cxnext .cxb{flex:1}
.cxload{color:#cfb27a;text-align:center;padding:30px;font:italic 18px "Crimson Text",serif}
.cxpage .dv{white-space:nowrap}
.cxpage .dv img{height:1.25em;width:auto;vertical-align:-.28em;margin-right:.18em}
.cxpage td.title{display:flex!important;align-items:center;gap:.6em}
.cxpage .ent{display:grid;grid-template-columns:5.2em 1fr;gap:.75em;align-items:start;margin:0 0 1em;padding:.6em;border:1px solid #c9a86a;border-radius:10px;background:rgba(255,247,225,.5)}
.cxpage .ent > img{width:100%;border-radius:6px;box-shadow:0 3px 8px rgba(40,20,5,.55)}
.cxpage .ent .nm{font:700 calc(var(--cxf)*1.05) "Cinzel",serif;font-variant:small-caps;color:#3a1d0a;margin-bottom:.15em}
.cxpage .ent .es{line-height:1.45}
.cxpage .ent .br{font:700 calc(var(--cxf)*.68) "Cinzel",serif;letter-spacing:.12em;text-transform:uppercase;color:#7a1a12;margin:.45em 0 .1em}
.cxpage .ent ul{margin:.1em 0 0;padding-left:1.1em}
.cxpage .indimg{width:3.2em;border-radius:5px;box-shadow:0 2px 6px rgba(40,20,5,.5);flex:none}
.cxpage .land{border:2px solid rgba(110,70,25,.5);border-radius:10px;background:rgba(255,248,228,.7);padding:.7em;margin:0 0 .9em}
.cxpage .lhead{display:flex;gap:.8em;align-items:flex-start}
.cxpage .lback{width:32%;max-width:130px;border-radius:7px;box-shadow:0 3px 8px rgba(40,20,5,.55);flex:none}
.cxpage .lname{font:700 calc(var(--cxf)*1.1) "Cinzel",serif;color:#6e1f16}
.cxpage .lplace{font-style:italic;color:#6b4a22;margin-bottom:.3em}
.cxpage .lrow{margin:.15em 0}
.cxpage .lrow b{display:block;font:700 calc(var(--cxf)*.58) "Cinzel",serif;letter-spacing:.16em;text-transform:uppercase;color:#8a5a1c}
.cxpage .row.four{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin:.8em 0 0}
.cxpage .row.four .card{width:auto;min-width:0;max-width:none}
.cxpage .devrow{display:flex;gap:.9em;align-items:center;border-bottom:1px solid rgba(110,70,25,.35);padding:.6em 0}
.cxpage .devrow img{width:3.6em;height:3.6em;object-fit:contain;flex:none;filter:drop-shadow(0 2px 3px rgba(40,20,5,.45))}
.cxpage .muted{color:#5a3a1a;font-size:.92em}
.cxpage .devs{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin:.3em 0 1em;text-align:center}
.cxpage .devs img{width:100%;height:3em;object-fit:contain;filter:drop-shadow(0 2px 3px rgba(40,20,5,.45))}
.cxpage .devs span{display:block;font:700 calc(var(--cxf)*.5) "Cinzel",serif;letter-spacing:.04em;color:#5a3410;margin-top:3px}
.cxpage:has(> .ix){padding:10px 0 14px;overflow:hidden}
.ix{position:relative}
.ixnav{display:flex;align-items:center;gap:6px;padding:0 8px 8px}
.ixgo{flex:0 0 auto;width:2.1em;height:2.1em;border-radius:50%;border:2px solid #6b4517;background:#4a2a0c;color:#f2d48a;font:700 20px/1 "Cinzel",serif;padding:0}
.ixgo:disabled{opacity:.3}
.ixdots{flex:1;display:flex;flex-wrap:wrap;justify-content:center;gap:5px}
.ixdots i{width:9px;height:9px;border-radius:50%;background:rgba(110,70,25,.3)}
.ixdots i.on{background:#7a1a12;transform:scale(1.3)}
.ixtrack{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.ixtrack::-webkit-scrollbar{display:none}
.ixs{flex:0 0 100%;min-width:0;max-width:100%;scroll-snap-align:center;scroll-snap-stop:always;box-sizing:border-box;padding:0 14px}
.ixcard{position:relative;width:min(70%,42vh);margin:0 auto 12px}
.ixcard img{width:100%;display:block;border-radius:10px;box-shadow:0 6px 16px rgba(40,20,5,.6)}
.ixbadge{position:absolute;top:-8px;right:-14px;min-width:2.2em;height:2.2em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#c0473a,#7a1f16 60%,#3e0d08);color:#f2d48a;
  display:flex;align-items:center;justify-content:center;font:900 calc(var(--cxf)*.85) "Cinzel",serif;font-style:normal;box-shadow:0 3px 8px rgba(0,0,0,.5)}
.ixbox{position:relative;display:flex;align-items:center;gap:8px;border:2px solid #c9a86a;border-radius:12px;background:rgba(255,247,225,.65);padding:8px 10px;margin:0 0 10px}
.ixk{flex:0 0 auto;align-self:stretch;display:flex;align-items:center;justify-content:center;width:1.5em;border-right:1px solid rgba(110,70,25,.35);padding-right:6px;font:700 calc(var(--cxf)*1.1) serif;font-style:normal;color:#8a5a1c}
.ixbox.sc .ixk{color:#7a1a12}
.ixi{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:5px;justify-content:center}
.ixr{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px;align-items:center}
.srow{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:wrap}
.sv{font:700 calc(var(--cxf)*1.25) "Cinzel",serif;color:#3b1c08;white-space:nowrap}
.ic{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:calc(var(--cxf)*2.45);height:calc(var(--cxf)*2.45);flex:0 0 auto;cursor:pointer}
.ic img{max-width:100%;max-height:100%;display:block}
.ic.dv{border-radius:50%;background:radial-gradient(circle,#fff8e6 30%,#e7cf98);box-shadow:inset 0 0 0 2px #b08a45}
.ic.dv img{width:78%;height:78%;object-fit:contain;filter:drop-shadow(0 1px 2px rgba(40,20,5,.5))}
.ic.rs img{filter:drop-shadow(0 2px 3px rgba(40,20,5,.45))}
.ic.cd{width:calc(var(--cxf)*2.2)}
.ic.cd img{border-radius:4px;box-shadow:0 2px 5px rgba(40,20,5,.55)}
.ic.fan{width:calc(var(--cxf)*4.2);position:relative}
.ic.fan img{position:absolute;width:42%;border-radius:3px;box-shadow:0 2px 4px rgba(40,20,5,.55)}
.ic.fan img:nth-child(1){left:0;transform:rotate(-14deg)}.ic.fan img:nth-child(2){left:19%;transform:rotate(-5deg)}
.ic.fan img:nth-child(3){left:38%;transform:rotate(5deg)}.ic.fan img:nth-child(4){left:57%;transform:rotate(14deg)}
.ic.cg{width:calc(var(--cxf)*1.9);height:calc(var(--cxf)*2.55);border-radius:5px;border:2px solid #b08a45;background:linear-gradient(160deg,#5a3510,#2a1606);color:#f2d48a;font:700 calc(var(--cxf)*1.1) serif}
.ic.cg b{color:#f2d48a;font-weight:700}
.ic.cg.off{opacity:.35}
.ic.cg.ind{background:linear-gradient(160deg,#6e1f16,#2a0a06)}
.ic.none{font:700 calc(var(--cxf)*1.8) serif;color:#8a5a1c}
.tgt{display:inline-flex;align-items:center;justify-content:center;min-width:2em;height:2em;padding:0 .3em;border-radius:50%;border:3px double #7a1a12;color:#7a1a12}
.ixprize{flex:0 0 auto;font:900 calc(var(--cxf)*1.2) "Cinzel",serif;font-style:normal;color:#f2d48a;background:#4a2a0c;border-radius:10px;padding:.25em .4em;cursor:pointer}
.ixrules{margin:4px 0 0;text-align:center}
.ixrules summary{list-style:none;display:inline-block;cursor:pointer}
.ixrules summary::-webkit-details-marker{display:none}
.ixrules .wax{display:inline-flex;width:2.4em;height:2.4em;border-radius:50%;align-items:center;justify-content:center;font:900 calc(var(--cxf)*1.1) "Cinzel",serif;font-style:normal;color:#f2d48a;
  background:radial-gradient(circle at 35% 30%,#c0473a,#7a1f16 60%,#3e0d08);box-shadow:0 3px 8px rgba(0,0,0,.5)}
.ixrules[open] .wax{transform:scale(.85)}
.ixrules ul{text-align:left;margin:.6em 0 0;padding:.6em .8em .6em 1.8em;border:1px solid #c9a86a;border-radius:10px;background:rgba(255,247,225,.7)}
.ix0{padding:0 16px}
.ix0 h2.ph{font:700 calc(var(--cxf)*1.25)/1.2 "Cinzel",serif;color:#3b1c08;margin:.1em 0 .5em;text-align:center}
.ix0 .note-box{margin:0 0 10px}
.ixeg{display:flex;gap:10px;justify-content:center;margin-top:.5em}
.ixeg img{width:34%;border-radius:6px;box-shadow:0 3px 8px rgba(40,20,5,.5)}
.ixsub{font-style:italic;color:#5a3a1a;margin:.4em 0 .2em;text-align:center}
.ixtab{width:100%;border-collapse:collapse;margin:.3em 0 .8em;table-layout:fixed}
.ixtab th,.ixtab td{border:1px solid rgba(110,70,25,.45);text-align:center;padding:.2em 0;font:700 calc(var(--cxf)*.9) "Cinzel",serif}
.ixtab th{background:#4a2a0c;color:#f2d48a}
.ixtab tr>*:first-child{width:3.2em}
.ixtab td img{width:2.4em;display:block;margin:0 auto;border-radius:3px}
.ixtab .on{background:#7a1a12;color:#f2d48a}
.ixswipe{text-align:center;font:700 calc(var(--cxf)*.8) "Cinzel",serif;color:#8a5a1c;letter-spacing:.06em}
.ixtip{position:absolute;z-index:3;max-width:78%;transform:translate(-50%,-100%);background:#2a1606;color:#f2d48a;font:600 calc(var(--cxf)*.8)/1.3 "Crimson Text",serif;padding:.35em .7em;border-radius:8px;
  box-shadow:0 4px 12px rgba(0,0,0,.5);pointer-events:none;text-align:center}`;

const $e = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const cache = {};
async function fragment(p) {
  const name = (R.virtual && VPAGE[p]) || PAGE[p], key = (R.virtual && VPAGE[p] ? 'v' : '') + p;
  if (cache[key]) return cache[key];
  const r = await fetch((R.base || '') + 'codex/' + name + '.html?v=' + BUILD, { cache: 'no-cache' });
  if (!r.ok) throw new Error('page ' + p);
  const html = (await r.text()).replace(/src="(codex\/img\/[^"]+)"/g, (m, u) => 'src="' + (R.base || '') + u + '?v=' + BUILD + '"');
  return (cache[key] = html);
}


/* The Industries: one Industry per screen; swipe or tap ‹ ›; tap any picture for its name */
function wireIx(body) {
  const ix = body.querySelector('.ix'); if (!ix) return;
  const tr = ix.querySelector('.ixtrack'), dots = [...ix.querySelectorAll('.ixdots i')], tip = ix.querySelector('.ixtip'), n = dots.length;
  const go = ix.querySelectorAll('.ixgo');
  let at = 0;
  try { at = Math.min(n - 1, Math.max(0, +localStorage.getItem('ie-ind') || 0)); } catch (e) {}
  const mark = i => { at = i; dots.forEach((d, k) => d.classList.toggle('on', k === i)); go[0].disabled = i === 0; go[1].disabled = i === n - 1;
    try { localStorage.setItem('ie-ind', i); } catch (e) {} };
  const to = (i, smooth) => { i = Math.max(0, Math.min(n - 1, i)); tr.scrollTo({ left: i * tr.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); mark(i); };
  requestAnimationFrame(() => to(at, false));
  let t; tr.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const i = Math.round(tr.scrollLeft / tr.clientWidth); if (i !== at) mark(i); tip.hidden = true; }, 80); }, { passive: true });
  go.forEach(b => b.onclick = () => to(at + +b.dataset.d, true));
  ix.querySelector('.ixdots').onclick = e => { const d = e.target.closest('i'); if (d) to(+d.dataset.i, true); };
  let ht;
  ix.addEventListener('click', e => {
    const el = e.target.closest('[data-n]'); if (!el || !ix.contains(el)) return;
    const a = el.getBoundingClientRect(), b = ix.getBoundingClientRect();
    tip.textContent = el.dataset.n; tip.hidden = false;
    tip.style.left = Math.max(80, Math.min(b.width - 80, a.left - b.left + a.width / 2)) + 'px'; tip.style.top = (a.top - b.top - 6) + 'px';
    clearTimeout(ht); ht = setTimeout(() => { tip.hidden = true; }, 1800);
  });
  ixFit = () => to(at, false);
}
let ixFit = null; addEventListener('resize', () => ixFit && ixFit());

let W = null, opts = null, cur = null, size = 19, lastY = 0;
function build() {
  if (W) return;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  try { size = +localStorage.getItem('ie-codex-size') || 19; } catch (e) {}
  W = $e('div', 'cxw'); W.hidden = true;
  W.innerHTML = `<div class="cxtop"><div class="cxh"><div class="cxk">Player Aids</div><div class="cxt" id="cxTitle"></div></div>
    <button class="cxb" id="cxSmall" aria-label="Smaller text">A−</button><button class="cxb" id="cxBig" aria-label="Larger text">A+</button>
    <button class="cxb" id="cxClose">Return</button></div>
    <div class="cxtabs" id="cxTabs" role="tablist" hidden></div><div class="cxbody" id="cxBody"></div>`;
  document.body.appendChild(W);
  W.querySelector('#cxClose').onclick = () => R.close();
  W.querySelector('#cxSmall').onclick = () => setSize(size - 2);
  W.querySelector('#cxBig').onclick = () => setSize(size + 2);
  W.querySelector('#cxTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.id); });
  setSize(size);
}
function setSize(n) {
  size = Math.max(15, Math.min(29, n)); W.style.setProperty('--cxf', size + 'px');
  try { localStorage.setItem('ie-codex-size', size); } catch (e) {}
}
const held = ch => ch.pages.filter(p => opts.pages.includes(p));
const isNew = ch => held(ch).some(p => !opts.seen.includes(p));
function tabs() {
  W.querySelector("#cxTabs").innerHTML = CHAPTERS.filter(ch => !ch.herald || held(ch).length).map(ch => {
    const has = held(ch).length;
    return `<button role="tab" data-id="${ch.id}" class="cxtab${ch.id === cur ? ' on' : ''}${has ? '' : ' sealed'}${has && isNew(ch) ? ' new' : ''}">${has ? '' : '🔒 '}${ch.tab}</button>`;
  }).join('');
  const on = W.querySelector('.cxtab.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
}
async function show(id) {
  if (id === 'score') { id = 'inds'; try { localStorage.setItem('ie-ind', 0); } catch (e) {} }   // the Scoring Reference now opens The Industries
  const ch = CHAPTERS.find(c => c.id === id) || CHAPTERS[0]; cur = ch.id;
  if (held(ch).length && opts.onShow) opts.onShow(ch.id);   // the Device remembers the last chapter read
  W.querySelector('#cxTitle').textContent = ch.title; tabs();
  const body = W.querySelector('#cxBody'); body.scrollTop = 0;
  const pages = held(ch);
  if (!pages.length && ch.herald) { body.innerHTML = `<div class="cxseal"><div class="wax">⚙</div><b>${ch.title}</b>Spoken by the Herald as the Initiates gather.</div>`; return; }
  if (!pages.length) {
    body.innerHTML = `<div class="cxseal"><div class="wax">⚙</div><b>${ch.title}</b>Sealed until ${ch.until}.</div>`; return;
  }
  body.innerHTML = '<div class="cxload">Unrolling the page…</div>';
  try {
    const parts = await Promise.all(pages.map(fragment));
    if (cur !== ch.id) return;
    body.innerHTML = parts.map(h => `<article class="cxpage">${h}</article>`).join('');
    const PT = {4:19,5:21,6:24,7:24,8:25,9:26,10:28}[opts.players];   // the Philanthropist's starting score for this game
    body.querySelectorAll('[data-from]').forEach(e => { if (!G(e.dataset.from).some(p => opts.pages.includes(p))) e.remove(); });   // not yet proclaimed
    body.querySelectorAll('.philT').forEach(b => { b.textContent = PT ? PT : b.classList.contains('tgt') ? '?' : 'the number the Chairman gives you'; });
    const DT = {4:6,5:5,6:5,7:4,8:4,9:3,10:3}[opts.players];   // the Detective's points per right name
    body.querySelectorAll('.detT').forEach(b => { if (DT) b.textContent = DT; });
    if (opts.players) body.querySelectorAll('.ixtab [data-p="' + opts.players + '"]').forEach(c => c.classList.add('on'));
    wireIx(body);
  } catch (e) { body.innerHTML = navigator.onLine === false ? '<div class="cxseal"><b>Not kept on this Device yet</b>This chapter will be kept for use offline as soon as the Device is back online.</div>' : '<div class="cxseal">The Player Aids could not be opened. Check your connection and try again.</div>'; return; }
  const i = CHAPTERS.indexOf(ch), open = CHAPTERS.filter(c => held(c).length && !c.aid);
  const k = open.indexOf(ch), prev = open[k - 1], nx = ch.next && CHAPTERS.find(c => c.id === ch.next), next = nx && held(nx).length ? nx : open[k + 1];
  const nav = $e('div', 'cxnext', (prev ? `<button class="cxb" data-go="${prev.id}">‹ ${prev.tab}</button>` : '') + (next ? `<button class="cxb" data-go="${next.id}">${next.tab} ›</button>` : ''));
  nav.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.go); });
  if (!ch.aid) body.appendChild(nav);   // a Player Aid sheet stands alone: Return goes home
  pages.forEach(p => { if (!opts.seen.includes(p)) { opts.seen.push(p); opts.onSeen && opts.onSeen(p); } });
  tabs();
}

const R = {
  CHAPTERS, pagesAt, GROUP, base: '',
  /* opts: { pages: [earned page numbers], seen: [pages already read], players: seats at this table, onSeen(page), onShow(chapter id), onClose(), start: chapter id, scroll: px } */
  open(o) {
    build(); opts = Object.assign({ pages: [], seen: [] }, o); opts.seen = opts.seen.slice();
    const firstNew = CHAPTERS.find(c => held(c).length && isNew(c)), first = CHAPTERS.find(c => held(c).length);
    W.hidden = false;
    const y = +o.scroll || 0;
    return show(opts.start || (firstNew || first || CHAPTERS[0]).id).then(() => { if (y) W.querySelector('#cxBody').scrollTop = y; });
  },
  close() { if (!W || W.hidden) return; lastY = W.querySelector('#cxBody').scrollTop; W.hidden = true; opts && opts.onClose && opts.onClose(); },
  get isOpen() { return !!W && !W.hidden; },
  AIDS: CHAPTERS.filter(c => c.aid).map(c => ({ id: c.id, label: c.aid, pages: c.pages, until: c.until })),
  /* where the reader is, so the Device can reopen it there after the screen has been off */
  get chapter() { return cur; },
  get scrollTop() { return !W ? 0 : W.hidden ? lastY : W.querySelector('#cxBody').scrollTop; },
  /* fetch the earned pages and their pictures now, so the Device keeps them for use without a connection */
  async prefetch(pages) {
    for (const p of pages) { if (!PAGE[p]) continue;
      try { const h = await fragment(p); (h.match(/src="([^"]+)"/g) || []).forEach(m => { const u = m.slice(5, -1); fetch(u).catch(() => {}); }); } catch (e) {} }
  }
};
window.CodexReader = R;
})();
