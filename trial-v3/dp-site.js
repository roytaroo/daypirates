/* DAYPIRATES 試験版 v3 — メニュー・ページ末尾の連絡先・情報ページの組み立て
 * 中身は dp-data.js(window.DP)だけから作る。ニュースや段階を足す時は dp-data.js を書き換える。
 */
(() => {
  const D = window.DP; if (!D) return;
  const page = document.documentElement.dataset.page || 'top';
  const onTop = page === 'top';
  const reduce = matchMedia('(prefers-reduced-motion:reduce)');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const work = id => D.works.find(w => w.id === id);
  const icon = (w, s) => w.icon
    ? `<span class="ico" style="--s:${s}px;--c:${w.color}"><img src="${w.icon}" alt="" width="${s}" height="${s}" loading="lazy"></span>`
    : `<span class="ico is-temp" style="--s:${s}px;--c:${w.color};--k:${w.ink}" title="仮のアイコン">${esc(w.mono)}</span>`;
  const md = d => { const [y, m, dd] = d.split('-'); return { y, md: `${m}.${dd}` }; };
  const MAIL = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>';
  const XICON = (D.sns.find(s => s.c === 'is-x') || {}).ic || '';

  // ---- コピー(メール) ----
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (_) {}
    const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} t.remove(); return ok;
  }
  function bindCopy(btn) {
    btn.addEventListener('click', async () => {
      if (!(await copy(D.mail))) { location.href = 'mailto:' + D.mail; return; }
      btn.classList.add('is-done'); const lab = btn.querySelector('i'); const was = lab && lab.textContent; if (lab) lab.textContent = 'コピーしました';
      clearTimeout(btn._t); btn._t = setTimeout(() => { btn.classList.remove('is-done'); if (lab) lab.textContent = was; }, 1800);
    });
  }

  // ---- メニュー ----
  const latest = D.news[0] ? md(D.news[0].date).md : '';
  const here = { news: 'news', roadmap: 'roadmap', about: 'about', contact: 'contact' }[page];
  const rows = [
    { k: 'works', en: 'WORKS', jp: '作品', href: onTop ? '#works' : './#works', meta: String(D.works.length).padStart(2, '0') },
    { k: 'news', en: 'NEWS', jp: 'ニュース', href: './news.html', meta: latest },
    { k: 'roadmap', en: 'ROADMAP', jp: '開発の状況', href: './roadmap.html', meta: '' },
    { k: 'gallery', en: 'GALLERY', jp: '制作物の展示', soon: true },
    { k: 'about', en: 'ABOUT', jp: 'DAYPIRATESについて', href: './about.html', meta: '' }
  ];
  let n = 0;
  const dlg = document.createElement('dialog'); dlg.className = 'dp-menu'; dlg.setAttribute('aria-label', 'メニュー');
  dlg.innerHTML = `<div class="dm-sheet dp-glass"><div class="dm-head"><h2>Menu</h2><button type="button" class="dp-x" data-close aria-label="閉じる"></button></div>
    <ol>${rows.map((r, i) => `<li>${r.soon
      ? `<span class="dm-row is-soon" style="--n:${n++}" aria-disabled="true"><span class="n">0${i + 1}</span><span><b>${r.en}</b><small>${r.jp}</small></span><em>準備中</em></span>`
      : `<a class="dm-row" style="--n:${n++}" href="${r.href}"${r.k === here ? ' aria-current="page"' : ''}><span class="n">0${i + 1}</span><span><b>${r.en}</b><small>${r.jp}</small></span><em>${esc(r.meta)}</em></a>`}</li>`).join('')}</ol>
    <div class="dm-pair">
      <a href="${onTop ? '#w-roy' : './#w-roy'}" style="--n:${n++}"><b>ROY</b><small>ゲーム実況・配信</small><img class="face" src="../media/roy-pink.webp" alt="" width="64" height="64"></a>
      <a href="./contact.html" style="--n:${n++}"${here === 'contact' ? ' aria-current="page"' : ''}><b>CONTACT</b><small>お問い合わせ</small><span class="ml">${MAIL}</span></a>
    </div>
    <ul class="dm-sns" aria-label="SNS">${D.sns.filter(s => s.c !== 'is-ml').map(s => `<li><a class="${s.c}" href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.name)}">${s.ic}</a></li>`).join('')}</ul>
    <p class="dm-cap">© DAYPIRATES</p></div>`;
  document.body.append(dlg);
  let opener = null;
  function openMenu(btn) {
    opener = btn; dlg.showModal(); btn && btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => requestAnimationFrame(() => dlg.classList.add('is-in')));
  }
  function closeMenu() {
    if (!dlg.open) return; dlg.classList.remove('is-in'); opener && opener.setAttribute('aria-expanded', 'false');
    setTimeout(() => { dlg.close(); opener && opener.focus({ preventScroll: true }); }, reduce.matches ? 120 : 260);
  }
  dlg.addEventListener('cancel', e => { e.preventDefault(); closeMenu(); });
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-close]')) { closeMenu(); return; }
    const a = e.target.closest('a[href^="#"]'); if (a) { closeMenu(); }
  });
  const menuBtn = () => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'dp-menu-btn';
    b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<span>MENU</span><i aria-hidden="true"></i>'; b.addEventListener('click', () => openMenu(b)); return b;
  };
  if (onTop) { const nav = document.querySelector('#mg-tour .mg-hud nav'); if (nav) nav.append(menuBtn()); }
  else { const nav = document.querySelector('.pg-hud nav'); if (nav) nav.append(menuBtn()); }

  // ---- どのページにも置く末尾 ----
  const end = document.createElement('footer'); end.className = 'dp-end';
  end.innerHTML = `<div class="in"><div class="mail"><p>CONTACT</p><button type="button" aria-label="メールアドレスをコピー">${esc(D.mail)}<i>コピー</i></button></div>
    <nav aria-label="ページ"><ul><li><a href="${onTop ? '#works' : './#works'}">WORKS</a></li><li><a href="./news.html">NEWS</a></li><li><a href="./roadmap.html">ROADMAP</a></li><li><a href="./about.html">ABOUT</a></li><li><a href="./contact.html">CONTACT</a></li><li><a href="${D.x}" target="_blank" rel="noopener noreferrer">X ↗</a></li></ul></nav>
    ${onTop ? '' : '<div class="cp"><span>© DAYPIRATES</span><a href="./"><img src="../media/daypirates.webp" alt="DAYPIRATES トップへ" width="1400" height="466" loading="lazy"></a></div>'}</div>`;
  if (onTop) { const f = document.querySelector('.wk-foot'); f && f.before(end); } else document.body.append(end);
  bindCopy(end.querySelector('.mail button'));

  if (onTop) return;

  // ===================== 情報ページ =====================
  addEventListener('keydown', e => { if (e.key === 'Tab') document.documentElement.classList.add('kbd'); });
  addEventListener('pointerdown', () => document.documentElement.classList.remove('kbd'));
  const hud = document.querySelector('.pg-hud');
  const onScroll = () => hud && hud.style.setProperty('--hudbg', scrollY > 40 ? 1 : 0);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const main = document.querySelector('.pg-main');

  if (page === 'news') {
    const L = main.querySelector('.nw-list');
    L.innerHTML = D.news.map((it, i) => {
      const w = it.work && work(it.work), d = md(it.date);
      const t = it.link ? `<a href="${it.link}" target="_blank" rel="noopener noreferrer">${esc(it.title)} ↗</a>` : esc(it.title);
      return `<li class="nw-item rv${i === 0 ? ' is-top' : ''}"><p class="nw-date"><time datetime="${it.date}">${d.md}</time><small>${d.y}</small></p>
        <div class="nw-body"><div class="nw-meta">${w ? `<span class="tag" style="--c:${w.color}">${esc(w.name)}</span>` : '<span class="tag" style="--c:#fff">DAYPIRATES</span>'}
        ${it.src ? `<span class="src">${esc(it.src)}より</span>` : ''}${it.draft ? '<span class="tmp">仮データ</span>' : ''}</div>
        <h3 class="nw-title">${t}</h3></div></li>`;
    }).join('');
    main.querySelector('.nw-x .hd i').innerHTML = XICON;
  }

  if (page === 'roadmap') {
    const L = main.querySelector('.rm-list');
    const LOOP = '<svg class="rm-loop" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.5-3.6M13 2.5v2.6h-2.6"/></svg>';
    L.innerHTML = D.roadmap.map(r => {
      const w = work(r.work), now = r.steps.findIndex(s => s.state === 'now'), N = r.steps.length;
      const p = N > 1 ? now / (N - 1) : 0;
      return `<li class="rm-item rv" style="--c:${w.color};--k:${w.ink}">
        <div class="rm-head">${icon(w, 48)}<div><h3>${esc(w.name)}</h3><small>${esc(w.genre)}</small></div><span class="st">${esc(w.status)}</span></div>
        <ol class="rm-track" style="--n:${N};--p:${p}" aria-label="${esc(w.name)}の段階">${r.steps.map((s, i) => `<li class="rm-step ${s.state}"${s.state === 'now' ? ' aria-current="step"' : ''}>
          <span class="rm-dot" aria-hidden="true"></span><span>${i === now && r.versions ? `<span class="rm-ver" aria-hidden="true">${'<i></i>'.repeat(r.versions)}</span>` : ''}<b>${esc(s.label)}${i === now && r.loop ? LOOP : ''}</b>${s.sub ? `<small>${esc(s.sub)}</small>` : ''}${s.when ? `<small>${esc(s.when)}</small>` : ''}</span></li>`).join('')}</ol>
        <p class="rm-note">${esc(r.note)}</p></li>`;
    }).join('');
  }

  if (page === 'about') {
    const forms = [['GAME', 'ゲーム'], ['APP', 'アプリ'], ['WEB', 'Webサービス'], ['SOFTWARE', 'ソフトウェア']];
    main.querySelector('.ab-forms').innerHTML = forms.map(([k, jp]) => `<li class="ab-form rv"><h3>${k}<small>${jp}</small></h3>
      <ul class="works">${D.works.filter(w => w.kind === k).map(w => {
        const inner = `${icon(w, 44)}<span><b>${esc(w.name)}</b><small>${esc(w.genre)}・${esc(w.status)}</small></span>`;
        return `<li>${w.url ? `<a href="${w.url}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<span class="w">${inner}</span>`}</li>`;
      }).join('')}</ul></li>`).join('');
  }

  // ABOUT: 作業机。キーを押すと、その作品が机の画面に映る(だいき支給の絵。画面3つは透明に抜いてある)
  const desk = page === 'about' && main.querySelector('.ab-desk');
  if (desk) {
    const st = desk.querySelector('.dk-stage'), mon = desk.querySelector('.dk-mon'), ph = desk.querySelector('.dk-ph'), crt = desk.querySelector('.dk-crt');
    const KEYS = { mayonavi: [80.551, 67.906, 5.685, 9.671], flashpass: [85.518, 69.394, 6.104, 10.096], bowflit: [90.664, 70.882, 6.224, 10.521] }; // 絵から切り抜いたキーの位置(%)
    // 画面は絵の中で少し斜め。透明な穴の四隅(元画像1671x941のpx)に、画面を射影変換でぴったり合わせる
    const QUAD = { mon: [[511, 234], [1135, 233], [1138, 551], [509, 551]], crt: [[1268, 332], [1506, 343], [1491, 543], [1251, 522]], ph: [[342, 415], [445, 415], [448, 644], [339, 643]] };
    const GROW = { mon: .035, crt: .14, ph: .11 }; // 穴(角が丸い)を全部覆う大きさ
    function homo(w, h, q) { // (0,0)-(w,h) の長方形を四角形 q に写す matrix3d
      const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, dx1 = x1 - x2, dx2 = x3 - x2, dy1 = y1 - y2, dy2 = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
      const den = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / den, hh = (dx1 * sy - sx * dy1) / den;
      const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3;
      return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${x0},${y0},0,1)`;
    }
    function place() {
      const k = st.clientWidth / 1671;
      [['mon', mon], ['crt', crt], ['ph', ph]].forEach(([n, el]) => {
        const q = QUAD[n], cx = q.reduce((s, p) => s + p[0], 0) / 4, cy = q.reduce((s, p) => s + p[1], 0) / 4, gr = 1 + GROW[n];
        el.style.transform = homo(el.offsetWidth, el.offsetHeight, q.map(([x, y]) => [(cx + (x - cx) * gr) * k, (cy + (y - cy) * gr) * k]));
      });
    }
    new ResizeObserver(place).observe(st);
    const SCR = {
      bowflit: { mon: '../media/bowflit-1.webp', ph: './media/bowflit-phone-1.webp', line: '弓だけで戦う、Minecraft の対戦ゲーム。' },
      flashpass: { mon: null, ph: '../media/room-1-2.webp', line: '暗記と学習を支えるアプリ。開発中。' },
      mayonavi: { mon: null, ph: '../media/mayonavi-1.webp', line: '迷う時間を、冒険の時間に。' }
    };
    const order = ['mayonavi', 'flashpass', 'bowflit'];
    const pick = desk.querySelector('.dk-pick');
    pick.innerHTML = order.map(id => { const w = work(id); return `<button type="button" class="dk-chip" data-k="${id}" aria-pressed="false" style="--c:${w.color}">${icon(w, 28)}<span>${esc(w.name)}</span></button>`; }).join('');
    order.forEach(id => {
      const [l, t, ww, hh] = KEYS[id], b = document.createElement('button');
      b.type = 'button'; b.className = 'dk-key'; b.dataset.k = id; b.setAttribute('aria-label', work(id).name + 'を画面に映す'); b.tabIndex = -1;
      b.style.cssText = `left:${l}%;top:${t}%;width:${ww}%;height:${hh}%`; b.innerHTML = `<img src="./media/desk-key-${id}.webp" alt="">`;
      st.append(b);
    });
    // テレビはずっとROYの動画のサムネ(トップのテレビと同じ)
    const TV = [1, 2, 3, 4].map(i => `../media/room-8-${i}.webp`); let tv = 0;
    crt.innerHTML = TV.map((s, i) => `<img src="${s}" alt="" loading="lazy"${i ? '' : ' class="on"'}>`).join('');
    if (!reduce.matches) setInterval(() => { const im = crt.children, old = im[tv]; old.classList.replace('on', 'was'); tv = (tv + 1) % im.length; im[tv].classList.add('on'); setTimeout(() => old.classList.remove('was'), 600); }, 3600); // 新しい方を上から重ねる(半透明どうしで暗くならないように)
    const card = w => `<div class="dk-card" style="--c:${w.color};--k:${w.ink}">${icon(w, 64)}<p><b>${esc(w.name)}</b><small>${esc(SCR[w.id].line)}</small></p></div>`;
    let cur = '';
    function show(id) {
      if (id === cur) return; cur = id; const w = work(id), s = SCR[id];
      desk.querySelectorAll('[data-k]').forEach(b => { const on = b.dataset.k === id; b.classList.toggle('is-on', on); if (b.classList.contains('dk-chip')) b.setAttribute('aria-pressed', on); });
      const swap = (el, html) => { const n = document.createElement('div'); n.className = 'dk-layer'; n.innerHTML = html; el.append(n);
        requestAnimationFrame(() => requestAnimationFrame(() => n.classList.add('on'))); [...el.children].slice(0, -1).forEach(o => { o.classList.remove('on'); setTimeout(() => o.remove(), 400); }); };
      swap(mon, s.mon ? `<img src="${s.mon}" alt="${esc(w.name)}の画面">` : card(w));
      swap(ph, s.ph ? `<img src="${s.ph}" alt="${esc(w.name)}の画面">` : `<div class="dk-tile" style="--c:${w.color}">${icon(w, 40)}</div>`);
    }
    const press = b => { b.classList.add('is-down'); setTimeout(() => b.classList.remove('is-down'), 160); show(b.dataset.k);
      const key = st.querySelector(`.dk-key[data-k="${b.dataset.k}"]`); if (key && key !== b) { key.classList.add('is-down'); setTimeout(() => key.classList.remove('is-down'), 160); } };
    desk.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) press(b); });
    show('bowflit');
  }

  if (page === 'contact') {
    main.querySelector('.ct-addr').innerHTML = esc(D.mail).replace('@', '<span>@</span>');
    main.querySelector('.is-mail').href = 'mailto:' + D.mail;
    const cb = main.querySelector('.is-copy');
    cb.addEventListener('click', async () => {
      if (!(await copy(D.mail))) { location.href = 'mailto:' + D.mail; return; }
      cb.classList.add('is-done'); clearTimeout(cb._t); cb._t = setTimeout(() => cb.classList.remove('is-done'), 1800);
    });
    main.querySelector('.ct-sns').innerHTML = D.sns.filter(s => s.c !== 'is-ml').map(s => `<li><a href="${s.href}" target="_blank" rel="noopener noreferrer"><span class="i ${s.c}">${s.ic}</span><span><b>${esc(s.name).replace('クラフターズ', 'クラフターズ<wbr>')}</b><small>${esc(s.sub)}</small></span></a></li>`).join('');
  }

  // 巨大な英字は横幅に収める(はみ出す時だけ縮める)
  const fit = () => document.querySelectorAll('.pg-title,.ab-form h3').forEach(el => {
    el.style.fontSize = ''; const box = el.clientWidth, w = el.scrollWidth;
    if (w > box) el.style.fontSize = (parseFloat(getComputedStyle(el).fontSize) * box / w * .985) + 'px';
  });
  fit(); addEventListener('resize', fit); document.fonts && document.fonts.ready.then(fit);
  // 出てくる時: 少し上がるだけ(線路は左から伸びる)
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; e.target.classList.add('is-in'); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
})();
