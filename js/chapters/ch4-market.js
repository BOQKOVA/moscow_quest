/* Lost in Moscow — Chapter 4: Рынок (numbers 1–1000, prices, рубль / рубля / рублей) */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;
  const S = 'stroke="#000"';

  /* ---------- Numbers in words ---------- */
  const UNITS = ['', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
  const TEENS = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать', 'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
  const TENS = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят', 'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];
  const HUNDREDS = ['', 'сто', 'двести', 'триста', 'четыреста', 'пятьсот', 'шестьсот', 'семьсот', 'восемьсот', 'девятьсот'];

  // [{ w: word, v: value }] for 1..1000
  function parts(n) {
    if (n === 1000) return [{ w: 'тысяча', v: 1000 }];
    const out = [];
    const h = Math.floor(n / 100), r = n % 100, t = Math.floor(r / 10), u = r % 10;
    if (h) out.push({ w: HUNDREDS[h], v: h * 100 });
    if (r >= 10 && r < 20) out.push({ w: TEENS[r - 10], v: r });
    else {
      if (t) out.push({ w: TENS[t], v: t * 10 });
      if (u) out.push({ w: UNITS[u], v: u });
    }
    return out;
  }
  const words = n => parts(n).map(p => p.w).join(' ');
  // 1 рубль, 2–4 рубля, 5–20 рублей; 11–14 always рублей
  const rub = n => {
    const r = n % 100, u = n % 10;
    if (r >= 11 && r <= 14) return 'рублей';
    if (u === 1) return 'рубль';
    if (u >= 2 && u <= 4) return 'рубля';
    return 'рублей';
  };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const priceRu = n => `${words(n)} ${rub(n)}`;
  const howBuilt = n => {
    const p = parts(n);
    return p.length > 1 ? `${n} = ${p.map(x => `<span class="ru">${x.w}</span> (${x.v})`).join(' + ')}` : `${n} = <span class="ru">${p[0].w}</span>`;
  };
  const RUB_RULE = n => `After the number, look at the <b>last digit</b>: 1 → <span class="ru">рубль</span>, 2–4 → <span class="ru">рубля</span>, 5–9 and 0 → <span class="ru">рублей</span>. But 11–14 → always <span class="ru">рублей</span>. Here: ${n} → <b class="ru">${rub(n)}</b>.`;

  /* ---------- Things and sellers ---------- */
  const ITEMS = {
    flowers:   { ru: 'цветы',   en: 'flowers',   pic: '💐', seller: '👵', aw: 'var(--pink)',  pl: true, prices: [350, 450, 500, 600] },
    cake:      { ru: 'торт',    en: 'cake',      pic: '🎂', seller: '👨‍🍳', aw: 'var(--red)',   prices: [480, 550, 650, 720] },
    chocolate: { ru: 'шоколад', en: 'chocolate', pic: '🍫', seller: '👩', aw: 'var(--blue)',  prices: [95, 120, 142, 180] },
    book:      { ru: 'книга',   en: 'book',      pic: '📕', seller: '👴', aw: 'var(--green)', prices: [270, 320, 390, 410] },
    cup:       { ru: 'чашка',   en: 'cup',       pic: '☕', seller: '🧔', aw: 'var(--blue)',  prices: [150, 215, 231, 260] },
    magnet:    { ru: 'магнит',  en: 'magnet',    pic: '🧲', seller: '👱‍♀️', aw: 'var(--red)',   prices: [40, 63, 75, 91] }
  };
  const BUDGET = 700;
  const ask = it => it.pl ? `Сколько стоят ${it.ru}?` : `Сколько стоит ${it.ru}?`;
  const askEn = it => it.pl ? `How much are the ${it.en}?` : `How much is the ${it.en}?`;
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- Market street (backdrop) ---------- */
  function streetScene() {
    let snow = '';
    for (let i = 0; i < 14; i++) {
      const x = (i * 47) % 600 + 10, d = 4 + (i % 5) * 0.9, b = -(i * 0.7).toFixed(2);
      snow += `<circle cx="${x}" cy="0" r="${i % 3 ? 2.2 : 3}" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 -10; 10 210" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`;
    }
    const lights = Array.from({ length: 13 }, (_, i) => {
      const x = 20 + i * 47, y = 22 + Math.sin(i * 0.9) * 2 + (i % 2 ? 9 : 4);
      const c = ['#FE98C0', '#80EB3D', '#3DD0EB', '#ffd84a'][i % 4];
      return `<circle cx="${x}" cy="${y}" r="5.5" fill="${c}" ${S} stroke-width="2"><animate attributeName="opacity" values="1;.35;1" dur="${1.4 + (i % 3) * 0.4}s" repeatCount="indefinite"/></circle>`;
    }).join('');
    const stall = (x, c) => `<g transform="translate(${x} 92)"><rect y="18" width="96" height="58" fill="#fff" ${S} stroke-width="3"/>
      <path d="M-6 18 h108 l-8 -22 h-92z" fill="${c}" ${S} stroke-width="3" stroke-linejoin="round"/>
      <path d="M18 -4 l-5 22 M42 -4 v22 M66 -4 l5 22" stroke="#fff" stroke-width="7" opacity=".75"/></g>`;
    const pigeon = `<g><animateTransform attributeName="transform" type="translate" values="-60 176; 660 176" dur="26s" repeatCount="indefinite"/>
      <g><animateTransform attributeName="transform" type="translate" values="0 0; 0 -2; 0 0" dur=".45s" repeatCount="indefinite"/>
        <path d="M-14 -10 l-10 -4 l3 7z" fill="#8a93a8" ${S} stroke-width="2"/>
        <ellipse cx="0" cy="-10" rx="15" ry="9" fill="#b8c0d2" ${S} stroke-width="2.5"/>
        <g><animateTransform attributeName="transform" type="rotate" values="0 8 -14; 22 8 -14; 0 8 -14" dur=".9s" repeatCount="indefinite"/>
          <circle cx="13" cy="-20" r="6.5" fill="#8a93a8" ${S} stroke-width="2.5"/><circle cx="15" cy="-21" r="1.6" fill="#000"/>
          <path d="M19 -20 l6 2 l-6 1z" fill="#ffb13d" ${S} stroke-width="1.5"/></g>
        <path d="M-2 -1 v6 M4 -1 v6" stroke="#ff8a3d" stroke-width="2.5" stroke-linecap="round"/></g></g>`;
    return `<svg class="mk-street" viewBox="0 0 600 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect width="600" height="200" fill="#c9f2fb"/>
      <circle cx="530" cy="46" r="20" fill="#fff" opacity=".9"/>
      ${stall(-20, '#80EB3D')}${stall(110, '#FE98C0')}${stall(390, '#3DD0EB')}${stall(520, '#EB583D')}
      <path d="M0 22 Q150 40 300 22 T600 22" fill="none" ${S} stroke-width="2.5"/>${lights}
      <rect y="166" width="600" height="40" fill="#fff" ${S} stroke-width="3"/>
      <path d="M0 182 H600" stroke="#000" stroke-opacity=".1" stroke-width="2"/>
      ${pigeon}${snow}
    </svg>`;
  }

  function stallHtml(it) {
    return `<div class="stall" style="--aw:${it.aw}">
      <div class="st-awning"></div>
      <div class="st-body">
        <span class="st-seller">${it.seller}</span>
        <div class="st-talk"></div>
      </div>
      <div class="st-counter">
        <span class="st-item">${it.pic}</span>
        <span class="st-tag"><b>?</b> ₽</span>
      </div>
    </div>`;
  }

  // a speech bubble in the stall: who = 'seller' | 'me'
  function say(stall, who, ru, en) {
    const talk = LM.$('.st-talk', stall);
    const b = LM.el(`<div class="bubble st-b ${who === 'me' ? 'out' : 'in'}"><span class="ru">${esc(ru)}</span>${en ? `<span class="en">${esc(en)}</span>` : ''}</div>`);
    talk.appendChild(b);
    while (talk.children.length > 2) talk.firstElementChild.remove();
    return b;
  }

  // Number pad: resolves with the typed number (or null if empty)
  function numPad(host) {
    return new Promise(res => {
      host.innerHTML = `<div class="npad">
        <div class="npad-screen"><b class="npad-val"></b><span class="npad-cur"></span><span class="npad-rub">₽</span></div>
        <div class="npad-keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<button class="npad-k" data-k="${d}">${d}</button>`).join('')}
          <button class="npad-k npad-del" data-k="del" aria-label="Delete">⌫</button><button class="npad-k" data-k="0">0</button>
          <button class="npad-k npad-ok" data-k="ok">OK ✓</button></div>
      </div>`;
      const val = LM.$('.npad-val', host);
      const okBtn = LM.$('.npad-ok', host);
      let v = '';
      const draw = () => { val.textContent = v; okBtn.disabled = !v; };
      draw();
      const press = k => {
        if (k === 'del') v = v.slice(0, -1);
        else if (k === 'ok') { if (v) { done(); return; } }
        else if (v.length < 4 && !(v === '' && k === '0')) v += k;
        draw();
      };
      const onKey = e => {
        if (!host.isConnected) { document.removeEventListener('keydown', onKey); return; }
        if (/^[0-9]$/.test(e.key)) press(e.key);
        else if (e.key === 'Backspace') press('del');
        else if (e.key === 'Enter') press('ok');
        else return;
        e.preventDefault();
      };
      const done = () => {
        document.removeEventListener('keydown', onKey);
        LM.$$('.npad-k', host).forEach(b => { b.disabled = true; });
        res(+v);
      };
      LM.$$('.npad-k', host).forEach(b => b.addEventListener('click', () => press(b.dataset.k)));
      document.addEventListener('keydown', onKey);
    });
  }

  const choose = (host, buttons) => new Promise(res => {
    host.innerHTML = `<div class="mk-choice">${buttons.map((b, i) => `<button class="btn ${b.cls || 'btn-white'} mk-btn" data-i="${i}" ${b.disabled ? 'disabled' : ''}><span class="ru">${esc(b.ru)}</span>${b.en ? `<small>${esc(b.en)}</small>` : ''}</button>`).join('')}</div>`;
    LM.$$('.mk-btn', host).forEach(el => el.addEventListener('click', () => {
      LM.$$('.mk-btn', host).forEach(b => { b.disabled = true; b.classList.toggle('chosen', b === el); });
      res(+el.dataset.i);
    }, { once: true }));
  });

  function scrollIn(el) {
    const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
    window.scrollTo(0, Math.max(0, el.getBoundingClientRect().top + window.scrollY - tbh - 8));
  }

  async function nextStall(sceneEl, it) {
    const old = LM.$('.stall', sceneEl);
    if (old && !LM.reduced()) { old.classList.add('st-out'); await LM.wait(320); }
    if (old) old.remove();
    const st = LM.el(stallHtml(it));
    if (!LM.reduced()) st.classList.add('st-in');
    sceneEl.appendChild(st);
    return st;
  }

  /* ---------- Mini-game 1: Pay the seller ---------- */
  const payGame = {
    title: 'Pay the seller',
    icon: '💸',
    desc: `Walk along the market. Ask the price, read the seller's answer and <b>type the number</b>. Then decide: buy it for Маша or not? Your present budget is <b>${BUDGET} ₽</b>: don't go over it!`,
    async run(ctx) {
      const keys = LM.shuffle(Object.keys(ITEMS).filter(k => k !== 'magnet')).concat('magnet');
      const n = keys.length;
      let left = BUDGET;
      const basket = [];
      ctx.stage.innerHTML = `
        <div class="market">
          <div class="mk-budget card-lite">
            <span class="mk-b-ico">🎁</span>
            <div class="mk-b-txt"><small>Present for Маша</small><b>Left: <span id="mk-left">${left}</span> ₽</b> <small>of ${BUDGET} ₽</small></div>
            <div class="mk-basket" id="mk-basket" aria-label="Basket"><span class="mk-basket-empty">🧺</span></div>
          </div>
          <div class="mk-scene">${streetScene()}</div>
          <div class="mk-panel card-lite" id="mk-panel"></div>
          <div class="mk-en"></div>
        </div>`;
      LM.$('.mk-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.market', ctx.stage);
      const sceneEl = LM.$('.mk-scene', root), panel = LM.$('#mk-panel', root);
      const leftEl = LM.$('#mk-left', root), basketEl = LM.$('#mk-basket', root);
      scrollIn(root);

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const it = ITEMS[keys[i]];
        const price = pick(it.prices);
        const st = await nextStall(sceneEl, it);
        if (!ctx.alive()) return;

        // 1. ask
        await choose(panel, [{ ru: ask(it), en: askEn(it), cls: 'btn-pink' }]);
        if (!ctx.alive()) return;
        say(st, 'me', ask(it), askEn(it));
        await LM.wait(LM.reduced() ? 0 : 500);
        say(st, 'seller', cap(priceRu(price)) + '.', '… roubles. (Read it in Russian!)');

        // 2. type the number
        panel.innerHTML = `<p class="mk-say">Type the price in numbers:</p><div class="mk-pad"></div>`;
        const got = await numPad(LM.$('.mk-pad', panel));
        if (!ctx.alive()) return;
        const tag = LM.$('.st-tag', st);
        tag.innerHTML = `<b>${price}</b> ₽`;
        if (got === price) {
          LM.restartAnim(tag, 'anim-pop');
          await ctx.correct(LM.$('.npad-screen', panel));
        } else {
          tag.classList.add('fixed');
          await ctx.wrong({
            el: LM.$('.npad-screen', panel), q: `Seller: ${cap(priceRu(price))}.`, given: `${got} ₽`,
            answer: `${priceRu(price)} = [${price}] ₽`, rule: howBuilt(price)
          });
          if (!ctx.alive()) return;
        }

        // 3. buy it or not?
        const mustBuy = i === n - 1 && !basket.length;
        panel.innerHTML = '';
        const pickI = await choose(panel, [
          { ru: 'Беру! 🛍️', en: "I'll take it!", cls: 'btn-green' },
          { ru: 'Нет, спасибо.', en: 'No, thanks.', disabled: mustBuy }
        ]);
        if (!ctx.alive()) return;
        if (pickI === 0) {
          say(st, 'me', 'Беру!', "I'll take it!");
          if (price > left) {
            await LM.wait(LM.reduced() ? 0 : 300);
            await ctx.wrong({
              el: LM.$('.mk-budget', root), q: `${cap(it.ru)}: ${price} ₽, but only ${left} ₽ left`, given: 'Беру!',
              answer: 'Нет, спасибо. [Дорого!]', answerEn: "No, thanks. It's too expensive!",
              rule: `You have only ${left} ₽ left for the present, and it costs ${price} ₽. Say <span class="ru">Дорого!</span> = It's (too) expensive.`
            });
            if (!ctx.alive()) return;
            say(st, 'seller', 'Ой… Дорого, да? 😅', "Oh… too expensive, right?");
            await LM.wait(LM.reduced() ? 0 : 900);
          } else {
            left -= price;
            basket.push(it.pic);
            ctx.spend(price);
            say(st, 'seller', 'Спасибо! 😊', 'Thank you!');
            leftEl.textContent = left;
            LM.restartAnim(LM.$('.mk-budget', root), 'anim-bounce');
            basketEl.innerHTML = basket.map(p => `<i>${p}</i>`).join('');
            await LM.wait(LM.reduced() ? 0 : 1100);
          }
        } else {
          say(st, 'me', 'Нет, спасибо.', 'No, thanks.');
          await LM.wait(LM.reduced() ? 0 : 400);
          say(st, 'seller', 'Хорошо. До свидания! 👋', 'OK. Goodbye!');
          await LM.wait(LM.reduced() ? 0 : 900);
        }
      }
      ctx.progress(n, n);
      panel.innerHTML = `<p class="mk-say mk-final">🎁 Present for Маша: <span class="mk-final-items">${basket.join(' ')}</span><br><small>You spent ${BUDGET - left} ₽.${ctx.first ? '' : ' (Replay: just practice, no money spent.)'}</small></p>`;
      await LM.wait(LM.reduced() ? 0 : 1600);
    }
  };

  /* ---------- Mini-game 2: Haggle ---------- */
  // ask = seller's price; offers share the same рубль-form, so each game covers рублей (11–14), рубля, рубль and рублей
  const HAGGLE = [
    { key: 'magnet',    ask: 150,  offers: [111, 112, 113, 114] },
    { key: 'chocolate', ask: 200,  offers: [152, 163, 172, 184] },
    { key: 'cup',       ask: 400,  offers: [301, 321, 341, 351] },
    { key: 'book',      ask: 600,  offers: [440, 450, 470, 480] },
    { key: 'flowers',   ask: 1000, offers: [750, 790, 850, 890] }
  ];
  const DEAL = [['Ох… Ладно! 🤝', 'Oh… OK!'], ['Хорошо, хорошо! 😅', 'OK, OK!'], ['Ладно, берите! 🤝', 'OK, take it!']];

  function distractors(n) {
    const out = [];
    const h = Math.floor(n / 100), r = n % 100, t = Math.floor(r / 10), u = r % 10;
    const form = rub(n);
    out.push(form === 'рублей' ? 'рубля' : form === 'рубля' ? 'рублей' : 'рубля');
    if (r >= 10 && r < 20) out.push(TENS[Math.max(2, r - 10)]);                // двенадцать ↔ двадцать
    else if (t >= 2) out.push(TEENS[t]);                                       // пятьдесят ↔ пятнадцать
    if (h) out.push(HUNDREDS[h < 9 ? h + 1 : h - 1]);                          // четыреста ↔ пятьсот
    if (u && !(r >= 10 && r < 20)) out.push(UNITS[u < 9 ? u + 1 : u - 1]);
    const right = words(n).split(' ').concat(form);
    return LM.shuffle([...new Set(out)].filter(w => w && !right.includes(w))).slice(0, 4);
  }

  const haggleGame = {
    title: 'Haggle',
    icon: '🤝',
    desc: 'At the market you can haggle! The seller shows a price. Make a lower offer: <b>build your price in words</b> from the tiles, with the right form of <span class="ru">рубль</span>.',
    async run(ctx) {
      const list = HAGGLE.map(h => Object.assign({ offer: pick(h.offers) }, h, { it: ITEMS[h.key] }));
      const n = list.length;
      ctx.stage.innerHTML = `
        <div class="market">
          <div class="mk-scene">${streetScene()}</div>
          <div class="mk-panel card-lite hg-panel">
            <div class="hg-offer"><small>Your offer</small><b id="hg-num"></b></div>
            <div class="hg-line" id="hg-line" aria-label="Your answer"></div>
            <div class="hg-tiles" id="hg-tiles"></div>
            <div class="hg-actions"><button class="btn btn-white" id="hg-clear">↺ Clear</button><button class="btn btn-pink" id="hg-check" disabled>Say it! 💬</button></div>
          </div>
          <div class="mk-en"></div>
        </div>`;
      LM.$('.mk-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.market', ctx.stage);
      const sceneEl = LM.$('.mk-scene', root);
      const line = LM.$('#hg-line', root), tiles = LM.$('#hg-tiles', root);
      const checkBtn = LM.$('#hg-check', root), clearBtn = LM.$('#hg-clear', root);
      scrollIn(root);

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const r = list[i], it = r.it;
        const target = words(r.offer).split(' ').concat(rub(r.offer));
        const st = await nextStall(sceneEl, it);
        if (!ctx.alive()) return;
        LM.$('.st-tag', st).innerHTML = `<b>${r.ask}</b> ₽`;
        say(st, 'seller', `${cap(it.ru)}? ${r.ask} ₽! 😊`, `${cap(it.en)}? ${r.ask} roubles!`);
        LM.$('#hg-num', root).textContent = `${r.offer} ₽`;

        const pool = LM.shuffle(target.concat(distractors(r.offer)));
        tiles.innerHTML = pool.map((w, k) => `<button class="hg-tile ru" data-k="${k}">${w}</button>`).join('');
        line.innerHTML = '<span class="hg-ph">Tap the words…</span>';
        const picked = [];
        const drawLine = () => {
          line.innerHTML = picked.length ? picked.map(k => `<button class="hg-tile in ru" data-k="${k}">${pool[k]}</button>`).join('') : '<span class="hg-ph">Tap the words…</span>';
          LM.$$('.hg-tile', tiles).forEach(b => { b.classList.toggle('used', picked.includes(+b.dataset.k)); });
          checkBtn.disabled = !picked.length;
        };
        const onTiles = e => { const b = e.target.closest('.hg-tile'); if (!b || b.classList.contains('used')) return; picked.push(+b.dataset.k); drawLine(); };
        const onLine = e => { const b = e.target.closest('.hg-tile'); if (!b) return; picked.splice(picked.indexOf(+b.dataset.k), 1); drawLine(); };
        const onClear = () => { picked.length = 0; drawLine(); };
        tiles.addEventListener('click', onTiles);
        line.addEventListener('click', onLine);
        clearBtn.addEventListener('click', onClear);
        clearBtn.disabled = false;
        drawLine();
        await new Promise(res => checkBtn.addEventListener('click', res, { once: true }));
        tiles.removeEventListener('click', onTiles);
        line.removeEventListener('click', onLine);
        clearBtn.removeEventListener('click', onClear);
        checkBtn.disabled = true; clearBtn.disabled = true;
        if (!ctx.alive()) return;

        const given = picked.map(k => pool[k]);
        const phrase = cap(target.join(' ')) + '?';
        say(st, 'me', `Дорого! ${cap(given.join(' '))}?`, `Too expensive! ${r.offer} roubles?`);
        if (given.join(' ') === target.join(' ')) {
          await ctx.correct(line);
          const d = pick(DEAL);
          say(st, 'seller', d[0], d[1]);
          LM.$('.st-tag', st).innerHTML = `<s>${r.ask}</s> <b>${r.offer}</b> ₽`;
          await LM.wait(LM.reduced() ? 0 : 900);
        } else {
          const numOk = given.slice(0, -1).join(' ') === target.slice(0, -1).join(' ');
          const answer = target.map((w, k) => given[k] === w ? w : `[${w}]`).join(' ');
          await ctx.wrong({
            el: line, q: `Your offer: ${r.offer} ₽`, given: given.join(' '),
            answer, rule: numOk ? RUB_RULE(r.offer) : howBuilt(r.offer) + (given[given.length - 1] !== target[target.length - 1] ? '<br>' + RUB_RULE(r.offer) : '')
          });
          if (!ctx.alive()) return;
          say(st, 'me', `Дорого! ${phrase}`, `Too expensive! ${r.offer} roubles?`);
          await LM.wait(LM.reduced() ? 0 : 500);
          say(st, 'seller', 'Ладно… 🤝', 'OK…');
          LM.$('.st-tag', st).innerHTML = `<s>${r.ask}</s> <b>${r.offer}</b> ₽`;
          await LM.wait(LM.reduced() ? 0 : 900);
        }
      }
      ctx.progress(n, n);
      const st = LM.$('.stall', sceneEl);
      if (st) say(st, 'seller', 'Молодец! А это для Маши. 🎀', 'Well done! And this is for Masha.');
      await LM.wait(LM.reduced() ? 0 : 1600);
    }
  };

  LM._ch4 = { words, rub, distractors }; // for testing

  LM.chapters[3] = {
    intro: {
      lines: [
        'The market! Find a <b>present</b> for Маша\'s birthday.',
        `But keep some money for later: your present budget is <b>${BUDGET} ₽</b>. Sellers say their prices in words, so listen… well, read carefully!`
      ],
      ru: () => 'Подарок для Маши! Что купить?',
      en: 'A present for Masha! What should I buy?'
    },
    games: [payGame, haggleGame]
  };
})();
