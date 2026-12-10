/* Lost in Moscow — Chapter 5: Кафе (food and drinks, ordering, Счёт, пожалуйста) */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;
  const S = 'stroke="#000"';

  /* ---------- Menu ---------- */
  // acc = the form after "Мне, пожалуйста, … / Можно … / Я буду …" when it differs
  const MENU = {
    chai:    { ru: 'чай',      en: 'tea',        pic: '🍵', drink: 1 },
    kofe:    { ru: 'кофе',     en: 'coffee',     pic: '☕', drink: 1 },
    sok:     { ru: 'сок',      en: 'juice',      pic: '🧃', drink: 1 },
    voda:    { ru: 'вода',     en: 'water',      pic: '💧', drink: 1, acc: 'воду' },
    borsch:  { ru: 'борщ',     en: 'borscht',    pic: '🍲' },
    sup:     { ru: 'суп',      en: 'soup',       pic: '🥣' },
    pelmeni: { ru: 'пельмени', en: 'dumplings',  pic: '🥟' },
    bliny:   { ru: 'блины',    en: 'pancakes',   pic: '🥞' },
    salat:   { ru: 'салат',    en: 'salad',      pic: '🥗' },
    hleb:    { ru: 'хлеб',     en: 'bread',      pic: '🍞' },
    pizza:   { ru: 'пицца',    en: 'pizza',      pic: '🍕', acc: 'пиццу' },
    tort:    { ru: 'торт',     en: 'cake',       pic: '🎂' }
  };
  const IDS = Object.keys(MENU);
  const DRINKS = IDS.filter(k => MENU[k].drink), FOODS = IDS.filter(k => !MENU[k].drink);
  const form = k => MENU[k].acc || MENU[k].ru;
  const TEMPLATES = [['Мне, пожалуйста, ', '.'], ['Можно ', '?'], ['Я буду ', '.']];
  const CUSTOMERS = ['👨‍💼', '👩‍🎓', '👴', '👵', '🧔', '👩‍🦰', '👨‍🎨', '🧑‍💻'];
  const listRu = (ids, wrap = (k, f) => f) => {
    const f = ids.map(k => wrap(k, form(k)));
    return f.length === 1 ? f[0] : f.slice(0, -1).join(', ') + ' и ' + f[f.length - 1];
  };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  function makeOrders() {
    const sizes = [1, 2, 2, 3, 2, 3];
    const tpl = LM.shuffle(TEMPLATES.concat(TEMPLATES));
    const orders = sizes.map((n, i) => {
      let ids;
      do {
        if (n === 1) ids = [LM.shuffle(IDS)[0]];
        else ids = LM.shuffle(FOODS).slice(0, n - 1).concat(LM.shuffle(DRINKS)[0]);
      } while (ids.includes('borsch') && ids.includes('sup'));
      return { ids, tpl: tpl[i] };
    });
    // make sure at least one order shows a changed form (воду / пиццу)
    if (!orders.some(o => o.ids.some(k => MENU[k].acc))) orders[1].ids[orders[1].ids.length - 1] = 'voda';
    return orders;
  }
  const sentence = (o, wrap) => cap(o.tpl[0] + listRu(o.ids, wrap) + o.tpl[1]);

  /* ---------- Café backdrop ---------- */
  function cafeScene() {
    const lamp = (x, d) => `<g transform="translate(${x} 0)"><g><animateTransform attributeName="transform" type="rotate" values="-6;6;-6" dur="${d}s" repeatCount="indefinite"/>
      <path d="M0 0 V22" ${S} stroke-width="2.5"/><path d="M-13 34 q13 -18 26 0z" fill="#80EB3D" ${S} stroke-width="3" stroke-linejoin="round"/>
      <path d="M-9 36 l-8 14 M9 36 l8 14" stroke="#ffe46b" stroke-width="3" opacity=".7"/></g></g>`;
    const steam = (x, b) => `<path d="M${x} 58 q-4 -5 0 -10 q4 -5 0 -10" fill="none" stroke="#9a9a9a" stroke-width="2.5" stroke-linecap="round" opacity="0">
      <animate attributeName="opacity" values="0;.9;0" dur="2.6s" begin="${b}s" repeatCount="indefinite"/>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -12" dur="2.6s" begin="${b}s" repeatCount="indefinite"/></path>`;
    return `<div class="cafe-bg" aria-hidden="true"><svg viewBox="0 0 600 110" preserveAspectRatio="xMidYMax meet" overflow="visible">
      <defs><pattern id="cstripe" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="12" height="24" fill="#3DD0EB" opacity=".18"/></pattern></defs>
      <rect x="-900" width="2400" height="110" fill="#eafaff"/><rect x="-900" width="2400" height="92" fill="url(#cstripe)"/>
      <!-- КАФЕ sign -->
      <rect x="34" y="14" width="96" height="34" rx="8" fill="#FE98C0" ${S} stroke-width="3.5"/>
      <text x="82" y="38" font-size="20" font-weight="800" text-anchor="middle" font-family="Onest, sans-serif">КАФЕ</text>
      <circle cx="42" cy="22" r="2.5" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle>
      <!-- chalk menu -->
      <rect x="160" y="10" width="110" height="70" rx="6" fill="#2b2b2b" ${S} stroke-width="4"/>
      <text x="215" y="30" font-size="13" font-weight="800" fill="#fff" text-anchor="middle" font-family="Onest, sans-serif">МЕНЮ</text>
      <path d="M176 44 h50 M176 56 h62 M176 68 h40" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4" opacity=".75"/>
      <path d="M244 44 h12 M244 56 h12 M244 68 h12" stroke="#80EB3D" stroke-width="2.5"/>
      ${lamp(310, 2.4)}${lamp(380, 2.9)}
      <!-- window with snow -->
      <rect x="420" y="12" width="70" height="56" fill="#3DD0EB" ${S} stroke-width="4"/>
      <path d="M455 12 V68 M420 40 H490" ${S} stroke-width="3"/>
      ${[0, 1, 2, 3, 4].map(i => `<circle cx="${428 + i * 14}" cy="16" r="2.2" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 0; 4 48" dur="${2.5 + i * 0.4}s" begin="-${i * 0.6}s" repeatCount="indefinite"/></circle>`).join('')}
      <!-- coffee machine -->
      <rect x="520" y="26" width="52" height="60" rx="6" fill="#EB583D" ${S} stroke-width="3.5"/>
      <rect x="530" y="36" width="32" height="12" rx="3" fill="#fff" ${S} stroke-width="2.5"/>
      <rect x="543" y="50" width="6" height="8" fill="#000"/>
      <rect x="545" y="58" width="2" height="0" fill="#6b3a1e"><animate attributeName="height" values="0;12;12;0;0" keyTimes="0;.15;.6;.7;1" dur="4s" repeatCount="indefinite"/></rect>
      <path d="M537 72 h18 l-2 10 h-14z" fill="#fff" ${S} stroke-width="2.5" stroke-linejoin="round"/>
      ${steam(542, 0)}${steam(550, 1.3)}
      <!-- counter -->
      <rect x="-900" y="88" width="2400" height="24" fill="#f7dcae" ${S} stroke-width="3"/>
      <path d="M-900 98 H1500" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
    </svg></div>`;
  }

  /* ---------- Mini-game 1: Café Rush ---------- */
  const rushGame = {
    title: 'Café Rush',
    icon: '🍽️',
    desc: 'Customers order in Russian. Put exactly what they ask for on the tray (tap or drag the food) and press <b>Serve</b> before their patience runs out! Careful: <span class="ru">воду</span> = вода, <span class="ru">пиццу</span> = пицца.',
    async run(ctx) {
      const orders = makeOrders();
      const n = orders.length;
      const avas = LM.shuffle(CUSTOMERS);
      ctx.stage.innerHTML = `
        <div class="rush">
          ${cafeScene()}
          <div class="rush-cust" id="rush-cust"></div>
          <div class="rush-tray" id="rush-tray">
            <div class="tray-plate" id="tray-plate"><span class="tray-ph">Your tray: tap the food ⬇</span></div>
            <button class="btn btn-green rush-serve" id="rush-serve" disabled>Serve ✓</button>
          </div>
          <div class="rush-menu" id="rush-menu">${IDS.map(k => `<button class="food" data-k="${k}"><span class="food-pic">${MENU[k].pic}</span><b class="ru">${MENU[k].ru}</b></button>`).join('')}</div>
          <div class="rush-en"></div>
        </div>`;
      LM.$('.rush-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.rush', ctx.stage);
      const custEl = LM.$('#rush-cust', root), plate = LM.$('#tray-plate', root), serve = LM.$('#rush-serve', root);
      const menuEl = LM.$('#rush-menu', root), trayEl = LM.$('#rush-tray', root);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));

      let tray = [];
      let open = false;
      const drawTray = () => {
        plate.innerHTML = tray.length
          ? tray.map((k, i) => `<button class="tray-item" data-i="${i}" title="Remove"><span>${MENU[k].pic}</span><small class="ru">${MENU[k].ru}</small></button>`).join('')
          : '<span class="tray-ph">Your tray: tap the food ⬇</span>';
        serve.disabled = !open || !tray.length;
      };
      const add = k => { if (!open || tray.length >= 4) return; tray.push(k); drawTray(); LM.restartAnim(plate.lastElementChild, 'anim-pop'); };
      plate.addEventListener('click', e => { const b = e.target.closest('.tray-item'); if (!b || !open) return; tray.splice(+b.dataset.i, 1); drawTray(); });

      // tap or drag the food
      let suppress = false;
      menuEl.addEventListener('click', e => {
        const b = e.target.closest('.food');
        if (!b) return;
        if (suppress) { suppress = false; return; }
        add(b.dataset.k);
      });
      menuEl.addEventListener('pointerdown', e => {
        const b = e.target.closest('.food');
        if (!b || !open || e.button > 0) return;
        const k = b.dataset.k, x0 = e.clientX, y0 = e.clientY;
        let ghost = null;
        const move = ev => {
          if (!ghost && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
          if (!ghost) {
            ghost = LM.el(`<div class="food-ghost">${MENU[k].pic}</div>`);
            document.body.appendChild(ghost);
            trayEl.classList.add('drop-ready');
          }
          ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
          const r = trayEl.getBoundingClientRect();
          trayEl.classList.toggle('drop-over', ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom);
        };
        const up = ev => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
          window.removeEventListener('pointercancel', up);
          if (!ghost) return;
          suppress = true;
          setTimeout(() => { suppress = false; }, 50);
          ghost.remove();
          const over = trayEl.classList.contains('drop-over');
          trayEl.classList.remove('drop-ready', 'drop-over');
          if (over && ev.type === 'pointerup') add(k);
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
        window.addEventListener('pointercancel', up);
      });

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const o = orders[i];
        const say = sentence(o);
        const en = `${o.tpl[0] === 'Можно ' ? 'Can I have' : o.tpl[0] === 'Я буду ' ? "I'll have" : "I'd like"} ${o.ids.map(k => MENU[k].en).join(', ').replace(/, ([^,]*)$/, ' and $1')}${o.tpl[1] === '?' ? '?' : ', please.'}`;
        custEl.innerHTML = `<div class="cust${LM.reduced() ? '' : ' cust-in'}">
            <span class="cust-ava">${avas[i % avas.length]}<i class="cust-mood">🙂</i></span>
            <div class="cust-right">
              <div class="bubble cust-say"><span class="ru">${esc(say)}</span><span class="en">${esc(en)}</span></div>
              <div class="patience" aria-label="Patience"><i></i></div>
            </div>
          </div>`;
        const bar = LM.$('.patience i', custEl), mood = LM.$('.cust-mood', custEl), bubble = LM.$('.cust-say', custEl);
        tray = [];
        open = true;
        drawTray();

        // wait for Serve, or for patience to run out
        const total = (20 + 8 * o.ids.length) * 1000; // 28 s / 36 s / 44 s
        const t0 = Date.now();
        const result = await new Promise(res => {
          const tick = setInterval(() => {
            if (!ctx.alive() || !open) { clearInterval(tick); return; }
            const f = Math.max(0, 1 - (Date.now() - t0) / total);
            bar.style.width = (f * 100) + '%';
            bar.style.background = f > .5 ? 'var(--green)' : f > .25 ? '#ffd84a' : 'var(--red)';
            mood.textContent = f > .5 ? '🙂' : f > .25 ? '😐' : '😠';
            if (f <= 0) { clearInterval(tick); res('late'); }
          }, 100);
          serve.onclick = () => { clearInterval(tick); res('served'); };
        });
        serve.onclick = null;
        open = false;
        drawTray();
        if (!ctx.alive()) return;

        const want = o.ids.slice().sort().join(), got = tray.slice().sort().join();
        const cust = LM.$('.cust', custEl);
        if (result === 'served' && want === got) {
          bubble.innerHTML = '<span class="ru">Спасибо! 😋</span><span class="en">Thank you!</span>';
          mood.textContent = '😋';
          const accs = o.ids.filter(k => MENU[k].acc);
          await ctx.correct(plate, { note: accs.length ? accs.map(k => `${MENU[k].acc} = ${MENU[k].ru}`).join(', ') : '' });
        } else {
          const late = result === 'late';
          bubble.innerHTML = late ? '<span class="ru">Долго! 😤</span><span class="en">Too slow!</span>' : '<span class="ru">Нет-нет, это не то! 😠</span><span class="en">No, no, that\'s not it!</span>';
          mood.textContent = '😠';
          const missing = o.ids.filter(k => !tray.includes(k));
          const extra = tray.filter(k => !o.ids.includes(k));
          const forms = (late ? o.ids : missing).map(k => MENU[k].acc
            ? `<span class="ru">${MENU[k].acc}</span> = <span class="ru">${MENU[k].ru}</span> ${MENU[k].pic} (after <span class="ru">Мне… / Можно… / Я буду…</span>: -а → -у)`
            : `<span class="ru">${MENU[k].ru}</span> = ${MENU[k].pic} ${MENU[k].en}`);
          const rule = (late ? '⏱️ Too slow! The order was: ' : (missing.length ? 'Missing: ' : '')) + forms.join('; ') +
            (extra.length ? `${forms.length ? '. ' : ''}Not ordered: ${extra.map(k => `<span class="ru">${MENU[k].ru}</span> ${MENU[k].pic}`).join(', ')}` : '') +
            (!late && !missing.length && !extra.length ? 'Each thing only once!' : '');
          await ctx.wrong({
            el: late ? LM.$('.patience', custEl) : plate, q: `Customer: ${say}`,
            given: late ? '(too slow)' : (tray.map(k => MENU[k].ru).join(', ') || '(empty tray)'),
            answer: sentence(o, (k, f) => (late || missing.includes(k)) ? `[${f}]` : f), answerEn: en, rule
          });
          if (!ctx.alive()) return;
        }
        if (!LM.reduced()) { cust.classList.add('cust-out'); await LM.wait(380); }
      }
      ctx.progress(n, n);
      custEl.innerHTML = `<div class="rush-done"><span>🎉</span><b>Shift over!</b><small>The café is quiet again.</small></div>`;
      await LM.wait(LM.reduced() ? 0 : 1300);
    }
  };

  /* ---------- Mini-game 2: The bill ---------- */
  function tableScene() {
    return `<div class="cafe-bg table-bg" aria-hidden="true"><svg viewBox="0 0 600 110" preserveAspectRatio="xMidYMax meet" overflow="visible">
      <rect x="-900" width="2400" height="110" fill="#fff3f8"/>
      <rect x="-900" y="78" width="2400" height="34" fill="#FE98C0" ${S} stroke-width="3"/>
      <path d="M-900 92 H1500" stroke="#fff" stroke-width="3" stroke-dasharray="14 10" opacity=".7"/>
      <!-- borscht -->
      <g class="t-bowl"><ellipse cx="250" cy="74" rx="50" ry="10" fill="#fff" ${S} stroke-width="3"/>
        <path d="M212 60 q38 40 76 0z" fill="#fff" ${S} stroke-width="3.5" stroke-linejoin="round"/>
        <ellipse class="t-soup" cx="250" cy="60" rx="38" ry="6" fill="#c0263a" ${S} stroke-width="3"/>
        <ellipse class="t-cream" cx="256" cy="59" rx="9" ry="2.6" fill="#fff"/>
        <g class="t-steam"><path d="M240 48 q-4 -5 0 -10 q4 -5 0 -10" fill="none" stroke="#9a9a9a" stroke-width="2.5" stroke-linecap="round"><animate attributeName="opacity" values="0;.9;0" dur="2.5s" repeatCount="indefinite"/></path>
          <path d="M260 48 q-4 -5 0 -10 q4 -5 0 -10" fill="none" stroke="#9a9a9a" stroke-width="2.5" stroke-linecap="round"><animate attributeName="opacity" values="0;.9;0" dur="2.5s" begin="1.2s" repeatCount="indefinite"/></path></g></g>
      <!-- spoon -->
      <g class="t-spoon"><path d="M318 74 L356 46" ${S} stroke-width="4" stroke-linecap="round"/><ellipse cx="314" cy="77" rx="7" ry="4" fill="#ddd" ${S} stroke-width="2.5"/></g>
      <!-- tea -->
      <path d="M370 52 h34 l-4 24 h-26z" fill="#fff" ${S} stroke-width="3" stroke-linejoin="round"/>
      <path d="M404 57 q10 1 4 11" fill="none" ${S} stroke-width="3"/>
      <rect x="375" y="55" width="25" height="5" fill="#c8641e"/>
      <!-- bread -->
      <path d="M130 74 q0 -22 30 -22 q30 0 30 22z" fill="#e8b062" ${S} stroke-width="3" stroke-linejoin="round"/>
      <path d="M146 62 l6 -6 M162 60 l6 -6 M178 64 l5 -5" ${S} stroke-width="2.5"/>
      <!-- bill + cake appear later -->
      <g class="t-bill"><rect x="450" y="40" width="40" height="38" rx="4" fill="#fff" ${S} stroke-width="3" transform="rotate(8 470 59)"/>
        <path d="M458 52 h22 M458 60 h16 M458 68 h22" ${S} stroke-width="2" transform="rotate(8 470 59)"/></g>
      <g class="t-cake"><text x="520" y="76" font-size="38" text-anchor="middle">🍰</text></g>
    </svg></div>`;
  }

  const ZINA = { name: 'Тётя Зина', ava: '👩‍🍳' };
  // each step: what Зина says, options (first = right), why the others are wrong
  const BILL = [
    { say: [['Спасибо! Вы — супер! 😊', "Thank you! You're super!"], ['Садитесь, пожалуйста. Вот меню.', 'Sit down, please. Here is the menu.']],
      opts: [
        { ru: 'Спасибо!', ok: 1 },
        { ru: 'Счёт, пожалуйста.', why: 'Too early! You ask for the bill (<span class="ru">счёт</span>) at the end, after the meal. Now just say thank you.' },
        { ru: 'До свидания!', why: "You're not leaving yet! She gives you the menu: say thank you." }
      ], answer: '[Спасибо]!', en: 'Thank you!' },
    { say: [['Что вы будете?', 'What will you have?']],
      opts: [
        { ru: 'Мне, пожалуйста, борщ и чай.', ok: 1 },
        { ru: 'Счёт, пожалуйста.', why: "You haven't even ordered yet! Order first: <span class=\"ru\">Мне, пожалуйста, …</span>" },
        { ru: 'Вот меню.', why: 'That is what the waiter says. You order: <span class="ru">Мне, пожалуйста, …</span>' }
      ], answer: '[Мне, пожалуйста,] борщ и чай.', en: "I'd like borscht and tea, please." },
    { say: [['Вот ваш борщ и чай. Приятного аппетита!', 'Here is your borscht and tea. Enjoy your meal!']],
      opts: [
        { ru: 'Спасибо!', ok: 1 },
        { ru: 'Счёт, пожалуйста.', why: "You haven't eaten yet! 🍲 Eat first, then ask for the bill." },
        { ru: 'Что вы будете?', why: "That is the waiter's question, not yours." }
      ], answer: '[Спасибо]!', en: 'Thank you!', after: 'eat' },
    { say: [['Ну как? Вкусно?', 'Well? Is it tasty?']],
      opts: [
        { ru: 'Очень вкусно!', ok: 1 },
        { ru: 'Счёт, пожалуйста.', why: 'Answer her question first! <span class="ru">Вкусно?</span> → <span class="ru">Очень вкусно!</span> = Very tasty!' },
        { ru: 'Здравствуйте!', why: 'You said hello already! She asks if it is tasty: <span class="ru">Очень вкусно!</span>' }
      ], answer: '[Очень вкусно]!', en: 'Very tasty!' },
    { say: [['Ещё что-нибудь? Чай? Торт?', 'Anything else? Tea? Cake?']],
      opts: [
        { ru: 'Нет, спасибо. Счёт, пожалуйста.', ok: 1 },
        { ru: 'Приятного аппетита!', why: 'That is what the waiter says to you. You are finished: ask for the bill!' },
        { ru: 'Вот меню.', why: 'That is what the waiter says. You are finished: <span class="ru">Счёт, пожалуйста.</span>' }
      ], answer: 'Нет, спасибо. [Счёт, пожалуйста.]', en: 'No, thanks. The bill, please.', after: 'bill' },
    { say: [['Счёт? Нет-нет! Это подарок! 🎁', 'The bill? No, no! It is a present!'], ['Спасибо за помощь! Вот триста рублей и торт для Маши. 🍰', "Thanks for your help! Here are 300 roubles and a cake for Masha."]],
      opts: [
        { ru: 'Спасибо большое!', ok: 1 },
        { ru: 'Счёт, пожалуйста.', why: 'You asked already, and it is a present! Just say: <span class="ru">Спасибо большое!</span> = Thank you very much!' },
        { ru: 'Мне, пожалуйста, борщ.', why: 'You ate already! 😄 Just say thank you: <span class="ru">Спасибо большое!</span>' }
      ], answer: '[Спасибо большое]!', en: 'Thank you very much!', after: 'cake' }
  ];

  async function zinaSays(log, ru, en) {
    const typing = LM.el(`<div class="msg msg-in"><span class="msg-ava">${ZINA.ava}</span><div class="bubble typing"><i></i><i></i><i></i></div></div>`);
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    await LM.wait(LM.reduced() ? 0 : 650);
    typing.remove();
    log.appendChild(LM.el(`<div class="msg msg-in"><span class="msg-ava">${ZINA.ava}</span>
      <div class="msg-body"><small class="msg-name ru">${ZINA.name}</small>
      <div class="bubble"><span class="ru">${esc(ru)}</span><span class="en">${esc(en)}</span></div></div></div>`));
    log.scrollTop = log.scrollHeight;
    await LM.wait(LM.reduced() ? 0 : 350);
  }
  function mine(log, text, cls) {
    const ava = LM.state.gender === 'f' ? '👩' : '👨';
    const m = LM.el(`<div class="msg msg-out ${cls || ''}"><div class="bubble out"><span class="ru">${esc(text)}</span></div><span class="msg-ava">${ava}</span></div>`);
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }
  const note = (log, text) => { log.appendChild(LM.el(`<div class="chat-note">${esc(text)}</div>`)); log.scrollTop = log.scrollHeight; };

  const billGame = {
    title: 'Счёт, пожалуйста!',
    icon: '🧾',
    desc: 'Тётя Зина gives you lunch. Pick the right thing to say at each moment, and ask for the bill (<span class="ru">счёт</span>) only at the <b>right moment</b>!',
    async run(ctx) {
      const n = BILL.length;
      ctx.stage.innerHTML = `
        <div class="chat card bill-chat">
          ${tableScene()}
          <div class="chat-head">
            <div class="chat-avas"><span>${ZINA.ava}</span></div>
            <div class="chat-title"><b class="ru">${ZINA.name}</b><small>café owner</small></div>
            <div class="chat-en"></div>
          </div>
          <div class="chat-log" aria-live="polite"></div>
          <div class="chat-opts"></div>
        </div>`;
      LM.$('.chat-en', ctx.stage).appendChild(LM.enToggle());
      const chatEl = LM.$('.chat', ctx.stage), scene = LM.$('.table-bg', chatEl);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, chatEl.getBoundingClientRect().top + window.scrollY - tbh - 8));
      const log = LM.$('.chat-log', chatEl), optsEl = LM.$('.chat-opts', chatEl);
      const fit = () => {
        if (!log.isConnected) { window.removeEventListener('resize', fit); return; }
        const top = log.getBoundingClientRect().top;
        const optsH = window.innerWidth <= 520 ? 190 : 215;
        log.style.height = Math.round(Math.max(200, Math.min(440, window.innerHeight - top - optsH - 12))) + 'px';
      };
      fit();
      window.addEventListener('resize', fit);
      note(log, 'The last customer leaves. Тётя Зина smiles and brings you to a table.');

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const st = BILL[i];
        optsEl.innerHTML = '';
        for (const [ru, en] of st.say) { await zinaSays(log, ru, en); if (!ctx.alive()) return; }
        const opts = LM.shuffle(st.opts);
        optsEl.innerHTML = `<small class="chat-opts-label">Your reply</small>` +
          opts.map((o, k) => `<button class="chat-opt ru" data-k="${k}">${esc(o.ru)}</button>`).join('');
        const p = await new Promise(res => {
          LM.$$('.chat-opt', optsEl).forEach(b => b.addEventListener('click', () => res(opts[+b.dataset.k]), { once: true }));
        });
        optsEl.innerHTML = '';
        const m = mine(log, p.ru);
        if (p.ok) {
          await ctx.correct(LM.$('.bubble', m));
        } else {
          m.classList.add('wrong');
          await LM.wait(LM.reduced() ? 0 : 300);
          log.appendChild(LM.el(`<div class="msg msg-in"><span class="msg-ava">${ZINA.ava}</span><div class="bubble big-emoji">${/Счёт/.test(p.ru) ? '😳' : '🤨'}</div></div>`));
          log.scrollTop = log.scrollHeight;
          await ctx.wrong({ el: LM.$('.bubble', m), q: `Зина: ${st.say[st.say.length - 1][0]}`, given: p.ru, answer: st.answer, answerEn: st.en, rule: p.why });
          if (!ctx.alive()) return;
          mine(log, LM.plain(st.answer), 'fixed');
          await LM.wait(LM.reduced() ? 0 : 350);
        }
        if (st.after === 'eat') {
          scene.classList.add('eating');
          note(log, '(You eat. Mmm… the borscht is great! 😋)');
          await LM.wait(LM.reduced() ? 0 : 1800);
          scene.classList.add('eaten');
        }
        if (st.after === 'bill') scene.classList.add('billed');
        if (st.after === 'cake') {
          scene.classList.add('caked');
          note(log, '(Тётя Зина gives you a big hug. 🤗)');
          await LM.wait(LM.reduced() ? 0 : 1200);
        }
      }
      ctx.progress(n, n);
      await LM.wait(LM.reduced() ? 0 : 600);
    }
  };

  LM._ch5 = { MENU, makeOrders, sentence }; // for testing

  LM.chapters[4] = {
    intro: {
      lines: [
        'Маша was right: the café is cosy… and <b>very</b> busy! The owner, <b>Тётя Зина</b>, is alone today.',
        '“Помогите, пожалуйста!” She asks you to help for one shift. Your pay: <b>300 ₽</b> and a cake for Маша!'
      ],
      ru: () => `Хорошо! Я ${LM.g('готов', 'готова')} помочь!`,
      en: "OK! I'm ready to help!"
    },
    games: [rushGame, billGame]
  };
})();
