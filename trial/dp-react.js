/* 試験版・優先1: 作品ごとに1つだけの小さな反応。
 * どれも pointerdown(押した瞬間)に始まり、遷移やリンクは反応を待たない。
 * トップの円では「見る」を押した時に正面の作品の反応、作品一覧では各作品の主ボタン(1つ目のリンク)で反応する。
 */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  const SHEEP = '<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#fff"><circle cx="11" cy="15" r="7"/><circle cx="20" cy="11" r="8"/><circle cx="29" cy="15" r="7"/><circle cx="9" cy="24" r="6"/><circle cx="31" cy="24" r="6"/><circle cx="20" cy="30" r="10"/></g>'
    + '<ellipse cx="7" cy="22" rx="4.5" ry="2.4" fill="#3b3433" transform="rotate(-20 7 22)"/><ellipse cx="33" cy="22" rx="4.5" ry="2.4" fill="#3b3433" transform="rotate(20 33 22)"/>'
    + '<ellipse cx="20" cy="25" rx="8" ry="9.5" fill="#3b3433"/><circle cx="16.6" cy="23.5" r="1.6" fill="#fff"/><circle cx="23.4" cy="23.5" r="1.6" fill="#fff"/>'
    + '<ellipse cx="20" cy="30" rx="2.2" ry="1.2" fill="#6b605e"/></svg>';

  // ---- 反応 ----
  // BOWFLIT: 押している間は矢が左へ引かれ、離すと右へ飛ぶ(研究 components/release-button.js)
  function release(btn, arrow) {
    if (!arrow || !arrow.animate || btn.__dpRel) return; btn.__dpRel = true;
    arrow.classList.add('dp-arrow');
    let held = null, sx = 0, sy = 0;
    const cancel = () => { if (held) { held.cancel(); held = null; } };
    btn.addEventListener('pointerdown', e => {
      if (reduce.matches || e.button || !btn.dataset.dpArrow) return;
      sx = e.clientX; sy = e.clientY;
      held = arrow.animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }], { duration: 120, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'forwards' });
    });
    btn.addEventListener('pointermove', e => { if (held && (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10)) cancel(); });
    btn.addEventListener('pointercancel', cancel); btn.addEventListener('pointerleave', cancel);
    btn.addEventListener('pointerup', () => {
      if (!held) return; cancel();
      arrow.animate([
        { transform: 'translateX(-5px)', opacity: 1, offset: 0 },
        { transform: 'translateX(22px)', opacity: 0, offset: .55 },
        { transform: 'translateX(-8px)', opacity: 0, offset: .56 },
        { transform: 'none', opacity: 1, offset: 1 }
      ], { duration: 360, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
  }
  // FLASHPASS: アイコンに判が押される
  function stamp(box) {
    if (!box) return;
    let s = box.querySelector(':scope > .dp-stamp');
    if (!s) { s = document.createElement('span'); s.className = 'dp-stamp'; s.textContent = 'PASS'; s.setAttribute('aria-hidden', 'true'); box.append(s); }
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    box.style.setProperty('--sz', box.clientWidth + 'px');
    clearTimeout(s.__t); clearTimeout(s.__t2);
    s.className = 'dp-stamp'; void s.offsetWidth; s.classList.add('is-on');
    s.__t = setTimeout(() => { s.className = 'dp-stamp is-off'; void s.offsetWidth; s.classList.add('is-gone'); s.__t2 = setTimeout(() => { s.className = 'dp-stamp'; }, 320); }, 1600);
  }
  // まよナビ: アイコンの陰から羊がのぞく
  function peek(box) {
    if (!box) return;
    let s = box.querySelector(':scope > .dp-sheep');
    if (!s) { s = document.createElement('span'); s.className = 'dp-sheep'; s.innerHTML = SHEEP; box.append(s); void s.offsetWidth; }
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    clearTimeout(s.__t); s.classList.add('is-on');
    s.__t = setTimeout(() => s.classList.remove('is-on'), 1100);
  }
  // YouTube: 再生マークが一時停止に
  function pause(el) { if (!el) return; clearTimeout(el.__t); el.classList.add('is-paused'); el.__t = setTimeout(() => el.classList.remove('is-paused'), 900); }

  const onPress = (el, fn) => el.addEventListener('pointerdown', e => { if (!e.button) fn(); });

  // ---- トップの円 ----
  const ring = document.getElementById('dp-ring');
  if (ring) {
    const open = ring.querySelector('.dr-open'), arrow = open && open.querySelector('span[aria-hidden]');
    const frontName = () => { const f = ring.querySelector('.dr-item.is-front'); return f ? f.getAttribute('aria-label') : ''; };
    const frontTile = () => ring.querySelector('.dr-item.is-front > .tile');
    if (open) {
      release(open, arrow);
      // 正面が BOWFLIT の時だけ矢を放つ
      const sync = () => { if (frontName() === 'BOWFLIT') open.dataset.dpArrow = '1'; else delete open.dataset.dpArrow; };
      new MutationObserver(sync).observe(ring.querySelector('.dr-stage'), { attributes: true, subtree: true, attributeFilter: ['class'] });
      sync();
      onPress(open, () => { const n = frontName(); if (n === 'FLASHPASS') stamp(frontTile()); else if (n === 'まよナビ') peek(frontTile()); });
    }
  }

  // ---- 作品一覧(後から組み立てられるので、できるのを待つ) ----
  function works() {
    const card = id => document.getElementById('w-' + id);
    const main = c => c && c.querySelector('.wk-links .wk-link');
    const b = main(card('bowflit'));
    if (b) { b.dataset.dpArrow = '1'; release(b, b.querySelector('span[aria-hidden]')); }
    const f = main(card('flashpass'));
    if (f) onPress(f, () => stamp(card('flashpass').querySelector('.wk-icon')));
    const m = main(card('mayonavi'));
    if (m) onPress(m, () => peek(card('mayonavi').querySelector('.wk-icon')));
    const roy = card('roy');
    if (roy) {
      const yt = [...roy.querySelectorAll('.wk-link')].find(a => /youtube\.com/.test(a.href));
      const img = yt && yt.querySelector('img');
      if (img) {
        const mk = document.createElement('span'); mk.className = 'dp-yt'; mk.setAttribute('aria-hidden', 'true'); mk.innerHTML = '<i class="dp-play"></i>';
        img.replaceWith(mk); onPress(yt, () => pause(yt));
      }
      // ROY: スクロール中だけ向きに合わせて少し傾く(止まると戻る)
      const face = roy.querySelector('.wk-roy-face');
      if (face && !reduce.matches) {
        let lastY = scrollY, stop = 0, raf = 0;
        addEventListener('scroll', () => {
          if (raf) return;
          raf = requestAnimationFrame(() => {
            raf = 0; const dy = scrollY - lastY; lastY = scrollY;
            const r = roy.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
            face.style.setProperty('--dp-tilt', Math.max(-3, Math.min(3, dy * .15)).toFixed(2));
            clearTimeout(stop); stop = setTimeout(() => face.style.setProperty('--dp-tilt', 0), 160);
          });
        }, { passive: true });
      }
    }
    return !!(b || f || m || roy);
  }
  if (!works()) {
    const mo = new MutationObserver(() => { if (works()) mo.disconnect(); });
    mo.observe(document.getElementById('works') || document.body, { childList: true, subtree: true });
  }
})();
