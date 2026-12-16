/* 試験版・第2段階の下地(見た目はほぼ変えない)
 * 1. 押した瞬間の沈み込み(研究 components/press.js を移植。iOS の :active の遅れを避ける)
 * (theme-colorの切り替えは保留になったので v3 では外した)
 */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');

  // ---- 1. 押下の沈み込み ----
  function press(el) {
    if (!el || el.__dpPress) return;
    el.__dpPress = true; el.classList.add('dp-press');
    let sx = 0, sy = 0, id = null;
    const up = () => { el.classList.remove('is-pressed'); id = null; };
    el.addEventListener('pointerdown', e => { if (e.button) return; id = e.pointerId; sx = e.clientX; sy = e.clientY; el.classList.add('is-pressed'); });
    el.addEventListener('pointermove', e => { if (id === e.pointerId && (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10)) up(); });
    ['pointerup', 'pointercancel', 'pointerleave', 'blur', 'keyup'].forEach(t => el.addEventListener(t, up));
    el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') el.classList.add('is-pressed'); });
  }
  const SEL = '.dp-btn,.wk-link,.wk-index a,.ct-btn,.ct-sns a,.dp-end .mail button,.lnk,.dv-vote,.dv-watch,#mg-tour .dp-sns a,#mg-tour .mg-hud nav button,.dp-menu-btn,.dp-menu a,.dp-contact .dp-btn';
  const scan = root => (root.querySelectorAll ? root.querySelectorAll(SEL) : []).forEach(press);
  scan(document);
  // 作品一覧や展示の画面は後から組み立てられるので、増えた分にも付ける
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) { if (n.matches && n.matches(SEL)) press(n); scan(n); } })))
    .observe(document.body, { childList: true, subtree: true });

})();
