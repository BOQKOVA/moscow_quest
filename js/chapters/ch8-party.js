/* Lost in Moscow — Chapter 8: Вечеринка (hobbies, играть в / на, past and future; final boss) */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;
  const S = 'stroke="#000"';

  /* ---------- Party backdrop ---------- */
  function partyScene() {
    const cols = ['#FE98C0', '#80EB3D', '#3DD0EB', '#EB583D', '#ffd84a'];
    let flags = '';
    for (let i = 0; i < 16; i++) {
      const x = 10 + i * 38, y = 10 + Math.sin(i / 15 * Math.PI) * 14;
      flags += `<path d="M${x} ${y} l18 0 l-9 20z" fill="${cols[i % 5]}" ${S} stroke-width="2.5" stroke-linejoin="round"/>`;
    }
    const balloon = (x, c, d, b) => `<g transform="translate(${x} 70)"><g><animateTransform attributeName="transform" type="translate" values="0 0; 0 -8; 0 0" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>
      <path d="M0 22 q-4 14 2 26" fill="none" stroke="#000" stroke-width="2"/>
      <ellipse cx="0" cy="0" rx="15" ry="19" fill="${c}" ${S} stroke-width="3"/><path d="M-3 19 h6 l-3 5z" fill="${c}" ${S} stroke-width="2"/>
      <path d="M-6 -9 q3 -5 8 -5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>`;
    const flame = x => `<path d="M${x} 52 q-4 -6 0 -12 q4 6 0 12z" fill="#ffd84a" ${S} stroke-width="1.5"><animateTransform attributeName="transform" type="scale" values="1 1; 1 1.25; 1 1" dur=".6s" repeatCount="indefinite" additive="sum"/></path>`;
    return `<div class="party-bg" aria-hidden="true"><svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax meet" overflow="visible">
      <rect x="-900" width="2400" height="120" fill="#2b1f4a"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${(i * 89) % 600}" cy="${30 + (i * 37) % 70}" r="${i % 3 ? 3 : 5}" fill="${cols[i % 5]}"><animate attributeName="opacity" values=".2;1;.2" dur="${1.2 + (i % 4) * 0.5}s" repeatCount="indefinite"/></circle>`).join('')}
      <path d="M0 10 Q300 40 600 10" fill="none" stroke="#fff" stroke-width="2"/>${flags}
      <!-- disco ball -->
      <path d="M300 0 V18" stroke="#fff" stroke-width="2"/>
      <g transform="translate(300 34)"><circle r="16" fill="#c9d3e6" ${S} stroke-width="3"/>
        <g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite"/>
          <path d="M-16 0 H16 M0 -16 V16 M-11 -11 L11 11 M-11 11 L11 -11" stroke="#fff" stroke-width="1.5" opacity=".7"/></g></g>
      ${balloon(60, '#FE98C0', 3, 0)}${balloon(100, '#3DD0EB', 3.6, -1)}${balloon(510, '#80EB3D', 3.2, -.5)}${balloon(550, '#EB583D', 3.8, -1.5)}
      <!-- cake with candles -->
      <rect x="-900" y="98" width="2400" height="24" fill="#FE98C0" ${S} stroke-width="3"/>
      <rect x="246" y="70" width="108" height="30" rx="6" fill="#fff" ${S} stroke-width="3"/>
      <path d="M246 80 q13 10 27 0 q13 10 27 0 q13 10 27 0 q13 10 27 0" fill="none" stroke="#FE98C0" stroke-width="5"/>
      ${[270, 300, 330].map(x => `<rect x="${x - 3}" y="54" width="6" height="16" fill="#3DD0EB" ${S} stroke-width="2"/>${flame(x)}`).join('')}
    </svg></div>`;
  }

  /* ---------- Mini-game 1: Small talk ---------- */
  const GUESTS = [
    { id: 'lena',  name: 'Лена',  ava: '👩',    pair: 'dima',  topic: 'music',  ru: 'Я люблю танцевать и играть на гитаре.',      en: 'I love dancing and playing the guitar.' },
    { id: 'dima',  name: 'Дима',  ava: '👨',    pair: 'lena',  topic: 'music',  ru: 'Я играю на пианино. Музыка — это жизнь!',     en: 'I play the piano. Music is life!' },
    { id: 'oleg',  name: 'Олег',  ava: '🧔',    pair: 'anya',  topic: 'sport',  ru: 'Я играю в футбол и в теннис.',                en: 'I play football and tennis.' },
    { id: 'anya',  name: 'Аня',   ava: '👱‍♀️',  pair: 'oleg',  topic: 'sport',  ru: 'Я люблю спорт. Я бегаю в парке.',             en: 'I love sport. I run in the park.' },
    { id: 'katya', name: 'Катя',  ava: '👩‍🦱',  pair: 'igor',  topic: 'books',  ru: 'Я люблю читать. Я читаю каждый вечер.',       en: 'I love reading. I read every evening.' },
    { id: 'igor',  name: 'Игорь', ava: '👨‍🦲',  pair: 'katya', topic: 'books',  ru: 'У меня дома очень много книг!',               en: 'I have a lot of books at home!' },
    { id: 'sveta', name: 'Света', ava: '👩‍🦰',  pair: 'misha', topic: 'food',   ru: 'Я люблю готовить борщ и блины.',              en: 'I love cooking borscht and pancakes.' },
    { id: 'misha', name: 'Миша',  ava: '👨‍🦱',  pair: 'sveta', topic: 'food',   ru: 'Я повар. Я работаю в ресторане.',             en: "I'm a cook. I work in a restaurant." }
  ];
  const TOPIC = { music: 'music 🎵', sport: 'sport ⚽', books: 'books 📚', food: 'cooking 🍳' };
  const TOPIC_COL = { music: 'var(--pink)', sport: 'var(--green)', books: 'var(--blue)', food: '#ffd84a' };
  const G = id => GUESTS.find(g => g.id === id);

  // играть в (games, sport) / играть на (instruments)
  const PLAY = [
    { ru: 'футбол',  pic: '⚽', prep: 'в',  phrase: 'играть в футбол' },
    { ru: 'теннис',  pic: '🎾', prep: 'в',  phrase: 'играть в теннис' },
    { ru: 'шахматы', pic: '♟️', prep: 'в',  phrase: 'играть в шахматы' },
    { ru: 'гитара',  pic: '🎸', prep: 'на', phrase: 'играть на гитар[е]', note: 'на гитаре: -а → -е!' },
    { ru: 'пианино', pic: '🎹', prep: 'на', phrase: 'играть на пианино', note: 'на пианино (it never changes)' }
  ];
  const PLAY_RULE = 'Sport and games: <b class="ru">играть в</b> (в футбол, в теннис, в шахматы). Instruments: <b class="ru">играть на</b> + prepositional (на гитаре, на пианино).';

  const talkGame = {
    title: 'Small talk',
    icon: '🥂',
    desc: 'Маша\'s friends are shy! Read their cards and <b>match two guests who would get along</b>: tap one, then the other. Then a quick sort: <span class="ru">играть в</span> or <span class="ru">играть на</span>?',
    async run(ctx) {
      const n = 4 + PLAY.length;
      const cards = LM.shuffle(GUESTS);
      ctx.stage.innerHTML = `
        <div class="party">
          ${partyScene()}
          <p class="party-hint" id="party-hint">💬 Tap a guest, then their perfect match.</p>
          <div class="guests intro" id="guests">${cards.map(g => `
            <button class="guest" data-id="${g.id}">
              <span class="g-ava">${g.ava}</span>
              <span class="g-body"><b class="ru">${g.name}</b><span class="ru g-say">${esc(g.ru)}</span><small class="en">${esc(g.en)}</small></span>
            </button>`).join('')}</div>
          <div class="party-en"></div>
        </div>`;
      LM.$('.party-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.party', ctx.stage);
      const hint = LM.$('#party-hint', root);
      setTimeout(() => { const gs = LM.$('#guests', root); if (gs) gs.classList.remove('intro'); }, 1000);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));

      // Part A: four pairs
      let done = 0;
      while (done < 4) {
        if (!ctx.alive()) return;
        ctx.progress(done, n);
        const [a, b] = await new Promise(res => {
          let first = null;
          const on = e => {
            const c = e.target.closest('.guest');
            if (!c || c.disabled) return;
            if (!first) { first = c; c.classList.add('sel'); return; }
            if (c === first) { c.classList.remove('sel'); first = null; return; }
            root.removeEventListener('click', on);
            c.classList.add('sel');
            res([first, c]);
          };
          root.addEventListener('click', on);
        });
        if (!ctx.alive()) return;
        const ga = G(a.dataset.id), gb = G(b.dataset.id);
        const pairUp = (x, y, g) => {
          [x, y].forEach(el => { el.classList.remove('sel'); el.classList.add('paired'); el.disabled = true; el.style.setProperty('--pc', TOPIC_COL[g.topic]); });
          [x, y].forEach(el => el.insertAdjacentHTML('beforeend', `<span class="g-badge">${TOPIC[g.topic].split(' ')[1]}</span>`));
        };
        if (ga.pair === gb.id) {
          pairUp(a, b, ga);
          await ctx.correct(b, { note: `${ga.name} + ${gb.name}: ${TOPIC[ga.topic]}` });
        } else {
          [a, b].forEach(el => el.classList.add('nope'));
          const partner = LM.$(`.guest[data-id="${ga.pair}"]`, root);
          await ctx.wrong({
            el: b, q: `${ga.name}: ${ga.ru}`, given: `${ga.name} + ${gb.name}`,
            answer: `${ga.name} + [${G(ga.pair).name}]`, answerEn: TOPIC[ga.topic],
            rule: `${ga.name} likes ${TOPIC[ga.topic]}. ${G(ga.pair).name} says: <span class="ru">${esc(G(ga.pair).ru)}</span> (${esc(G(ga.pair).en)}). ${gb.name} talks about ${TOPIC[gb.topic]}.`
          });
          if (!ctx.alive()) return;
          [a, b].forEach(el => el.classList.remove('nope', 'sel'));
          pairUp(a, partner, ga);
          await LM.wait(LM.reduced() ? 0 : 500);
        }
        done++;
      }
      hint.textContent = '🎉 Everybody is chatting! Олег asks: “What do you play?”';
      await LM.wait(LM.reduced() ? 0 : 900);

      // Part B: играть в / на
      const guestsEl = LM.$('#guests', root);
      guestsEl.outerHTML = `<div class="play-sort" id="play-sort">
          <div class="ps-card card-lite" id="ps-card"></div>
          <div class="ps-bins">
            <button class="ps-bin" data-p="в"><b class="ru">играть в …</b><small>sport, games</small><span class="ps-in"></span></button>
            <button class="ps-bin" data-p="на"><b class="ru">играть на …</b><small>instruments</small><span class="ps-in"></span></button>
          </div>
        </div>`;
      hint.innerHTML = '🎲 <b class="ru">Играть в</b> or <b class="ru">играть на</b>? Tap the right box.';
      const card = LM.$('#ps-card', root);
      const items = LM.shuffle(PLAY);
      for (let i = 0; i < items.length; i++) {
        if (!ctx.alive()) return;
        ctx.progress(4 + i, n);
        const it = items[i];
        card.innerHTML = `<span class="ps-pic">${it.pic}</span><b class="ru">${it.ru}</b>`;
        LM.restartAnim(card, 'ps-in-anim');
        const bins = LM.$$('.ps-bin', root);
        const bin = await new Promise(res => bins.forEach(b => b.addEventListener('click', function h() { bins.forEach(x => x.replaceWith(x.cloneNode(true))); res(b.dataset.p); })));
        if (!ctx.alive()) return;
        const right = LM.$(`.ps-bin[data-p="${it.prep}"]`, root);
        LM.$('.ps-in', right).insertAdjacentHTML('beforeend', `<i>${it.pic}</i>`);
        card.innerHTML = `<span class="ps-pic">${it.pic}</span><b class="ru">${LM.hl(it.phrase)}</b>`;
        if (bin === it.prep) {
          await ctx.correct(right, { note: it.note || LM.plain(it.phrase) });
        } else {
          await ctx.wrong({ el: LM.$(`.ps-bin[data-p="${bin}"]`, root), q: `играть … ${it.ru}`, given: `играть ${bin} ${it.ru}`,
            answer: it.prep === 'на' ? it.phrase.replace('на ', '[на] ') : it.phrase.replace(' в ', ' [в] '), rule: PLAY_RULE });
          if (!ctx.alive()) return;
          await LM.wait(LM.reduced() ? 0 : 400);
        }
      }
      ctx.progress(n, n);
      hint.innerHTML = '😬 Uh-oh… a big man with a moustache is looking at you.';
      await LM.wait(LM.reduced() ? 0 : 1300);
    }
  };

  /* ---------- Mini-game 2: Дядя Боря (final boss) ---------- */
  function boryaSvg(mood) {
    // mood: 3 grumpy, 2 meh, 1 ok, 0 happy
    const brows = mood >= 3 ? 'M64 70 L92 80 M136 70 L108 80' : mood === 2 ? 'M64 74 L92 78 M136 74 L108 78' : mood === 1 ? 'M64 74 L92 72 M136 74 L108 72' : 'M64 70 q14 -8 28 0 M108 70 q14 -8 28 0';
    const mouth = mood >= 3 ? 'M86 145 q14 -10 28 0' : mood === 2 ? 'M88 141 h24' : mood === 1 ? 'M86 138 q14 8 28 0' : 'M80 133 q20 24 40 0z';
    return `<svg class="borya-svg" viewBox="0 0 200 200" aria-label="Uncle Borya">
      ${mood === 0 ? `<path d="M70 38 L100 -4 L130 38z" fill="#80EB3D" ${S} stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="-4" r="7" fill="#ffd84a" ${S} stroke-width="2.5"/>
        <path d="M84 24 l8 -4 M100 14 l6 6 M110 28 l8 -2" stroke="#EB583D" stroke-width="4" stroke-linecap="round"/>` : ''}
      <path d="M40 200 q0 -46 60 -50 q60 4 60 50z" fill="#3DD0EB" ${S} stroke-width="3.5"/>
      <path d="M88 152 l12 16 l12 -16" fill="#fff" ${S} stroke-width="3"/>
      <ellipse cx="100" cy="98" rx="56" ry="60" fill="#ffd7b5" ${S} stroke-width="3.5"/>
      <path d="M46 86 q-6 -20 10 -30 M154 86 q6 -20 -10 -30" fill="none" stroke="#9a9a9a" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="42" cy="100" rx="9" ry="14" fill="#ffd7b5" ${S} stroke-width="3"/><ellipse cx="158" cy="100" rx="9" ry="14" fill="#ffd7b5" ${S} stroke-width="3"/>
      <path d="${brows}" stroke="#555" stroke-width="7" stroke-linecap="round" fill="none"/>
      <circle cx="80" cy="90" r="5" fill="#000"/><circle cx="120" cy="90" r="5" fill="#000"/>
      <ellipse cx="100" cy="106" rx="9" ry="11" fill="#f2a98a" ${S} stroke-width="2.5"/>
      <path d="${mouth}" fill="${mood === 0 ? '#EB583D' : 'none'}" ${S} stroke-width="4" stroke-linecap="round"/>
      <path d="M62 122 q20 -16 38 -4 q18 -12 38 4 q-10 10 -38 4 q-28 6 -38 -4z" fill="#6b6b6b" ${S} stroke-width="3"/>
      ${mood === 0 ? '<circle cx="70" cy="112" r="7" fill="#FE98C0" opacity=".7"/><circle cx="130" cy="112" r="7" fill="#FE98C0" opacity=".7"/>' : ''}
    </svg>`;
  }

  // Question bank. type: 'choice' (opts[0] is right) or 'type' (answer to type). gap: sentence with ___.
  const g = (m, f) => LM.g(m, f);
  const BANK = [
    { ch: 1, say: 'Ты в аэропорту. Что значит «Выход»?', en: 'You are at the airport. What does «Выход» mean?', opts: ['Exit', 'Entrance', 'Toilet', 'Taxi'], answer: 'Выход = [Exit]', rule: '<span class="ru">Выход</span> = exit, <span class="ru">вход</span> = entrance.' },
    { ch: 2, say: 'Ты говоришь с бабушкой. Что ты скажешь?', en: 'You are talking to a grandma. What do you say?', opts: ['Здравствуйте!', 'Привет!', 'Пока!'], answer: '[Здравствуйте]!', rule: 'Older people and strangers: <span class="ru">вы → Здравствуйте!</span> <span class="ru">Привет!</span> is for friends and kids.' },
    { ch: 2, say: 'Мама моей мамы — это моя…', en: "My mum's mum is my…", opts: ['бабушка', 'сестра', 'дочь', 'внучка'], answer: 'Мама моей мамы — это моя [бабушка].', rule: 'Mum\'s (or dad\'s) mum = <span class="ru">бабушка</span> (grandmother).' },
    { ch: 3, say: 'Где Барсик?', en: 'Where is Barsik?', gap: 'Барсик ___. (шкаф)', opts: ['в шкафу', 'в шкафе', 'в шкаф'], answer: 'Барсик [в шкафу].', rule: '<span class="ru">Шкаф</span> is special: <span class="ru">в шкафу</span> (not в шкафе).' },
    { ch: 3, say: 'Смотри! Пальто на стуле.', en: 'Look! A coat on the chair.', gap: 'Это ___ пальто! (my)', opts: ['моё', 'мой', 'моя', 'мои'], answer: 'Это [моё] пальто!', rule: '<span class="ru">Пальто</span> is neuter (оно) → <span class="ru">моё</span>.' },
    { ch: 4, say: 'Торт стоит триста пятьдесят рублей. Сколько это?', en: 'The cake costs … roubles. How much is that?', opts: ['350', '305', '530', '315'], answer: 'триста пятьдесят = [350]', rule: '<span class="ru">триста</span> (300) + <span class="ru">пятьдесят</span> (50) = 350.' },
    { ch: 5, say: 'Ты в кафе и хочешь заплатить. Что ты скажешь?', en: 'You are in a café and want to pay. What do you say?', opts: ['Счёт, пожалуйста.', 'Приятного аппетита!', 'Вот меню.'], answer: '[Счёт, пожалуйста.]', rule: '<span class="ru">Счёт</span> = the bill. <span class="ru">Приятного аппетита!</span> = enjoy your meal.' },
    { ch: 6, say: 'Какая у тебя шапка?', en: 'What is your hat like?', gap: 'У меня ___ шапка. (red)', opts: ['красная', 'красный', 'красное', 'красные'], answer: 'У меня красн[ая] шапка.', rule: '<span class="ru">Шапка</span> ends in -а → feminine → <span class="ru">-ая</span>.' },
    { ch: 7, say: 'Ты говоришь по-русски?', en: 'Do you speak Russian?', gap: 'Да, я ___ по-русски!', opts: ['говорю', 'говоришь', 'говорит', 'говорить'], answer: 'Да, я [говорю] по-русски!', rule: '<span class="ru">Говорить</span>: я говорю, ты говоришь, он/она говорит.' },
    { ch: 7, say: 'Метро? Это просто: ↱. Как это по-русски?', en: 'The metro? It\'s easy: ↱. How do you say that in Russian?', opts: ['направо', 'налево', 'прямо'], answer: '↱ = [направо]', rule: '<span class="ru">направо</span> = right ↱, <span class="ru">налево</span> = left ↰, <span class="ru">прямо</span> = straight on ⬆.' },
    { ch: 8, say: 'Ты любишь спорт?', en: 'Do you like sport?', gap: 'Да! Я играю ___ теннис.', opts: ['в', 'на'], answer: 'Да! Я играю [в] теннис.', rule: PLAY_RULE }
  ];
  const PAST_FUTURE = [
    { kind: 'past', say: () => `Что ты ${g('делал', 'делала')} вчера?`, en: 'What did you do yesterday?', type: true,
      gap: () => 'Вчера я ___ книгу в самолёте. (читать)', form: () => g('читал', 'читала'),
      answer: () => `Вчера я [${g('читал', 'читала')}] книгу в самолёте.`,
      rule: () => `Past tense: я (man) → чита<b>л</b>, я (woman) → чита<b>ла</b>. You are playing as a ${g('man', 'woman')}: <b class="ru">${g('читал', 'читала')}</b>.` },
    { kind: 'past', say: () => `А что ты ${g('делал', 'делала')} сегодня?`, en: 'And what did you do today?',
      gap: () => 'Сегодня я ___ в кафе!', opts: () => [g('работал', 'работала'), g('работала', 'работал'), 'работали', 'работаю'],
      answer: () => `Сегодня я [${g('работал', 'работала')}] в кафе!`,
      rule: () => `Past tense: я (man) → работа<b>л</b>, я (woman) → работа<b>ла</b>, мы/они → работа<b>ли</b>. You are a ${g('man', 'woman')}: <b class="ru">${g('работал', 'работала')}</b>.` },
    { kind: 'future', say: () => 'Что ты будешь делать завтра?', en: 'What will you do tomorrow?', type: true,
      gap: () => 'Завтра я ___ гулять по Москве.', form: () => 'буду',
      answer: () => 'Завтра я [буду] гулять по Москве.',
      rule: () => 'Future: <b class="ru">буду</b> + infinitive. Я буду, ты будешь, он/она будет.' },
    { kind: 'future', say: () => 'А Маша? 😄', en: 'And Masha?',
      gap: () => 'Завтра Маша ___ спать! 😄', opts: () => ['будет', 'буду', 'будешь', 'будут'],
      answer: () => 'Завтра Маша [будет] спать!',
      rule: () => 'Future: я буду, ты будешь, он/<b>она будет</b>, они будут. Маша = она → <b class="ru">будет</b>.' }
  ];
  const val = v => typeof v === 'function' ? v() : v;

  const bossGame = {
    title: 'Дядя Боря',
    icon: '👴',
    desc: 'Маша\'s uncle Боря is grumpy and he tests <b>every</b> guest! Answer his questions (from <b>all</b> chapters). Each right answer makes him less grumpy. When the bar is empty… the party starts!',
    async run(ctx) {
      const NEED = 10;
      const others = LM.shuffle(BANK);
      const main = LM.shuffle(others.slice(0, NEED - PAST_FUTURE.length).concat(PAST_FUTURE));
      const reserve = others.slice(NEED - PAST_FUTURE.length);
      const queue = main.slice();
      let right = 0;
      ctx.stage.innerHTML = `
        <div class="boss">
          ${partyScene()}
          <div class="boss-top">
            <div class="borya" id="borya">${boryaSvg(3)}<span class="borya-puff">💢</span></div>
            <div class="boss-meter">
              <b class="ru">Дядя Боря</b>
              <div class="grump"><i id="grump" style="width:100%"></i></div>
              <small id="grump-txt">Grumpiness: 100%</small>
            </div>
          </div>
          <div class="bubble boss-say" id="boss-say"></div>
          <div class="boss-ans card-lite" id="boss-ans"></div>
          <div class="boss-en"></div>
        </div>`;
      LM.$('.boss-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.boss', ctx.stage);
      const borya = LM.$('#borya', root), sayEl = LM.$('#boss-say', root), ansEl = LM.$('#boss-ans', root);
      const bar = LM.$('#grump', root), barTxt = LM.$('#grump-txt', root);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));
      const setMood = () => {
        const left = 1 - right / NEED;
        bar.style.width = (left * 100) + '%';
        bar.style.background = left > .66 ? 'var(--red)' : left > .33 ? '#ffd84a' : 'var(--green)';
        barTxt.textContent = `Grumpiness: ${Math.round(left * 100)}%`;
        const mood = left === 0 ? 0 : left > .66 ? 3 : left > .33 ? 2 : 1;
        borya.innerHTML = boryaSvg(mood) + (mood >= 2 ? '<span class="borya-puff">💢</span>' : '');
        borya.classList.toggle('happy', mood === 0);
      };
      const speak = (ru, en) => {
        sayEl.innerHTML = `<span class="ru">${esc(ru)}</span><span class="en">${esc(en)}</span>`;
        LM.restartAnim(sayEl, 'talk-in');
      };
      speak('Хм. Кто это? 🤨 Я — Дядя Боря. Я проверяю всех гостей!', 'Hmm. Who is this? I am Uncle Borya. I check all the guests!');
      ansEl.innerHTML = '<button class="btn btn-pink btn-block" id="boss-go">Я готов… 😅</button>'.replace('Я готов', `Я ${g('готов', 'готова')}`);
      await new Promise(res => LM.$('#boss-go', ansEl).addEventListener('click', res, { once: true }));

      while (right < NEED) {
        if (!ctx.alive()) return;
        const Q = queue.shift() || reserve.shift() || LM.shuffle(BANK)[0];
        ctx.progress(right, NEED);
        speak(val(Q.say), Q.en);
        const gap = val(Q.gap);
        const gapHtml = gap ? `<p class="boss-gap ru">${esc(gap).replace('___', '<span class="ask-gap">___</span>')}</p>` : '';
        let given, ok;
        if (Q.type) {
          ansEl.innerHTML = gapHtml + '<div class="boss-box"></div>';
          const got = await new Promise(res => {
            const box = LM.typeBox({ lang: 'ru', placeholder: 'Type the missing word…', onSubmit: v => { if (!LM.norm(v)) return; box.disable(true); res({ v, box }); } });
            LM.$('.boss-box', ansEl).appendChild(box.el);
            box.focus();
          });
          given = got.v;
          ok = LM.check(given, [val(Q.form), LM.plain(val(Q.answer))]);
          const gp = LM.$('.ask-gap', ansEl);
          if (gp) { gp.textContent = val(Q.form); gp.classList.add(ok ? 'ok' : 'fixed'); }
        } else {
          const opts = val(Q.opts);
          const shown = LM.shuffle(opts);
          ansEl.innerHTML = gapHtml + `<div class="boss-opts">${shown.map((o, k) => `<button class="tag-opt ${/^[A-Za-z]/.test(o) ? '' : 'ru'}" data-k="${k}">${esc(o)}</button>`).join('')}</div>`;
          const b = await new Promise(res => LM.$$('.tag-opt', ansEl).forEach(x => x.addEventListener('click', () => res(x), { once: true })));
          LM.$$('.tag-opt', ansEl).forEach(x => { x.disabled = true; });
          given = shown[+b.dataset.k];
          ok = given === opts[0];
          b.classList.add(ok ? 'is-right' : 'is-wrong');
          if (!ok) LM.$$('.tag-opt', ansEl)[shown.indexOf(opts[0])].classList.add('is-answer');
          const gp = LM.$('.ask-gap', ansEl);
          if (gp) { gp.textContent = opts[0]; gp.classList.add(ok ? 'ok' : 'fixed'); }
        }
        if (!ctx.alive()) return;
        if (ok) {
          right++;
          setMood();
          LM.restartAnim(borya, 'anim-bounce');
          await ctx.correct(LM.$('.grump', root), { note: right < NEED ? `Дядя Боря: “Хм… ${['Неплохо.', 'Правильно.', 'Ну ладно.', 'Хорошо.'][right % 4]}”` : '' });
        } else {
          LM.restartAnim(borya, 'anim-shake');
          await ctx.wrong({ el: ansEl, q: `Дядя Боря: ${val(Q.say)}`, given, answer: val(Q.answer), rule: val(Q.rule) });
          if (!ctx.alive()) return;
          // he asks one more question instead
          speak('Хм! Нет! Ещё вопрос! 😤', 'Hmm! No! One more question!');
          await LM.wait(LM.reduced() ? 0 : 1100);
        }
      }
      ctx.progress(NEED, NEED);
      ansEl.innerHTML = ''; ansEl.hidden = true;
      speak('Ха-ха! Молодец! 😄 Добро пожаловать! Давайте танцевать! 🎉', 'Ha-ha! Well done! Welcome! Let\'s dance!');
      root.classList.add('party-on');
      await LM.wait(LM.reduced() ? 0 : 2600);
    }
  };

  LM._ch8 = { GUESTS, PLAY, BANK, PAST_FUTURE }; // for testing

  LM.chapters[7] = {
    intro: {
      lines: [
        'Улица Садовая, дом 7. You ring the bell… Маша opens the door! Music, balloons, cake: <b>the party!</b>',
        'Meet her friends, talk about hobbies… and survive the final boss: Маша\'s grumpy uncle, <b>Дядя Боря</b>.'
      ],
      ru: () => 'С днём рождения, Маша! 🎂',
      en: 'Happy birthday, Masha!'
    },
    games: [talkGame, bossGame]
  };
})();
