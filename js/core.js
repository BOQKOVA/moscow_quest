/* Lost in Moscow — core: state, saving, answer checking, helpers, feedback, top bar, modals */
(function () {
  'use strict';
  const LM = (window.LM = {});
  const SAVE_KEY = 'lostInMoscow.save.v1';
  const PREF_KEY = 'lostInMoscow.prefs.v1';

  /* ---------- Chapter meta (map + rewards). Game logic lives in js/chapters/*.js ---------- */
  LM.META = [
    { ru: 'Аэропорт', en: 'Airport', icon: '✈️', color: 'var(--blue)', minutes: 60,
      reward: { id: 'ticket', emoji: '🎫', en: 'Metro ticket', ru: 'билет на метро' } },
    { ru: 'Квартира бабушки Гали', en: "Grandma Galya's flat", icon: '🏠', color: 'var(--pink)', minutes: 60,
      reward: { id: 'key', emoji: '🔑', en: 'Key', ru: 'ключ' } },
    { ru: 'Комната', en: 'The room', icon: '🛏️', color: 'var(--green)', minutes: 45,
      reward: { id: 'charger', emoji: '📱', en: 'Phone charger', ru: 'зарядка' } },
    { ru: 'Рынок', en: 'Market', icon: '🍎', color: 'var(--red)', minutes: 60,
      reward: { id: 'gift', emoji: '🎁', en: 'Present for Маша', ru: 'подарок' } },
    { ru: 'Кафе', en: 'Café', icon: '☕', color: 'var(--blue)', minutes: 120, bonus: 300,
      reward: { id: 'cake', emoji: '🍰', en: 'Cake + 300 ₽', ru: 'торт' } },
    { ru: 'Магазин одежды', en: 'Clothes shop', icon: '🧥', color: 'var(--pink)', minutes: 45,
      reward: { id: 'scarf', emoji: '🧣', en: 'Warm scarf', ru: 'шарф' } },
    { ru: 'Город', en: 'The city', icon: '🏙️', color: 'var(--green)', minutes: 60,
      reward: { id: 'address', emoji: '📍', en: "Маша's address", ru: 'адрес' } },
    { ru: 'Вечеринка', en: 'The party', icon: '🎉', color: 'var(--red)', minutes: 0, reward: null }
  ];
  LM.N = LM.META.length;
  LM.chapters = []; // filled by chapter files
  LM.START_MIN = 10 * 60;
  LM.PARTY_MIN = 19 * 60;
  LM.MIN_PER_MISTAKE = 5;
  LM.COIN = 10;

  /* ---------- State ---------- */
  LM.defaultState = () => ({
    v: 1, created: false, name: '', gender: 'm', country: '',
    unlocked: 0,
    done: Array(LM.N).fill(false),
    stars: Array(LM.N).fill(0),
    minutes: Array(LM.N).fill(0),
    rubles: 1000,
    inventory: []
  });
  LM.state = LM.defaultState();

  LM.load = function () {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const s = JSON.parse(raw);
      if (!s || typeof s !== 'object' || !s.created) return false;
      const d = LM.defaultState();
      const st = Object.assign(d, s);
      ['done', 'stars', 'minutes'].forEach(k => {
        if (!Array.isArray(st[k]) || st[k].length !== LM.N) st[k] = LM.defaultState()[k];
      });
      if (!Array.isArray(st.inventory)) st.inventory = [];
      st.gender = st.gender === 'f' ? 'f' : 'm';
      st.unlocked = Math.max(0, Math.min(LM.N - 1, st.unlocked | 0));
      st.rubles = Number.isFinite(st.rubles) ? st.rubles : 1000;
      st.name = String(st.name || '').slice(0, 16);
      LM.state = st;
      return true;
    } catch (e) { return false; }
  };
  LM.save = function () {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(LM.state)); } catch (e) { /* storage full / private mode */ }
  };
  LM.clearSave = function () {
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
    LM.state = LM.defaultState();
  };

  LM.prefs = { en: false, kb: false };
  LM.loadPrefs = function () {
    try { Object.assign(LM.prefs, JSON.parse(localStorage.getItem(PREF_KEY) || '{}')); } catch (e) { /* ignore */ }
    document.body.classList.toggle('show-en', !!LM.prefs.en);
  };
  LM.savePrefs = function () {
    try { localStorage.setItem(PREF_KEY, JSON.stringify(LM.prefs)); } catch (e) { /* ignore */ }
  };

  /* Gendered form: LM.g('готов', 'готова') */
  LM.g = (m, f) => (LM.state.gender === 'f' ? f : m);

  /* ---------- Clock ---------- */
  LM.clockMinutes = function () {
    let t = LM.START_MIN;
    LM.state.done.forEach((d, i) => { if (d) t += LM.state.minutes[i] || 0; });
    return t;
  };
  LM.fmtTime = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');

  /* ---------- Answer checking ----------
     ignores case, extra spaces, punctuation, е/ё, and stress marks (U+0300/U+0301). */
  LM.norm = function (s) {
    return String(s == null ? '' : s)
      .normalize('NFD').replace(/[̀́]/g, '').normalize('NFC')
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[‐-―−]/g, '-')
      .replace(/[.,!?;:«»"“”„'’()…]/g, ' ')
      .replace(/\s*-\s*/g, '-')
      .replace(/\s+/g, ' ')
      .trim();
  };
  LM.check = (input, answers) => {
    const n = LM.norm(input);
    return [].concat(answers).some(a => LM.norm(a) === n);
  };
  LM.lev = function (a, b) {
    const m = a.length, n = b.length;
    const d = Array.from({ length: m + 1 }, (_, i) => [i].concat(Array(n).fill(0)));
    for (let j = 1; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    return d[m][n];
  };

  /* ---------- Helpers ---------- */
  LM.$ = (s, r) => (r || document).querySelector(s);
  LM.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  LM.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* "Ка[сс]а" → Ка<mark>сс</mark>а (key part highlighted) */
  LM.hl = s => LM.esc(s).replace(/\[([^\]]+)\]/g, '<mark>$1</mark>');
  LM.plain = s => String(s).replace(/[[\]]/g, '');
  LM.el = function (html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  };
  LM.wait = ms => new Promise(r => setTimeout(r, ms));
  LM.never = () => new Promise(() => {});
  LM.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  LM.reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  LM.restartAnim = function (el, cls) {
    if (!el) return;
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    el.addEventListener('animationend', () => el.classList.remove(cls), { once: true });
  };

  /* ---------- Feedback effects ---------- */
  LM.fx = {
    flash(kind) {
      const f = LM.$('#flash');
      f.className = 'flash';
      void f.offsetWidth;
      f.className = 'flash flash-' + kind;
    },
    bounce: el => LM.restartAnim(el, 'anim-bounce'),
    shake: el => LM.restartAnim(el, 'anim-shake'),
    coin(fromEl, amount, onLand) {
      const target = LM.$('#tb-rub');
      const chip = LM.el(`<div class="coin-fly">+${amount} ₽</div>`);
      document.body.appendChild(chip);
      const a = fromEl ? fromEl.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
      const b = target.getBoundingClientRect();
      const x0 = a.left + a.width / 2, y0 = a.top + a.height / 2;
      const x1 = b.left + b.width / 2, y1 = b.top + b.height / 2;
      chip.style.left = x0 + 'px'; chip.style.top = y0 + 'px';
      const anim = chip.animate([
        { transform: 'translate(-50%,-50%) scale(.6)', opacity: 0 },
        { transform: 'translate(-50%,-140%) scale(1.15)', opacity: 1, offset: 0.3 },
        { transform: `translate(calc(-50% + ${x1 - x0}px), calc(-50% + ${y1 - y0}px)) scale(.7)`, opacity: 0.9 }
      ], { duration: LM.reduced() ? 300 : 900, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
      let landed = false;
      const land = () => {
        if (landed) return;
        landed = true;
        chip.remove(); if (onLand) onLand(); LM.top.render(); LM.restartAnim(target, 'anim-pop');
      };
      anim.onfinish = land;
      setTimeout(land, (LM.reduced() ? 300 : 900) + 120);
    },
    heartLost() {
      const hearts = LM.$$('#tb-hearts .heart');
      const lost = hearts.filter(h => h.classList.contains('lost'));
      LM.restartAnim(lost[0] || hearts[0], 'anim-heartbreak');
      LM.restartAnim(LM.$('#tb-hearts'), 'anim-shake');
    }
  };

  LM.toast = function (html, kind) {
    const t = LM.el(`<div class="toast toast-${kind || 'good'}">${html}</div>`);
    LM.$('#toasts').appendChild(t);
    setTimeout(() => t.classList.add('out'), 1100);
    setTimeout(() => t.remove(), 1500);
  };

  /* ---------- Top bar ---------- */
  LM.run = null; // current chapter run: { hearts, earned, ... }
  LM.top = {
    pendingItem: null,
    render() {
      const s = LM.state;
      LM.$('#tb-ava').textContent = s.gender === 'f' ? '👩' : '👨';
      LM.$('#tb-name').textContent = s.name;
      const hearts = LM.run ? LM.run.hearts : 3;
      LM.$('#tb-hearts').innerHTML = [0, 1, 2].map(i =>
        `<span class="heart${i < hearts ? '' : ' lost'}">${i < hearts ? '❤️' : '🤍'}</span>`).join('');
      LM.$('#tb-rub-n').textContent = s.rubles + (LM.run && LM.run.first ? LM.run.shownEarned || 0 : 0);
      const mins = LM.clockMinutes();
      LM.$('#tb-clock-n').textContent = LM.fmtTime(mins);
      const clock = LM.$('#tb-clock');
      clock.classList.toggle('late', mins >= LM.PARTY_MIN);
      clock.title = 'Party at 19:00';
      const inv = LM.$('#tb-inv');
      inv.innerHTML = LM.META.filter(m => m.reward).map(m => {
        const r = m.reward;
        const has = s.inventory.includes(r.id) && LM.top.pendingItem !== r.id;
        return `<span class="slot${has ? ' full' : ''}" id="slot-${r.id}" title="${has ? LM.esc(r.en + ' · ' + r.ru) : 'Empty slot'}">${has ? r.emoji : ''}</span>`;
      }).join('');
      LM.top.measure();
    },
    // sticky elements sit just below the sticky top bar
    measure() {
      const tb = LM.$('#topbar');
      if (tb && !tb.hidden) document.documentElement.style.setProperty('--tbh', tb.offsetHeight + 'px');
    }
  };
  window.addEventListener('resize', () => LM.top.measure());

  /* ---------- Overlays: modal & bottom sheet ---------- */
  LM.modal = function ({ html, buttons, cls }) {
    return new Promise(resolve => {
      const ov = LM.el(`<div class="overlay"><div class="card modal ${cls || ''}" role="dialog" aria-modal="true">${html}
        <div class="modal-btns">${(buttons || [{ label: 'OK', value: true, cls: 'btn-pink' }]).map((b, i) =>
          `<button class="btn ${b.cls || 'btn-white'}" data-i="${i}">${b.label}</button>`).join('')}</div></div></div>`);
      LM.$('#layer').appendChild(ov);
      const btns = LM.$$('.modal-btns .btn', ov);
      btns.forEach(btn => btn.addEventListener('click', () => {
        const b = buttons ? buttons[+btn.dataset.i] : { value: true };
        ov.classList.add('closing');
        setTimeout(() => ov.remove(), 180);
        resolve(b.value);
      }));
      setTimeout(() => (btns[btns.length - 1] || ov).focus(), 50);
    });
  };

  LM.sheet = function ({ kind, title, html, btn }) {
    return new Promise(resolve => {
      const sh = LM.el(`<div class="sheet-wrap"><div class="sheet sheet-${kind || 'bad'}" role="alertdialog" aria-modal="true">
        <div class="sheet-body"><div class="sheet-title">${title}</div>${html}</div>
        <button class="btn ${kind === 'good' ? 'btn-green' : 'btn-white'} sheet-btn">${btn || 'Got it'}</button></div></div>`);
      LM.$('#layer').appendChild(sh);
      const b = LM.$('.sheet-btn', sh);
      setTimeout(() => b.focus(), 60);
      b.addEventListener('click', () => {
        sh.classList.add('closing');
        setTimeout(() => sh.remove(), 220);
        resolve();
      });
    });
  };

  /* "Show English" switch — one global preference for all dialogues */
  LM.enToggle = function () {
    const id = 'en-' + Math.random().toString(36).slice(2, 8);
    const w = LM.el(`<label class="en-toggle" for="${id}"><input type="checkbox" id="${id}" ${LM.prefs.en ? 'checked' : ''}><span class="sw"></span><span>Show English</span></label>`);
    LM.$('input', w).addEventListener('change', e => {
      LM.prefs.en = e.target.checked;
      LM.savePrefs();
      document.body.classList.toggle('show-en', LM.prefs.en);
      LM.$$('.en-toggle input').forEach(i => { i.checked = LM.prefs.en; });
    });
    return w;
  };

  /* ---------- Screen wipe transition ---------- */
  LM.wipe = async function ({ x, y, color, emoji, label }, swap) {
    const w = LM.$('#wipe');
    if (LM.reduced()) { swap(); return; }
    w.style.setProperty('--x', (x == null ? innerWidth / 2 : x) + 'px');
    w.style.setProperty('--y', (y == null ? innerHeight / 2 : y) + 'px');
    w.style.setProperty('--c', color || 'var(--pink)');
    LM.$('#wipe-emoji').textContent = emoji || '';
    LM.$('#wipe-label').textContent = label || '';
    w.className = 'wipe in';
    await LM.wait(560);
    swap();
    await LM.wait(220);
    w.className = 'wipe in out';
    await LM.wait(380);
    w.className = 'wipe';
  };
})();
