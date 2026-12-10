/* Lost in Moscow — Chapter 7: Город (directions; present-tense verbs) */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;
  const S = 'stroke="#000"';

  /* ---------- The city grid ---------- */
  // crossings: x 0..4, y 0..3 → svg (60 + 100x, 60 + 100y)
  const NX = i => 60 + 100 * i, NY = j => 60 + 100 * j;
  const HEAD = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] };
  const RIGHT = { N: 'E', E: 'S', S: 'W', W: 'N' }, LEFT = { N: 'W', W: 'S', S: 'E', E: 'N' }, BACK = { N: 'S', S: 'N', E: 'W', W: 'E' };
  const ANGLE = { N: 0, E: 90, S: 180, W: 270 };
  const DIR = {
    pryamo:  { ru: 'прямо',  en: 'straight on', arrow: '⬆', turn: h => h },
    napravo: { ru: 'направо', en: 'right', arrow: '↱', turn: h => RIGHT[h] },
    nalevo:  { ru: 'налево',  en: 'left',  arrow: '↰', turn: h => LEFT[h] },
    nazad:   { ru: 'назад',   en: 'back',  arrow: '⬇', turn: h => BACK[h] }
  };
  const PLACES = {
    metro:  { ru: 'метро',   pic: 'Ⓜ️', at: [0, 3], sign: [0, 38] },
    bank:   { ru: 'банк',    pic: '🏦', at: [1, 2], sign: [34, -30] },
    apteka: { ru: 'аптека',  pic: '💊', at: [3, 1], sign: [34, -30] },
    magazin:{ ru: 'магазин', pic: '🎈', at: [4, 1], sign: [0, 40] },
    park:   { ru: 'парк',    pic: '🌳', at: [1, 0], sign: [-36, 30] },
    kafe:   { ru: 'кафе',    pic: '☕', at: [3, 3], sign: [34, -30] }
  };
  // four errands, one after another (start: метро, facing north)
  const ROUTES = [
    { to: 'bank',    why: 'cash for a taxi later',            who: '👮‍♀️', steps: ['pryamo', 'napravo'] },
    { to: 'apteka',  why: 'plasters: your feet hurt!',         who: '👨‍🦳', steps: ['nalevo', 'napravo', 'pryamo'] },
    { to: 'magazin', why: 'balloons for Маша',                 who: '👩‍🎓', steps: ['napravo', 'nalevo', 'nalevo'] },
    { to: 'park',    why: 'Маша lives near the park!',         who: '🧔',   steps: ['nalevo', 'napravo', 'nalevo', 'pryamo'] }
  ];
  const instr = steps => 'Идите ' + steps.map(s => DIR[s].ru).join(', потом ') + '.';
  const instrHl = (steps, k) => 'Идите ' + steps.map((s, i) => i === k ? `[${DIR[s].ru}]` : DIR[s].ru).join(', потом ') + '.';
  const instrEn = steps => 'Go ' + steps.map(s => DIR[s].en).join(', then ') + '.';

  function cityMap() {
    let streets = '';
    for (let j = 0; j < 4; j++) streets += `<path d="M10 ${NY(j)} H510" class="st"/>`;
    for (let i = 0; i < 5; i++) streets += `<path d="M${NX(i)} 10 V410" class="st"/>`;
    let marks = '';
    for (let j = 0; j < 4; j++) marks += `<path d="M10 ${NY(j)} H510" class="st-mid"/>`;
    for (let i = 0; i < 5; i++) marks += `<path d="M${NX(i)} 10 V410" class="st-mid"/>`;
    // blocks with little houses (the park block is green)
    const cols = ['#FE98C0', '#3DD0EB', '#ffd84a', '#80EB3D', '#EB583D', '#fff'];
    let blocks = '';
    for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
      const x = NX(i) + 16, y = NY(j) + 16;
      if (i === 0 && j === 0) {
        blocks += `<rect x="${x}" y="${y}" width="68" height="68" rx="10" fill="#b9f59a" ${S} stroke-width="3"/>`;
        blocks += [[16, 18], [44, 14], [26, 44], [52, 46]].map(([a, b], k) => `<g transform="translate(${x + a} ${y + b})"><g><animateTransform attributeName="transform" type="rotate" values="-4;4;-4" dur="${2.4 + k * 0.3}s" repeatCount="indefinite"/>
          <path d="M0 14 v10" ${S} stroke-width="3"/><circle cy="6" r="11" fill="#2f9e1f" ${S} stroke-width="2.5"/></g></g>`).join('');
        continue;
      }
      blocks += `<rect x="${x}" y="${y}" width="68" height="68" rx="10" fill="#f3f3f3" ${S} stroke-width="3"/>`;
      const c1 = cols[(i * 3 + j) % cols.length], c2 = cols[(i * 3 + j + 2) % cols.length];
      blocks += `<rect x="${x + 8}" y="${y + 22}" width="24" height="38" fill="${c1}" ${S} stroke-width="2.5"/><path d="M${x + 6} ${y + 24} l14 -14 l14 14z" fill="#fff" ${S} stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="${x + 36}" y="${y + 12}" width="24" height="48" fill="${c2}" ${S} stroke-width="2.5"/>
        <path d="M${x + 41} ${y + 20} h5 M${x + 50} ${y + 20} h5 M${x + 41} ${y + 30} h5 M${x + 50} ${y + 30} h5 M${x + 41} ${y + 40} h5 M${x + 50} ${y + 40} h5" stroke="#000" stroke-width="3"/>
        <rect x="${x + 16}" y="${y + 46}" width="8" height="14" fill="#000"/>`;
    }
    const signs = Object.entries(PLACES).map(([id, p]) => {
      const x = NX(p.at[0]) + p.sign[0], y = NY(p.at[1]) + p.sign[1];
      return `<g class="place" data-place="${id}" transform="translate(${x} ${y})">
        <rect x="-36" y="-15" width="72" height="30" rx="15" fill="#fff" ${S} stroke-width="3"/>
        <text x="-21" y="6" font-size="16" text-anchor="middle">${p.pic}</text>
        <text x="10" y="5" font-size="13" font-weight="800" text-anchor="middle" font-family="Onest, sans-serif">${p.ru}</text></g>`;
    }).join('');
    // a car and a bus driving around
    const car = (path, d, c, b) => `<g><animateMotion dur="${d}s" begin="${b}s" repeatCount="indefinite" rotate="auto" path="${path}"/>
      <rect x="-12" y="-7" width="24" height="14" rx="4" fill="${c}" ${S} stroke-width="2.5"/><rect x="0" y="-5" width="7" height="10" rx="2" fill="#c9f2fb" ${S} stroke-width="1.5"/></g>`;
    let snow = '';
    for (let i = 0; i < 12; i++) snow += `<circle cx="${(i * 47) % 520}" cy="0" r="${i % 3 ? 2.2 : 3}" fill="#fff" stroke="#9adbe8" stroke-width=".8"><animateTransform attributeName="transform" type="translate" values="0 -10; 14 430" dur="${6 + (i % 4)}s" begin="-${i * 0.8}s" repeatCount="indefinite"/></circle>`;
    let nodes = '';
    for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) nodes += `<circle class="nd" data-x="${i}" data-y="${j}" cx="${NX(i)}" cy="${NY(j)}" r="17"/>`;
    return `<svg class="city-svg" viewBox="0 0 520 420" aria-label="City map">
      <rect width="520" height="420" fill="#fdfcf6"/>
      ${streets}${marks}${blocks}
      <text x="310" y="${NY(0) + 5}" class="street-name" text-anchor="middle">улица Садовая</text>
      ${car(`M-20 ${NY(3)} H540`, 9, '#3DD0EB', 0)}${car(`M${NX(2)} 430 V-20`, 11, '#ffd84a', -4)}${car(`M540 ${NY(1)} H-20`, 10, '#EB583D', -2)}
      <polyline class="trail" points="" />
      ${signs}
      <g class="nodes">${nodes}</g>
      <g class="walker" style="transform: translate(${NX(0)}px, ${NY(3)}px)">
        <g class="walker-dir" style="transform: rotate(0deg)"><path d="M0 -36 l10 14 h-20z" fill="#EB583D" ${S} stroke-width="2.5" stroke-linejoin="round"/></g>
        <g class="walker-body"><circle r="18" fill="#fff" ${S} stroke-width="3"/>
        <text y="7" font-size="20" text-anchor="middle">${LM.state.gender === 'f' ? '👩' : '👨'}</text></g>
      </g>
      ${snow}
    </svg>`;
  }

  /* ---------- Mini-game 1: City walk ---------- */
  const walkGame = {
    title: 'City walk',
    icon: '🗺️',
    desc: 'Ask people the way. Then walk: tap the <b>next crossing</b>, one step at a time. <span class="ru">Прямо</span> ⬆, <span class="ru">направо</span> ↱, <span class="ru">налево</span> ↰: look at the red arrow, it shows where <b>you</b> are walking!',
    async run(ctx) {
      const n = ROUTES.reduce((a, r) => a + r.steps.length, 0);
      ctx.stage.innerHTML = `
        <div class="walk">
          <div class="walk-todo card-lite" id="walk-todo">${ROUTES.map((r, i) => `<span class="todo" data-i="${i}">${PLACES[r.to].pic} <b class="ru">${PLACES[r.to].ru}</b></span>`).join('')}</div>
          <div class="walk-talk card-lite" id="walk-talk"></div>
          <div class="city">${cityMap()}</div>
          <div class="walk-legend"><span>⬆ <b class="ru">прямо</b></span><span>↱ <b class="ru">направо</b></span><span>↰ <b class="ru">налево</b></span><span class="walk-en"></span></div>
        </div>`;
      LM.$('.walk-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.walk', ctx.stage);
      const svg = LM.$('.city-svg', root), walker = LM.$('.walker', svg), wdir = LM.$('.walker-dir', svg), trail = LM.$('.trail', svg);
      const talk = LM.$('#walk-talk', root);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));

      let pos = [0, 3], head = 'N', angle = 0, done = 0;
      const pts = [[NX(0), NY(3)]];
      const place = () => {
        walker.style.transform = `translate(${NX(pos[0])}px, ${NY(pos[1])}px)`;
        wdir.style.transform = `rotate(${angle}deg)`;
        trail.setAttribute('points', pts.map(p => p.join(',')).join(' '));
      };
      const turnTo = h => { let d = ANGLE[h] - (((angle % 360) + 360) % 360); if (d > 180) d -= 360; if (d < -180) d += 360; angle += d; head = h; };
      const relDir = (from, to) => {
        const dx = to[0] - from[0], dy = to[1] - from[1];
        const h = Object.keys(HEAD).find(k => HEAD[k][0] === dx && HEAD[k][1] === dy);
        return Object.keys(DIR).find(d => DIR[d].turn(head) === h);
      };
      place();

      for (let r = 0; r < ROUTES.length; r++) {
        if (!ctx.alive()) return;
        const R = ROUTES[r], P = PLACES[R.to];
        LM.$$('.todo', root).forEach((t, i) => { t.classList.toggle('now', i === r); t.classList.toggle('ok', i < r); });
        talk.innerHTML = `
          <div class="wt-line mine"><span class="ru">Извините, где ${P.ru}?</span><small class="en">Excuse me, where is the ${R.to === 'apteka' ? 'pharmacy' : R.to === 'magazin' ? 'shop' : R.to}?</small></div>
          <div class="wt-line"><span class="wt-ava">${R.who}</span><div class="bubble wt-b"><span class="ru">${cap(P.ru)}? Идите ${R.steps.map((s, k) => `<span class="wt-step" data-k="${k}">${DIR[s].ru}</span>`).join(', потом ')}.</span><span class="en">${esc(instrEn(R.steps))}</span></div></div>
          <small class="wt-why">${P.pic} ${esc(R.why)}</small>`;
        LM.restartAnim(talk, 'talk-in');

        for (let k = 0; k < R.steps.length; k++) {
          if (!ctx.alive()) return;
          ctx.progress(done, n);
          LM.$$('.wt-step', talk).forEach((s, i) => { s.classList.toggle('cur', i === k); s.classList.toggle('past', i < k); });
          const want = DIR[R.steps[k]].turn(head);
          const target = [pos[0] + HEAD[want][0], pos[1] + HEAD[want][1]];
          // offer every neighbouring crossing
          const nb = Object.values(HEAD).map(([dx, dy]) => [pos[0] + dx, pos[1] + dy]).filter(([x, y]) => x >= 0 && x <= 4 && y >= 0 && y <= 3);
          LM.$$('.nd', svg).forEach(c => c.classList.toggle('can', nb.some(([x, y]) => +c.dataset.x === x && +c.dataset.y === y)));
          const tapped = await new Promise(res => {
            const on = e => { const c = e.target.closest('.nd.can'); if (!c) return; svg.removeEventListener('click', on); res([+c.dataset.x, +c.dataset.y]); };
            svg.addEventListener('click', on);
          });
          LM.$$('.nd', svg).forEach(c => c.classList.remove('can'));
          if (!ctx.alive()) return;
          const ok = tapped[0] === target[0] && tapped[1] === target[1];
          if (!ok) {
            const g = relDir(pos, tapped);
            const c = LM.$(`.nd[data-x="${tapped[0]}"][data-y="${tapped[1]}"]`, svg);
            c.classList.add('bad');
            await ctx.wrong({
              el: LM.$('.city', root), q: `${cap(P.ru)}? ${instr(R.steps)}`, given: `${DIR[g].arrow} ${DIR[g].ru}`,
              answer: instrHl(R.steps, k), answerEn: instrEn(R.steps),
              rule: `Step ${k + 1} is <b class="ru">${DIR[R.steps[k]].ru}</b> ${DIR[R.steps[k]].arrow} = ${DIR[R.steps[k]].en}. Turn from where you are walking (the red arrow), not from the map: ` +
                `<span class="ru">направо</span> = right ↱, <span class="ru">налево</span> = left ↰, <span class="ru">прямо</span> = straight on ⬆.`
            });
            if (!ctx.alive()) return;
            c.classList.remove('bad');
          }
          turnTo(want);
          pos = target;
          pts.push([NX(pos[0]), NY(pos[1])]);
          place();
          done++;
          if (ok) await ctx.correct(LM.$('.walker-body', svg), { note: `${DIR[R.steps[k]].arrow} ${DIR[R.steps[k]].ru}` });
          else await LM.wait(LM.reduced() ? 0 : 500);
        }
        if (!ctx.alive()) return;
        // arrived
        const sign = LM.$(`.place[data-place="${R.to}"]`, svg);
        sign.classList.add('reached');
        LM.$$('.wt-step', talk).forEach(s => { s.classList.remove('cur'); s.classList.add('past'); });
        talk.insertAdjacentHTML('beforeend', `<div class="wt-arrive">✅ <b class="ru">Вот ${P.ru}!</b> <small>Here it is!</small></div>`);
        await LM.wait(LM.reduced() ? 0 : 1100);
      }
      LM.$$('.todo', root).forEach(t => { t.classList.remove('now'); t.classList.add('ok'); });
      ctx.progress(n, n);
      await LM.wait(LM.reduced() ? 0 : 600);
    }
  };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- Mini-game 2: Street questions ---------- */
  const VERB_RULE = {
    'говорить': 'Говорить: я говор<b>ю</b>, ты говор<b>ишь</b>, он/она говор<b>ит</b>.',
    'понимать': 'Понимать: я понима<b>ю</b>, ты понима<b>ешь</b>, он/она понима<b>ет</b>.',
    'жить':     'Жить is irregular: я жив<b>у</b>, ты жив<b>ёшь</b>, он/она жив<b>ёт</b>.',
    'работать': 'Работать: я работа<b>ю</b>, ты работа<b>ешь</b>, он/она работа<b>ет</b>.',
    'читать':   'Читать: я чита<b>ю</b>, ты чита<b>ешь</b>, он/она чита<b>ет</b>.',
    'любить':   'Любить: я любл<b>ю</b> (an extra <b>л</b>!), ты люб<b>ишь</b>, он/она люб<b>ит</b>.',
    'знать':    'Знать: я зна<b>ю</b>, ты зна<b>ешь</b>, он/она зна<b>ет</b>.'
  };
  const QUESTIONS = [
    { who: '👩‍🦰', q: 'Вы говорите по-английски?', qen: 'Do you speak English?', a: 'Да, я [говорю] по-английски.', en: 'Yes, I speak English.', v: 'говорить' },
    { who: '👨‍💼', q: 'Вы понимаете по-русски?', qen: 'Do you understand Russian?', a: 'Да, я [понимаю] по-русски.', en: 'Yes, I understand Russian.', v: 'понимать' },
    { who: '👮‍♀️', q: 'Вы живёте в Москве?', qen: 'Do you live in Moscow?', a: 'Нет, я не [живу] в Москве.', en: "No, I don't live in Moscow.", v: 'жить' },
    { who: '👨‍🦳', q: 'Вы работаете?', qen: 'Do you work?', a: () => `Нет, я не [работаю]. Я ${LM.g('студент', 'студентка')}.`, en: "No, I don't work. I'm a student.", v: 'работать' },
    { who: '🧑‍🎓', q: 'Вы читаете по-русски?', qen: 'Do you read Russian?', a: 'Да, я [читаю] по-русски.', en: 'Yes, I read Russian.', v: 'читать' },
    { who: '👩', q: 'Вы любите Москву?', qen: 'Do you love Moscow?', a: 'Да, я очень [люблю] Москву!', en: 'Yes, I love Moscow very much!', v: 'любить' }
  ];
  const GRANNY = [
    { who: '👵', q: 'Маша? Я знаю Машу! А вы знаете, где она живёт?', qen: 'Masha? I know Masha! And do you know where she lives?', a: 'Нет, я не [знаю], где она живёт.', en: "No, I don't know where she lives.", v: 'знать' },
    { who: '👵', q: 'Она живёт здесь: улица Садовая, дом семь! 🏠', qen: 'She lives here: 7 Sadovaya Street!', a: 'Значит, Маша [живёт] на улице Садовой!', en: 'So Masha lives on Sadovaya Street!', v: 'жить',
      rule: 'Маша = она → жив<b>ёт</b>. Жить: я живу, ты живёшь, он/она живёт.' }
  ];

  const askGame = {
    title: 'Street questions',
    icon: '🗣️',
    desc: 'People in the park are curious about you! Answer their questions: <b>type the right verb form</b>. The verb is given in brackets, e.g. (говорить) → <span class="ru">я говорю</span>.',
    async run(ctx) {
      const list = LM.shuffle(QUESTIONS).concat(GRANNY);
      const n = list.length;
      ctx.stage.innerHTML = `
        <div class="ask">
          <div class="ask-scene card-lite">
            <div class="ask-who" id="ask-who"></div>
            <div class="bubble ask-q" id="ask-q"></div>
          </div>
          <div class="ask-ans card-lite">
            <small class="ask-label">Your answer</small>
            <p class="ask-sent ru" id="ask-sent"></p>
            <div class="ask-box" id="ask-box"></div>
          </div>
          <div class="ask-en"></div>
        </div>`;
      LM.$('.ask-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.ask', ctx.stage);
      const whoEl = LM.$('#ask-who', root), qEl = LM.$('#ask-q', root), sentEl = LM.$('#ask-sent', root), boxEl = LM.$('#ask-box', root);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const Q = list[i];
        const a = typeof Q.a === 'function' ? Q.a() : Q.a;
        const form = a.match(/\[([^\]]+)\]/)[1];
        whoEl.innerHTML = `<span class="ask-ava${LM.reduced() ? '' : ' pop-in'}">${Q.who}</span>`;
        qEl.innerHTML = `<span class="ru">${esc(Q.q)}</span><span class="en">${esc(Q.qen)}</span>`;
        LM.restartAnim(qEl, 'talk-in');
        sentEl.innerHTML = LM.esc(a).replace(/\[([^\]]+)\]/, `<span class="ask-gap">___</span> <small class="ask-inf">(${Q.v})</small>`) + `<small class="en">${esc(Q.en)}</small>`;
        boxEl.innerHTML = '';
        const got = await new Promise(res => {
          const box = LM.typeBox({ lang: 'ru', placeholder: `${Q.v} → …`, onSubmit: v => { if (!LM.norm(v)) return; box.disable(true); res({ v, box }); } });
          boxEl.appendChild(box.el);
          box.focus();
        });
        if (!ctx.alive()) return;
        const ok = LM.check(got.v, [form, LM.plain(a)]);
        const gap = LM.$('.ask-gap', sentEl);
        gap.textContent = form;
        if (ok) {
          gap.classList.add('ok');
          await ctx.correct(gap);
        } else {
          gap.classList.add('fixed');
          await ctx.wrong({ el: got.box.el, q: Q.q, given: got.v, answer: a, answerEn: Q.en, rule: Q.rule || VERB_RULE[Q.v] });
          if (!ctx.alive()) return;
          await LM.wait(LM.reduced() ? 0 : 400);
        }
      }
      ctx.progress(n, n);
      boxEl.innerHTML = '';
      whoEl.innerHTML = '<span class="ask-ava">👵</span>';
      qEl.innerHTML = '<span class="ru">Да! Вот адрес. Удачи! 😊</span><span class="en">Yes! Here is the address. Good luck!</span>';
      sentEl.innerHTML = '<span class="addr-card">📍 <b>улица Садовая, дом 7</b></span>';
      await LM.wait(LM.reduced() ? 0 : 1600);
    }
  };

  LM._ch7 = { ROUTES, PLACES, DIR, QUESTIONS, GRANNY }; // for testing

  LM.chapters[6] = {
    intro: {
      lines: [
        'Маша lives near the park… but where exactly? Moscow is <b>big</b>!',
        'Ask people the way: <span class="ru">Извините, где…?</span> On the way, people ask <i>you</i> questions too. Answer with the right verb form!'
      ],
      ru: () => 'Извините, где парк?',
      en: 'Excuse me, where is the park?'
    },
    games: [walkGame, askGame]
  };
})();
