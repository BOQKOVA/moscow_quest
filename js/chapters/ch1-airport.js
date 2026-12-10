/* Chapter 1 — Аэропорт: alphabet and reading */
(function () {
  'use strict';
  const LM = window.LM;

  /* =====================================================================
     Mini-game 1: Terminal plan — read the signs on a floor plan and walk there
     ===================================================================== */
  // [ ] marks the key part that gets highlighted in feedback
  const SIGNS = {
    'Выход':  { en: 'exit',          pic: '🏃', hl: '[Вы]ход',  tr: 'vykhod', rule: 'Вы- means "out": выход is the way out. Вход (no вы-) is the way in.' },
    'Вход':   { en: 'entrance',      pic: '🚪', hl: '[В]ход',   tr: 'vkhod',  rule: 'В- means "in": вход is the way in. Выход (with вы-) is the way out.' },
    'Такси':  { en: 'taxi',          pic: '🚕', hl: 'Так[си]',  tr: 'taksi',  rule: 'С is the Russian "s", and И sounds like "ee": т-а-к-с-и.' },
    'Метро':  { en: 'metro',         pic: '🚇', hl: 'Мет[р]о',  tr: 'metro',  rule: 'Р is the Russian "r", not "p": м-е-т-р-о.' },
    'Кафе':   { en: 'café',          pic: '☕', hl: 'Ка[ф]е',   tr: 'kafe',   rule: 'Ф sounds like "f": к-а-ф-е.' },
    'Туалет': { en: 'toilet',        pic: '🚻', hl: 'Т[у]алет', tr: 'tualet', rule: 'У sounds like "oo" (it is not the English "y"): т-у-а-л-е-т.' },
    'Аптека': { en: 'pharmacy',      pic: '💊', hl: 'А[п]тека', tr: 'apteka', rule: 'П is the Russian "p": а-п-т-е-к-а. Russians buy medicine in an аптека.' },
    'Касса':  { en: 'ticket office', pic: '🎫', hl: 'Ка[сс]а',  tr: 'kassa',  rule: 'С is always "s" (never "k"): к-а-с-с-а, the ticket office or till.' }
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

  /* Decoy signs: other Chapter 1 words (from "Terminal shops") that are never the answer here */
  const DECOYS = {
    'Кофе':     { en: 'coffee' },
    'Банк':     { en: 'bank' },
    'Отель':    { en: 'hotel' },
    'Интернет': { en: 'internet' },
    'Суши':     { en: 'sushi' },
    'Пицца':    { en: 'pizza' }
  };
  const ALL_SIGNS = Object.assign({}, SIGNS, DECOYS);

  /* Floor plan in a 400 × 720 grid. Each slot: where its sign hangs, where you stand,
     and the waypoints from the central hall to get there (so you walk through doors). */
  const PW = 400, PH = 720;
  const START = { x: 200, y: 686 };
  const ROOM_C = [230, 330, 430, 530];           // vertical centres of the side rooms
  const SLOTS = {};
  [['T1', 70, 'L'], ['T2', 200, 'L'], ['T3', 330, 'R']].forEach(([k, x, side]) => {
    const dx = side === 'L' ? 130 : 270, hx = side === 'L' ? 150 : 250;
    SLOTS[k] = { kind: 'out', sign: { x, y: 78 }, spot: { x, y: 110 },
      via: [{ x: hx, y: 206 }, { x: dx, y: 156 }, { x: dx, y: 110 }] };
  });
  SLOTS.D1 = { kind: 'door', sign: { x: 130, y: 160 }, spot: { x: 130, y: 126 }, via: [{ x: 150, y: 206 }] };
  SLOTS.D2 = { kind: 'door', sign: { x: 270, y: 160 }, spot: { x: 270, y: 126 }, via: [{ x: 250, y: 206 }] };
  ROOM_C.forEach((c, i) => {
    SLOTS['L' + (i + 1)] = { kind: 'room', sign: { x: 64, y: c - 24 },  spot: { x: 64, y: c + 22 },  via: [{ x: 146, y: c + 22 }] };
    SLOTS['R' + (i + 1)] = { kind: 'room', sign: { x: 336, y: c - 24 }, spot: { x: 336, y: c + 22 }, via: [{ x: 254, y: c + 22 }] };
  });
  SLOTS.B1 = { kind: 'booth', sign: { x: 200, y: 346 }, spot: { x: 200, y: 414 }, via: [] };

  // Realistic but not memorisable: three stops outside, two doors, nine places inside.
  function layout() {
    const map = {};
    const out = LM.shuffle(['Такси', 'Метро', 'Отель']);
    const doors = LM.shuffle(['Выход', 'Вход']);
    const inside = LM.shuffle(['Туалет', 'Аптека', 'Кафе', 'Касса', 'Кофе', 'Банк', 'Интернет', 'Суши', 'Пицца']);
    ['T1', 'T2', 'T3'].forEach((k, i) => { map[k] = out[i]; });
    map.D1 = doors[0]; map.D2 = doors[1];
    ['L1', 'L2', 'L3', 'L4', 'R1', 'R2', 'R3', 'R4', 'B1'].forEach((k, i) => { map[k] = inside[i]; });
    return map;
  }

  const pct = p => ({ left: (p.x / PW * 100) + '%', top: (p.y / PH * 100) + '%' });

  function planSvg() {
    const S = 'stroke="#000"';
    const tints = ['rgba(254,152,192,.3)', 'rgba(128,235,61,.3)', 'rgba(61,208,235,.3)', 'rgba(235,88,61,.2)'];
    const person = (c) => `<ellipse rx="8" ry="6" fill="${c}" ${S} stroke-width="2"/><circle r="4.5" fill="#000"/>`;
    const plant = (x, y) => `<g transform="translate(${x} ${y})"><circle r="9" fill="#fff" ${S} stroke-width="2.5"/><circle r="6" fill="#80EB3D" ${S} stroke-width="2"/></g>`;
    const tree = (x, y) => `<g transform="translate(${x} ${y})"><circle r="14" fill="#80EB3D" ${S} stroke-width="3"/><path d="M-6 -4 a7 7 0 0 1 6 -5" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>`;
    const room = (x, c, i, side) => {
      const y = c - 50, wallX = side === 'L' ? x + 120 : x;
      const cx = side === 'L' ? x + 6 : x + 102;          // counter along the outer wall
      const px = side === 'L' ? x + 106 : x + 14;         // plant near the door
      return `<rect x="${x}" y="${y}" width="120" height="100" fill="${tints[i % 4]}" ${S} stroke-width="4"/>
        <rect x="${cx}" y="${c - 12}" width="12" height="56" rx="2" fill="#fff" ${S} stroke-width="2.5"/>
        <rect x="${cx + 3}" y="${c - 6}" width="6" height="6" fill="#FE98C0" ${S} stroke-width="1.5"/>
        <rect x="${cx + 3}" y="${c + 8}" width="6" height="6" fill="#3DD0EB" ${S} stroke-width="1.5"/>
        <rect x="${cx + 3}" y="${c + 22}" width="6" height="6" fill="#80EB3D" ${S} stroke-width="1.5"/>
        ${plant(px, c + 42)}
        <path d="M${wallX} ${c + 5} V${c + 39}" stroke="#fff" stroke-width="7"/>
        <path d="M${wallX} ${c + 5} ${side === 'L' ? 'q-15 3 -15 17' : 'q15 3 15 17'}" fill="none" ${S} stroke-width="2" stroke-dasharray="3 3"/>`;
    };

    let tiles = '';
    for (let y = 180; y < 712; y += 22) tiles += `<path d="M124 ${y} H276"/>`;
    for (let x = 146; x < 276; x += 22) tiles += `<path d="M${x} 180 V712"/>`;
    let zebra = '';
    for (let x = 176; x < 226; x += 10) zebra += `<rect x="${x}" y="5" width="6" height="46" fill="#fff"/>`;
    let paving = '';
    for (let x = 13; x < 400; x += 26) paving += `<path d="M${x} 58 V128"/>`;
    let windows = '';
    ROOM_C.forEach(c => { windows += `<rect x="0" y="${c - 30}" width="8" height="40" fill="#3DD0EB" ${S} stroke-width="2"/><rect x="392" y="${c - 30}" width="8" height="40" fill="#3DD0EB" ${S} stroke-width="2"/>`; });
    let seats = '';
    for (let r = 0; r < 2; r++) for (let s = 0; s < 6; s++) seats += `<rect x="${290 + s * 15}" y="${644 + r * 20}" width="11" height="11" rx="2" fill="${r ? '#FE98C0' : '#3DD0EB'}" ${S} stroke-width="2"/>`;
    const bagPath = 'M49 614 H79 A22 22 0 0 1 79 658 H49 A22 22 0 0 1 49 614 Z';
    const bag = (c, begin) => `<g><animateMotion path="${bagPath}" dur="9s" begin="${begin}s" repeatCount="indefinite"/><rect x="-7" y="-5" width="14" height="10" rx="2" fill="${c}" ${S} stroke-width="2"/></g>`;

    return `<svg class="plan-svg" viewBox="0 0 ${PW} ${PH}" aria-hidden="true">
      <!-- street -->
      <rect x="0" y="0" width="${PW}" height="130" fill="#efefef"/>
      <g stroke="#000" stroke-opacity=".07" stroke-width="2">${paving}</g>
      <rect x="0" y="0" width="${PW}" height="56" fill="#c4c4c4"/>
      ${zebra}
      <path d="M0 28 H170 M232 28 H400" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>
      <path d="M0 56 H400" ${S} stroke-width="3"/>
      <g><animateTransform attributeName="transform" type="translate" from="-60 5" to="460 5" dur="8s" repeatCount="indefinite"/>
        <rect width="44" height="20" rx="7" fill="#FE98C0" ${S} stroke-width="3"/><rect x="22" y="3" width="12" height="14" rx="3" fill="#fff" ${S} stroke-width="2"/></g>
      <g><animateTransform attributeName="transform" type="translate" from="460 32" to="-100 32" dur="13s" begin="-5s" repeatCount="indefinite"/>
        <rect width="84" height="20" rx="5" fill="#80EB3D" ${S} stroke-width="3"/><path d="M14 5 h10 M32 5 h10 M50 5 h10 M68 5 h8" stroke="#fff" stroke-width="5"/><rect x="4" y="4" width="8" height="12" rx="2" fill="#fff" ${S} stroke-width="2"/></g>
      ${tree(20, 96)}${tree(380, 96)}
      <!-- building -->
      <rect x="4" y="130" width="392" height="586" rx="10" fill="#fff" ${S} stroke-width="5"/>
      ${windows}
      <g stroke="#000" stroke-opacity=".07" stroke-width="2">${tiles}</g>
      <!-- sliding glass doors and door mats -->
      <rect x="110" y="124" width="40" height="12" fill="#3DD0EB" ${S} stroke-width="3"/><path d="M130 124 V136" ${S} stroke-width="2"/>
      <rect x="250" y="124" width="40" height="12" fill="#3DD0EB" ${S} stroke-width="3"/><path d="M270 124 V136" ${S} stroke-width="2"/>
      <rect x="114" y="140" width="32" height="10" fill="#d9d9d9" ${S} stroke-width="2"/>
      <rect x="254" y="140" width="32" height="10" fill="#d9d9d9" ${S} stroke-width="2"/>
      <!-- rooms -->
      ${ROOM_C.map((c, i) => room(4, c, i, 'L') + room(276, c, i + 2, 'R')).join('')}
      <!-- hall: departures screen, plants, info booth, benches -->
      <rect x="172" y="196" width="56" height="22" rx="3" fill="#000"/>
      <path d="M178 202 h22 M206 202 h16 M178 208 h16 M200 208 h22 M178 214 h26" stroke-width="2.5" stroke="#80EB3D"/>
      <path d="M206 214 h16" stroke-width="2.5" stroke="#FE98C0"/>
      ${plant(138, 196)}${plant(262, 196)}${plant(138, 596)}${plant(262, 596)}
      <rect x="164" y="364" width="72" height="30" rx="15" fill="#3DD0EB" ${S} stroke-width="3"/>
      <rect x="182" y="371" width="14" height="10" rx="2" fill="#000"/><rect x="204" y="371" width="14" height="10" rx="2" fill="#000"/>
      <rect x="160" y="476" width="80" height="12" rx="3" fill="#fff" ${S} stroke-width="2.5"/>
      <rect x="160" y="500" width="80" height="12" rx="3" fill="#fff" ${S} stroke-width="2.5"/>
      <path d="M176 476 v12 M192 476 v12 M208 476 v12 M224 476 v12 M176 500 v12 M192 500 v12 M208 500 v12 M224 500 v12" ${S} stroke-width="2"/>
      <g transform="translate(232 444)">${person('#FE98C0')}</g>
      <g transform="translate(168 560)">${person('#80EB3D')}</g>
      <g transform="translate(176 494)">${person('#3DD0EB')}</g>
      <g><animateMotion path="M214 640 L214 236 L186 236 L186 640 Z" dur="22s" repeatCount="indefinite"/>${person('#EB583D')}</g>
      <text x="200" y="632" class="plan-txt plan-hall" text-anchor="middle">ARRIVALS HALL</text>
      <circle cx="200" cy="686" r="22" fill="none" ${S} stroke-width="2.5" stroke-dasharray="4 4" opacity=".4"/>
      <!-- baggage claim with a moving belt -->
      <rect x="4" y="580" width="120" height="136" fill="#f3f3f3" ${S} stroke-width="4"/>
      <rect x="18" y="604" width="92" height="64" rx="32" fill="#fff" ${S} stroke-width="4"/>
      <rect x="38" y="624" width="52" height="24" rx="12" fill="#000"/>
      ${bag('#FE98C0', 0)}${bag('#80EB3D', -3)}${bag('#3DD0EB', -6)}
      <text x="64" y="700" class="plan-txt" text-anchor="middle">BAGGAGE</text>
      <!-- gate: window with a plane, rows of seats -->
      <rect x="276" y="580" width="120" height="136" fill="#f3f3f3" ${S} stroke-width="4"/>
      <rect x="288" y="592" width="96" height="40" rx="5" fill="#3DD0EB" ${S} stroke-width="3"/>
      <path d="M298 614 l30 -4 l9 -9 h5 l-4 9 l14 -1 l4 -5 h4 l-2 7 l2 7 h-4 l-4 -5 l-14 -1 l4 9 h-5 l-9 -9 l-30 -4z" fill="#fff" ${S} stroke-width="2" stroke-linejoin="round"/>
      ${seats}
      <text x="336" y="700" class="plan-txt" text-anchor="middle">GATE</text>
    </svg>`;
  }

  async function walk(token, from, path) {
    token.classList.add('walking');
    let cur = from;
    for (const p of path) {
      const ms = LM.reduced() ? 0 : Math.max(90, Math.hypot(p.x - cur.x, p.y - cur.y) * 2.1);
      token.style.transition = `left ${ms}ms linear, top ${ms}ms linear`;
      Object.assign(token.style, pct(p));
      cur = p;
      await LM.wait(ms + 20);
    }
    token.classList.remove('walking');
  }

  function ruleFor(task, chosen) {
    if (task.word === 'Кафе' && chosen === 'Кофе') return 'Careful: кафе (к-а-ф-е) is a café, but кофе (к-о-ф-е) is the drink, coffee.';
    return SIGNS[task.word].rule;
  }

  const signsGame = {
    title: 'Terminal plan',
    icon: '🗺️',
    desc: 'Here is the plan of the terminal, and everything is in Cyrillic! Read the signs and tap the right one: your character will walk there. Careful: some signs are not on your list.',
    async run(ctx) {
      const at = layout();                       // slot → word
      const slotOf = w => Object.keys(at).find(k => at[k] === w);
      ctx.stage.innerHTML = `
        <div class="scheme">
          <div class="task card" id="plan-task"></div>
          <div class="plan">
            ${planSvg()}
            ${Object.keys(SLOTS).map(k => {
              const s = SLOTS[k], p = pct(s.sign);
              return `<button class="psign psign-${s.kind}" data-slot="${k}" style="left:${p.left};top:${p.top}">
                <span class="psign-pic">?</span><span class="psign-word ru">${at[k]}</span></button>`;
            }).join('')}
            <div class="ptoken" id="ptoken" style="left:${pct(START).left};top:${pct(START).top}">
              <span>${LM.state.gender === 'f' ? '👩' : '👨'}</span>
            </div>
          </div>
        </div>`;
      const token = LM.$('#ptoken', ctx.stage);
      const taskEl = LM.$('#plan-task', ctx.stage);
      const buttons = LM.$$('.psign', ctx.stage);
      let pos = null; // current slot key (null = at the arrival gate)
      const n = SIGN_TASKS.length;

      for (let t = 0; t < n; t++) {
        if (!ctx.alive()) return;
        ctx.progress(t, n);
        const task = SIGN_TASKS[t];
        taskEl.innerHTML = `<span class="task-emoji">${task.emoji}</span>
          <div><small>Task ${t + 1} of ${n}</small><p>${task.text}</p><span class="task-hint">Tap the sign on the plan.</span></div>`;
        LM.restartAnim(taskEl, 'anim-bounce');
        buttons.forEach(b => { b.disabled = false; b.classList.remove('is-wrong'); });

        const btn = await new Promise(res => {
          const h = e => { buttons.forEach(b => b.removeEventListener('click', h)); res(e.currentTarget); };
          buttons.forEach(b => b.addEventListener('click', h));
        });
        buttons.forEach(b => { b.disabled = true; });
        const target = btn.dataset.slot;

        // walk: back out to the hall, across, and in through the door
        const from = pos ? SLOTS[pos] : null;
        const path = [].concat(from ? from.via.slice().reverse() : [], SLOTS[target].via, [SLOTS[target].spot]);
        await walk(token, from ? from.spot : START, path);
        if (!ctx.alive()) return;
        pos = target;

        const chosen = at[target];
        if (chosen === task.word) {
          btn.classList.add('is-found');
          LM.$('.psign-pic', btn).textContent = SIGNS[chosen].pic;
          await ctx.correct(btn);
        } else {
          btn.classList.add('is-wrong');
          const right = LM.$(`.psign[data-slot="${slotOf(task.word)}"]`, ctx.stage);
          right.classList.add('is-answer');
          const sg = SIGNS[task.word];
          await ctx.wrong({
            el: btn,
            q: task.text.replace(/<[^>]+>/g, ''),
            given: chosen + ` (${ALL_SIGNS[chosen].en})`,
            answer: sg.hl,
            answerEn: `${sg.tr} = ${sg.en}`,
            rule: ruleFor(task, chosen)
          });
          right.classList.remove('is-answer');
          right.classList.add('is-found');
          LM.$('.psign-pic', right).textContent = sg.pic;
        }
      }
      ctx.progress(n, n);
    }
  };

  /* =====================================================================
     Mini-game 2: Terminal shops — kiosks along the concourse, split-flap signs
     ===================================================================== */
  const SHOPS = [
    { ru: 'Кофе',        hl: 'Ко[ф]е',          ans: ['coffee'],                     emoji: '☕', rule: 'Ф sounds like "f": к-о-ф-е → kofe → coffee.' },
    { ru: 'Пицца',       hl: 'Пи[цц]а',         ans: ['pizza'],                      emoji: '🍕', rule: 'Ц sounds like "ts": п-и-ц-ц-а → pitsa → pizza.' },
    { ru: 'Суши',        hl: 'Су[ш]и',          ans: ['sushi'],                      emoji: '🍣', rule: 'Ш sounds like "sh": с-у-ш-и → sushi.' },
    { ru: 'Банк',        hl: 'Ба[н]к',          ans: ['bank'],                       emoji: '🏦', rule: 'Н is the Russian "n", not "h": б-а-н-к → bank.' },
    { ru: 'Отель',       hl: 'Отел[ь]',         ans: ['hotel'],                      emoji: '🏨', rule: 'Ь (the soft sign) has no sound of its own: о-т-е-л-ь → otel → hotel.' },
    { ru: 'Супермаркет', hl: 'Су[п]е[р]маркет', ans: ['supermarket', 'super market'], emoji: '🛒', rule: 'П is "p" and Р is "r": с-у-п-е-р-м-а-р-к-е-т → supermarket.' },
    { ru: 'Интернет',    hl: '[И]нтер[н]ет',    ans: ['internet', 'internet cafe'],  emoji: '🌐', rule: 'И sounds like "ee" and Н is "n": и-н-т-е-р-н-е-т → internet.' },
    { ru: 'Футбол',      hl: '[Фу]тбол',        ans: ['football', 'soccer'],         emoji: '⚽', rule: 'Ф is "f" and У is "oo": ф-у-т-б-о-л → futbol → football.' }
  ];
  const KIOSK_COLORS = ['var(--pink)', 'var(--green)', 'var(--blue)', 'var(--red)'];
  const FLAP_POOL = 'АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯ';

  /* Airport split-flap board: letters spin through random letters, then settle */
  function flapBoard(el, word) {
    const letters = [...word.toUpperCase()];
    el.classList.toggle('flap-long', letters.length > 8);
    el.innerHTML = letters.map(() => '<span class="tile"><b>&nbsp;</b></span>').join('');
    el.setAttribute('aria-label', word);
    const done = letters.map((ch, i) => new Promise(res => {
      const tile = el.children[i], b = tile.firstChild;
      if (LM.reduced()) { b.textContent = ch; return res(); }
      let spins = 3 + i + Math.floor(Math.random() * 3);
      const tick = () => {
        if (spins-- <= 0) { b.textContent = ch; LM.restartAnim(tile, 'flip'); return res(); }
        b.textContent = FLAP_POOL[Math.floor(Math.random() * FLAP_POOL.length)];
        LM.restartAnim(tile, 'flip');
        setTimeout(tick, 45);
      };
      setTimeout(tick, 100 + i * 25);
    }));
    return Promise.all(done);
  }

  const shopsGame = {
    title: 'Terminal shops',
    icon: '🛍️',
    desc: 'The metro is at the far end of the terminal. Walk along the shops and read each kiosk sign on the board. Type what it means in English.',
    async run(ctx) {
      const list = LM.shuffle(SHOPS);
      const n = list.length;
      const ava = LM.state.gender === 'f' ? '👩' : '👨';
      ctx.stage.innerHTML = `
        <div class="concourse">
          <div class="cc-strip" aria-hidden="true">
            <span class="cc-end">✈️</span>
            <div class="cc-track">
              ${list.map((_, i) => `<span class="cc-stop" data-i="${i}">A${i + 1}</span>`).join('')}
              <span class="cc-walker" id="cc-walker">${ava}<i>🧳</i></span>
            </div>
            <span class="cc-end">🚇</span>
          </div>
          <div class="cc-scene">
            <div class="cc-window"><div class="cc-sky-plane">✈️</div><div class="cc-runway"></div></div>
            <div class="cc-beam"></div>
            <div class="cc-wayfind"><span>✈</span> A1–A8 <span>→</span> <span class="cc-metro">🚇</span></div>
            <div class="kiosk-holder" id="kiosk-holder"></div>
            <div class="cc-floor"></div>
          </div>
          <p class="prompt" id="cc-prompt"></p>
          <div class="tb-slot"></div>
        </div>`;
      const holder = LM.$('#kiosk-holder', ctx.stage);
      const walker = LM.$('#cc-walker', ctx.stage);
      const prompt = LM.$('#cc-prompt', ctx.stage);
      const slot = LM.$('.tb-slot', ctx.stage);

      for (let t = 0; t < n; t++) {
        if (!ctx.alive()) return;
        ctx.progress(t, n);
        const shop = list[t];
        walker.style.left = `calc(${(t + 0.5) / n * 100}% )`;
        LM.$$('.cc-stop', ctx.stage).forEach((s, i) => s.classList.toggle('here', i === t));

        const old = LM.$('.kiosk', holder);
        if (old) { old.classList.add('leave'); await LM.wait(LM.reduced() ? 0 : 320); old.remove(); }
        const k = LM.el(`<div class="kiosk enter" style="--k:${KIOSK_COLORS[t % 4]}">
          <div class="kiosk-top"><span class="kiosk-gate">A${t + 1}</span><div class="flap ru"></div></div>
          <div class="kiosk-body">
            <div class="kiosk-glass">
              <div class="shelf"><span class="kq">?</span><span class="kitem">${shop.emoji}</span></div>
              <div class="shelf"><span class="kq">?</span><span class="kitem">${shop.emoji}</span></div>
              <div class="shelf"><span class="kq">?</span><span class="kitem">${shop.emoji}</span></div>
            </div>
            <div class="kiosk-counter"><span></span></div>
          </div>
        </div>`);
        holder.appendChild(k);
        prompt.innerHTML = `Kiosk <b>A${t + 1}</b>: what does the board say? Type it in <b>English</b>.`;
        slot.innerHTML = '';
        flapBoard(LM.$('.flap', k), shop.ru); // board spins while you can already type
        if (!ctx.alive()) return;

        const answer = await new Promise(res => {
          const box = LM.typeBox({ lang: 'en', placeholder: 'English word…', onSubmit: v => { box.disable(true); res({ v, box }); } });
          slot.appendChild(box.el);
          box.focus();
        });
        const v = LM.norm(answer.v);
        const exact = LM.check(answer.v, shop.ans);
        const near = !exact && shop.ans.some(a => a.length >= 5 && LM.lev(v, LM.norm(a)) <= 1);
        const stop = LM.$(`.cc-stop[data-i="${t}"]`, ctx.stage);
        if (exact || near) {
          k.classList.add('open');
          stop.classList.add('ok');
          stop.textContent = shop.emoji;
          await ctx.correct(k, near ? { note: `Small typo: it's spelled <b>${shop.ans[0]}</b>` } : {});
        } else {
          stop.classList.add('bad');
          await ctx.wrong({
            el: answer.box.el,
            q: `Kiosk sign: ${shop.ru}`,
            given: answer.v,
            answer: shop.hl,
            answerEn: `= ${shop.ans[0]}`,
            rule: shop.rule
          });
          k.classList.add('open');
          stop.textContent = shop.emoji;
          await LM.wait(LM.reduced() ? 0 : 500);
        }
      }
      walker.style.left = 'calc(100% + 14px)';
      ctx.progress(n, n);
      await LM.wait(LM.reduced() ? 0 : 500);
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
