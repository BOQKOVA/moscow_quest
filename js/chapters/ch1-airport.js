/* Chapter 1 — Аэропорт: alphabet and reading */
(function () {
  'use strict';
  const LM = window.LM;

  /* ---------- Mini-game 1: Read the signs ---------- */
  // [ ] marks the key part that gets highlighted in feedback
  const SIGNS = {
    'Выход':  { en: 'exit',          hl: '[Вы]ход',  tr: 'vykhod', rule: 'Вы- means "out": выход is the way out. Вход (no вы-) is the way in.' },
    'Вход':   { en: 'entrance',      hl: '[В]ход',   tr: 'vkhod',  rule: 'В- means "in": вход is the way in. Выход (with вы-) is the way out.' },
    'Такси':  { en: 'taxi',          hl: 'Так[си]',  tr: 'taksi',  rule: 'С is the Russian "s", and И sounds like "ee": т-а-к-с-и.' },
    'Метро':  { en: 'metro',         hl: 'Мет[р]о',  tr: 'metro',  rule: 'Р is the Russian "r", not "p": м-е-т-р-о.' },
    'Кафе':   { en: 'café',          hl: 'Ка[ф]е',   tr: 'kafe',   rule: 'Ф sounds like "f": к-а-ф-е.' },
    'Туалет': { en: 'toilet',        hl: 'Т[у]алет', tr: 'tualet', rule: 'У sounds like "oo" (it is not the English "y"): т-у-а-л-е-т.' },
    'Аптека': { en: 'pharmacy',      hl: 'А[п]тека', tr: 'apteka', rule: 'П is the Russian "p": а-п-т-е-к-а. Russians buy medicine in an аптека.' },
    'Касса':  { en: 'ticket office', hl: 'Ка[сс]а',  tr: 'kassa',  rule: 'С is always "s" (never "k"): к-а-с-с-а, the ticket office or till.' }
  };
  const SIGN_TASKS = [
    { word: 'Туалет', emoji: '🚽', text: 'Long flight! Find the <b>toilet</b>.' },
    { word: 'Аптека', emoji: '🤕', text: 'Your head hurts. Find the <b>pharmacy</b>.' },
    { word: 'Кафе',   emoji: '🥐', text: "You're hungry. Find the <b>café</b>." },
    { word: 'Выход',  emoji: '🚶', text: 'Time to go. Find the <b>exit</b>.' },
    { word: 'Вход',   emoji: '👜', text: 'Oops! You left your bag inside. Find the <b>entrance</b>.' },
    { word: 'Такси',  emoji: '🚕', text: "Let's check the price of a taxi. Find the <b>taxi</b>." },
    { word: 'Метро',  emoji: '🚇', text: '3000 ₽?! Too expensive! Find the <b>metro</b>.' },
    { word: 'Касса',  emoji: '🎫', text: 'You need a metro ticket. Find the <b>ticket office</b>.' }
  ];
  const ARROWS = ['←', '→', '↑', '↗', '↖'];

  const signsGame = {
    title: 'Read the signs',
    icon: '🔎',
    desc: 'Everything at the airport is in Cyrillic. Read the signs and tap the right one for each task.',
    async run(ctx) {
      const n = SIGN_TASKS.length;
      for (let t = 0; t < n; t++) {
        if (!ctx.alive()) return;
        ctx.progress(t, n);
        const task = SIGN_TASKS[t];
        const words = LM.shuffle(Object.keys(SIGNS));
        ctx.stage.innerHTML = `
          <div class="task card">
            <span class="task-emoji">${task.emoji}</span>
            <div><small>Task ${t + 1} of ${n}</small><p>${task.text}</p></div>
          </div>
          <div class="terminal">
            <div class="terminal-beam"></div>
            <div class="signs">${words.map((w, i) => `
              <button class="sign" data-w="${w}"><span class="sign-arrow">${ARROWS[(i + t) % ARROWS.length]}</span><span class="sign-word ru">${w}</span></button>`).join('')}
            </div>
          </div>`;
        const btn = await new Promise(res => {
          LM.$$('.sign', ctx.stage).forEach(b => b.addEventListener('click', () => res(b), { once: true }));
        });
        LM.$$('.sign', ctx.stage).forEach(b => { b.disabled = true; });
        const chosen = btn.dataset.w;
        if (chosen === task.word) {
          btn.classList.add('is-right');
          await ctx.correct(btn);
        } else {
          btn.classList.add('is-wrong');
          LM.$(`.sign[data-w="${task.word}"]`, ctx.stage).classList.add('is-answer');
          const sg = SIGNS[task.word];
          await ctx.wrong({
            el: btn,
            q: task.text.replace(/<[^>]+>/g, ''),
            given: chosen + ` (${SIGNS[chosen].en})`,
            answer: sg.hl,
            answerEn: `${sg.tr} = ${sg.en}`,
            rule: sg.rule
          });
        }
      }
      ctx.progress(n, n);
    }
  };

  /* ---------- Mini-game 2: Shop signs ---------- */
  const SHOPS = [
    { ru: 'Кофе',        hl: 'Ко[ф]е',          ans: ['coffee'],                 emoji: '☕', rule: 'Ф sounds like "f": к-о-ф-е → kofe → coffee.' },
    { ru: 'Пицца',       hl: 'Пи[цц]а',         ans: ['pizza'],                  emoji: '🍕', rule: 'Ц sounds like "ts": п-и-ц-ц-а → pitsa → pizza.' },
    { ru: 'Суши',        hl: 'Су[ш]и',          ans: ['sushi'],                  emoji: '🍣', rule: 'Ш sounds like "sh": с-у-ш-и → sushi.' },
    { ru: 'Банк',        hl: 'Ба[н]к',          ans: ['bank'],                   emoji: '🏦', rule: 'Н is the Russian "n", not "h": б-а-н-к → bank.' },
    { ru: 'Отель',       hl: 'Отел[ь]',         ans: ['hotel'],                  emoji: '🏨', rule: 'Ь (the soft sign) has no sound of its own: о-т-е-л-ь → otel → hotel.' },
    { ru: 'Супермаркет', hl: 'Су[п]е[р]маркет', ans: ['supermarket', 'super market'], emoji: '🛒', rule: 'П is "p" and Р is "r": с-у-п-е-р-м-а-р-к-е-т → supermarket.' },
    { ru: 'Интернет',    hl: '[И]нтер[н]ет',    ans: ['internet', 'internet cafe'], emoji: '🌐', rule: 'И sounds like "ee" and Н is "n": и-н-т-е-р-н-е-т → internet.' },
    { ru: 'Футбол',      hl: '[Фу]тбол',        ans: ['football', 'soccer'],     emoji: '⚽', rule: 'Ф is "f" and У is "oo": ф-у-т-б-о-л → futbol → football.' }
  ];
  const WALLS = ['var(--pink)', 'var(--green)', 'var(--blue)'];

  const shopsGame = {
    title: 'Shop signs',
    icon: '🏪',
    desc: 'On the way to the metro you pass lots of shops. Their names are international words written in Cyrillic. Type each one in English.',
    async run(ctx) {
      const list = LM.shuffle(SHOPS);
      const n = list.length;
      for (let t = 0; t < n; t++) {
        if (!ctx.alive()) return;
        ctx.progress(t, n);
        const shop = list[t];
        ctx.stage.innerHTML = `
          <div class="shop-scene">
            <div class="shop" style="--wall:${WALLS[t % 3]}">
              <div class="shop-sign ru">${shop.ru}</div>
              <div class="shop-awning"></div>
              <div class="shop-body">
                <div class="shop-window"><span class="shop-reveal">${shop.emoji}</span><span class="shop-q">?</span></div>
                <div class="shop-door"><i></i></div>
                <div class="shop-window"><span class="shop-reveal">${shop.emoji}</span><span class="shop-q">?</span></div>
              </div>
            </div>
          </div>
          <p class="prompt">What does the sign say? Type the <b>English</b> word.</p>
          <div class="tb-slot"></div>`;
        const answer = await new Promise(res => {
          const box = LM.typeBox({ lang: 'en', placeholder: 'English word…', onSubmit: v => { box.disable(true); res({ v, box }); } });
          LM.$('.tb-slot', ctx.stage).appendChild(box.el);
          box.focus();
        });
        const v = LM.norm(answer.v);
        const exact = LM.check(answer.v, shop.ans);
        const near = !exact && shop.ans.some(a => a.length >= 5 && LM.lev(v, LM.norm(a)) <= 1);
        const shopEl = LM.$('.shop', ctx.stage);
        if (exact || near) {
          shopEl.classList.add('open');
          await ctx.correct(shopEl, near ? { note: `Small typo: it's spelled <b>${shop.ans[0]}</b>` } : {});
        } else {
          await ctx.wrong({
            el: answer.box.el,
            q: `Shop sign: ${shop.ru}`,
            given: answer.v,
            answer: shop.hl,
            answerEn: `= ${shop.ans[0]}`,
            rule: shop.rule
          });
        }
      }
      ctx.progress(n, n);
    }
  };

  LM.chapters[0] = {
    intro: {
      lines: [
        'You have just landed at <b>Sheremetyevo Airport</b>. Your phone is dead, and every sign around you is in Cyrillic.',
        'Read your way through the airport, then get a metro ticket to the city.'
      ],
      // the player's inner voice
      ru: () => `Ну что, ты ${LM.g('готов', 'готова')}? Поехали!`,
      en: "Well, are you ready? Let's go!"
    },
    games: [signsGame, shopsGame]
  };
})();
