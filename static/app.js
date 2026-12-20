const data = [
  ['Ноутбук Lenovo ThinkPad E14 Gen 5', 'Lenovo ThinkPad E14 Gen 5 / i5-1335U', '4 шт.', '6 100 ₽', '24 400 ₽', '18 декабря'],
  ['Монитор 27" Dell P2723D', 'Dell P2723D, 2560×1440', '3 шт.', '6 600 ₽', '19 800 ₽', '19 декабря'],
  ['Клавиатура беспроводная Logitech K780', 'Logitech K780 Multi-Device', '6 шт.', '2 800 ₽', '16 800 ₽', '18 декабря'],
  ['Мышь компьютерная Logitech MX Master 3S', 'Logitech MX Master 3S Graphite', '5 шт.', '3 040 ₽', '15 200 ₽', '18 декабря'],
  ['Док-станция USB-C 12-в-1', 'Baseus Metal Gleam Series 12-in-1', '4 шт.', '3 100 ₽', '12 400 ₽', '20 декабря'],
  ['Гарнитура Jabra Evolve2 40', 'Jabra Evolve2 40 USB-C', '4 шт.', '2 950 ₽', '11 800 ₽', '20 декабря'],
  ['Веб-камера Logitech C920s', 'Logitech C920s Pro HD', '4 шт.', '2 450 ₽', '9 800 ₽', '19 декабря'],
  ['Рюкзак для ноутбука 15.6"', 'XD Design Bobby Hero Regular', '6 шт.', '1 200 ₽', '7 200 ₽', '22 декабря'],
  ['ИБП для рабочего места 1000 VA', 'APC Back-UPS BX1000MI', '2 шт.', '7 193 ₽', '14 386 ₽', '23 декабря']
];

document.querySelector('#items').innerHTML = data.map(x => `
  <tr>
    <td>
      <b>${x[0]}</b>
      <small>Исходная позиция</small>
    </td>
    <td>
      <b>${x[1]}</b>
      <small class="green">✓ Подобрано поставщиком</small>
    </td>
    <td>${x[2]}</td>
    <td>${x[3]}</td>
    <td><b>${x[4]}</b></td>
    <td>${x[5]}</td>
  </tr>
`).join('');

const states = {
  search: [
    1,
    '<b>Сейчас подбираем товары.</b> Менеджер проверяет наличие и цены у поставщиков. Следующий шаг — подготовить предложение по всем позициям.',
    'info'
  ],
  ready: [
    2,
    '<b>Предложение подготовлено.</b> Все найденные варианты собраны в счёт. Проверьте состав и свяжитесь с менеджером, если нужна замена.',
    'success'
  ],
  action: [
    3,
    '<b>Нужно ваше решение.</b> Выберите, подходит ли предложенный состав. После подтверждения мы зарезервируем товары и запустим оплату.',
    'action'
  ]
};

function render(k) {
  let s = states[k];

  let names = [
    'Заявка принята',
    'Подбираем товары',
    'Предложение готово',
    'Оплата и отгрузка'
  ];

  document.querySelector('#timeline').innerHTML = names.map((n, i) => `
    <div class="step ${i < s[0] ? 'done' : ''} ${i === s[0] ? 'current' : ''}">
      <i>${i < s[0] ? '✓' : i + 1}</i>
      <span>
        <b>${n}</b>
        <small>${
          i === 0
            ? '12 декабря'
            : i === 1
              ? 'Сейчас'
              : i === 2
                ? (s[0] > 1 ? 'Сегодня' : 'Далее')
                : 'После подтверждения'
        }</small>
      </span>
    </div>
  `).join('');

  let el = document.querySelector('#notice');
  el.className = 'notice ' + s[2];
  el.innerHTML = s[1];
}

document.querySelector('#state').onchange = e => render(e.target.value);

render('search');