/* Lost in Moscow — Маша's text messages on a cartoon phone */
(function () {
  'use strict';
  const LM = window.LM;

  /* Story messages. `intro` plays after character creation; a number = after that chapter (0-based). */
  LM.MESSAGES = {
    intro: {
      caption: 'Before your phone died, one last message came in…',
      battery: 2,
      die: true,
      dieText: 'Your phone is dead. 🪫',
      msgs: [
        { ru: 'Привет! Сегодня мой день рождения! 🎂', en: 'Hi! Today is my birthday!' },
        { ru: 'Вечеринка в 19:00. Жду тебя!', en: "The party is at 19:00. I'm waiting for you!" }
      ]
    },
    0: {
      caption: 'Airport Wi-Fi! Your phone turns on for a moment…',
      battery: 1,
      die: true,
      dieText: 'Dead again. You need a charger! 🪫',
      msgs: [
        { ru: 'Ты уже в Москве? Отлично!', en: 'Are you in Moscow already? Great!' },
        { ru: 'Моя бабушка Галя ждёт тебя дома.', en: 'My grandma Galya is waiting for you at home.' },
        { ru: 'Её адрес: улица Мира, дом 5.', en: 'Her address: 5 Mira Street.' }
      ]
    },
    1: {
      caption: "Бабушка Галя left her phone on the table. It buzzes: a message from Маша!",
      battery: 87,
      msgs: [
        { ru: 'Привет! Это Маша. 😊', en: "Hi! It's Masha." },
        { ru: 'Бабушка Галя — супер, да?', en: 'Grandma Galya is great, right?' },
        { ru: 'Моя зарядка — в комнате. 📱', en: 'My charger is in the room.' }
      ]
    }
  };

  /**
   * LM.phone({ msgs:[{ru,en}], caption, battery, die, dieText }) → Promise
   */
  LM.phone = function ({ msgs, caption, battery = 100, die = false, dieText = '' }) {
    return new Promise(resolve => {
      const time = LM.fmtTime(LM.clockMinutes());
      const ov = LM.el(`<div class="overlay overlay-phone">
        <div class="phone-wrap">
          ${caption ? `<p class="phone-caption">${caption}</p>` : ''}
          <div class="phone">
            <div class="ph-notch"></div>
            <div class="ph-screen">
              <div class="ph-status"><b>${time}</b><span class="ph-bat ${battery < 20 ? 'low' : ''}"><i style="width:${Math.max(4, battery)}%"></i></span><small>${battery}%</small></div>
              <div class="ph-head"><span class="ph-ava ru">М</span><div><b class="ru">Маша</b><small>online</small></div><span class="ph-cake">🎂</span></div>
              <div class="ph-chat" aria-live="polite"></div>
              <div class="ph-dead" hidden><span class="ph-dead-bat"><i></i></span><b>0%</b></div>
            </div>
          </div>
          <div class="phone-ctrl"></div>
          <button class="btn btn-pink btn-big phone-ok" disabled>OK 👍</button>
        </div>
      </div>`);
      LM.$('.phone-ctrl', ov).appendChild(LM.enToggle());
      LM.$('#layer').appendChild(ov);
      const chat = LM.$('.ph-chat', ov);
      const ok = LM.$('.phone-ok', ov);

      (async () => {
        await LM.wait(350);
        for (const m of msgs) {
          const typing = LM.el('<div class="bubble typing"><i></i><i></i><i></i></div>');
          chat.appendChild(typing);
          await LM.wait(LM.reduced() ? 100 : 750);
          typing.remove();
          const ru = typeof m.ru === 'function' ? m.ru() : m.ru;
          const en = typeof m.en === 'function' ? m.en() : m.en;
          chat.appendChild(LM.el(`<div class="bubble in"><span class="ru">${LM.esc(ru)}</span><span class="en">${LM.esc(en)}</span></div>`));
          chat.scrollTop = chat.scrollHeight;
          await LM.wait(250);
        }
        ok.disabled = false;
        ok.focus();
      })();

      ok.addEventListener('click', async () => {
        ok.disabled = true;
        if (die) {
          const screen = LM.$('.ph-screen', ov);
          screen.classList.add('dying');
          await LM.wait(LM.reduced() ? 50 : 700);
          LM.$('.ph-dead', ov).hidden = false;
          LM.$('.ph-dead b', ov).textContent = '0%';
          ok.textContent = dieText || 'Phone is dead';
          await LM.wait(1500);
        }
        ov.classList.add('closing');
        setTimeout(() => ov.remove(), 200);
        resolve();
      });
    });
  };
})();
