/* Lost in Moscow — ending: celebration, Маша's thanks, stats, certificate (PNG via canvas) */
(function () {
  'use strict';
  const LM = window.LM;
  const esc = LM.esc;
  const CONF = ['#FE98C0', '#80EB3D', '#3DD0EB', '#EB583D', '#ffd84a'];

  const flagSvg = (w = 42) => `<svg class="flag" width="${w}" height="${w * 2 / 3}" viewBox="0 0 9 6" aria-label="Russian flag">
    <rect width="9" height="2" fill="#fff"/><rect y="2" width="9" height="2" fill="#0039a6"/><rect y="4" width="9" height="2" fill="#d52b1e"/>
    <rect width="9" height="6" fill="none" stroke="#000" stroke-width=".35"/></svg>`;

  function stats() {
    const s = LM.state;
    const stars = s.stars.reduce((a, b) => a + b, 0);
    const arrive = LM.clockMinutes();
    const late = arrive - LM.PARTY_MIN;
    return { stars, max: LM.N * 3, arrive, late, rubles: s.rubles, name: s.name || 'Friend' };
  }

  function confetti(host) {
    if (LM.reduced()) return;
    const box = LM.el('<div class="confetti-big" aria-hidden="true"></div>');
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + '%';
      p.style.background = CONF[i % CONF.length];
      p.style.setProperty('--d', (Math.random() * 2.5).toFixed(2) + 's');
      p.style.setProperty('--t', (2.6 + Math.random() * 2.2).toFixed(2) + 's');
      p.style.setProperty('--r', (Math.random() * 900 - 450).toFixed(0) + 'deg');
      p.style.setProperty('--x', (Math.random() * 120 - 60).toFixed(0) + 'px');
      if (i % 3 === 0) p.className = 'round';
      box.appendChild(p);
    }
    host.appendChild(box);
    setTimeout(() => box.remove(), 8000);
  }

  /* ---------- Certificate on canvas ---------- */
  async function drawCert() {
    const st = stats();
    const W = 1600, H = 1100;
    const fam = "'Bricolage Grotesque', 'Onest', system-ui, sans-serif";
    try {
      await Promise.all([`800 64px 'Bricolage Grotesque'`, `800 64px 'Onest'`, `600 32px 'Bricolage Grotesque'`, `600 32px 'Onest'`]
        .map(f => document.fonts.load(f, 'AaЯя')));
    } catch (e) { /* fall back to system fonts */ }
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d');
    const rr = (X, Y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); };
    // background with confetti
    x.fillStyle = '#FE98C0'; x.fillRect(0, 0, W, H);
    let seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 90; i++) {
      x.save();
      x.translate(rnd() * W, rnd() * H); x.rotate(rnd() * Math.PI);
      x.fillStyle = CONF[i % CONF.length]; x.strokeStyle = '#000'; x.lineWidth = 3;
      x.fillRect(-9, -14, 18, 28); x.strokeRect(-9, -14, 18, 28);
      x.restore();
    }
    // card with hard shadow
    x.fillStyle = '#000'; rr(104, 104, W - 192, H - 192, 40); x.fill();
    x.fillStyle = '#fffdf7'; rr(80, 80, W - 192, H - 192, 40); x.fill();
    x.lineWidth = 8; x.strokeStyle = '#000'; x.stroke();
    const cx = 80 + (W - 192) / 2;
    x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#000';
    // badge
    x.fillStyle = '#80EB3D'; rr(cx - 230, 140, 460, 64, 32); x.fill(); x.lineWidth = 5; x.stroke();
    x.fillStyle = '#000'; x.font = `800 34px ${fam}`;
    x.fillText('CERTIFICATE', cx, 185);
    // name (shrink to fit)
    let size = 130;
    x.font = `800 ${size}px ${fam}`;
    while (x.measureText(st.name).width > W - 420 && size > 50) { size -= 6; x.font = `800 ${size}px ${fam}`; }
    x.fillText(st.name, cx, 360);
    x.fillStyle = '#FE98C0'; x.fillRect(cx - Math.min(x.measureText(st.name).width, W - 420) / 2, 380, Math.min(x.measureText(st.name).width, W - 420), 14);
    x.fillStyle = '#000'; x.font = `800 76px ${fam}`;
    // "survived Moscow" + flag
    const line = 'survived Moscow';
    const lw = x.measureText(line).width, fw = 120, gap = 28;
    const startX = cx - (lw + gap + fw) / 2;
    x.textAlign = 'left'; x.fillText(line, startX, 500);
    const fx = startX + lw + gap, fy = 438;
    [['#fff', 0], ['#0039a6', 1], ['#d52b1e', 2]].forEach(([col, k]) => { x.fillStyle = col; x.fillRect(fx, fy + k * 26.67, fw, 26.67); });
    x.lineWidth = 5; x.strokeStyle = '#000'; x.strokeRect(fx, fy, fw, 80);
    x.textAlign = 'center'; x.fillStyle = '#000';
    // level pill
    x.fillStyle = '#3DD0EB'; rr(cx - 190, 545, 380, 90, 45); x.fill(); x.lineWidth = 6; x.stroke();
    x.fillStyle = '#000'; x.font = `800 54px ${fam}`; x.fillText('Russian A1', cx, 608);
    // stats
    x.font = `600 36px ${fam}`;
    x.fillText(`★ ${st.stars} / ${st.max} stars   ·   arrived at ${LM.fmtTime(st.arrive)}   ·   8 chapters`, cx, 720);
    x.font = `800 48px ${fam}`;
    x.fillText('Я говорю по-русски!', cx, 800);
    // footer
    x.font = `600 28px ${fam}`; x.fillStyle = '#333';
    const d = new Date();
    x.fillText(`Lost in Moscow · Russian Gym · ${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`, cx, 890);
    return c;
  }

  async function download(btn) {
    btn.disabled = true;
    const old = btn.innerHTML;
    btn.textContent = 'Drawing…';
    try {
      const c = await drawCert();
      const blob = await new Promise(res => c.toBlob(res, 'image/png'));
      const a = document.createElement('a');
      a.download = 'lost-in-moscow-certificate.png';
      a.href = blob ? URL.createObjectURL(blob) : c.toDataURL('image/png');
      document.body.appendChild(a); a.click(); a.remove();
      if (blob) setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      LM.toast && LM.toast('🎓 Certificate saved!');
    } catch (e) {
      LM.toast && LM.toast('Sorry, the download did not work.');
    }
    btn.innerHTML = old;
    btn.disabled = false;
  }

  function show() {
    const st = stats();
    const host = LM.$('#end');
    const g = LM.g;
    const onTime = st.late <= 0;
    const items = LM.META.filter(m => m.reward && LM.state.inventory.includes(m.reward.id)).map(m => m.reward.emoji).join(' ');
    host.innerHTML = `
      <div class="end-hero">
        <h1 class="end-title ru">Ура! 🎉</h1>
        <p class="end-sub">You made it to Маша's party!</p>
      </div>
      <div class="card end-chat">
        <div class="chat-head"><span class="msg-ava">👩</span><b class="ru">Маша</b><span class="end-heart">❤️</span></div>
        <div class="end-msgs">
          <div class="bubble" style="--d:.3s"><span class="ru">Спасибо, что ты ${g('пришёл', 'пришла')}! 🥰</span><span class="en">Thank you for coming!</span></div>
          <div class="bubble" style="--d:1.1s"><span class="ru">Спасибо за подарок и торт! 🎁🍰</span><span class="en">Thank you for the present and the cake!</span></div>
          <div class="bubble" style="--d:1.9s"><span class="ru">Это лучший день рождения! 🎂</span><span class="en">This is the best birthday!</span></div>
        </div>
        <div class="end-en"></div>
      </div>
      <div class="end-stats">
        <div class="card end-stat"><span>⭐</span><b>${st.stars} / ${st.max}</b><small>stars</small></div>
        <div class="card end-stat ${onTime ? 'ok' : 'late'}"><span>🕐</span><b>${LM.fmtTime(st.arrive)}</b><small>${onTime ? `on time! (${-st.late} min early)` : `${st.late} min late`}</small></div>
        <div class="card end-stat"><span>💰</span><b>${st.rubles} ₽</b><small>left</small></div>
      </div>
      <p class="end-note">${onTime
        ? `<span class="ru">Ты ${g('пришёл', 'пришла')} вовремя!</span> You arrived before 19:00. Маша is impressed.`
        : '<span class="ru">Лучше поздно, чем никогда!</span> Better late than never: Маша is just happy you came.'}</p>
      ${items ? `<p class="end-bag">Your bag: <span>${items}</span></p>` : ''}
      <div class="cert" id="cert">
        <span class="cert-badge">🎓 Certificate</span>
        <b class="cert-name">${esc(st.name)}</b>
        <span class="cert-line">survived Moscow ${flagSvg(46)}</span>
        <span class="cert-level">Russian A1</span>
        <small class="cert-meta">★ ${st.stars} / ${st.max} · arrived at ${LM.fmtTime(st.arrive)}</small>
        <span class="cert-ru ru">Я говорю по-русски!</span>
      </div>
      <div class="end-btns">
        <button class="btn btn-pink btn-big" id="end-dl">⬇️ Download certificate</button>
        <button class="btn btn-white" id="end-map">🗺️ Back to map</button>
      </div>
      <p class="end-thanks">Спасибо за игру! <span>Thanks for playing. Replay any chapter from the map to get 3 stars.</span></p>`;
    LM.$('.end-en', host).appendChild(LM.enToggle());
    LM.$('#end-dl', host).addEventListener('click', e => download(e.currentTarget));
    LM.$('#end-map', host).addEventListener('click', () => LM.wipe({ color: 'var(--blue)', emoji: '🗺️', label: 'Quest map' }, () => LM.goMap()));
    LM.show('end');
    window.scrollTo(0, 0);
    confetti(LM.$('#scr-end'));
  }

  LM.ending = { show, drawCert };
})();
