/* Chapter 2 — Квартира бабушки Гали: greetings, ты/вы, family */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;

  /* ---------- Where are you from? (Я из + genitive) ---------- */
  // gen = form after «из»; [ ] marks the changed ending for highlighting
  const COUNTRIES = [
    { id: 'england',   en: 'England',          nom: 'Англия',         gen: 'Англи[и]' },
    { id: 'usa',       en: 'the USA',          nom: 'Америка',        gen: 'Америк[и]' },
    { id: 'canada',    en: 'Canada',           nom: 'Канада',         gen: 'Канад[ы]' },
    { id: 'australia', en: 'Australia',        nom: 'Австралия',      gen: 'Австрали[и]' },
    { id: 'ireland',   en: 'Ireland',          nom: 'Ирландия',       gen: 'Ирланди[и]' },
    { id: 'germany',   en: 'Germany',          nom: 'Германия',       gen: 'Германи[и]' },
    { id: 'france',    en: 'France',           nom: 'Франция',        gen: 'Франци[и]' },
    { id: 'spain',     en: 'Spain',            nom: 'Испания',        gen: 'Испани[и]' },
    { id: 'italy',     en: 'Italy',            nom: 'Италия',         gen: 'Итали[и]' },
    { id: 'poland',    en: 'Poland',           nom: 'Польша',         gen: 'Польш[и]' },
    { id: 'turkey',    en: 'Turkey',           nom: 'Турция',         gen: 'Турци[и]' },
    { id: 'china',     en: 'China',            nom: 'Китай',          gen: 'Кита[я]' },
    { id: 'japan',     en: 'Japan',            nom: 'Япония',         gen: 'Япони[и]' },
    { id: 'korea',     en: 'Korea',            nom: 'Корея',          gen: 'Коре[и]' },
    { id: 'india',     en: 'India',            nom: 'Индия',          gen: 'Инди[и]' },
    { id: 'brazil',    en: 'Brazil',           nom: 'Бразилия',       gen: 'Бразили[и]' },
    { id: 'mexico',    en: 'Mexico',           nom: 'Мексика',        gen: 'Мексик[и]' },
    { id: 'other',     en: 'Another country',  nom: 'другая страна',  gen: 'друг[ой] стран[ы]' }
  ];
  const country = () => COUNTRIES.find(c => c.id === LM.state.country) || null;

  function pickCountry(ctx) {
    return new Promise(res => {
      ctx.stage.innerHTML = `
        <div class="card country-card">
          <div class="game-ico">🌍</div>
          <h2 class="h2">Where are you from?</h2>
          <p class="hint">You'll need it in the chat. In Russian you say <b class="ru">Я из…</b>, and the country's ending changes after <b class="ru">из</b>.</p>
          <div class="countries">${COUNTRIES.map(c => `<button class="cpick" data-id="${c.id}">${esc(c.en)}</button>`).join('')}</div>
          <div class="country-preview" aria-live="polite"><span class="hint">Pick a country</span></div>
          <button class="btn btn-pink btn-big btn-block" id="country-go" disabled>Start the chat →</button>
        </div>`;
      const go = LM.$('#country-go', ctx.stage);
      const prev = LM.$('.country-preview', ctx.stage);
      LM.$$('.cpick', ctx.stage).forEach(b => b.addEventListener('click', () => {
        LM.$$('.cpick', ctx.stage).forEach(x => x.classList.toggle('on', x === b));
        const c = COUNTRIES.find(x => x.id === b.dataset.id);
        LM.state.country = c.id;
        prev.innerHTML = `<span class="ru cp-nom">${esc(c.nom)}</span><span class="cp-arrow">→</span><span class="ru cp-gen">Я из ${LM.hl(c.gen)}.</span>`;
        LM.restartAnim(prev, 'anim-pop');
        go.disabled = false;
      }));
      go.addEventListener('click', () => { LM.save(); res(); }, { once: true });
    });
  }

  /* ---------- Mini-game 1: Chat ---------- */
  const WHO = {
    b: { name: 'бабушка Галя', ava: '👵', mad: '😤' },
    p: { name: 'Петя', ava: '👦', mad: '🙄' }
  };
  const RULE_VY = 'Вы / вас is the polite "you": use it with бабушка Галя (an older person you just met). Ты / тебя is for friends and children like Петя.';

  /* One step = lines the characters say, then you choose a reply.
     Options: ok = right; reg = wrong register (ты/вы, привет/здравствуйте) → offended emoji. */
  function buildSteps() {
    const name = LM.state.name;
    const c = country() || COUNTRIES[0];
    const from = `Я из ${LM.plain(c.gen)}.`;
    const fromAns = `Я из ${c.gen}.`;
    const fromRule = `Я из… = I'm from… After из, the ending changes: ${c.nom} → из ${LM.plain(c.gen)}.`;
    return [
      { to: 'b', q: 'бабушка Галя: Здравствуйте!',
        say: [['n', 'The door opens. A small old lady smiles at you: it\'s бабушка Галя.'], ['b', 'Здравствуйте!', 'Hello!']],
        opts: [
          { ru: 'Здравствуйте!', ok: 1 },
          { ru: 'Привет!', reg: 1, why: 'Привет is only for friends and children. Say здравствуйте to an older person you don\'t know.' },
          { ru: 'Пока!', why: 'Пока means "bye". To say hello politely, use здравствуйте.' }
        ],
        answer: '[Здравствуйте]!', rule: 'Здравствуйте = hello (polite: adults, older people, strangers). Привет = hi (friends and children).' },

      { to: 'b', q: 'бабушка Галя: Как вас зовут?',
        say: [['b', 'Как вас зовут?', "What's your name?"]],
        opts: [
          { ru: `Меня зовут ${name}.`, ok: 1 },
          { ru: `Тебя зовут ${name}.`, why: 'Тебя зовут… means "YOUR name is…". About yourself, say меня зовут…' },
          { ru: 'Как вас зовут?', why: 'Бабушка asked YOUR name. Answer with меня зовут…' }
        ],
        answer: `[Меня] зовут ${name}.`, rule: 'Меня зовут… = my name is… (literally "they call me…").' },

      { to: 'b', q: 'Ask бабушка Галя her name',
        say: [['b', 'Очень приятно!', 'Nice to meet you!'], ['n', 'Now ask her name.']],
        opts: [
          { ru: 'А как вас зовут?', ok: 1 },
          { ru: 'А как тебя зовут?', reg: 1, why: RULE_VY },
          { ru: 'До свидания!', why: 'До свидания = goodbye. To ask her name, say: а как вас зовут?' }
        ],
        answer: 'А как [вас] зовут?', rule: RULE_VY },

      { to: 'b', q: 'бабушка Галя: Меня зовут Галина Петровна.',
        say: [['b', 'Меня зовут Галина Петровна.', 'My name is Galina Petrovna.']],
        opts: [
          { ru: 'Очень приятно!', ok: 1 },
          { ru: 'Пожалуйста!', why: 'Пожалуйста = please / you\'re welcome. When you hear a name, say очень приятно.' },
          { ru: 'Пока!', reg: 1, why: 'Пока is an informal "bye", and it\'s not the moment to leave! Say очень приятно = nice to meet you.' }
        ],
        answer: '[Очень приятно]!', rule: 'Очень приятно = nice to meet you. Say it when you hear someone\'s name.',
        after: [['n', 'Галина Петровна = first name + father\'s name: the polite way to address an older person. But everyone calls her бабушка Галя.']] },

      { to: 'b', q: 'бабушка Галя: Откуда вы?',
        say: [['b', 'Откуда вы?', 'Where are you from?']],
        opts: [
          { ru: from, ok: 1 },
          { ru: 'Откуда вы?', why: 'She asked where YOU are from. Answer: я из…' },
          { ru: `Меня зовут ${name}.`, why: 'Откуда вы? = where are you from? Answer: я из…' }
        ],
        answer: fromAns, rule: fromRule },

      { to: 'p', q: 'Петя: Привет!',
        say: [['b', 'Это мой внук Петя.', 'This is my grandson Petya.'], ['n', 'A boy runs into the hall. He is 8.'], ['p', 'Привет!', 'Hi!']],
        opts: [
          { ru: 'Привет!', ok: 1 },
          { ru: 'Здравствуйте!', reg: 1, why: 'Петя is 8! With children and friends, say привет. Здравствуйте is too formal for him.' },
          { ru: 'До свидания!', why: 'До свидания = goodbye. To say hi to a child: привет.' }
        ],
        answer: '[Привет]!', rule: 'Привет = hi. Use it with friends and children.' },

      { to: 'p', q: 'Петя: Как тебя зовут?',
        say: [['p', 'Как тебя зовут?', "What's your name?"]],
        opts: [
          { ru: `Меня зовут ${name}.`, ok: 1 },
          { ru: 'Как тебя зовут?', why: 'Петя asked YOUR name. Answer: меня зовут…' },
          { ru: `Тебя зовут ${name}.`, why: 'Тебя зовут… means "YOUR name is…". About yourself, say меня зовут…' }
        ],
        answer: `[Меня] зовут ${name}.`, rule: 'Меня зовут… = my name is… Петя used тебя because he is talking to you informally.' },

      { to: 'p', q: 'Ask Петя his name',
        say: [['n', 'Now ask Петя his name.']],
        opts: [
          { ru: 'А как тебя зовут?', ok: 1 },
          { ru: 'А как вас зовут?', reg: 1, why: 'Петя is a child: use ты / тебя. Вы / вас is too formal for him.' },
          { ru: 'Очень приятно!', why: 'You don\'t know his name yet! Ask: а как тебя зовут?' }
        ],
        answer: 'А как [тебя] зовут?', rule: RULE_VY },

      { to: 'p', q: 'Петя: Меня зовут Петя! Откуда ты?',
        say: [['p', 'Меня зовут Петя! Откуда ты?', 'My name is Petya! Where are you from?']],
        opts: [
          { ru: from, ok: 1 },
          { ru: 'Откуда ты?', why: 'He asked where YOU are from. Answer: я из…' },
          { ru: 'Спасибо!', why: 'Спасибо = thank you. To answer откуда ты?, say я из…' }
        ],
        answer: fromAns, rule: fromRule },

      { to: 'p', q: 'Петя: Спасибо!',
        say: [['n', 'You give Петя a chocolate from the plane. 🍫'], ['p', 'Спасибо!', 'Thank you!']],
        opts: [
          { ru: 'Пожалуйста!', ok: 1 },
          { ru: 'Спасибо!', why: 'Петя said спасибо. The answer to "thank you" is пожалуйста = you\'re welcome.' },
          { ru: 'Привет!', why: 'Привет = hi. The answer to спасибо is пожалуйста.' }
        ],
        answer: '[Пожалуйста]!', rule: 'Пожалуйста = you\'re welcome (the answer to спасибо). It also means "please".' },

      { to: 'b', q: 'бабушка Галя gives you a key: Пожалуйста!',
        say: [['n', 'Бабушка Галя gives you a key to the flat. 🔑'], ['b', 'Пожалуйста!', 'Here you are!']],
        opts: [
          { ru: 'Спасибо!', ok: 1 },
          { ru: 'Пожалуйста!', why: 'Here пожалуйста means "here you are". You got a present, so say спасибо = thank you.' },
          { ru: 'Пока!', reg: 1, why: 'Пока is an informal "bye". She gave you a key: say спасибо = thank you.' }
        ],
        answer: '[Спасибо]!', rule: 'Спасибо = thank you. Пожалуйста can mean "please", "here you are" or "you\'re welcome".' },

      { to: 'p', q: 'Петя: Пока!',
        say: [['n', 'Петя and бабушка Галя are going to the park.'], ['p', 'Пока!', 'Bye!']],
        opts: [
          { ru: 'Пока!', ok: 1 },
          { ru: 'Привет!', why: 'Привет = hi, not bye. To a child or a friend, say пока.' },
          { ru: 'Пожалуйста!', why: 'Пожалуйста = please / you\'re welcome. To say bye to a child: пока.' }
        ],
        answer: '[Пока]!', rule: 'Пока = bye (informal: friends and children).' },

      { to: 'b', q: 'бабушка Галя: До свидания!',
        say: [['b', 'До свидания!', 'Goodbye!']],
        opts: [
          { ru: 'До свидания!', ok: 1 },
          { ru: 'Пока!', reg: 1, why: 'Пока is only for friends and children. To бабушка Галя, say до свидания.' },
          { ru: 'Здравствуйте!', why: 'Здравствуйте = hello. Goodbye is до свидания.' }
        ],
        answer: '[До свидания]!', rule: 'До свидания = goodbye (polite). Пока = bye (friends and children).',
        after: [['n', 'The door closes. You are alone in the flat… or are you? 🐈']] }
    ];
  }

  async function addLine(log, line) {
    const [who, ru, en] = line;
    if (who === 'n') {
      log.appendChild(LM.el(`<div class="chat-note">${esc(ru)}</div>`));
      log.scrollTop = log.scrollHeight;
      await LM.wait(LM.reduced() ? 0 : 450);
      return;
    }
    const w = WHO[who];
    const typing = LM.el(`<div class="msg msg-in"><span class="msg-ava">${w.ava}</span><div class="bubble typing"><i></i><i></i><i></i></div></div>`);
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;
    await LM.wait(LM.reduced() ? 0 : 650);
    typing.remove();
    log.appendChild(LM.el(`<div class="msg msg-in"><span class="msg-ava">${w.ava}</span>
      <div class="msg-body"><small class="msg-name ru">${esc(w.name)}</small>
      <div class="bubble"><span class="ru">${esc(ru)}</span><span class="en">${esc(en)}</span></div></div></div>`));
    log.scrollTop = log.scrollHeight;
    await LM.wait(LM.reduced() ? 0 : 250);
  }

  function addMine(log, text, cls) {
    const ava = LM.state.gender === 'f' ? '👩' : '👨';
    const m = LM.el(`<div class="msg msg-out ${cls || ''}"><div class="bubble out"><span class="ru">${esc(text)}</span></div><span class="msg-ava">${ava}</span></div>`);
    log.appendChild(m);
    log.scrollTop = log.scrollHeight;
    return m;
  }

  const chatGame = {
    title: 'Chat',
    icon: '💬',
    desc: 'Meet бабушка Галя and her grandson Петя. Pick the right reply each time. Remember: <b class="ru">вы</b> for бабушка, <b class="ru">ты</b> for Петя!',
    async run(ctx) {
      if (!country()) { await pickCountry(ctx); if (!ctx.alive()) return; }
      const steps = buildSteps();
      ctx.stage.innerHTML = `
        <div class="chat card">
          <div class="chat-head">
            <div class="chat-avas"><span>👵</span><span>👦</span></div>
            <div class="chat-title"><b class="ru">бабушка Галя, Петя</b><small>and you</small></div>
            <div class="chat-en"></div>
          </div>
          <div class="chat-log" aria-live="polite"></div>
          <div class="chat-opts"></div>
        </div>`;
      LM.$('.chat-en', ctx.stage).appendChild(LM.enToggle());
      // put the whole chat (log + replies) on screen, just below the sticky top bar
      const chatEl = LM.$('.chat', ctx.stage);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, chatEl.getBoundingClientRect().top + window.scrollY - tbh - 8));
      const log = LM.$('.chat-log', ctx.stage);
      // size the log to the space that is really left, keeping room for 3 reply buttons
      const fit = () => {
        if (!log.isConnected) { window.removeEventListener('resize', fit); return; }
        const top = log.getBoundingClientRect().top;
        const optsH = window.innerWidth <= 520 ? 190 : 215;
        log.style.height = Math.round(Math.max(200, Math.min(460, window.innerHeight - top - optsH - 12))) + 'px';
      };
      fit();
      window.addEventListener('resize', fit);
      const optsEl = LM.$('.chat-opts', ctx.stage);
      const n = steps.length;

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const st = steps[i];
        optsEl.innerHTML = '';
        for (const line of st.say) { await addLine(log, line); if (!ctx.alive()) return; }

        const opts = LM.shuffle(st.opts);
        optsEl.innerHTML = `<small class="chat-opts-label">Your reply</small>` +
          opts.map((o, k) => `<button class="chat-opt ru" data-k="${k}">${esc(o.ru)}</button>`).join('');
        const pick = await new Promise(res => {
          LM.$$('.chat-opt', optsEl).forEach(b => b.addEventListener('click', () => res(opts[+b.dataset.k]), { once: true }));
        });
        optsEl.innerHTML = '';
        const mine = addMine(log, pick.ru);

        if (pick.ok) {
          mine.querySelector('.bubble').insertAdjacentHTML('beforeend', '<span class="react">❤️</span>');
          await ctx.correct(mine.querySelector('.bubble'));
        } else {
          mine.classList.add('wrong');
          await LM.wait(LM.reduced() ? 0 : 300);
          const w = WHO[st.to];
          log.appendChild(LM.el(`<div class="msg msg-in"><span class="msg-ava">${w.ava}</span><div class="bubble big-emoji">${pick.reg ? w.mad : '🤨'}</div></div>`));
          log.scrollTop = log.scrollHeight;
          await ctx.wrong({
            el: mine.querySelector('.bubble'),
            q: st.q,
            given: pick.ru,
            answer: st.answer,
            rule: (pick.reg ? '🙊 Wrong register! ' : '') + (pick.why || st.rule)
          });
          if (!ctx.alive()) return;
          addMine(log, LM.plain(st.answer), 'fixed');
          await LM.wait(LM.reduced() ? 0 : 350);
        }
        for (const line of st.after || []) { await addLine(log, line); if (!ctx.alive()) return; }
      }
      ctx.progress(n, n);
      await LM.wait(LM.reduced() ? 0 : 900);
    }
  };

  /* ---------- Mini-game 2: Photo album ---------- */
  const PAIR = { 'бабушка': 'дедушка', 'дедушка': 'бабушка', 'мама': 'папа', 'папа': 'мама', 'брат': 'сестра', 'сестра': 'брат', 'сын': 'дочь', 'дочь': 'сын', 'внук': 'внучка', 'внучка': 'внук' };
  const FAMILY = Object.keys(PAIR);
  // бабушка Галя speaks about her own family. old = sepia photo
  const RIDDLES = [
    { ru: 'Это мама моей мамы.',               en: "This is my mum's mum.",               a: 'бабушка', pic: '👵', old: 1, rule: 'The mum of your mum (or dad) is your бабушка = grandmother. Дедушка = grandfather.' },
    { ru: 'Это папа моей мамы.',               en: "This is my mum's dad.",               a: 'дедушка', pic: '👴', old: 1, rule: 'The dad of your mum (or dad) is your дедушка = grandfather. Бабушка = grandmother.' },
    { ru: 'Это папа моего брата.',             en: "This is my brother's dad.",           a: 'папа',    pic: '👨', old: 1, rule: "My brother's dad is my dad too: папа. Мама = mum." },
    { ru: 'Это мама моей сестры.',             en: "This is my sister's mum.",            a: 'мама',    pic: '👩', old: 1, rule: "My sister's mum is my mum too: мама. Папа = dad." },
    { ru: 'Это сын моей мамы. Но это не я!',   en: "This is my mum's son. But it's not me!", a: 'брат', pic: '👦', old: 1, rule: "Your mum's son (not you) is your брат = brother. Сестра = sister." },
    { ru: 'Это дочь моего папы. Но это не я!', en: "This is my dad's daughter. But it's not me!", a: 'сестра', pic: '👧', old: 1, rule: "Your dad's daughter (not you) is your сестра = sister. Брат = brother." },
    { ru: 'Это брат моей дочери.',             en: "This is my daughter's brother.",      a: 'сын',     pic: '👨', rule: "My daughter's brother is my сын = son. Дочь = daughter." },
    { ru: 'Это сестра моего сына.',            en: "This is my son's sister.",            a: 'дочь',    pic: '👩', rule: "My son's sister is my дочь = daughter. Сын = son." }
  ];
  const FINAL = [
    { ru: 'Это сын моей дочери.',  en: "This is my daughter's son.",      a: 'внук',   pic: '👦', rule: "Your daughter's (or son's) son is your внук = grandson. Внучка = granddaughter.",
      reveal: ['Это Петя!', "It's Petya!"] },
    { ru: 'Это дочь моей дочери.', en: "This is my daughter's daughter.", a: 'внучка', pic: '👧', rule: "Your daughter's (or son's) daughter is your внучка = granddaughter. Внук = grandson.",
      reveal: ['Это Маша!', "It's Masha!"] }
  ];

  const albumGame = {
    title: 'Photo album',
    icon: '📷',
    desc: 'Бабушка Галя comes back and shows you her family photos. Each one is a riddle: read what she says and pick who is in the photo.',
    async run(ctx) {
      const list = LM.shuffle(RIDDLES).concat(FINAL);
      const n = list.length;
      ctx.stage.innerHTML = `
        <div class="album">
          <div class="album-book">
            <div class="page page-photo"><div class="photo-wrap" id="photo-wrap"></div></div>
            <div class="page page-talk">
              <div class="riddle-who"><span class="msg-ava">👵</span><b class="ru">бабушка Галя</b></div>
              <div id="riddle"></div>
              <p class="album-q">Who is in the photo?</p>
              <div class="album-opts" id="album-opts"></div>
              <div class="album-en"></div>
            </div>
          </div>
        </div>`;
      LM.$('.album-en', ctx.stage).appendChild(LM.enToggle());
      const bookEl = LM.$('.album', ctx.stage);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, bookEl.getBoundingClientRect().top + window.scrollY - tbh - 8));
      const wrap = LM.$('#photo-wrap', ctx.stage);
      const riddle = LM.$('#riddle', ctx.stage);
      const optsEl = LM.$('#album-opts', ctx.stage);

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const r = list[i];
        wrap.innerHTML = `<div class="photo${r.old ? ' old' : ''} turn-in">
            <i class="pc pc1"></i><i class="pc pc2"></i><i class="pc pc3"></i><i class="pc pc4"></i>
            <div class="photo-img"><span class="photo-person">${r.pic}</span><span class="photo-q">?</span></div>
            <div class="photo-cap ru">…</div>
          </div>`;
        riddle.innerHTML = `<div class="bubble riddle-bubble"><span class="ru">${esc(r.ru)}</span><span class="en">${esc(r.en)}</span></div>`;
        const opts = LM.shuffle([r.a, PAIR[r.a]].concat(LM.shuffle(FAMILY.filter(w => w !== r.a && w !== PAIR[r.a])).slice(0, 2)));
        optsEl.innerHTML = opts.map(w => `<button class="album-opt ru" data-w="${w}">${w}</button>`).join('');

        const btn = await new Promise(res => {
          LM.$$('.album-opt', optsEl).forEach(b => b.addEventListener('click', () => res(b), { once: true }));
        });
        LM.$$('.album-opt', optsEl).forEach(b => { b.disabled = true; });
        const photo = LM.$('.photo', wrap);
        const reveal = () => { photo.classList.add('revealed'); LM.$('.photo-cap', photo).textContent = r.a; };

        if (btn.dataset.w === r.a) {
          btn.classList.add('is-right');
          reveal();
          await ctx.correct(photo);
        } else {
          btn.classList.add('is-wrong');
          LM.$(`.album-opt[data-w="${r.a}"]`, optsEl).classList.add('is-answer');
          await ctx.wrong({
            el: btn,
            q: `Photo: ${r.ru}`,
            given: btn.dataset.w,
            answer: `${r.ru.replace(/^Это /, '').replace(/\. Но это не я!$/, '').replace(/\.$/, '')} = [${r.a}]`,
            rule: r.rule
          });
          if (!ctx.alive()) return;
          reveal();
          await LM.wait(LM.reduced() ? 0 : 500);
        }
        if (r.reveal) {
          riddle.insertAdjacentHTML('beforeend', `<div class="bubble riddle-bubble riddle-extra"><span class="ru">${esc(r.reveal[0])}</span><span class="en">${esc(r.reveal[1])}</span></div>`);
          await LM.wait(LM.reduced() ? 0 : 1300);
        }
      }
      ctx.progress(n, n);
    }
  };

  LM.chapters[1] = {
    intro: {
      lines: [
        "Маша's grandmother, <b>бабушка Галя</b>, lives at 5 Mira Street. You'll leave your bag at her flat.",
        'Her grandson <b>Петя</b> (8) is visiting too. Older person or child? Be polite in the right way!'
      ],
      ru: () => `${LM.g('Я готов', 'Я готова')}! Здравствуйте или привет?`,
      en: "I'm ready! Здравствуйте or привет?"
    },
    games: [chatGame, albumGame]
  };
})();
