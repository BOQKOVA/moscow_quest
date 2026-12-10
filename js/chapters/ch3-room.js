/* Lost in Moscow — Chapter 3: Комната (where? в/на + prepositional; мой/моя/моё/мои) */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;
  const S = 'stroke="#000"';

  /* ---------- Барсик, the black cat (sitting, origin = bottom centre) ---------- */
  const catSprite = (blink = true) => `<g class="cat">
    <path d="M12 -4 q22 2 16 -24" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round">
      <animateTransform attributeName="transform" type="rotate" values="0 12 -4; 14 12 -4; 0 12 -4" dur="1.6s" repeatCount="indefinite"/></path>
    <ellipse cx="0" cy="-17" rx="16" ry="18" fill="#000"/>
    <circle cx="0" cy="-40" r="13" fill="#000"/>
    <path d="M-12 -45 L-10 -58 L-3 -50z M12 -45 L10 -58 L3 -50z" fill="#000"/>
    <path d="M-9 -52 L-8 -55 L-6 -51z M9 -52 L8 -55 L6 -51z" fill="#FE98C0"/>
    <g>${blink ? '<animateTransform attributeName="transform" type="scale" values="1 1;1 1;1 .1;1 1" keyTimes="0;.9;.95;1" dur="3.5s" repeatCount="indefinite" additive="sum"/>' : ''}
      <ellipse cx="-5" cy="-41" rx="3.2" ry="3.4" fill="#80EB3D"/><ellipse cx="5" cy="-41" rx="3.2" ry="3.4" fill="#80EB3D"/>
      <ellipse cx="-5" cy="-41" rx="1" ry="2.4" fill="#000"/><ellipse cx="5" cy="-41" rx="1" ry="2.4" fill="#000"/></g>
    <path d="M-2 -35 h4 l-2 2.5z" fill="#FE98C0"/>
    <path d="M-5 -34 h-10 M-5 -32 l-9 3 M5 -34 h10 M5 -32 l9 3" stroke="#fff" stroke-width="1" opacity=".75"/>
  </g>`;

  // Drawn items (emoji has no passport)
  const PASSPORT = `<g><rect x="-13" y="-34" width="26" height="34" rx="3" fill="#EB583D" ${S} stroke-width="2.5"/>
    <circle cx="0" cy="-20" r="6" fill="none" stroke="#ffd84a" stroke-width="2"/><path d="M-7 -8 h14" stroke="#ffd84a" stroke-width="2"/></g>`;
  const CHARGER = `<g><path d="M10 -8 q30 6 46 -4" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="-14" y="-22" width="26" height="20" rx="5" fill="#fff" ${S} stroke-width="3"/>
    <path d="M-8 -22 v-8 M5 -22 v-8" ${S} stroke-width="3.5" stroke-linecap="round"/><path d="M-3 -16 l-3 6 h5 l-3 6" fill="none" stroke="#80EB3D" stroke-width="2.5" stroke-linejoin="round"/></g>`;
  const CAT_ICON = `<svg viewBox="-30 -64 60 68">${catSprite(false)}</svg>`;
  const emojiItem = (e, size = 30) => `<text x="0" y="-4" font-size="${size}" text-anchor="middle">${e}</text>`;

  /* ---------- The room ---------- */
  // Hiding spots: hit box, where the clue shows, where the cat / item appears.
  const SPOTS = {
    sumka: { hit: [462, 352, 88, 64],  clue: [520, 362], at: [506, 382], scale: .8 },
    shkaf: { hit: [466, 58, 122, 294], clue: [556, 250], at: [554, 312], scale: 1.05 },
    stol:  { hit: [300, 210, 142, 74], clue: [352, 262], at: [352, 268], scale: 1 },
    stul:  { hit: [232, 226, 60, 128], clue: [262, 292], at: [262, 298], scale: .95 },
    pol:   { hit: [218, 360, 228, 56], clue: [330, 388], at: [330, 396], scale: 1 },
    okno:  { hit: [196, 34, 150, 140], clue: [270, 156], at: [270, 160], scale: .95 },
    pod:   { hit: [30, 308, 186, 46],  clue: [124, 336], at: [124, 348], scale: .75 }
  };
  // Places that are just furniture: tapping them says "Нет".
  const DECOYS = [[20, 200, 200, 98], [30, 70, 150, 100], [388, 196, 54, 66]];

  function roomScene() {
    let snow = '';
    for (let i = 0; i < 10; i++) {
      const x = 214 + (i * 29) % 114, d = 3.2 + (i % 4) * 0.8, b = -(i * 0.6).toFixed(2);
      snow += `<circle cx="${x}" cy="0" r="${i % 3 ? 2.3 : 3}" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 40; 7 165" dur="${d}s" begin="${b}s" repeatCount="indefinite"/></circle>`;
    }
    const planks = [312, 334, 360, 390].map(y => `<path d="M0 ${y} H600" stroke="#000" stroke-opacity=".12" stroke-width="2"/>`).join('');
    const hit = (id, [x, y, w, h]) => `<rect class="spot-hit" data-spot="${id}" x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`;
    return `<svg class="room-svg" viewBox="0 0 600 420" role="img" aria-label="A room with a bed, a window, a table, a chair, a wardrobe and a bag">
      <defs>
        <pattern id="rdots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="#80EB3D" opacity=".45"/></pattern>
        <clipPath id="rwin"><rect x="212" y="40" width="116" height="116"/></clipPath>
      </defs>
      <!-- wall + floor -->
      <rect width="600" height="300" fill="#f4fdee"/><rect width="600" height="300" fill="url(#rdots)"/>
      <rect y="296" width="600" height="124" fill="#f7dcae" ${S} stroke-width="4"/>${planks}
      <!-- window (окно) -->
      <rect x="212" y="40" width="116" height="116" fill="#3DD0EB"/>
      <circle cx="300" cy="66" r="12" fill="#fff" opacity=".9"/>
      <path d="M212 140 q30 -18 58 -4 q30 -14 58 0 V156 H212z" fill="#fff"/>
      <g clip-path="url(#rwin)">${snow}</g>
      <rect x="212" y="40" width="116" height="116" fill="none" ${S} stroke-width="5"/>
      <path d="M270 40 V156 M212 98 H328" ${S} stroke-width="4"/>
      <rect x="198" y="156" width="144" height="12" rx="3" fill="#fff" ${S} stroke-width="4"/>
      <path d="M204 32 q8 70 -2 120 M336 32 q-8 70 2 120" fill="none" stroke="#FE98C0" stroke-width="10" stroke-linecap="round" opacity=".9"/>
      <path d="M196 30 H344" ${S} stroke-width="5" stroke-linecap="round"/>
      <g class="slot" data-slot="okno"></g>
      <!-- shelf with books and a plant -->
      <rect x="34" y="132" width="142" height="9" fill="#fff" ${S} stroke-width="3.5"/>
      <rect x="46" y="96" width="14" height="36" fill="#EB583D" ${S} stroke-width="3"/>
      <rect x="60" y="102" width="12" height="30" fill="#3DD0EB" ${S} stroke-width="3"/>
      <rect x="72" y="92" width="15" height="40" fill="#FE98C0" ${S} stroke-width="3"/>
      <path d="M90 104 l16 -6 l10 34 l-16 0z" fill="#80EB3D" ${S} stroke-width="3" stroke-linejoin="round"/>
      <path d="M140 132 l-6 -20 h26 l-6 20z" fill="#EB583D" ${S} stroke-width="3" stroke-linejoin="round"/>
      <path d="M147 112 q-12 -14 -4 -26 M147 112 q4 -18 16 -22 M147 112 q-2 -20 2 -30" fill="none" stroke="#2f9e1f" stroke-width="4" stroke-linecap="round"/>
      <!-- bed (кровать): under-bed dark gap first -->
      <rect x="32" y="306" width="182" height="46" fill="#5a3d22" opacity=".85"/>
      <g class="slot" data-slot="pod"></g>
      <rect x="20" y="196" width="22" height="160" rx="6" fill="#3DD0EB" ${S} stroke-width="4"/>
      <rect x="40" y="290" width="180" height="20" fill="#fff" ${S} stroke-width="4"/>
      <path d="M44 310 V354 M214 310 V354" ${S} stroke-width="7"/>
      <rect x="40" y="252" width="180" height="40" rx="6" fill="#fff" ${S} stroke-width="4"/>
      <rect x="48" y="236" width="56" height="24" rx="10" fill="#fff" ${S} stroke-width="3.5"/>
      <path d="M96 248 H220 V292 H112 q-14 0 -16 -14z" fill="#FE98C0" ${S} stroke-width="4" stroke-linejoin="round"/>
      <path d="M122 256 v30 M150 256 v30 M178 256 v30 M206 256 v30" stroke="#fff" stroke-width="4" opacity=".6"/>
      <!-- rug -->
      <ellipse cx="330" cy="390" rx="110" ry="20" fill="#3DD0EB" ${S} stroke-width="4"/>
      <ellipse cx="330" cy="390" rx="80" ry="11" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 7"/>
      <g class="slot" data-slot="pol"></g>
      <!-- chair (стул) -->
      <path d="M240 234 V352" ${S} stroke-width="7" stroke-linecap="round"/>
      <rect x="236" y="232" width="12" height="70" rx="4" fill="#EB583D" ${S} stroke-width="3.5"/>
      <path d="M284 304 V352" ${S} stroke-width="7" stroke-linecap="round"/>
      <rect x="236" y="296" width="54" height="11" rx="3" fill="#EB583D" ${S} stroke-width="3.5"/>
      <g class="slot" data-slot="stul"></g>
      <!-- table (стол) with a lamp -->
      <path d="M312 280 V352 M430 280 V352" ${S} stroke-width="8" stroke-linecap="round"/>
      <rect x="300" y="268" width="142" height="14" rx="3" fill="#80EB3D" ${S} stroke-width="4"/>
      <path d="M404 268 h26 M417 268 V230" ${S} stroke-width="4"/>
      <path d="M400 232 l8 -26 h18 l8 26z" fill="#FE98C0" ${S} stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M404 232 l-10 18 M430 232 l10 18" stroke="#ffe46b" stroke-width="3" opacity=".9">
        <animate attributeName="opacity" values=".2;.9;.2" dur="3s" repeatCount="indefinite"/></path>
      <g class="slot" data-slot="stol"></g>
      <!-- wardrobe (шкаф): inside, cat slot, then doors -->
      <rect x="470" y="60" width="116" height="290" rx="6" fill="#fff" ${S} stroke-width="4"/>
      <rect x="530" y="70" width="50" height="270" fill="#3b2a1a"/>
      <g class="slot" data-slot="shkaf"></g>
      <rect x="474" y="64" width="54" height="282" fill="#FE98C0" ${S} stroke-width="3.5"/>
      <g class="door"><rect x="528" y="64" width="54" height="282" fill="#FE98C0" ${S} stroke-width="3.5"/>
        <circle cx="537" cy="206" r="4.5" fill="#fff" ${S} stroke-width="2.5"/></g>
      <circle cx="519" cy="206" r="4.5" fill="#fff" ${S} stroke-width="2.5"/>
      <path d="M478 350 v8 M580 350 v8" ${S} stroke-width="6"/>
      <!-- bag (сумка): back, cat slot, front -->
      <path d="M484 372 q22 -34 44 0" fill="none" ${S} stroke-width="5"/>
      <rect x="468" y="368" width="76" height="12" fill="#c43b22" ${S} stroke-width="3"/>
      <g class="slot" data-slot="sumka"></g>
      <rect x="466" y="374" width="80" height="40" rx="8" fill="#EB583D" ${S} stroke-width="4"/>
      <rect x="498" y="384" width="16" height="9" rx="2" fill="#ffd84a" ${S} stroke-width="2.5"/>
      <!-- clue layer + tap targets on top -->
      <g class="clues"></g>
      <g class="hits">${Object.entries(SPOTS).map(([id, s]) => hit(id, s.hit)).join('')}
        ${DECOYS.map(d => `<rect class="spot-hit decoy" x="${d[0]}" y="${d[1]}" width="${d[2]}" height="${d[3]}" rx="10"/>`).join('')}</g>
      <g class="pops"></g>
    </svg>`;
  }

  // What peeks out before you find it
  const tailClue = ([x, y]) => `<g transform="translate(${x} ${y}) scale(1.35)"><g class="clue">
      <path d="M0 0 q14 -4 12 -22 q-1 -7 6 -6" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round">
        <animateTransform attributeName="transform" type="rotate" values="-12 0 0; 16 0 0; -12 0 0" dur="1.3s" repeatCount="indefinite"/></path>
      <text x="16" y="-30" font-size="15" font-weight="800" class="meow">мяу</text></g></g>`;
  const sparkClue = ([x, y]) => `<g transform="translate(${x} ${y})"><g class="clue"><text x="0" y="0" font-size="24" text-anchor="middle" class="spark">✨</text></g></g>`;

  /* ---------- Mini-game 1: Where's Барсик? ---------- */
  // ru = the right sentence; [] marks the part to highlight. bad = wrong versions.
  const ROUNDS = [
    { spot: 'sumka', who: 'cat', ru: 'Барсик в [сумке].', en: 'Barsik is in the bag.', bad: ['Барсик в сумка.', 'Барсик в сумку.'],
      rule: 'Где? (where?) → в + prepositional case: сумк<b>а</b> → в сумк<b>е</b>.' },
    { spot: 'shkaf', who: 'cat', ru: 'Барсик в [шкафу].', en: 'Barsik is in the wardrobe.', bad: ['Барсик в шкафе.', 'Барсик в шкаф.'],
      rule: 'Шкаф is special: в шкаф<b>у</b> (not в шкафе). Learn it!', note: 'в шкафу: special -у!' },
    { spot: 'stol', who: 'passport', q: 'Где мой паспорт?', qen: 'Where is my passport?', ru: 'Паспорт на [столе].', en: 'The passport is on the table.', bad: ['Паспорт на стол.', 'Паспорт на столу.'],
      rule: 'Где? → на + prepositional case: стол → на стол<b>е</b> (add -е).' },
    { spot: 'stul', who: 'cat', ru: 'Барсик на [стуле].', en: 'Barsik is on the chair.', bad: ['Барсик на стул.', 'Барсик на стулу.'],
      rule: 'Где? → на + prepositional case: стул → на стул<b>е</b> (add -е).' },
    { spot: 'pol', who: 'key', q: 'Где мой ключ?', qen: 'Where is my key?', ru: 'Ключ на [полу].', en: 'The key is on the floor.', bad: ['Ключ на поле.', 'Ключ на пол.'],
      rule: 'Пол (floor) is special: на пол<b>у</b>, like в шкафу. (На поле = in the field!)', note: 'на полу: special -у!' },
    { spot: 'okno', who: 'cat', ru: 'Барсик на [окне].', en: 'Barsik is on the windowsill.', bad: ['Барсик на окно.', 'Барсик на окну.'],
      rule: 'Где? → на + prepositional case: окн<b>о</b> → на окн<b>е</b> (-о → -е).' }
  ];
  const FINAL_ROUND = { spot: 'pod', who: 'charger', q: 'Где зарядка?', qen: 'Where is the charger?', ru: 'Зарядка [под кроватью].', en: 'The charger is under the bed.',
    bad: ['Зарядка под кровать.', 'Зарядка под кровати.'],
    rule: 'Под (under) uses a different case: под кровать<b>ю</b>. Learn it as a phrase: под кроватью = under the bed.', note: 'под кроватью = under the bed' };

  const FOUND = {
    cat: s => `<g transform="translate(${s.at[0]} ${s.at[1]}) scale(${s.scale})">${catSprite()}</g>`,
    passport: s => `<g transform="translate(${s.at[0]} ${s.at[1]}) rotate(-8)">${PASSPORT}</g>`,
    key: s => `<g transform="translate(${s.at[0]} ${s.at[1]})">${emojiItem('🔑', 30)}</g>`,
    charger: s => `<g transform="translate(${s.at[0]} ${s.at[1] - 6})">${CHARGER}</g>`
  };

  const whereGame = {
    title: "Where's Барсик?",
    icon: '🐈',
    desc: 'Барсик the cat is hiding, and he hides your things too! Find him (or the thing) in the room, then pick the right sentence. <b>в</b> = in, <b>на</b> = on, <b>под</b> = under.',
    async run(ctx) {
      const list = LM.shuffle(ROUNDS).concat(FINAL_ROUND);
      const n = list.length;
      ctx.stage.innerHTML = `
        <div class="where">
          <div class="where-q card-lite"><span class="where-ico"></span><div><b class="ru" id="where-q"></b><small class="en" id="where-qen"></small><p class="where-step" id="where-step"></p></div></div>
          <div class="room">${roomScene()}</div>
          <div class="where-opts" id="where-opts"></div>
          <div class="where-legend"><span><b class="ru">в</b> in</span><span><b class="ru">на</b> on</span><span><b class="ru">под</b> under</span><span class="where-en"></span></div>
        </div>`;
      LM.$('.where-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.where', ctx.stage);
      const svg = LM.$('.room-svg', root);
      const clues = LM.$('.clues', svg), pops = LM.$('.pops', svg);
      const qEl = LM.$('#where-q', root), qEn = LM.$('#where-qen', root), stepEl = LM.$('#where-step', root);
      const optsEl = LM.$('#where-opts', root);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));

      // "Нет" bubble where you tapped
      const nope = (x, y) => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        g.setAttribute('class', 'nope');
        g.innerHTML = `<g transform="translate(${x} ${y})"><rect x="-30" y="-20" width="60" height="30" rx="12" fill="#fff" ${S} stroke-width="3"/>
          <text y="1" font-size="17" font-weight="800" text-anchor="middle">Нет</text></g>`;
        pops.appendChild(g);
        setTimeout(() => g.remove(), 900);
      };
      const toSvg = e => {
        const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        const m = svg.getScreenCTM();
        return m ? pt.matrixTransform(m.inverse()) : { x: 300, y: 200 };
      };

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const r = list[i], s = SPOTS[r.spot];
        const isCat = r.who === 'cat';
        qEl.textContent = isCat ? 'Где Барсик?' : r.q;
        qEn.textContent = isCat ? 'Where is Barsik?' : r.qen;
        LM.$('.where-ico', root).innerHTML = isCat ? CAT_ICON : r.who === 'passport' ? `<svg viewBox="-20 -40 40 44">${PASSPORT}</svg>` : r.who === 'key' ? '🔑' : '🔌';
        stepEl.innerHTML = '👆 <b>Find ' + (isCat ? 'him' : 'it') + '!</b> Tap the room.';
        optsEl.innerHTML = '';
        LM.$$('.slot', svg).forEach(g => { g.innerHTML = ''; });
        svg.classList.remove('door-open');
        clues.innerHTML = isCat ? tailClue(s.clue) : sparkClue(s.clue);
        LM.restartAnim(root.querySelector('.where-q'), 'q-in');

        // Step 1: search the room (no hearts lost here)
        await new Promise(res => {
          let misses = 0;
          const onTap = e => {
            const t = e.target.closest('.spot-hit');
            if (!t) return;
            if (t.dataset.spot === r.spot) { svg.removeEventListener('click', onTap); res(); return; }
            const p = toSvg(e);
            nope(p.x, p.y);
            if (++misses >= 2) clues.classList.add('loud');
          };
          svg.addEventListener('click', onTap);
        });
        if (!ctx.alive()) return;
        clues.classList.remove('loud');
        clues.innerHTML = '';
        if (r.spot === 'shkaf') svg.classList.add('door-open');
        const slot = LM.$(`.slot[data-slot="${r.spot}"]`, svg);
        slot.innerHTML = `<g class="found">${FOUND[r.who](s)}</g>`;
        stepEl.innerHTML = `${isCat ? 'Found him!' : 'Found it!'} Now: <b>${isCat ? 'where is he?' : 'where is it?'}</b>`;

        // Step 2: pick the right sentence
        const right = LM.plain(r.ru);
        const opts = LM.shuffle([right].concat(r.bad));
        optsEl.innerHTML = opts.map((o, k) => `<button class="where-opt ru" data-k="${k}">${esc(o)}</button>`).join('');
        const btn = await new Promise(res => {
          LM.$$('.where-opt', optsEl).forEach(b => b.addEventListener('click', () => res(b), { once: true }));
        });
        LM.$$('.where-opt', optsEl).forEach(b => { b.disabled = true; });
        const said = opts[+btn.dataset.k];
        if (said === right) {
          btn.classList.add('is-right');
          await ctx.correct(btn, { note: r.note });
        } else {
          btn.classList.add('is-wrong');
          LM.$$('.where-opt', optsEl)[opts.indexOf(right)].classList.add('is-answer');
          await ctx.wrong({ el: btn, q: `${isCat ? 'Где Барсик?' : r.q}`, given: said, answer: r.ru, answerEn: r.en, rule: r.rule });
          if (!ctx.alive()) return;
          await LM.wait(LM.reduced() ? 0 : 400);
        }
      }
      ctx.progress(n, n);
      stepEl.innerHTML = '🎉 <b>The charger!</b> Now unpack your suitcase…';
      await LM.wait(LM.reduced() ? 0 : 900);
    }
  };

  /* ---------- Mini-game 2: Mine! ---------- */
  const POSS = {
    m: { word: 'мой', tag: 'он · m' },
    f: { word: 'моя', tag: 'она · f' },
    n: { word: 'моё', tag: 'оно · n' },
    pl: { word: 'мои', tag: 'они · pl' }
  };
  const JACKET = `<svg viewBox="0 0 60 60" class="mine-pic-svg"><path d="M18 8 L30 14 L42 8 L56 20 L50 30 L46 26 V54 H14 V26 L10 30 L4 20z" fill="#3DD0EB" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 14 V54 M14 34 H46 M14 44 H46" stroke="#000" stroke-width="2.5"/><path d="M24 10 q6 8 12 0" fill="#fff" stroke="#000" stroke-width="2.5"/></svg>`;
  const PASS_SVG = `<svg viewBox="-20 -40 40 44" class="mine-pic-svg">${PASSPORT}</svg>`;
  const THINGS = {
    m: [
      { ru: 'телефон', en: 'phone', pic: '📱', rule: 'Телефон ends in a consonant → masculine (он) → <b>мой</b>.' },
      { ru: 'паспорт', en: 'passport', svg: PASS_SVG, rule: 'Паспорт ends in a consonant → masculine (он) → <b>мой</b>.' },
      { ru: 'ключ', en: 'key', pic: '🔑', rule: 'Ключ ends in a consonant → masculine (он) → <b>мой</b>. Many keys: мои ключи.' }
    ],
    f: [
      { ru: 'сумка', en: 'bag', pic: '👜', rule: 'Сумка ends in -а → feminine (она) → <b>моя</b>.' },
      { ru: 'книга', en: 'book', pic: '📕', rule: 'Книга ends in -а → feminine (она) → <b>моя</b>.' },
      { ru: 'куртка', en: 'jacket', svg: JACKET, rule: 'Куртка ends in -а → feminine (она) → <b>моя</b>.' }
    ],
    n: [
      { ru: 'пальто', en: 'coat', pic: '🧥', rule: 'Пальто ends in -о → neuter (оно) → <b>моё</b>.' },
      { ru: 'окно', en: 'window (it\'s your room now!)', pic: '🪟', rule: 'Окно ends in -о → neuter (оно) → <b>моё</b>.' }
    ],
    pl: [
      { ru: 'ключи', en: 'keys', pic: '🔑🔑', rule: 'Ключи ends in -и → plural (они) → <b>мои</b>. One key: мой ключ.' },
      { ru: 'деньги', en: 'money', pic: '💵', rule: 'Деньги (money) is always plural in Russian → <b>мои</b>.' },
      { ru: 'очки', en: 'glasses', pic: '👓', rule: 'Очки (glasses) is always plural in Russian → <b>мои</b>.' }
    ]
  };

  function pickThings() {
    // 8 things: 2 of each gender + plural; ключ and ключи never come together
    const take = (g, k) => LM.shuffle(THINGS[g]).slice(0, k).map(t => Object.assign({ g }, t));
    let list = take('m', 2).concat(take('f', 2), take('n', 2), take('pl', 2));
    if (list.some(t => t.ru === 'ключ') && list.some(t => t.ru === 'ключи')) {
      list = list.filter(t => t.ru !== 'ключи').concat(Object.assign({ g: 'pl' }, THINGS.pl.find(t => t.ru !== 'ключи' && !list.some(x => x.ru === t.ru))));
    }
    return LM.shuffle(list);
  }

  function suitcaseScene() {
    return `<svg class="suitcase-svg" viewBox="0 0 320 150" aria-hidden="true">
      <!-- open lid -->
      <path d="M70 70 L86 10 H234 L250 70z" fill="#3DD0EB" ${S} stroke-width="4" stroke-linejoin="round"/>
      <path d="M96 22 H224 M92 40 H228" stroke="#fff" stroke-width="4" opacity=".6"/>
      <!-- Барсик throws things out -->
      <g transform="translate(160 104)"><g class="cat-hop">${catSprite()}</g>
        <path d="M14 -26 q14 -8 18 -22" fill="none" stroke="#000" stroke-width="6" stroke-linecap="round">
          <animateTransform attributeName="transform" type="rotate" values="0 14 -26; -30 14 -26; 0 14 -26" dur=".9s" repeatCount="indefinite"/></path></g>
      <!-- base -->
      <rect x="60" y="70" width="200" height="62" rx="10" fill="#FE98C0" ${S} stroke-width="4"/>
      <path d="M60 92 H260" stroke="#000" stroke-width="3"/>
      <rect x="146" y="84" width="28" height="14" rx="3" fill="#ffd84a" ${S} stroke-width="3"/>
      <circle cx="84" cy="138" r="7" fill="#fff" ${S} stroke-width="3"/><circle cx="236" cy="138" r="7" fill="#fff" ${S} stroke-width="3"/>
      <!-- flying socks for fun -->
      <g class="sock s1"><path d="M0 0 h8 v12 h8 v7 h-16z" fill="#80EB3D" ${S} stroke-width="2.5"/></g>
      <g class="sock s2"><path d="M0 0 h8 v12 h8 v7 h-16z" fill="#EB583D" ${S} stroke-width="2.5"/></g>
    </svg>`;
  }

  const mineGame = {
    title: 'Mine!',
    icon: '🧳',
    desc: 'Barsik jumps into your suitcase and throws everything out! Drag each thing into the right box (or tap the box): <b class="ru">мой</b>, <b class="ru">моя</b>, <b class="ru">моё</b> or <b class="ru">мои</b>.',
    async run(ctx) {
      const list = pickThings();
      const n = list.length;
      ctx.stage.innerHTML = `
        <div class="mine">
          <div class="mine-top">${suitcaseScene()}</div>
          <div class="mine-hand" id="mine-hand"></div>
          <div class="mine-boxes">${Object.entries(POSS).map(([g, p]) => `
            <button class="mine-box box-${g}" data-g="${g}">
              <span class="box-items"></span>
              <b class="ru">${p.word}</b><small class="ru">${p.tag}</small>
              <span class="box-say ru"></span>
            </button>`).join('')}</div>
          <div class="mine-en"></div>
        </div>`;
      LM.$('.mine-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.mine', ctx.stage);
      const hand = LM.$('#mine-hand', root);
      const boxes = LM.$$('.mine-box', root);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));
      const reduced = LM.reduced();

      const fly = (card, box, done) => {
        const a = card.getBoundingClientRect(), b = box.getBoundingClientRect();
        card.style.transition = reduced ? 'none' : 'transform .45s cubic-bezier(.5,0,.7,1), opacity .45s';
        card.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.2) rotate(20deg)`;
        card.style.opacity = '0';
        setTimeout(done, reduced ? 0 : 460);
      };
      const putIn = (box, t) => {
        const items = LM.$('.box-items', box);
        items.insertAdjacentHTML('beforeend', `<i>${t.svg || t.pic}</i>`);
        const say = LM.$('.box-say', box);
        say.textContent = `${POSS[t.g].word} ${t.ru}`;
        LM.restartAnim(say, 'say-in');
      };

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const t = list[i];
        hand.innerHTML = `<div class="mine-card${reduced ? '' : ' tossed'}" tabindex="0" aria-label="${esc(t.ru)}">
            <span class="mine-pic">${t.svg || t.pic}</span><b class="ru">${esc(t.ru)}</b><small class="en">${esc(t.en)}</small></div>`;
        const card = LM.$('.mine-card', hand);
        boxes.forEach(b => { b.disabled = false; b.classList.remove('hover', 'is-answer', 'is-wrong'); });

        const chosen = await new Promise(res => {
          let drag = null;
          const over = (x, y) => boxes.find(b => { const r = b.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
          card.addEventListener('pointerdown', e => {
            if (e.button > 0) return;
            card.setPointerCapture(e.pointerId);
            card.classList.remove('tossed');
            drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
            card.classList.add('dragging');
            card.style.transition = 'none';
          });
          card.addEventListener('pointermove', e => {
            if (!drag || e.pointerId !== drag.id) return;
            const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
            card.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.max(-12, Math.min(12, dx / 12))}deg)`;
            const b = over(e.clientX, e.clientY);
            boxes.forEach(x => x.classList.toggle('hover', x === b));
          });
          const end = e => {
            if (!drag || e.pointerId !== drag.id) return;
            drag = null;
            card.classList.remove('dragging');
            boxes.forEach(x => x.classList.remove('hover'));
            const b = e.type === 'pointerup' ? over(e.clientX, e.clientY) : null;
            if (b) { res(b); return; }
            card.style.transition = 'transform .3s cubic-bezier(.3,1.5,.5,1)';
            card.style.transform = '';
          };
          card.addEventListener('pointerup', end);
          card.addEventListener('pointercancel', end);
          const onBox = e => { boxes.forEach(x => x.removeEventListener('click', onBox)); res(e.currentTarget); };
          boxes.forEach(b => b.addEventListener('click', onBox));
        });
        boxes.forEach(b => { b.disabled = true; });
        const right = boxes.find(b => b.dataset.g === t.g);

        if (chosen === right) {
          await new Promise(r => fly(card, right, r));
          putIn(right, t);
          await ctx.correct(right);
        } else {
          chosen.classList.add('is-wrong');
          card.style.transition = 'transform .3s';
          card.style.transform = '';
          right.classList.add('is-answer');
          await ctx.wrong({
            el: chosen, q: `Whose? ${t.ru} (${t.en})`, given: `${POSS[chosen.dataset.g].word} ${t.ru}`,
            answer: `[${POSS[t.g].word}] ${t.ru}`, answerEn: `my ${t.en.replace(/ \(.*\)$/, '')}`, rule: t.rule
          });
          if (!ctx.alive()) return;
          chosen.classList.remove('is-wrong');
          await new Promise(r => fly(card, right, r));
          putIn(right, t);
          await LM.wait(reduced ? 0 : 500);
        }
      }
      ctx.progress(n, n);
      hand.innerHTML = `<div class="mine-done"><span>✅</span><b class="ru">Всё моё!</b><small>All mine!</small></div>`;
      await LM.wait(reduced ? 0 : 1100);
    }
  };

  LM._ch3 = { SPOTS, FOUND }; // for testing

  LM.chapters[2] = {
    intro: {
      lines: [
        'Бабушка Галя gives you a little <b>room</b>. Your things are everywhere… and Маша\'s <b>charger</b> is here somewhere!',
        'But watch out for <b>Барсик</b>, the cat. He loves hiding, and he loves hiding <i>your</i> things.'
      ],
      ru: () => 'Где зарядка? Где Барсик?',
      en: "Where's the charger? Where's Barsik?"
    },
    games: [whereGame, mineGame]
  };
})();
