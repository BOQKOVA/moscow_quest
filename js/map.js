/* Lost in Moscow — the quest map */
(function () {
  'use strict';
  const LM = window.LM;
  const W = 600, H = 1200;
  // node positions in map units (viewBox 600 × 1200)
  const NODES = [
    { x: 440, y: 95 }, { x: 160, y: 235 }, { x: 435, y: 375 }, { x: 165, y: 505 },
    { x: 440, y: 690 }, { x: 160, y: 840 }, { x: 435, y: 980 }, { x: 250, y: 1110 }
  ];

  function curveSeg(p0, p1, p2, p3) {
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    return `M${p1.x} ${p1.y} C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${p2.x} ${p2.y}`;
  }

  const tree = (x, y, s = 1) => `<use href="#s-tree" x="${x}" y="${y}" width="${40 * s}" height="${60 * s}"/>`;
  const house = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="22" width="56" height="50" fill="${c}" stroke="#000" stroke-width="4"/><path d="M-4 24 L28 0 L60 24z" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round"/><rect x="9" y="34" width="12" height="12" fill="#fff" stroke="#000" stroke-width="3"/><rect x="35" y="34" width="12" height="12" fill="#fff" stroke="#000" stroke-width="3"/><rect x="22" y="52" width="12" height="20" fill="#000"/></g>`;
  const block = (x, y, w, h, c) => {
    let win = '';
    for (let yy = y + 12; yy < y + h - 14; yy += 20) for (let xx = x + 10; xx < x + w - 14; xx += 18) win += `<rect x="${xx}" y="${yy}" width="9" height="10" fill="#fff" stroke="#000" stroke-width="2.5"/>`;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#000" stroke-width="4"/>${win}`;
  };
  const cloud = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M10 40 a16 16 0 0 1 8 -30 a20 20 0 0 1 36 -4 a16 16 0 0 1 22 18 a12 12 0 0 1 -4 16z" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round"/></g>`;
  const tower = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="0" y="40" width="34" height="56" fill="#EB583D" stroke="#000" stroke-width="4"/><rect x="7" y="22" width="20" height="20" fill="#EB583D" stroke="#000" stroke-width="4"/><path d="M5 24 L17 -12 L29 24z" fill="#80EB3D" stroke="#000" stroke-width="4" stroke-linejoin="round"/><path d="M17 -24 l2.6 6 6.4 0 -5 4 1.8 6.4 -5.8 -3.6 -5.8 3.6 1.8 -6.4 -5 -4 6.4 0z" fill="#FE98C0" stroke="#000" stroke-width="2"/><rect x="11" y="62" width="12" height="16" rx="6" fill="#000"/></g>`;
  const dome = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="4" y="34" width="28" height="40" fill="#fff" stroke="#000" stroke-width="4"/><path d="M18 36 c-20 -8 -16 -26 0 -36 c16 10 20 28 0 36z" fill="${c}" stroke="#000" stroke-width="4"/><path d="M18 0 v-12 M13 -7 h10" stroke="#000" stroke-width="3.5"/></g>`;
  const stall = (x, y, c) => `<g transform="translate(${x} ${y})"><rect x="4" y="24" width="64" height="34" fill="#fff" stroke="#000" stroke-width="4"/><path d="M0 26 L8 0 H64 L72 26z" fill="${c}" stroke="#000" stroke-width="4" stroke-linejoin="round"/><path d="M18 0 L14 26 M36 0 V26 M54 0 L58 26" stroke="#000" stroke-width="3"/><circle cx="20" cy="40" r="6" fill="#EB583D" stroke="#000" stroke-width="2.5"/><circle cx="34" cy="42" r="6" fill="#80EB3D" stroke="#000" stroke-width="2.5"/><circle cx="48" cy="40" r="6" fill="#FE98C0" stroke="#000" stroke-width="2.5"/></g>`;
  const balloon = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M14 36 q-6 20 4 40" fill="none" stroke="#000" stroke-width="2.5"/><ellipse cx="14" cy="18" rx="14" ry="18" fill="${c}" stroke="#000" stroke-width="4"/></g>`;

  function svg() {
    const segs = [];
    for (let i = 0; i < NODES.length - 1; i++) {
      segs.push(curveSeg(NODES[i - 1] || NODES[i], NODES[i], NODES[i + 1], NODES[i + 2] || NODES[i + 1]));
    }
    let streets = '';
    for (let y = 60; y < H; y += 130) streets += `<path d="M0 ${y} H${W}"/>`;
    for (let x = 75; x < W; x += 150) streets += `<path d="M${x} 0 V${H}"/>`;
    let snow = '';
    for (let i = 0; i < 46; i++) {
      const x = (i * 137.5) % W, y = (i * 263.3) % H;
      snow += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${i % 3 ? 2.5 : 3.5}"/>`;
    }
    return `<svg class="map-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      <defs>
        <symbol id="s-tree" viewBox="0 0 40 60"><rect x="17" y="36" width="6" height="22" fill="#000"/><circle cx="20" cy="24" r="17" fill="#80EB3D" stroke="#000" stroke-width="3.5"/><path d="M12 18 a9 9 0 0 1 8 -6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></symbol>
      </defs>
      <rect width="${W}" height="${H}" fill="#fff"/>
      <g stroke="#000" stroke-opacity=".06" stroke-width="18" fill="none">${streets}</g>
      <!-- river -->
      <path d="M-20 590 C120 630 220 560 330 585 S520 600 620 545" fill="none" stroke="#000" stroke-width="66" stroke-linecap="round"/>
      <path d="M-20 590 C120 630 220 560 330 585 S520 600 620 545" fill="none" stroke="#3DD0EB" stroke-width="58" stroke-linecap="round"/>
      <path d="M250 586 q20 -8 40 0 M470 586 q20 -8 40 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
      <text x="22" y="608" class="map-text">Москва-река</text>
      <!-- top: clouds & plane -->
      ${cloud(30, 24, .9)}${cloud(250, 18, .6)}
      <g transform="translate(70 118) rotate(-14) scale(.85)"><path d="M0 22 l58 -8 l18 -16 l10 0 l-8 18 l26 -2 l8 -10 l7 0 l-4 14 l4 14 l-7 0 l-8 -10 l-26 -2 l8 18 l-10 0 l-18 -16 l-58 -8z" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round"/></g>
      <rect x="300" y="160" width="290" height="26" rx="13" fill="#000"/><path d="M318 173 H572" stroke="#fff" stroke-width="4" stroke-dasharray="16 12"/>
      <!-- right of node 2 -->
      ${house(470, 190, '#FE98C0')}${house(530, 230, '#3DD0EB', .8)}
      <!-- park left of node 3 -->
      <path d="M20 330 q120 -40 230 0 q30 70 -20 110 q-100 30 -210 0z" fill="#80EB3D" fill-opacity=".35" stroke="#000" stroke-width="3" stroke-dasharray="8 8"/>
      ${tree(40, 340)}${tree(90, 360, .8)}${tree(150, 335)}${tree(200, 362, .8)}
      <!-- market stalls right of node 4 -->
      ${stall(380, 470, '#EB583D')}${stall(470, 495, '#80EB3D')}
      <!-- Kremlin below the river -->
      ${tower(66, 663, .7)}${tower(196, 663, .7)}${dome(124, 678, '#3DD0EB', .7)}
      <path d="M10 730 H260" stroke="#000" stroke-width="36"/><path d="M10 730 H260" stroke="#EB583D" stroke-width="28"/>
      <path d="M14 712 v-8 h10 v8 M34 712 v-8 h10 v8 M100 712 v-8 h10 v8 M160 712 v-8 h10 v8 M230 712 v-8 h10 v8" fill="#EB583D" stroke="#000" stroke-width="3"/>
      <!-- trees right of node 6 -->
      ${tree(470, 780)}${tree(520, 800, .8)}${tree(555, 770, .9)}
      ${block(480, 860, 50, 70, '#FE98C0')}
      <!-- houses left of node 7 -->
      ${block(30, 920, 60, 100, '#3DD0EB')}${block(100, 950, 54, 70, '#80EB3D')}${block(170, 975, 46, 45, '#FE98C0')}
      <!-- party -->
      ${balloon(420, 1060, '#FE98C0')}${balloon(452, 1070, '#3DD0EB')}${balloon(484, 1056, '#80EB3D')}${balloon(516, 1074, '#EB583D')}
      ${tree(40, 1100, .9)}${tree(80, 1120, .7)}
      <g fill="#3DD0EB" stroke="#000" stroke-width="1.5" opacity=".55">${snow}</g>
      <!-- path -->
      <g fill="none" stroke-linecap="round">
        ${segs.map(d => `<path d="${d}" stroke="#fff" stroke-width="22"/>`).join('')}
        ${segs.map((d, i) => `<path class="map-seg" data-seg="${i}" d="${d}" stroke-width="8" stroke-dasharray="0.1 16"/>`).join('')}
      </g>
    </svg>`;
  }

  LM.map = {
    built: false,
    build() {
      const m = LM.$('#map');
      m.innerHTML = svg() + NODES.map((p, i) => {
        const meta = LM.META[i];
        return `<button class="node" data-i="${i}" style="left:${(p.x / W * 100).toFixed(2)}%;top:${(p.y / H * 100).toFixed(2)}%;--c:${meta.color}">
          <span class="node-stars" aria-hidden="true"></span>
          <span class="node-ico"><span>${meta.icon}</span><span class="node-lock">🔒</span></span>
          <span class="node-label"><b class="ru">${LM.esc(meta.ru)}</b><small>${i + 1} · ${LM.esc(meta.en)}</small></span>
        </button>`;
      }).join('') + `<div class="you" id="you"><span id="you-ava"></span><small>you</small></div>`;
      this.built = true;
    },
    render(opts = {}) {
      if (!this.built) this.build();
      const s = LM.state;
      LM.$$('#map .node').forEach(n => {
        const i = +n.dataset.i;
        const locked = i > s.unlocked;
        const current = i === s.unlocked && !s.done[i];
        n.classList.toggle('locked', locked);
        n.classList.toggle('current', current);
        n.classList.toggle('done', s.done[i]);
        n.setAttribute('aria-label', `${LM.META[i].en}${locked ? ' (locked)' : s.done[i] ? `, ${s.stars[i]} of 3 stars` : ''}`);
        LM.$('.node-stars', n).innerHTML = s.done[i]
          ? [0, 1, 2].map(k => `<i class="${k < s.stars[i] ? 'on' : ''}">★</i>`).join('') : '';
        if (opts.justUnlocked === i) LM.restartAnim(n, 'anim-unlock');
      });
      LM.$$('#map .map-seg').forEach(p => p.classList.toggle('done', s.done[+p.dataset.seg]));
      // "you are here" marker
      const cur = Math.min(s.unlocked, LM.N - 1);
      const you = LM.$('#you');
      you.style.left = (NODES[cur].x / W * 100) + '%';
      you.style.top = (NODES[cur].y / H * 100) + '%';
      you.classList.toggle('left', NODES[cur].x > W / 2);
      LM.$('#you-ava').textContent = s.gender === 'f' ? '👩' : '👨';
    },
    scrollToCurrent(smooth) {
      const n = LM.$(`#map .node[data-i="${Math.min(LM.state.unlocked, LM.N - 1)}"]`);
      if (!n) return;
      const r = n.getBoundingClientRect();
      const y = window.scrollY + r.top - window.innerHeight / 2;
      window.scrollTo({ top: Math.max(0, y), behavior: smooth ? 'smooth' : 'auto' });
    }
  };
})();
