/* Lost in Moscow — screens, character creation, chapter runner */
(function () {
  'use strict';
  const LM = window.LM;
  const $ = LM.$, $$ = LM.$$;
  let hasSave = false;

  /* ---------- Screens ---------- */
  LM.show = function (name) {
    $$('.screen').forEach(s => s.classList.toggle('active', s.id === 'scr-' + name));
    $('#topbar').hidden = !(name === 'map' || name === 'chapter');
    document.body.dataset.screen = name;
    if (name === 'map' || name === 'chapter') LM.top.render();
    window.scrollTo(0, 0);
  };

  LM.goMap = opts => goMap(opts);
  function goMap(opts = {}) {
    LM.run = null;
    LM.show('map');
    LM.map.render(opts);
    requestAnimationFrame(() => LM.map.scrollToCurrent(false));
    $('#btn-cert').hidden = !LM.state.done[LM.N - 1];
  }

  /* ---------- Start ---------- */
  function initStart() {
    $('#btn-continue').hidden = !hasSave;
    $('#btn-start').textContent = hasSave ? 'New game' : 'Start quest';
    $('#btn-start').addEventListener('click', async () => {
      if (hasSave) {
        const ok = await LM.modal({
          html: '<h3 class="h3">Start a new game?</h3><p>Your saved progress (stars, rubles and items) will be deleted.</p>',
          buttons: [{ label: 'Cancel', value: false }, { label: 'Start over', value: true, cls: 'btn-red' }]
        });
        if (!ok) return;
        LM.clearSave();
        hasSave = false;
      }
      LM.show('create');
      setTimeout(() => $('#inp-name').focus(), 100);
    });
    $('#btn-continue').addEventListener('click', e => {
      const r = e.currentTarget.getBoundingClientRect();
      LM.wipe({ x: r.left + r.width / 2, y: r.top + r.height / 2, color: 'var(--blue)', emoji: '🗺️', label: 'Quest map' }, () => goMap());
    });
  }

  /* ---------- Character creation ---------- */
  function initCreate() {
    let gender = 'm';
    const picks = $$('.gpick');
    picks.forEach(p => p.addEventListener('click', () => {
      gender = p.dataset.g;
      picks.forEach(q => q.setAttribute('aria-checked', q === p ? 'true' : 'false'));
      LM.fx.bounce(p);
    }));
    $('#create-form').addEventListener('submit', async e => {
      e.preventDefault();
      const inp = $('#inp-name');
      const name = inp.value.replace(/\s+/g, ' ').trim().slice(0, 16);
      if (!name) { LM.fx.shake(inp); inp.focus(); LM.toast('Type your name first ✍️', 'bad'); return; }
      LM.state = LM.defaultState();
      Object.assign(LM.state, { created: true, name, gender });
      LM.save();
      hasSave = true;
      await LM.phone(LM.MESSAGES.intro);
      LM.wipe({ color: 'var(--blue)', emoji: '🗺️', label: 'Quest map' }, () => goMap());
    });
  }

  /* ---------- Map ---------- */
  function initMap() {
    $('#map').addEventListener('click', async e => {
      const node = e.target.closest('.node');
      if (!node) return;
      const i = +node.dataset.i;
      if (i > LM.state.unlocked) {
        LM.fx.shake(node);
        LM.toast(`🔒 Finish chapter ${i} first`, 'bad');
        return;
      }
      if (!LM.chapters[i]) {
        await LM.modal({
          html: `<div class="modal-ico">${LM.META[i].icon}</div><h3 class="h3">Coming soon!</h3><p><b class="ru">${LM.esc(LM.META[i].ru)}</b> (${LM.esc(LM.META[i].en)}) is still being built.</p>`
        });
        return;
      }
      const r = $('.node-ico', node).getBoundingClientRect();
      LM.wipe({ x: r.left + r.width / 2, y: r.top + r.height / 2, color: LM.META[i].color, emoji: LM.META[i].icon, label: LM.META[i].ru },
        () => playChapter(i));
    });
    $('#btn-reset').addEventListener('click', async () => {
      const ok = await LM.modal({
        html: '<h3 class="h3">Reset the whole game?</h3><p>All progress will be deleted and you will start again from the airport.</p>',
        buttons: [{ label: 'Cancel', value: false }, { label: 'Reset', value: true, cls: 'btn-red' }]
      });
      if (!ok) return;
      LM.clearSave();
      hasSave = false;
      $('#btn-continue').hidden = true;
      $('#btn-start').textContent = 'Start quest';
      LM.show('start');
    });
  }

  /* ---------- Chapter runner ---------- */
  const stage = () => $('#stage');

  function setProgress(label, frac) {
    $('#ch-prog-label').textContent = label;
    $('#ch-prog-bar').style.width = Math.round(frac * 100) + '%';
  }

  function introCard(idx) {
    const ch = LM.chapters[idx], meta = LM.META[idx];
    return new Promise(res => {
      stage().innerHTML = `
        <div class="card intro-card" style="--c:${meta.color}">
          <div class="intro-ico">${meta.icon}</div>
          <span class="sticker sticker-white">Chapter ${idx + 1} of ${LM.N}</span>
          <h2 class="h2 ru">${LM.esc(meta.ru)}</h2>
          <p class="intro-en">${LM.esc(meta.en)}</p>
          ${ch.intro.lines.map(l => `<p class="intro-line">${l}</p>`).join('')}
          ${ch.intro.ru ? `<div class="thought"><span class="thought-ava">${LM.state.gender === 'f' ? '👩' : '👨'}💭</span>
            <div class="bubble out"><span class="ru">${LM.esc(ch.intro.ru())}</span><span class="en">${LM.esc(ch.intro.en)}</span></div></div>
            <div class="en-slot"></div>` : ''}
          ${meta.reward ? `<p class="intro-reward">Reward: <span class="reward-pill">${meta.reward.emoji} ${LM.esc(meta.reward.en)}</span></p>` : ''}
          <button class="btn btn-pink btn-big btn-block" id="intro-go">Let's go →</button>
        </div>`;
      const slot = $('.en-slot', stage());
      if (slot) slot.appendChild(LM.enToggle());
      $('#intro-go').addEventListener('click', res, { once: true });
    });
  }

  function gameCard(idx, gi, game) {
    return new Promise(res => {
      setProgress(`Game ${gi + 1}/${LM.chapters[idx].games.length}`, 0);
      stage().innerHTML = `
        <div class="card game-card">
          <div class="game-ico">${game.icon}</div>
          <span class="sticker sticker-green">Mini-game ${gi + 1} of ${LM.chapters[idx].games.length}</span>
          <h2 class="h2">${game.title}</h2>
          <p>${game.desc}</p>
          <p class="hint">Hearts left: ${'❤️'.repeat(LM.run.hearts)}</p>
          <button class="btn btn-green btn-big btn-block" id="game-go">Start</button>
        </div>`;
      $('#game-go').addEventListener('click', res, { once: true });
    });
  }

  const PRAISE = ['Отлично!', 'Правильно!', 'Молодец!', 'Супер!', 'Да!'];

  function makeCtx(run, idx, gi) {
    const alive = () => LM.run === run;
    const nGames = LM.chapters[idx].games.length;
    return {
      stage: stage(),
      alive,
      progress(i, n) { setProgress(`Game ${gi + 1}/${nGames} · ${Math.min(i + 1, n)}/${n}`, i / n); },
      // real money (first playthrough only; a replay is just practice)
      first: run.first,
      spend(n) { if (run.first) { run.spent = (run.spent || 0) + n; LM.top.render(); LM.restartAnim(LM.$('#tb-rub') || LM.$('#tb-rub-n'), 'anim-shake'); } },
      async correct(el, opts = {}) {
        if (!alive()) return LM.never();
        LM.fx.flash('good');
        LM.fx.bounce(el);
        if (run.first) {
          run.earned += LM.COIN;
          LM.fx.coin(el, LM.COIN, () => { run.shownEarned = run.earned; });
        }
        LM.toast(`✓ <span class="ru">${PRAISE[Math.floor(Math.random() * PRAISE.length)]}</span>${opts.note ? `<small>${opts.note}</small>` : ''}`, 'good');
        await LM.wait(opts.note ? 1400 : 950);
        if (!alive()) return LM.never();
      },
      async wrong(info) {
        if (!alive()) return LM.never();
        LM.fx.flash('bad');
        LM.fx.shake(info.el);
        run.hearts = Math.max(0, run.hearts - 1);
        run.mistakes.push(info);
        LM.top.render();
        LM.fx.heartLost();
        await LM.wait(500);
        await LM.sheet({
          kind: 'bad',
          title: `Oops! −1 ❤️ <small>${run.hearts ? `${run.hearts} left` : 'no hearts left'}</small>`,
          html: `${info.given ? `<p class="sheet-given">You: <s>${LM.esc(info.given)}</s></p>` : ''}
            <p class="sheet-label">Correct answer</p>
            <p class="sheet-answer"><span class="ru">${LM.hl(info.answer)}</span> ${info.answerEn ? `<small>${LM.esc(info.answerEn)}</small>` : ''}</p>
            <p class="sheet-rule">💡 ${info.rule}</p>`,
          btn: run.hearts ? 'Got it' : 'OK…'
        });
        if (!alive()) return LM.never();
        if (run.hearts <= 0) {
          await LM.modal({
            cls: 'modal-fail',
            html: `<div class="modal-ico">💔</div><h3 class="h3">Out of hearts!</h3>
              <p>Don't worry: only <b>this chapter</b> restarts. Your other progress is safe.</p>`,
            buttons: [{ label: 'Try again ↻', value: true, cls: 'btn-pink' }]
          });
          if (alive()) playChapter(idx, { skipIntro: true });
          return LM.never();
        }
      }
    };
  }

  async function playChapter(idx, { skipIntro = false } = {}) {
    const ch = LM.chapters[idx], meta = LM.META[idx];
    const run = { idx, hearts: 3, mistakes: [], earned: 0, shownEarned: 0, first: !LM.state.done[idx] };
    LM.run = run;
    const alive = () => LM.run === run;
    LM.show('chapter');
    $('#ch-num').textContent = `Chapter ${idx + 1}`;
    $('#ch-name').textContent = meta.ru;
    document.documentElement.style.setProperty('--ch', meta.color);
    setProgress('', 0);
    $('#ch-prog').hidden = true;

    if (!skipIntro) {
      await introCard(idx);
      if (!alive()) return;
    }
    $('#ch-prog').hidden = false;
    for (let gi = 0; gi < ch.games.length; gi++) {
      await gameCard(idx, gi, ch.games[gi]);
      if (!alive()) return;
      stage().innerHTML = '';
      window.scrollTo(0, 0);
      await ch.games[gi].run(makeCtx(run, idx, gi));
      if (!alive()) return;
    }
    await completeChapter(run);
  }

  async function completeChapter(run) {
    const idx = run.idx, meta = LM.META[idx], s = LM.state;
    const m = run.mistakes.length;
    const stars = Math.max(1, 3 - m);
    const mins = meta.minutes + LM.MIN_PER_MISTAKE * m;
    const first = !s.done[idx];
    const bonus = first ? (meta.bonus || 0) : 0;
    const rewardId = meta.reward && meta.reward.id;

    if (first) {
      s.done[idx] = true;
      s.unlocked = Math.max(s.unlocked, Math.min(idx + 1, LM.N - 1));
      s.rubles += run.earned + bonus - (run.spent || 0);
      s.minutes[idx] = mins;
      if (rewardId && !s.inventory.includes(rewardId)) s.inventory.push(rewardId);
    } else {
      s.minutes[idx] = Math.min(s.minutes[idx] || mins, mins);
    }
    s.stars[idx] = Math.max(s.stars[idx], stars);
    LM.save();
    LM.run = null;
    LM.top.pendingItem = first ? rewardId : null;
    LM.top.render();
    $('#ch-prog').hidden = true;

    const mistakesHtml = m
      ? `<ul class="mistakes">${run.mistakes.map(x => `<li>
          <small>${LM.esc(x.q)}</small>
          ${x.given ? `<span class="mk-you">You: <s>${LM.esc(x.given)}</s></span>` : ''}
          <span class="mk-right">✓ <span class="ru">${LM.hl(x.answer)}</span> ${x.answerEn ? `<i>${LM.esc(x.answerEn)}</i>` : ''}</span>
          <span class="mk-rule">💡 ${x.rule}</span></li>`).join('')}</ul>`
      : '<p class="perfect">No mistakes: a perfect run! 🎯</p>';

    stage().innerHTML = `
      <div class="card complete-card">
        <div class="confetti-mini" aria-hidden="true">${'<i></i>'.repeat(14)}</div>
        <h2 class="h2 ru">Глава пройдена!</h2>
        <p class="intro-en">Chapter ${idx + 1} complete</p>
        <div class="big-stars" aria-label="${stars} of 3 stars">${[0, 1, 2].map(k => `<span class="${k < stars ? 'on' : ''}" style="--d:${k * 0.22}s">★</span>`).join('')}</div>
        <div class="stat-row">
          <span class="chip">🕐 Now ${LM.fmtTime(LM.clockMinutes())}</span>
          ${first ? `<span class="chip">💰 +${run.earned + bonus} ₽</span>${run.spent ? `<span class="chip">🛍️ −${run.spent} ₽</span>` : ''}` : '<span class="chip">🔁 Replay</span>'}
          <span class="chip">${m ? '❌' : '✅'} ${m} mistake${m === 1 ? '' : 's'}</span>
        </div>
        ${meta.reward ? `<div class="reward-card${first ? '' : ' collected'}">
          <span class="reward-emoji" id="reward-emoji">${meta.reward.emoji}</span>
          <div><small>${first ? 'You got' : 'Already in your bag'}</small><b>${LM.esc(meta.reward.en)}</b><i class="ru">${LM.esc(meta.reward.ru)}</i></div>
        </div>` : ''}
        <h3 class="h3 left">Your mistakes</h3>
        ${mistakesHtml}
        <div class="complete-btns">
          <button class="btn btn-white" id="btn-replay">↻ Play again</button>
          <button class="btn btn-pink btn-big" id="btn-next">${idx === LM.N - 1 ? 'Party time! 🎉' : first && meta.reward ? 'Collect &amp; continue →' : 'Back to map →'}</button>
        </div>
      </div>`;

    $('#btn-replay').addEventListener('click', () => { LM.top.pendingItem = null; playChapter(idx, { skipIntro: true }); });
    $('#btn-next').addEventListener('click', async e => {
      e.currentTarget.disabled = true;
      $('#btn-replay').disabled = true;
      if (first && rewardId) await flyReward(rewardId);
      LM.top.pendingItem = null;
      LM.top.render();
      if (idx === LM.N - 1) { LM.wipe({ color: 'var(--pink)', emoji: '🎉', label: 'Party time!' }, () => LM.ending.show()); return; }
      if (first && LM.MESSAGES[idx]) {
        await LM.wait(250);
        await LM.phone(LM.MESSAGES[idx]);
      }
      LM.wipe({ color: 'var(--blue)', emoji: '🗺️', label: 'Quest map' },
        () => goMap({ justUnlocked: first ? idx + 1 : null }));
    });
  }

  async function flyReward(id) {
    const src = $('#reward-emoji');
    const slot = $('#slot-' + id);
    if (!src || !slot) return;
    src.scrollIntoView({ block: 'center', behavior: LM.reduced() ? 'auto' : 'smooth' });
    await LM.wait(LM.reduced() ? 0 : 400);
    const a = src.getBoundingClientRect(), b = slot.getBoundingClientRect();
    const fly = LM.el(`<div class="item-fly">${src.textContent}</div>`);
    document.body.appendChild(fly);
    fly.style.left = a.left + a.width / 2 + 'px';
    fly.style.top = a.top + a.height / 2 + 'px';
    src.style.visibility = 'hidden';
    const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const dur = LM.reduced() ? 200 : 950;
    const anim = fly.animate([
      { transform: 'translate(-50%,-50%) scale(1) rotate(0)' },
      { transform: `translate(calc(-50% + ${dx * 0.4}px), calc(-50% + ${dy * 0.4 - 80}px)) scale(1.5) rotate(-15deg)`, offset: 0.4 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.55) rotate(0)` }
    ], { duration: dur, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'forwards' });
    // timer fallback: never let the story flow hang on an animation event
    await Promise.race([anim.finished.catch(() => {}), LM.wait(dur + 120)]);
    fly.remove();
    LM.top.pendingItem = null;
    LM.top.render();
    LM.restartAnim($('#slot-' + id), 'anim-pop');
    await LM.wait(500);
  }

  $('#ch-back').addEventListener('click', async () => {
    if (LM.run) {
      const ok = await LM.modal({
        html: '<h3 class="h3">Leave this chapter?</h3><p>Your progress in this chapter will be lost.</p>',
        buttons: [{ label: 'Stay', value: false, cls: 'btn-green' }, { label: 'Leave', value: true }]
      });
      if (!ok) return;
    }
    LM.top.pendingItem = null;
    LM.wipe({ color: 'var(--blue)', emoji: '🗺️', label: 'Quest map' }, () => goMap());
  });

  /* ---------- Boot ---------- */
  LM.loadPrefs();
  hasSave = LM.load();
  // Review helper: ?unlock=all opens every location on the map
  if (hasSave && /[?&]unlock=all\b/.test(location.search)) { LM.state.unlocked = LM.N - 1; LM.save(); }
  initStart();
  initCreate();
  initMap();
  $('#btn-cert').addEventListener('click', () => LM.wipe({ color: 'var(--pink)', emoji: '🎓', label: 'Your certificate' }, () => LM.ending.show()));
  LM.show('start');
})();
