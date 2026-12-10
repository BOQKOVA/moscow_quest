/* Lost in Moscow — Chapter 6: Магазин одежды (clothes, colours, adjective agreement) */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;
  const S = 'stroke="#000"';

  /* ---------- Colours and agreement ---------- */
  const COLOURS = {
    red:    { stem: 'красн',  hex: '#EB583D', en: 'red' },
    blue:   { stem: 'син',    hex: '#2f5fe0', en: 'dark blue', soft: true },
    white:  { stem: 'бел',    hex: '#ffffff', en: 'white' },
    black:  { stem: 'чёрн',   hex: '#262626', en: 'black' },
    green:  { stem: 'зелён',  hex: '#80EB3D', en: 'green' },
    yellow: { stem: 'жёлт',   hex: '#ffd84a', en: 'yellow' },
    pink:   { stem: 'розов',  hex: '#FE98C0', en: 'pink' }
  };
  const CIDS = Object.keys(COLOURS);
  const END = { m: 'ый', f: 'ая', n: 'ое', pl: 'ые' };
  const END_SOFT = { m: 'ий', f: 'яя', n: 'ее', pl: 'ие' };
  const adj = (c, g) => COLOURS[c].stem + (COLOURS[c].soft ? END_SOFT : END)[g];
  const adjHl = (c, g) => COLOURS[c].stem + '[' + (COLOURS[c].soft ? END_SOFT : END)[g] + ']';
  const cap = s => s.charAt(0) === '[' ? '[' + s.charAt(1).toUpperCase() + s.slice(2) : s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- Clothes ---------- */
  // group = body slot (one garment per slot); order = head → feet
  const CLOTHES = {
    shapka:    { ru: 'шапка',    en: 'hat',      g: 'f',  group: 'head' },
    sharf:     { ru: 'шарф',     en: 'scarf',    g: 'm',  group: 'neck' },
    sviter:    { ru: 'свитер',   en: 'sweater',  g: 'm',  group: 'under' },
    kurtka:    { ru: 'куртка',   en: 'jacket',   g: 'f',  group: 'outer' },
    palto:     { ru: 'пальто',   en: 'coat',     g: 'n',  group: 'outer' },
    perchatki: { ru: 'перчатки', en: 'gloves',   g: 'pl', group: 'hands' },
    dzhinsy:   { ru: 'джинсы',   en: 'jeans',    g: 'pl', group: 'legs' },
    bryuki:    { ru: 'брюки',    en: 'trousers', g: 'pl', group: 'legs' },
    botinki:   { ru: 'ботинки',  en: 'boots',    g: 'pl', group: 'feet' }
  };
  const ORDER = Object.keys(CLOTHES);
  const GENDER_WHY = {
    m: w => `${cap(w)} ends in a consonant → masculine (он) → <b>-ый</b>`,
    f: w => `${cap(w)} ends in -а → feminine (она) → <b>-ая</b>`,
    n: w => `${cap(w)} is neuter (оно) → <b>-ое</b>`,
    pl: w => `${cap(w)} is plural (они) → <b>-ые</b>`
  };
  const SOFT_NOTE = 'Синий is special (soft): <span class="ru">синий, синяя, синее, синие</span>.';

  /* ---------- The doll (viewBox 0 0 200 300) ---------- */
  const OL = `${S} stroke-width="3" stroke-linejoin="round"`;
  const sleeves = c => `<path d="M72 102 L57 166 M128 102 L143 166" stroke="#000" stroke-width="22" stroke-linecap="round" fill="none"/>
    <path d="M72 102 L57 166 M128 102 L143 166" stroke="${c}" stroke-width="16" stroke-linecap="round" fill="none"/>`;
  const detail = c => c === '#262626' ? '#666' : 'rgba(0,0,0,.25)';
  const GARMENT = {
    shapka: c => `<path d="M70 46 q2 -34 30 -34 q28 0 30 34z" fill="${c}" ${OL}/>
      <path d="M84 20 q-4 12 -4 24 M100 14 v30 M116 20 q4 12 4 24" stroke="${detail(c)}" stroke-width="3" fill="none"/>
      <rect x="66" y="38" width="68" height="14" rx="6" fill="${c}" ${OL}/><rect x="66" y="38" width="68" height="14" rx="6" fill="rgba(0,0,0,.1)"/>
      <circle cx="100" cy="11" r="9" fill="${c}" ${OL}/>`,
    sharf: c => `<rect x="106" y="90" width="15" height="50" rx="3" fill="${c}" ${OL} transform="rotate(-6 113 90)"/>
      <path d="M108 140 v6 M113 140 v6 M118 139 v6" stroke="#000" stroke-width="2.5" transform="rotate(-6 113 90)"/>
      <path d="M76 82 q24 14 48 0 v13 q-24 14 -48 0z" fill="${c}" ${OL}/>
      <path d="M86 88 v12 M100 90 v14 M114 88 v12" stroke="${detail(c)}" stroke-width="3"/>`,
    sviter: c => `${sleeves(c)}<path d="M68 98 q32 -12 64 0 v72 h-64z" fill="${c}" ${OL}/>
      <path d="M68 162 h64 M86 92 q14 8 28 0" stroke="${detail(c)}" stroke-width="3" fill="none"/>
      <path d="M78 120 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6 l6 6 l6 -6" stroke="${detail(c)}" stroke-width="2.5" fill="none"/>
      <path d="M52 160 l10 4 M148 160 l-10 4" stroke="${detail(c)}" stroke-width="3"/>`,
    kurtka: c => `${sleeves(c)}<path d="M64 96 q36 -14 72 0 v84 h-72z" fill="${c}" ${OL}/>
      <path d="M64 118 h72 M64 140 h72 M64 160 h72" stroke="${detail(c)}" stroke-width="3"/>
      <path d="M100 86 v94" stroke="#000" stroke-width="3"/><rect x="96" y="104" width="8" height="10" rx="2" fill="#ccc" ${S} stroke-width="2"/>
      <path d="M80 86 l20 14 l20 -14" fill="none" stroke="#000" stroke-width="3"/>`,
    palto: c => `${sleeves(c)}<path d="M64 96 q36 -14 72 0 l8 132 h-88z" fill="${c}" ${OL}/>
      <path d="M100 100 v128" stroke="${detail(c)}" stroke-width="3"/>
      <path d="M82 86 l18 24 l18 -24" fill="none" stroke="#000" stroke-width="3"/>
      ${[122, 146, 170, 194].map(y => `<circle cx="108" cy="${y}" r="4" fill="#fff" ${S} stroke-width="2"/>`).join('')}
      <path d="M70 160 h16 M114 160 h16" stroke="#000" stroke-width="3"/>`,
    perchatki: c => [55, 145].map(x => `<circle cx="${x}" cy="176" r="12" fill="${c}" ${OL}/>
      <ellipse cx="${x < 100 ? x + 11 : x - 11}" cy="170" rx="4.5" ry="7" fill="${c}" ${OL}/>
      <path d="M${x - 10} 166 h20" stroke="${detail(c)}" stroke-width="3"/>`).join(''),
    dzhinsy: c => `<path d="M72 162 h56 l-2 98 h-23 l-3 -78 l-3 78 h-23z" fill="${c}" ${OL}/>
      <path d="M78 172 q8 8 16 0 M106 172 q8 8 16 0 M84 186 v68 M116 186 v68" stroke="${c === '#ffd84a' || c === '#ffffff' ? '#d9a400' : '#ffc94a'}" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`,
    bryuki: c => `<path d="M72 162 h56 l-2 98 h-23 l-3 -78 l-3 78 h-23z" fill="${c}" ${OL}/>
      <path d="M85 172 v86 M115 172 v86" stroke="${detail(c)}" stroke-width="2.5"/><rect x="72" y="162" width="56" height="8" fill="rgba(0,0,0,.15)"/>`,
    botinki: c => [86, 114].map(x => `<path d="M${x - 13} 244 h24 v20 h8 q6 0 6 8 v4 h-38z" fill="${c}" ${OL} ${x > 100 ? `transform="translate(${2 * x} 0) scale(-1 1)"` : ''}/>
      <rect x="${x - 15}" y="274" width="${x > 100 ? 40 : 40}" height="6" rx="2" fill="#000" ${x > 100 ? `transform="translate(${2 * x} 0) scale(-1 1)"` : ''}/>`).join('')
  };
  const ICON_BOX = { shapka: '62 0 76 56', sharf: '70 74 60 76', sviter: '40 84 120 94', kurtka: '40 84 120 100', palto: '40 84 120 150',
    perchatki: '36 154 40 36', dzhinsy: '66 156 68 110', bryuki: '66 156 68 110', botinki: '64 240 72 44' };
  const icon = id => `<svg viewBox="${ICON_BOX[id]}" class="garm-ico">${GARMENT[id]('#d4d4d4')}</svg>`;

  function dollSvg(worn) {
    const g = id => worn[CLOTHES[id].group] && worn[CLOTHES[id].group].id === id ? `<g class="worn-${id}">${GARMENT[id](COLOURS[worn[CLOTHES[id].group].c].hex)}</g>` : '';
    const f = LM.state.gender === 'f';
    return `<svg class="doll-svg" viewBox="0 0 200 300" aria-label="Your character">
      <ellipse cx="100" cy="284" rx="60" ry="8" fill="rgba(0,0,0,.12)"/>
      <!-- legs + socks + shorts -->
      <rect x="76" y="166" width="21" height="96" rx="8" fill="#ffd7b5" ${OL}/><rect x="103" y="166" width="21" height="96" rx="8" fill="#ffd7b5" ${OL}/>
      <ellipse cx="86" cy="266" rx="14" ry="8" fill="#fff" ${OL}/><ellipse cx="114" cy="266" rx="14" ry="8" fill="#fff" ${OL}/>
      <path d="M72 160 h56 v28 h-25 l-3 -8 l-3 8 h-25z" fill="#d6d6d6" ${OL}/>
      ${g('dzhinsy')}${g('bryuki')}${g('botinki')}
      <!-- arms -->
      <path d="M72 102 L57 166 M128 102 L143 166" stroke="#000" stroke-width="19" stroke-linecap="round" fill="none"/>
      <path d="M72 102 L57 166 M128 102 L143 166" stroke="#ffd7b5" stroke-width="13" stroke-linecap="round" fill="none"/>
      <!-- t-shirt -->
      <path d="M68 98 q32 -12 64 0 v68 h-64z" fill="#efefef" ${OL}/>
      <path d="M68 100 l-6 18 M132 100 l6 18" stroke="#000" stroke-width="3"/>
      <rect x="92" y="78" width="16" height="16" fill="#ffd7b5" ${OL}/>
      ${g('sviter')}${g('kurtka')}${g('palto')}
      <circle cx="55" cy="176" r="9" fill="#ffd7b5" ${OL}/><circle cx="145" cy="176" r="9" fill="#ffd7b5" ${OL}/>
      ${g('perchatki')}
      <!-- head -->
      ${f ? `<path d="M70 50 q-6 30 4 44 h52 q10 -14 4 -44z" fill="#6b3a1e" ${OL}/>` : ''}
      <circle cx="100" cy="54" r="29" fill="#ffd7b5" ${OL}/>
      <path d="M71 50 q2 -30 29 -30 q27 0 29 30 q-10 -14 -29 -14 q-19 0 -29 14z" fill="#6b3a1e" ${OL}/>
      <circle cx="90" cy="56" r="3.2" fill="#000"/><circle cx="110" cy="56" r="3.2" fill="#000"/>
      <circle cx="84" cy="66" r="4.5" fill="#FE98C0" opacity=".7"/><circle cx="116" cy="66" r="4.5" fill="#FE98C0" opacity=".7"/>
      <path d="M92 68 q8 7 16 0" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round"/>
      ${g('sharf')}${g('shapka')}
    </svg>`;
  }

  /* ---------- Shop backdrop ---------- */
  function shopScene() {
    const hanger = (x, c, d, kind) => `<g transform="translate(${x} 22)"><g><animateTransform attributeName="transform" type="rotate" values="-5;5;-5" dur="${d}s" repeatCount="indefinite"/>
      <path d="M0 0 q0 -6 5 -6 M-16 12 L0 2 L16 12" fill="none" ${S} stroke-width="2.5"/>
      ${kind === 'shirt' ? `<path d="M-16 12 l-8 10 l6 4 l4 -4 v30 h28 v-30 l4 4 l6 -4 l-8 -10z" fill="${c}" ${OL}/>`
        : `<path d="M-14 12 h28 l4 44 h-36z" fill="${c}" ${OL}/><path d="M0 14 v40" stroke="rgba(0,0,0,.25)" stroke-width="2.5"/>`}</g></g>`;
    let snow = '';
    for (let i = 0; i < 6; i++) snow += `<circle cx="${448 + i * 11}" cy="18" r="2.2" fill="#fff"><animateTransform attributeName="transform" type="translate" values="0 0; 5 50" dur="${2.6 + i * 0.4}s" begin="-${i * 0.5}s" repeatCount="indefinite"/></circle>`;
    return `<div class="shop-bg" aria-hidden="true"><svg viewBox="0 0 600 110" preserveAspectRatio="xMidYMax meet" overflow="visible">
      <defs><pattern id="sdots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2" fill="#FE98C0" opacity=".5"/></pattern></defs>
      <rect x="-900" width="2400" height="110" fill="#fff3f8"/><rect x="-900" width="2400" height="96" fill="url(#sdots)"/>
      <rect x="24" y="12" width="110" height="32" rx="8" fill="#80EB3D" ${S} stroke-width="3.5"/>
      <text x="79" y="34" font-size="17" font-weight="800" text-anchor="middle" font-family="Onest, sans-serif">ОДЕЖДА</text>
      <!-- rail with hangers -->
      <path d="M150 16 H400" ${S} stroke-width="4" stroke-linecap="round"/><path d="M156 16 V90 M394 16 V90" ${S} stroke-width="4"/>
      ${hanger(180, '#EB583D', 2.2, 'shirt')}${hanger(222, '#2f5fe0', 2.6, 'coat')}${hanger(264, '#ffd84a', 2.4, 'shirt')}${hanger(306, '#262626', 2.9, 'coat')}${hanger(348, '#80EB3D', 2.3, 'shirt')}
      <!-- window -->
      <rect x="440" y="12" width="70" height="56" fill="#3DD0EB" ${S} stroke-width="4"/>${snow}
      <path d="M475 12 V68 M440 40 H510" ${S} stroke-width="3"/>
      <!-- mirror -->
      <ellipse cx="552" cy="52" rx="22" ry="34" fill="#c9f2fb" ${S} stroke-width="4"/>
      <path d="M540 34 l10 -10 M542 48 l18 -18" stroke="#fff" stroke-width="4" stroke-linecap="round"><animate attributeName="opacity" values=".3;1;.3" dur="3s" repeatCount="indefinite"/></path>
      <rect x="-900" y="92" width="2400" height="20" fill="#fff" ${S} stroke-width="3"/>
    </svg></div>`;
  }

  /* ---------- Mini-game 1: Dress up ---------- */
  function makeLooks() {
    const sizes = [2, 3, 3, 4, 4];
    return sizes.map(n => {
      const groups = LM.shuffle(['head', 'neck', 'under', 'outer', 'hands', 'legs', 'feet']).slice(0, n);
      const items = groups.map(gr => {
        const ids = ORDER.filter(id => CLOTHES[id].group === gr);
        return { id: LM.shuffle(ids)[0], c: LM.shuffle(CIDS)[0] };
      });
      items.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
      return items;
    });
  }
  const phrase = (it, hl) => `${hl ? `[${adj(it.c, CLOTHES[it.id].g)} ${CLOTHES[it.id].ru}]` : adj(it.c, CLOTHES[it.id].g) + ' ' + CLOTHES[it.id].ru}`;
  const listPhrase = (items, hlFn = () => false) => {
    const p = items.map(it => phrase(it, hlFn(it)));
    return cap(p.length === 1 ? p[0] : p.slice(0, -1).join(', ') + ' и ' + p[p.length - 1]);
  };
  const listEn = items => items.map(it => `${COLOURS[it.c].en} ${CLOTHES[it.id].en}`).join(', ').replace(/, ([^,]*)$/, ' and $1');

  const dressGame = {
    title: 'Dress up',
    icon: '👗',
    desc: 'Маша sends you style tips for −20! Dress your character exactly as she says: tap a piece of clothing, then pick its <b>colour</b>. Tap it again to take it off.',
    async run(ctx) {
      const looks = makeLooks();
      const n = looks.length;
      ctx.stage.innerHTML = `
        <div class="dress">
          ${shopScene()}
          <div class="dress-msg"><span class="dm-ava ru">М</span><div class="bubble dm-bubble" id="dm-bubble"></div></div>
          <div class="dress-main">
            <div class="doll" id="doll"></div>
            <div class="dress-side" id="dress-side"></div>
          </div>
          <div class="dress-foot"><div class="dress-en"></div><button class="btn btn-pink dress-go" id="dress-go">Готово! ✓</button></div>
        </div>`;
      LM.$('.dress-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.dress', ctx.stage);
      const dollEl = LM.$('#doll', root), side = LM.$('#dress-side', root), bubble = LM.$('#dm-bubble', root), goBtn = LM.$('#dress-go', root);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));

      let worn = {};
      let locked = false;
      const drawDoll = changed => {
        dollEl.innerHTML = dollSvg(worn);
        if (changed) { const el = LM.$('.worn-' + changed, dollEl); if (el) el.classList.add('put-on'); }
      };
      const drawRack = () => {
        side.innerHTML = `<p class="rack-label">Tap to put on:</p><div class="rack">${ORDER.map(id => {
          const w = worn[CLOTHES[id].group];
          const on = w && w.id === id;
          return `<button class="garm${on ? ' on' : ''}" data-id="${id}" style="${on ? `--gc:${COLOURS[w.c].hex}` : ''}">${icon(id)}<b class="ru">${CLOTHES[id].ru}</b></button>`;
        }).join('')}</div>`;
      };
      const drawColours = id => {
        const w = worn[CLOTHES[id].group];
        const on = w && w.id === id;
        side.innerHTML = `<p class="rack-label"><b class="ru">${CLOTHES[id].ru}</b>: which colour?</p>
          <div class="swatches">${CIDS.map(c => `<button class="swatch${on && w.c === c ? ' sel' : ''}" data-c="${c}" style="--sw:${COLOURS[c].hex}" aria-label="colour"></button>`).join('')}</div>
          <div class="sw-actions"><button class="btn btn-white sw-back">← Back</button>${on ? '<button class="btn btn-white sw-off">✕ Take off</button>' : ''}</div>`;
        LM.$$('.swatch', side).forEach(b => b.addEventListener('click', () => {
          worn[CLOTHES[id].group] = { id, c: b.dataset.c };
          drawDoll(id); drawRack();
        }));
        LM.$('.sw-back', side).addEventListener('click', drawRack);
        const off = LM.$('.sw-off', side);
        if (off) off.addEventListener('click', () => { delete worn[CLOTHES[id].group]; drawDoll(); drawRack(); });
      };
      side.addEventListener('click', e => {
        const b = e.target.closest('.garm');
        if (!b || locked) return;
        drawColours(b.dataset.id);
      });
      dollEl.addEventListener('click', e => {
        if (locked) return;
        const g = e.target.closest('[class^="worn-"]');
        if (g) drawColours(g.getAttribute('class').replace('worn-', '').split(' ')[0]);
      });

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const look = looks[i];
        const say = listPhrase(look) + '!';
        worn = {};
        locked = false;
        bubble.innerHTML = `<span class="ru">${esc(say)}${i === 0 ? ' 😍' : ''}</span><span class="en">${esc(cap(listEn(look)))}!</span>`;
        LM.restartAnim(bubble, 'dm-in');
        drawDoll(); drawRack();
        goBtn.disabled = false;
        await new Promise(res => goBtn.addEventListener('click', res, { once: true }));
        if (!ctx.alive()) return;
        locked = true;
        goBtn.disabled = true;
        drawRack();

        const wrongItems = look.filter(it => { const w = worn[CLOTHES[it.id].group]; return !w || w.id !== it.id || w.c !== it.c; });
        const extra = Object.keys(worn).filter(gr => !look.some(it => CLOTHES[it.id].group === gr)).map(gr => worn[gr]);
        if (!wrongItems.length && !extra.length) {
          dollEl.classList.add('twirl');
          await ctx.correct(dollEl);
          dollEl.classList.remove('twirl');
        } else {
          const lines = wrongItems.map(it => {
            const w = worn[CLOTHES[it.id].group];
            const want = `<span class="ru">${adj(it.c, CLOTHES[it.id].g)} ${CLOTHES[it.id].ru}</span> = ${COLOURS[it.c].en} ${CLOTHES[it.id].en}`;
            if (!w) return `Missing: ${want}`;
            if (w.id !== it.id) return `${want} (not <span class="ru">${CLOTHES[w.id].ru}</span> = ${CLOTHES[w.id].en})`;
            return `${want} (not ${COLOURS[w.c].en})`;
          }).concat(extra.map(w => `Маша didn't say: <span class="ru">${adj(w.c, CLOTHES[w.id].g)} ${CLOTHES[w.id].ru}</span>`));
          const given = Object.values(worn).sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
          await ctx.wrong({
            el: dollEl, q: `Маша: ${say}`, given: given.length ? listPhrase(given) : '(nothing)',
            answer: listPhrase(look, it => wrongItems.includes(it)), answerEn: cap(listEn(look)), rule: lines.join('<br>')
          });
          if (!ctx.alive()) return;
          worn = {};
          look.forEach(it => { worn[CLOTHES[it.id].group] = { id: it.id, c: it.c }; });
          drawDoll(); drawRack();
          dollEl.classList.add('twirl');
          await LM.wait(LM.reduced() ? 0 : 900);
          dollEl.classList.remove('twirl');
        }
      }
      ctx.progress(n, n);
      bubble.innerHTML = '<span class="ru">Супер! Очень красиво! 😍</span><span class="en">Super! Very pretty!</span>';
      LM.restartAnim(bubble, 'dm-in');
      await LM.wait(LM.reduced() ? 0 : 1400);
    }
  };

  /* ---------- Mini-game 2: Fix the label ---------- */
  function makeTags() {
    const pick = (g, k) => LM.shuffle(ORDER.filter(id => CLOTHES[id].g === g)).slice(0, k);
    let ids = pick('m', 2).concat(pick('f', 2), ['palto', 'palto'], pick('pl', 2));
    ids = LM.shuffle(ids);
    const cols = LM.shuffle(CIDS.concat(LM.shuffle(CIDS).slice(0, 1)));
    let tags = ids.map((id, i) => ({ id, c: cols[i] }));
    // the two пальто get different colours; синий shows up at least once
    if (tags.filter(t => t.id === 'palto')[0].c === tags.filter(t => t.id === 'palto')[1].c) tags.find(t => t.id === 'palto').c = tags.find(t => t.id === 'palto').c === 'red' ? 'white' : 'red';
    if (!tags.some(t => t.c === 'blue')) tags[Math.floor(Math.random() * tags.length)].c = 'blue';
    return tags.map(t => {
      const g = CLOTHES[t.id].g;
      const wrongG = LM.shuffle(['m', 'f', 'n', 'pl'].filter(x => x !== g))[0];
      return Object.assign(t, { g, wrongG, price: LM.shuffle([900, 1200, 1500, 2000, 2500, 3000])[0] });
    });
  }

  const labelGame = {
    title: 'Fix the label',
    icon: '🏷️',
    desc: 'The new shop assistant wrote the price tags in a hurry… and every colour has the wrong ending! Pick the right form: <span class="ru">красный / красная / красное / красные</span>.',
    async run(ctx) {
      const tags = makeTags();
      const n = tags.length;
      ctx.stage.innerHTML = `
        <div class="labels">
          ${shopScene()}
          <div class="tag-stage" id="tag-stage"></div>
          <div class="tag-opts" id="tag-opts"></div>
          <div class="tag-help"><span><b>-ый / -ий</b> он</span><span><b>-ая / -яя</b> она</span><span><b>-ое / -ее</b> оно</span><span><b>-ые / -ие</b> они</span></div>
          <div class="tag-en"></div>
        </div>`;
      LM.$('.tag-en', ctx.stage).appendChild(LM.enToggle());
      const root = LM.$('.labels', ctx.stage);
      const tagStage = LM.$('#tag-stage', root), optsEl = LM.$('#tag-opts', root);
      const tbh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tbh')) || 0;
      window.scrollTo(0, Math.max(0, root.getBoundingClientRect().top + window.scrollY - tbh - 8));

      for (let i = 0; i < n; i++) {
        if (!ctx.alive()) return;
        ctx.progress(i, n);
        const t = tags[i], cl = CLOTHES[t.id], right = adj(t.c, t.g);
        tagStage.innerHTML = `<div class="ptag${LM.reduced() ? '' : ' ptag-in'}">
            <i class="ptag-string"></i>
            <div class="ptag-card">
              <div class="ptag-pic"><svg viewBox="${ICON_BOX[t.id]}">${GARMENT[t.id](COLOURS[t.c].hex)}</svg></div>
              <div class="ptag-text"><span class="ptag-adj ru"><s>${adj(t.c, t.wrongG)}</s></span> <b class="ru">${cl.ru}</b>
                <small class="en">${COLOURS[t.c].en} ${cl.en}</small></div>
              <div class="ptag-price">${t.price} ₽</div>
            </div>
          </div>`;
        const forms = LM.shuffle(['m', 'f', 'n', 'pl'].map(g => adj(t.c, g)));
        optsEl.innerHTML = forms.map(f => `<button class="tag-opt ru" data-f="${f}">${f}</button>`).join('');
        const btn = await new Promise(res => LM.$$('.tag-opt', optsEl).forEach(b => b.addEventListener('click', () => res(b), { once: true })));
        LM.$$('.tag-opt', optsEl).forEach(b => { b.disabled = true; });
        const adjEl = LM.$('.ptag-adj', tagStage);
        const fix = () => { adjEl.innerHTML = `<mark>${right}</mark>`; LM.$('.ptag', tagStage).classList.add('fixed'); };
        if (btn.dataset.f === right) {
          btn.classList.add('is-right');
          fix();
          await ctx.correct(LM.$('.ptag-card', tagStage), { note: `${right} ${cl.ru}` });
        } else {
          btn.classList.add('is-wrong');
          LM.$(`.tag-opt[data-f="${right}"]`, optsEl).classList.add('is-answer');
          await ctx.wrong({
            el: btn, q: `Price tag: ${COLOURS[t.c].en} ${cl.en}`, given: `${btn.dataset.f} ${cl.ru}`,
            answer: `${adjHl(t.c, t.g)} ${cl.ru}`, answerEn: `${COLOURS[t.c].en} ${cl.en}`,
            rule: GENDER_WHY[t.g](cl.ru) + '.' + (COLOURS[t.c].soft ? ' ' + SOFT_NOTE : '')
          });
          if (!ctx.alive()) return;
          fix();
          await LM.wait(LM.reduced() ? 0 : 500);
        }
        if (!LM.reduced()) { LM.$('.ptag', tagStage).classList.add('ptag-out'); await LM.wait(350); }
      }
      ctx.progress(n, n);

      // the shop assistant thanks you: buy a warm scarf
      const price = 400;
      tagStage.innerHTML = `<div class="scarf-deal">
          <div class="msg msg-in"><span class="msg-ava">👩‍💼</span><div class="bubble"><span class="ru">Спасибо! 😊 Тёплый шарф — четыреста рублей.</span><span class="en">Thank you! A warm scarf is 400 roubles.</span></div></div>
          <div class="ptag-pic big"><svg viewBox="${ICON_BOX.sharf}">${GARMENT.sharf(COLOURS.red.hex)}</svg></div>
        </div>`;
      optsEl.innerHTML = `<button class="btn btn-green btn-big tag-buy"><span class="ru">Беру! 🛍️</span> <small>${price} ₽</small></button>`;
      await new Promise(res => LM.$('.tag-buy', optsEl).addEventListener('click', res, { once: true }));
      if (!ctx.alive()) return;
      ctx.spend(price);
      optsEl.innerHTML = '';
      LM.$('.scarf-deal', tagStage).insertAdjacentHTML('beforeend', `<div class="msg msg-in"><span class="msg-ava">👩‍💼</span><div class="bubble"><span class="ru">Вот ваш шарф! 🧣</span><span class="en">Here is your scarf!</span></div></div>`);
      await LM.wait(LM.reduced() ? 0 : 1400);
    }
  };

  LM._ch6 = { adj, makeLooks, listPhrase, makeTags, CLOTHES, COLOURS }; // for testing

  LM.chapters[5] = {
    intro: {
      lines: [
        'Brrr! It is <b>−20</b> outside, and your clothes are not warm enough.',
        'Маша sends style tips by text, and the clothes shop needs help with its price tags. Watch the <b>endings</b>: красн<b>ый</b> шарф, красн<b>ая</b> шапка, красн<b>ое</b> пальто, красн<b>ые</b> ботинки.'
      ],
      ru: () => `Мне холодно! 🥶 Где тёплая одежда?`,
      en: "I'm cold! Where are the warm clothes?"
    },
    games: [dressGame, labelGame]
  };
})();
