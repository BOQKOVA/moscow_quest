/* Lost in Moscow — Маша's text messages on a cartoon phone (you can reply!) */
(function () {
  'use strict';
  const LM = window.LM;

  /* Story messages. `intro` plays after character creation; a number = after that chapter (0-based).
     Items: { ru, en } = Маша writes; { reply: [{ ru, en }, …] } = you pick a quick reply. */
  LM.MESSAGES = {
    intro: {
      caption: 'Your phone is almost dead… but a message comes in!',
      battery: 2,
      die: true,
      dieText: 'Oh no… your phone is dead 🪫',
      msgs: [
        { ru: 'Привет! Сегодня мой день рождения! 🎂', en: 'Hi! Today is my birthday!' },
        { reply: [{ ru: 'С днём рождения! 🎉', en: 'Happy birthday!' }, { ru: 'Ура! 🥳', en: 'Hooray!' }] },
        { ru: 'Спасибо! 😊', en: 'Thank you!' },
        { ru: 'Вечеринка в 19:00. Жду тебя!', en: "The party is at 19:00. I'm waiting for you!" },
        { reply: [{ ru: 'Хорошо! 👍', en: 'OK!' }, { ru: 'Супер! 🙌', en: 'Super!' }] }
      ]
    },
    0: {
      caption: 'Airport Wi-Fi! Your phone turns on for a moment…',
      battery: 1,
      die: true,
      dieText: 'Dead again. You need a charger! 🪫',
      msgs: [
        { ru: 'Ты уже в Москве?', en: 'Are you in Moscow already?' },
        { reply: [{ ru: 'Да! ✈️', en: 'Yes!' }, { ru: 'Да, я в Москве!', en: "Yes, I'm in Moscow!" }] },
        { ru: 'Отлично! Моя бабушка Галя ждёт тебя дома.', en: 'Great! My grandma Galya is waiting for you at home.' },
        { ru: 'Её адрес: улица Мира, дом 5.', en: 'Her address: 5 Mira Street.' },
        { reply: [{ ru: 'Спасибо! 🙏', en: 'Thank you!' }, { ru: 'Хорошо! 👍', en: 'OK!' }] }
      ]
    },
    1: {
      caption: 'Бабушка Галя left her phone on the table. It buzzes: a message from Маша!',
      battery: 87,
      msgs: [
        { ru: 'Привет! Это Маша. 😊', en: "Hi! It's Masha." },
        { reply: [{ ru: 'Привет, Маша! 👋', en: 'Hi, Masha!' }, { ru: 'Привет! 😊', en: 'Hi!' }] },
        { ru: 'Бабушка Галя — супер, да?', en: 'Grandma Galya is great, right?' },
        { reply: [{ ru: 'Да, супер! 👵', en: 'Yes, great!' }, { ru: 'Да! И Петя тоже 😄', en: 'Yes! And Petya too.' }] },
        { ru: 'Моя зарядка — в комнате. 📱', en: 'My charger is in the room.' },
        { reply: [{ ru: 'Спасибо! 🙏', en: 'Thank you!' }, { ru: 'Ура! 🙌', en: 'Hooray!' }] }
      ]
    },
    2: {
      caption: 'You plug in the charger… and your phone wakes up! 🔌',
      battery: 15,
      msgs: [
        { ru: 'Ура! Твой телефон работает? 😄', en: 'Hooray! Is your phone working?' },
        { reply: [{ ru: 'Да, работает! 📱', en: "Yes, it's working!" }, { ru: 'Да! Спасибо, Маша! 🙏', en: 'Yes! Thank you, Masha!' }] },
        { ru: 'Барсик — хороший кот, да? 🐈‍⬛', en: 'Barsik is a good cat, right?' },
        { reply: [{ ru: 'Да! Но он всё прячет 😅', en: 'Yes! But he hides everything.' }, { ru: 'Очень хороший! 😺', en: 'Very good!' }] },
        { ru: 'Ха-ха! 😂 Не забудь: вечеринка в 19:00! 🎉', en: "Ha-ha! Don't forget: the party is at 19:00!" },
        { reply: [{ ru: 'Я помню! 😊', en: 'I remember!' }, { ru: 'Конечно! 👍', en: 'Of course!' }] },
        { ru: 'До вечера! 😘', en: 'See you tonight!' }
      ]
    },
    3: {
      caption: 'Your phone buzzes in your pocket. 📳',
      battery: 34,
      msgs: [
        { ru: 'Привет! Что ты делаешь? 😊', en: 'Hi! What are you doing?' },
        { reply: [{ ru: 'Я на рынке! 🍎', en: "I'm at the market!" }, { ru: 'Это секрет! 🤫', en: "It's a secret!" }] },
        { ru: 'Ого! 🤔 Интересно…', en: 'Wow! Interesting…' },
        { ru: () => LM.g('А ты голодный? 🍽️', 'А ты голодная? 🍽️'), en: 'Are you hungry?' },
        { reply: [{ ru: 'Да, очень! 😋', en: 'Yes, very!' }, { ru: 'Немного. 🙂', en: 'A little.' }] },
        { ru: 'Рядом есть хорошее кафе. Там вкусно! ☕', en: "There's a good café nearby. The food is tasty there!" },
        { reply: [{ ru: 'Отлично! Спасибо! 🙏', en: 'Great! Thank you!' }, { ru: 'Супер! 👍', en: 'Super!' }] }
      ]
    },
    4: {
      caption: 'You leave the café with a cake. Brrr… it is cold outside! 📳',
      battery: 52,
      msgs: [
        { ru: 'Ну как кафе? 😊', en: 'So how was the café?' },
        { reply: [{ ru: 'Очень вкусно! 😋', en: 'Very tasty!' }, { ru: 'Супер! Тётя Зина — хорошая! 👩‍🍳', en: 'Super! Aunt Zina is nice!' }] },
        { ru: 'Ура! 😄 А на улице −20! 🥶', en: "Hooray! And it's −20 outside!" },
        { ru: 'Купи тёплую одежду!', en: 'Buy some warm clothes!' },
        { reply: [{ ru: 'Хорошо! 🧣', en: 'OK!' }, { ru: 'Да, холодно! 🥶', en: "Yes, it's cold!" }] }
      ]
    },
    5: {
      caption: 'You step outside in your new scarf. So warm! 📳',
      battery: 61,
      msgs: [
        { ru: 'Ну что, тепло? 🧣', en: 'So, are you warm?' },
        { reply: [{ ru: 'Да, очень тепло! 😊', en: "Yes, it's very warm!" }, { ru: 'Да! Шарф — супер! 🧣', en: 'Yes! The scarf is super!' }] },
        { ru: 'Отлично! Теперь найди мой дом! 🏠', en: 'Great! Now find my house!' },
        { ru: 'Я живу рядом с парком. 🌳', en: 'I live near the park.' },
        { reply: [{ ru: 'Хорошо, я иду! 🚶', en: "OK, I'm coming!" }, { ru: 'Супер! До вечера! 👋', en: 'Super! See you tonight!' }] }
      ]
    },
    6: {
      caption: 'You have the address! Your phone buzzes. 📳',
      battery: 48,
      msgs: [
        { ru: 'Ты где? 😊', en: 'Where are you?' },
        { reply: [{ ru: 'Я на улице Садовой! 📍', en: "I'm on Sadovaya Street!" }, { ru: 'Я рядом! Дом семь, да? 🏠', en: "I'm nearby! House 7, right?" }] },
        { ru: 'Да! Ура! 🎉', en: 'Yes! Hooray!' },
        { ru: 'Все гости уже здесь. Мы ждём тебя!', en: 'All the guests are here already. We are waiting for you!' },
        { reply: [{ ru: 'Уже иду! 🏃', en: "I'm on my way!" }, { ru: 'Я иду! 🎈', en: "I'm coming!" }] }
      ]
    }
  };

  /**
   * LM.phone({ msgs, caption, battery, die, dieText }) → Promise
   * Tap any message to translate it; quick replies appear above the input bar.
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
              <div class="ph-head"><span class="ph-ava ru">М</span><div><b class="ru">Маша</b><small class="ph-presence">online</small></div><span class="ph-cake">🎂</span></div>
              <div class="ph-chat" aria-live="polite"></div>
              <div class="ph-replies"></div>
              <div class="ph-input"><span class="ph-input-box">…</span><span class="ph-send">➤</span></div>
              <div class="ph-dead" hidden><span class="ph-dead-bat"><i></i></span><b>0%</b></div>
            </div>
          </div>
          <p class="phone-tip">💡 Tap a message to translate it</p>
          <div class="phone-ctrl"></div>
          <button class="btn btn-pink btn-big phone-ok" disabled>OK 👍</button>
        </div>
      </div>`);
      LM.$('.phone-ctrl', ov).appendChild(LM.enToggle());
      LM.$('#layer').appendChild(ov);
      const chat = LM.$('.ph-chat', ov);
      const replies = LM.$('.ph-replies', ov);
      const presence = LM.$('.ph-presence', ov);
      const ok = LM.$('.phone-ok', ov);
      const fast = LM.reduced();
      const scroll = () => { chat.scrollTop = chat.scrollHeight; };

      // tap a bubble → show its English
      chat.addEventListener('click', e => {
        const b = e.target.closest('.bubble');
        if (b && !b.classList.contains('typing')) b.classList.toggle('show');
      });

      const typing = async ms => {
        presence.textContent = 'typing…';
        const t = LM.el('<div class="bubble typing"><i></i><i></i><i></i></div>');
        chat.appendChild(t); scroll();
        await LM.wait(fast ? 100 : ms);
        t.remove();
        presence.textContent = 'online';
      };

      const pickReply = options => new Promise(res => {
        replies.innerHTML = '<small>Reply:</small>' + options.map((o, i) =>
          `<button class="ph-chip" data-i="${i}"><span class="ru">${LM.esc(o.ru)}</span><span class="en">${LM.esc(o.en)}</span></button>`).join('');
        replies.classList.add('on');
        LM.$$('.ph-chip', replies).forEach(b => b.addEventListener('click', () => {
          replies.classList.remove('on');
          replies.innerHTML = '';
          res(options[+b.dataset.i]);
        }, { once: true }));
      });

      (async () => {
        await LM.wait(fast ? 0 : 350);
        for (const m of msgs) {
          if (m.reply) {
            const r = await pickReply(m.reply);
            const out = LM.el(`<div class="bubble mine"><span class="ru">${LM.esc(r.ru)}</span><span class="en">${LM.esc(r.en)}</span><span class="ticks">✓</span></div>`);
            chat.appendChild(out); scroll();
            await LM.wait(fast ? 50 : 500);
            LM.$('.ticks', out).textContent = '✓✓';
            LM.$('.ticks', out).classList.add('read');
            await LM.wait(fast ? 50 : 300);
            continue;
          }
          await typing(750);
          const ru = typeof m.ru === 'function' ? m.ru() : m.ru;
          const en = typeof m.en === 'function' ? m.en() : m.en;
          chat.appendChild(LM.el(`<div class="bubble in"><span class="ru">${LM.esc(ru)}</span><span class="en">${LM.esc(en)}</span></div>`));
          scroll();
          await LM.wait(fast ? 50 : 300);
        }
        if (die) {
          // Маша starts typing… and the battery gives up
          presence.textContent = 'typing…';
          chat.appendChild(LM.el('<div class="bubble typing"><i></i><i></i><i></i></div>')); scroll();
          await LM.wait(fast ? 100 : 1100);
          LM.$('.ph-screen', ov).classList.add('dying');
          await LM.wait(fast ? 50 : 700);
          LM.$('.ph-dead', ov).hidden = false;
          ok.textContent = dieText || 'Phone is dead';
        }
        ok.disabled = false;
        ok.focus();
      })();

      ok.addEventListener('click', () => {
        ok.disabled = true;
        ov.classList.add('closing');
        setTimeout(() => ov.remove(), 200);
        resolve();
      });
    });
  };
})();
