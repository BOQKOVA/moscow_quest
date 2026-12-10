/* Chapter 2 — Квартира бабушки Гали: greetings, ты/вы, family */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;

  /* ---------- Where are you from? (Я из + genitive) ---------- */
  // [id, English, nominative, form after «из»]; [ ] marks the changed ending for highlighting.
  // Names like Чили, Перу, ОАЭ never change.
  const C_DATA = [
    ['afghanistan', 'Afghanistan', 'Афганистан', 'Афганистан[а]'], ['albania', 'Albania', 'Албания', 'Албани[и]'],
    ['algeria', 'Algeria', 'Алжир', 'Алжир[а]'], ['argentina', 'Argentina', 'Аргентина', 'Аргентин[ы]'],
    ['armenia', 'Armenia', 'Армения', 'Армени[и]'], ['australia', 'Australia', 'Австралия', 'Австрали[и]'],
    ['austria', 'Austria', 'Австрия', 'Австри[и]'], ['azerbaijan', 'Azerbaijan', 'Азербайджан', 'Азербайджан[а]'],
    ['bangladesh', 'Bangladesh', 'Бангладеш', 'Бангладеш'], ['belarus', 'Belarus', 'Беларусь', 'Беларус[и]'],
    ['belgium', 'Belgium', 'Бельгия', 'Бельги[и]'], ['bolivia', 'Bolivia', 'Боливия', 'Боливи[и]'],
    ['brazil', 'Brazil', 'Бразилия', 'Бразили[и]'], ['bulgaria', 'Bulgaria', 'Болгария', 'Болгари[и]'],
    ['cambodia', 'Cambodia', 'Камбоджа', 'Камбодж[и]'], ['cameroon', 'Cameroon', 'Камерун', 'Камерун[а]'],
    ['canada', 'Canada', 'Канада', 'Канад[ы]'], ['chile', 'Chile', 'Чили', 'Чили'],
    ['china', 'China', 'Китай', 'Кита[я]'], ['colombia', 'Colombia', 'Колумбия', 'Колумби[и]'],
    ['costarica', 'Costa Rica', 'Коста-Рика', 'Коста-Рик[и]'], ['croatia', 'Croatia', 'Хорватия', 'Хорвати[и]'],
    ['cuba', 'Cuba', 'Куба', 'Куб[ы]'], ['cyprus', 'Cyprus', 'Кипр', 'Кипр[а]'],
    ['czechia', 'Czech Republic', 'Чехия', 'Чехи[и]'], ['denmark', 'Denmark', 'Дания', 'Дани[и]'],
    ['ecuador', 'Ecuador', 'Эквадор', 'Эквадор[а]'], ['egypt', 'Egypt', 'Египет', 'Египт[а]'],
    ['england', 'England', 'Англия', 'Англи[и]'], ['estonia', 'Estonia', 'Эстония', 'Эстони[и]'],
    ['ethiopia', 'Ethiopia', 'Эфиопия', 'Эфиопи[и]'], ['finland', 'Finland', 'Финляндия', 'Финлянди[и]'],
    ['france', 'France', 'Франция', 'Франци[и]'], ['georgia', 'Georgia', 'Грузия', 'Грузи[и]'],
    ['germany', 'Germany', 'Германия', 'Германи[и]'], ['ghana', 'Ghana', 'Гана', 'Ган[ы]'],
    ['greece', 'Greece', 'Греция', 'Греци[и]'], ['guatemala', 'Guatemala', 'Гватемала', 'Гватемал[ы]'],
    ['hongkong', 'Hong Kong', 'Гонконг', 'Гонконг[а]'], ['hungary', 'Hungary', 'Венгрия', 'Венгри[и]'],
    ['iceland', 'Iceland', 'Исландия', 'Исланди[и]'], ['india', 'India', 'Индия', 'Инди[и]'],
    ['indonesia', 'Indonesia', 'Индонезия', 'Индонези[и]'], ['iran', 'Iran', 'Иран', 'Иран[а]'],
    ['iraq', 'Iraq', 'Ирак', 'Ирак[а]'], ['ireland', 'Ireland', 'Ирландия', 'Ирланди[и]'],
    ['israel', 'Israel', 'Израиль', 'Израил[я]'], ['italy', 'Italy', 'Италия', 'Итали[и]'],
    ['jamaica', 'Jamaica', 'Ямайка', 'Ямайк[и]'], ['japan', 'Japan', 'Япония', 'Япони[и]'],
    ['jordan', 'Jordan', 'Иордания', 'Иордани[и]'], ['kazakhstan', 'Kazakhstan', 'Казахстан', 'Казахстан[а]'],
    ['kenya', 'Kenya', 'Кения', 'Кени[и]'], ['korea', 'Korea', 'Корея', 'Коре[и]'],
    ['kuwait', 'Kuwait', 'Кувейт', 'Кувейт[а]'], ['latvia', 'Latvia', 'Латвия', 'Латви[и]'],
    ['lebanon', 'Lebanon', 'Ливан', 'Ливан[а]'], ['lithuania', 'Lithuania', 'Литва', 'Литв[ы]'],
    ['luxembourg', 'Luxembourg', 'Люксембург', 'Люксембург[а]'], ['malaysia', 'Malaysia', 'Малайзия', 'Малайзи[и]'],
    ['malta', 'Malta', 'Мальта', 'Мальт[ы]'], ['mexico', 'Mexico', 'Мексика', 'Мексик[и]'],
    ['moldova', 'Moldova', 'Молдова', 'Молдов[ы]'], ['mongolia', 'Mongolia', 'Монголия', 'Монголи[и]'],
    ['montenegro', 'Montenegro', 'Черногория', 'Черногори[и]'], ['morocco', 'Morocco', 'Марокко', 'Марокко'],
    ['nepal', 'Nepal', 'Непал', 'Непал[а]'], ['netherlands', 'the Netherlands', 'Нидерланды', 'Нидерланд[ов]'],
    ['newzealand', 'New Zealand', 'Новая Зеландия', 'Нов[ой] Зеланди[и]'], ['nigeria', 'Nigeria', 'Нигерия', 'Нигери[и]'],
    ['norway', 'Norway', 'Норвегия', 'Норвеги[и]'], ['pakistan', 'Pakistan', 'Пакистан', 'Пакистан[а]'],
    ['peru', 'Peru', 'Перу', 'Перу'], ['philippines', 'the Philippines', 'Филиппины', 'Филиппин'],
    ['poland', 'Poland', 'Польша', 'Польш[и]'], ['portugal', 'Portugal', 'Португалия', 'Португали[и]'],
    ['qatar', 'Qatar', 'Катар', 'Катар[а]'], ['romania', 'Romania', 'Румыния', 'Румыни[и]'],
    ['saudiarabia', 'Saudi Arabia', 'Саудовская Аравия', 'Саудовск[ой] Арави[и]'], ['scotland', 'Scotland', 'Шотландия', 'Шотланди[и]'],
    ['senegal', 'Senegal', 'Сенегал', 'Сенегал[а]'], ['serbia', 'Serbia', 'Сербия', 'Серби[и]'],
    ['singapore', 'Singapore', 'Сингапур', 'Сингапур[а]'], ['slovakia', 'Slovakia', 'Словакия', 'Словаки[и]'],
    ['slovenia', 'Slovenia', 'Словения', 'Словени[и]'], ['southafrica', 'South Africa', 'ЮАР', 'ЮАР'],
    ['spain', 'Spain', 'Испания', 'Испани[и]'], ['srilanka', 'Sri Lanka', 'Шри-Ланка', 'Шри-Ланк[и]'],
    ['sweden', 'Sweden', 'Швеция', 'Швеци[и]'], ['switzerland', 'Switzerland', 'Швейцария', 'Швейцари[и]'],
    ['taiwan', 'Taiwan', 'Тайвань', 'Тайван[я]'], ['tanzania', 'Tanzania', 'Танзания', 'Танзани[и]'],
    ['thailand', 'Thailand', 'Таиланд', 'Таиланд[а]'], ['tunisia', 'Tunisia', 'Тунис', 'Тунис[а]'],
    ['turkey', 'Turkey', 'Турция', 'Турци[и]'], ['uae', 'the UAE', 'ОАЭ', 'ОАЭ'],
    ['uganda', 'Uganda', 'Уганда', 'Уганд[ы]'], ['ukraine', 'Ukraine', 'Украина', 'Украин[ы]'],
    ['uruguay', 'Uruguay', 'Уругвай', 'Уругва[я]'], ['usa', 'the USA', 'Америка', 'Америк[и]'],
    ['uzbekistan', 'Uzbekistan', 'Узбекистан', 'Узбекистан[а]'], ['venezuela', 'Venezuela', 'Венесуэла', 'Венесуэл[ы]'],
    ['vietnam', 'Vietnam', 'Вьетнам', 'Вьетнам[а]'], ['wales', 'Wales', 'Уэльс', 'Уэльс[а]'],
    ['zimbabwe', 'Zimbabwe', 'Зимбабве', 'Зимбабве']
  ];
  const sortKey = s => s.replace(/^the /, '');
  const COUNTRIES = C_DATA.map(([id, en, nom, gen]) => ({ id, en, nom, gen }))
    .sort((a, b) => sortKey(a.en).localeCompare(sortKey(b.en)));
  // Not on the list: answer «Я не отсюда» (I'm not from around here)
  const NOT_HERE = { id: 'other', en: "My country isn't on the list", phrase: 'Я не отсюда.', hl: 'Я [не отсюда].' };
  const country = () => (LM.state.country === 'other' ? NOT_HERE : COUNTRIES.find(c => c.id === LM.state.country) || null);

  const fromPhrase = c => (c.phrase ? c.phrase : `Я из ${LM.plain(c.gen)}.`);
  const fromHl = c => (c.phrase ? c.hl : `Я из ${c.gen}.`);
  const fromRuleFor = c => {
    if (c.phrase) return 'Я не отсюда = I\'m not from here. To name a country, say я из + the country, and its ending changes: Германия → из Германии.';
    if (c.nom === LM.plain(c.gen)) return `${c.nom} never changes: я из ${c.nom}. But most countries change their ending after из: Германия → из Германии.`;
    return `Я из… = I'm from… After из, the ending changes: ${c.nom} → из ${LM.plain(c.gen)}.`;
  };

  function pickCountry(ctx) {
    return new Promise(res => {
      ctx.stage.innerHTML = `
        <div class="card country-card">
          <div class="game-ico">🌍</div>
          <h2 class="h2">Where are you from?</h2>
          <p class="hint">You'll need it in the chat. In Russian you say <b class="ru">Я из…</b>, and the country's ending changes after <b class="ru">из</b>.</p>
          <input class="input country-search" type="search" placeholder="🔎 Type your country…" aria-label="Search countries" autocomplete="off">
          <div class="countries">${COUNTRIES.map(c => `<button class="cpick" data-id="${c.id}" data-s="${esc((c.en + ' ' + c.nom).toLowerCase())}">${esc(c.en)}</button>`).join('')}
            <p class="countries-none" hidden>No match. Pick "not on the list" below.</p>
          </div>
          <button class="cpick cpick-other" data-id="other">🌐 ${esc(NOT_HERE.en)}</button>
          <div class="country-preview" aria-live="polite"><span class="hint">Pick a country</span></div>
          <button class="btn btn-pink btn-big btn-block" id="country-go" disabled>Start the chat →</button>
        </div>`;
      const go = LM.$('#country-go', ctx.stage);
      const prev = LM.$('.country-preview', ctx.stage);
      const search = LM.$('.country-search', ctx.stage);
      const none = LM.$('.countries-none', ctx.stage);
      search.addEventListener('input', () => {
        const qv = search.value.trim().toLowerCase();
        let shown = 0;
        LM.$$('.countries .cpick', ctx.stage).forEach(b => {
          const hit = !qv || b.dataset.s.includes(qv);
          b.hidden = !hit;
          if (hit) shown++;
        });
        none.hidden = shown > 0;
      });
      LM.$$('.cpick', ctx.stage).forEach(b => b.addEventListener('click', () => {
        LM.$$('.cpick', ctx.stage).forEach(x => x.classList.toggle('on', x === b));
        LM.state.country = b.dataset.id;
        const c = country();
        prev.innerHTML = c.phrase
          ? `<span class="ru cp-gen">${LM.hl(c.hl)}</span><span class="cp-note">= I'm not from here</span>`
          : `<span class="ru cp-nom">${esc(c.nom)}</span><span class="cp-arrow">→</span><span class="ru cp-gen">Я из ${LM.hl(c.gen)}.</span>`;
        LM.restartAnim(prev, 'anim-pop');
        go.disabled = false;
      }));
      go.addEventListener('click', () => { LM.save(); res(); }, { once: true });
    });
  }

  /* ---------- Background motion: бабушка's kitchen (snow, clock, samovar, cat) ---------- */
  function kitchenScene() {
    const S = 'stroke="#000"';
    let snow = '';
    for (let i = 0; i < 9; i++) {
      const x = 168 + (i * 23) % 92, d = 3 + (i % 4) * 0.7, b = -(i * 0.55).toFixed(2);
      snow += `<circle cx="${x}" cy="0" r="${i % 3 ? 2 : 2.8}" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 6; 6 80" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`;
    }
    const steam = (x, b) => `<path d="M${x} 78 q-4 -5 0 -10 q4 -5 0 -10" fill="none" stroke="#9a9a9a" stroke-width="2.5" stroke-linecap="round" opacity="0">
      <animate attributeName="opacity" values="0;.9;0" dur="3s" begin="${b}s" repeatCount="indefinite"/>
      <animateTransform attributeName="transform" type="translate" values="0 0; 0 -12" dur="3s" begin="${b}s" repeatCount="indefinite"/></path>`;
    return `<div class="kitchen" aria-hidden="true"><svg viewBox="0 0 600 120" preserveAspectRatio="xMidYMax meet" overflow="visible">
      <defs><clipPath id="kwin"><rect x="160" y="14" width="100" height="62"/></clipPath>
        <pattern id="kdots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="#FE98C0" opacity=".55"/></pattern></defs>
      <rect x="-900" width="2400" height="120" fill="#fff3f8"/><rect x="-900" width="2400" height="100" fill="url(#kdots)"/>
      <!-- window with falling snow -->
      <rect x="160" y="14" width="100" height="62" fill="#3DD0EB"/>
      <g clip-path="url(#kwin)">${snow}</g>
      <rect x="160" y="14" width="100" height="62" fill="none" ${S} stroke-width="4"/>
      <path d="M210 14 V76 M160 45 H260" ${S} stroke-width="3"/>
      <rect x="152" y="74" width="116" height="7" fill="#fff" ${S} stroke-width="3"/>
      <!-- wall clock with a swinging pendulum -->
      <g transform="translate(340 34)">
        <g><animateTransform attributeName="transform" type="rotate" values="-18;18;-18" dur="2s" repeatCount="indefinite"/>
          <path d="M0 10 V36" ${S} stroke-width="2.5"/><circle cy="38" r="5" fill="#FE98C0" ${S} stroke-width="2.5"/></g>
        <circle r="15" fill="#fff" ${S} stroke-width="3.5"/>
        <path d="M0 0 V-9" ${S} stroke-width="2.5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="12s" repeatCount="indefinite"/></path>
        <path d="M0 0 H6" ${S} stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <!-- floor and table -->
      <rect x="-900" y="100" width="2400" height="24" fill="#fff" ${S} stroke-width="3"/>
      <path d="M-900 110 H1500" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
      <rect x="400" y="88" width="190" height="9" rx="2" fill="#80EB3D" ${S} stroke-width="3"/>
      <path d="M414 97 V101 M576 97 V101" ${S} stroke-width="5"/>
      <!-- samovar -->
      <path d="M452 88 L460 78 H480 L488 88z" fill="#EB583D" ${S} stroke-width="3" stroke-linejoin="round"/>
      <rect x="442" y="38" width="56" height="42" rx="18" fill="#EB583D" ${S} stroke-width="3.5"/>
      <path d="M446 50 q-10 4 -4 16 M494 50 q10 4 4 16" fill="none" ${S} stroke-width="3"/>
      <path d="M452 52 h36" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>
      <rect x="461" y="28" width="18" height="11" fill="#EB583D" ${S} stroke-width="3"/>
      <ellipse cx="470" cy="22" rx="15" ry="8" fill="#FE98C0" ${S} stroke-width="3"/>
      <path d="M484 21 q9 -2 10 -8" fill="none" ${S} stroke-width="3"/>
      <circle cx="470" cy="13" r="3" fill="#000"/>
      <path d="M497 66 h13 v5" fill="none" ${S} stroke-width="3.5"/>
      <rect x="504" y="60" width="9" height="4" rx="1.5" fill="#000"/>
      <!-- tea pouring into the cup -->
      <rect x="507.5" y="72" width="3" height="0" fill="#c8641e">
        <animate attributeName="height" values="0;12;12;0;0" keyTimes="0;.12;.55;.65;1" dur="5s" repeatCount="indefinite"/></rect>
      <path d="M499 82 h20 l-3 7 h-14z" fill="#fff" ${S} stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M519 83 q5 1 2 5" fill="none" ${S} stroke-width="2"/>
      <rect x="495" y="88" width="28" height="3" rx="1.5" fill="#fff" ${S} stroke-width="2"/>
      ${steam(505, 0)}${steam(513, 1.5)}
      <!-- a black cat strolls across the kitchen -->
      <g><animateTransform attributeName="transform" type="translate" values="-420 62; 1020 62; 1020 62" keyTimes="0;.7;1" dur="20s" repeatCount="indefinite"/>
        <g><animateTransform attributeName="transform" type="translate" values="0 0; 0 -1.5; 0 0" dur=".5s" repeatCount="indefinite"/>
          <path d="M14 22 q-16 -2 -14 -22" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round">
            <animateTransform attributeName="transform" type="rotate" values="-10 14 22; 12 14 22; -10 14 22" dur="1.2s" repeatCount="indefinite"/></path>
          <g stroke="#000" stroke-width="5" stroke-linecap="round">
            <path d="M22 28 V40"><animateTransform attributeName="transform" type="rotate" values="-18 22 28; 18 22 28; -18 22 28" dur=".5s" repeatCount="indefinite"/></path>
            <path d="M30 28 V40"><animateTransform attributeName="transform" type="rotate" values="18 30 28; -18 30 28; 18 30 28" dur=".5s" repeatCount="indefinite"/></path>
            <path d="M44 28 V40"><animateTransform attributeName="transform" type="rotate" values="18 44 28; -18 44 28; 18 44 28" dur=".5s" repeatCount="indefinite"/></path>
            <path d="M52 28 V40"><animateTransform attributeName="transform" type="rotate" values="-18 52 28; 18 52 28; -18 52 28" dur=".5s" repeatCount="indefinite"/></path>
          </g>
          <ellipse cx="37" cy="22" rx="23" ry="11" fill="#000"/>
          <circle cx="62" cy="13" r="10" fill="#000"/>
          <path d="M54 7 L56 -4 L62 4z M63 4 L69 -4 L70 8z" fill="#000"/>
          <circle cx="65" cy="12" r="2.3" fill="#80EB3D"/>
          <path d="M71 16 h7 M71 18 l6 3" stroke="#fff" stroke-width="1" opacity=".8"/>
        </g>
      </g>
    </svg></div>`;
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
    const c = country() || NOT_HERE;
    const from = fromPhrase(c);
    const fromAns = fromHl(c);
    const fromRule = fromRuleFor(c);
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
          ${kitchenScene()}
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
      // 5 photos: 3 random riddles, then Петя and Маша
      const list = LM.shuffle(RIDDLES).slice(0, 3).concat(FINAL);
      const n = list.length;
      ctx.stage.innerHTML = `
        <div class="album">
          ${kitchenScene()}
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
