/* Industry & Espionage — keep the screen awake (the Chairman's device, the players' phones, the Port clock).
   The Screen Wake Lock where the browser has it; otherwise (older iPhones, and iPhone Home Screen apps before iOS 18.4)
   a tiny silent video playing in a loop, which phones treat as "something is playing" and so do not dim.
   Both need one touch on the page first; the lock is taken again whenever the page comes back into view. */
(function (root) {
  const SRC = new URL('awake.mp4', document.currentScript ? document.currentScript.src : location.href).href;
  let want = false, lock = null, vid = null;
  async function take() {
    if (!want || document.visibilityState !== 'visible') return;
    if ('wakeLock' in navigator) {
      if (lock) return;
      try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); return; } catch (e) {}
    }
    if (!vid) {
      vid = document.createElement('video');
      vid.setAttribute('playsinline', ''); vid.setAttribute('muted', ''); vid.muted = true; vid.loop = true; vid.src = SRC;
      vid.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0;pointer-events:none;left:0;top:0';
      document.body.appendChild(vid);
    }
    try { await vid.play(); } catch (e) {}
  }
  function start() { want = true; take(); }
  function stop() { want = false; try { lock && lock.release(); } catch (e) {} lock = null; try { vid && vid.pause(); } catch (e) {} }
  document.addEventListener('visibilitychange', take);
  // a touch is what browsers need before they allow either: take it again on any touch if it has been lost
  document.addEventListener('pointerdown', () => { if (want && !lock && (!vid || vid.paused)) take(); }, { passive: true });
  root.IEAwake = { start, stop, held: () => !!lock || !!(vid && !vid.paused) };
})(window);
