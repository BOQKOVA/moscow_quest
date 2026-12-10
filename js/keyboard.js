/* Lost in Moscow — typing box with a toggleable on-screen keyboard (ЙЦУКЕН / QWERTY) */
(function () {
  'use strict';
  const LM = window.LM;

  const LAYOUTS = {
    ru: [
      ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х', 'ъ'],
      ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э'],
      ['я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю', '⌫'],
      ['⇄', 'ё', '-', ' ', '⏎']
    ],
    en: [
      ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
      ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
      ['z', 'x', 'c', 'v', 'b', 'n', 'm', '⌫'],
      ['⇄', '-', ' ', '⏎']
    ]
  };
  const LABEL = { ' ': 'space', '⌫': '⌫', '⏎': 'OK', '⇄': '' };

  /**
   * LM.typeBox({ lang: 'ru'|'en', placeholder, onSubmit(value) })
   * returns { el, input, focus(), clear(), disable(bool) }
   */
  LM.typeBox = function ({ lang = 'ru', placeholder = 'Type here…', onSubmit, checkLabel = 'Check' }) {
    let layout = lang;
    const el = LM.el(`<div class="typebox">
      <div class="tbx-row">
        <input class="input tbx-input" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"
          placeholder="${LM.esc(placeholder)}" lang="${lang}" aria-label="Your answer">
        <button type="button" class="btn btn-white kb-toggle" aria-pressed="false" title="On-screen keyboard" aria-label="On-screen keyboard"><span class="kb-ico" aria-hidden="true">⌨</span><span class="kb-toggle-txt">${lang === 'ru' ? 'АБВ' : 'ABC'}</span></button>
        <button type="button" class="btn btn-green tbx-check">${checkLabel}</button>
      </div>
      <div class="kb" hidden></div>
    </div>`);
    const input = LM.$('.tbx-input', el);
    const kb = LM.$('.kb', el);
    const tog = LM.$('.kb-toggle', el);
    let disabled = false;

    function submit() {
      if (disabled) return;
      const v = input.value;
      if (!LM.norm(v)) { LM.fx.shake(input); input.focus(); return; }
      onSubmit && onSubmit(v);
    }

    function insert(ch) {
      if (disabled) return;
      const s = input.selectionStart ?? input.value.length;
      const e = input.selectionEnd ?? input.value.length;
      if (ch === '⌫') {
        if (s === e && s > 0) { input.value = input.value.slice(0, s - 1) + input.value.slice(e); input.setSelectionRange(s - 1, s - 1); }
        else { input.value = input.value.slice(0, s) + input.value.slice(e); input.setSelectionRange(s, s); }
      } else {
        input.value = input.value.slice(0, s) + ch + input.value.slice(e);
        input.setSelectionRange(s + ch.length, s + ch.length);
      }
      input.dispatchEvent(new Event('input'));
    }

    function build() {
      kb.innerHTML = LAYOUTS[layout].map(row => `<div class="kb-row">${row.map(k => {
        const cls = k === ' ' ? 'k-space' : k === '⏎' ? 'k-enter' : k === '⌫' ? 'k-back' : k === '⇄' ? 'k-lang' : '';
        const label = k === '⇄' ? (layout === 'ru' ? 'ENG' : 'РУС') : (LABEL[k] || k);
        return `<button type="button" class="key ${cls}" data-k="${LM.esc(k)}" aria-label="${k === ' ' ? 'space' : k === '⌫' ? 'backspace' : k === '⏎' ? 'submit' : k === '⇄' ? 'switch layout' : k}">${label}</button>`;
      }).join('')}</div>`).join('');
    }

    function setKb(on) {
      kb.hidden = !on;
      tog.setAttribute('aria-pressed', on ? 'true' : 'false');
      tog.classList.toggle('on', on);
      // with the on-screen keyboard open, keep the phone's own keyboard closed
      if (on) input.setAttribute('inputmode', 'none'); else input.removeAttribute('inputmode');
    }

    // keep focus in the input while tapping keys
    kb.addEventListener('mousedown', e => e.preventDefault());
    kb.addEventListener('click', e => {
      const b = e.target.closest('.key');
      if (!b) return;
      const k = b.dataset.k;
      LM.restartAnim(b, 'anim-press');
      if (k === '⏎') return submit();
      if (k === '⇄') { layout = layout === 'ru' ? 'en' : 'ru'; build(); return; }
      insert(k);
    });
    tog.addEventListener('click', () => {
      LM.prefs.kb = kb.hidden;
      LM.savePrefs();
      setKb(LM.prefs.kb);
      input.blur();
      setTimeout(() => input.focus(), 30);
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
    LM.$('.tbx-check', el).addEventListener('click', submit);

    build();
    setKb(!!LM.prefs.kb);

    return {
      el, input,
      focus() {
        // don't pop the phone keyboard automatically on touch devices
        if (!window.matchMedia('(pointer: coarse)').matches || LM.prefs.kb) input.focus({ preventScroll: true });
      },
      clear() { input.value = ''; },
      disable(d) {
        disabled = d;
        input.disabled = d;
        LM.$$('button', el).forEach(b => { if (!b.classList.contains('kb-toggle')) b.disabled = d; });
      }
    };
  };
})();
