const money = kopecks => kopecks == null ? '—' : `${(kopecks / 100).toLocaleString('ru-RU')} ₽`;
const states = {
  search: [1, '<b>Сейчас подбираем товары.</b> Менеджер проверяет наличие и цены у поставщиков. Следующий шаг — подготовить предложение по всем позициям.', 'info'],
  ready: [2, '<b>Предложение подготовлено.</b> Все найденные варианты собраны в учебный счёт. Проверьте состав и свяжитесь с менеджером, если нужна замена.', 'success'],
  action: [3, '<b>Нужно ваше решение.</b> Выберите, подходит ли предложенный состав. После подтверждения мы зарезервируем товары и запустим оплату.', 'action']
};

function renderState(key) {
  const state = states[key];
  const names = ['Заявка принята', 'Подбираем товары', 'Предложение готово', 'Оплата и отгрузка'];
  document.querySelector('#timeline').innerHTML = names.map((name, i) => `<div class="step ${i < state[0] ? 'done' : ''} ${i === state[0] ? 'current' : ''}"><i>${i < state[0] ? '✓' : i + 1}</i><span><b>${name}</b><small>${i === 0 ? '12 декабря' : i === 1 ? 'Сейчас' : i === 2 ? (state[0] > 1 ? 'Сегодня' : 'Далее') : 'После подтверждения'}</small></span></div>`).join('');
  const notice = document.querySelector('#notice');
  notice.className = `notice ${state[2]}`;
  notice.innerHTML = state[1];
}

fetch('/api/order').then(response => response.json()).then(order => {
  const matched = order.items.filter(item => item.status === 'matched');
  document.querySelector('h1').textContent = `Заявка №${order.number}`;
  document.querySelector('.hero p').textContent = `от ${order.date} · ${order.payer.name}`;
  document.querySelector('.counter').innerHTML = `<b>${order.processedCount}</b> из ${order.totalCount} позиций`;
  document.querySelector('.total strong').textContent = money(order.totalKopecks);
  document.querySelector('.total p').textContent = `по ${order.processedCount} оценённым позициям`;
  document.querySelector('.total').querySelectorAll('div')[0].innerHTML = `Подобрано <b>${order.processedCount} позиций</b>`;
  const payer = document.querySelector('.details dl');
  payer.innerHTML = `<dt>Плательщик</dt><dd>${order.payer.name}</dd><dt>ИНН / КПП</dt><dd>${order.payer.inn} / ${order.payer.kpp}</dd><dt>Адрес</dt><dd>${order.payer.address}</dd><dt>Контакт</dt><dd>${order.payer.email}</dd>`;
  document.querySelector('#items').innerHTML = matched.map(item => `<tr><td><b>${item.clientName}</b><small>Исходная позиция</small></td><td><b>${item.supplierName}</b><small class="green">✓ Подобрано поставщиком · ${item.supplierSku}</small></td><td>${item.quantity} ${item.unit}</td><td>${money(item.unitPriceKopecks)}</td><td><b>${money(item.lineTotalKopecks)}</b></td><td>${item.shippingEta}</td></tr>`).join('');
  const pending = order.items.find(item => item.status === 'pending');
  document.querySelector('.pending p').textContent = `«${pending.clientName}», ${pending.quantity} ${pending.unit}. Мы ищем вариант с нужными характеристиками. Цена появится после подбора и изменит итоговую сумму.`;
  document.querySelector('.pending small').textContent = 'Ожидает подбора';
});

document.querySelector('#state').onchange = event => renderState(event.target.value);
renderState('search');
