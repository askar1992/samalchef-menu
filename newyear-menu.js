/* ═══════════════════════════════════════════════
   МЕНЮ — редактировать здесь.
   Цена — число в тенге, без пробелов.
   { group: '…' } — подзаголовок; следующие позиции с sub: true
   идут под ним с отступом.
   ⚠ Цены пока прошлогодние — заменить на новые.
   Этот файл общий: его читают и страница newyear.html,
   и шаблон для PDF print/newyear-2027.html.
   ═══════════════════════════════════════════════ */
var MENU = [
  { id: 'salaty', title: 'Салаты', tag: 'Классика праздничного стола', img: 'img/ny/salaty.jpg', items: [
    { name: 'Фунчоза',            unit: '1 кг', price: 8500 },
    { name: 'Селёдка под шубой',  unit: '1 кг', price: 7500 },
    { name: 'Оливье',             unit: '1 кг', price: 7000 },
    { name: 'Винегрет',           unit: '1 кг', price: 6500 },
    { name: 'Крабовый',           unit: '1 кг', price: 7500 },
    { name: 'Домашние соленья',   unit: '1 кг', price: 7000 }
  ]},
  { id: 'zakuski', title: 'Выпечка и закуски', tag: 'К первому тосту', img: 'img/ny/zakuski.jpg', items: [
    { name: 'Блины с сёмгой',     unit: '1 шт.',  price: 6000 },
    { name: 'Ассорти из конины',  unit: '600 г',  price: 15000 },
    { name: 'Эклеры с сёмгой', desc: 'и творожным сыром', unit: '1 шт.', price: 1400 }
  ]},
  { id: 'osnovnye', title: 'Основные блюда', tag: 'Горячее к бою курантов', img: 'img/ny/osnovnye.jpg', items: [
    { name: 'Пирог с курицей',    unit: '1 шт.', price: 11000 },
    { name: 'Пирог с брынзой',    unit: '1 шт.', price: 9000 },
    { name: 'Пирог мясной',       unit: '1 шт.', price: 11000 },
    { name: 'Пирог с сёмгой',     unit: '1 шт.', price: 15000 },
    { group: 'Запечённая курица' },
    { name: 'Крылья', sub: true,  unit: '1 порц.', price: 6000 },
    { name: 'Ножки',  sub: true,  unit: '1 порц.', price: 6500 },
    { group: 'Запечённое мясо' },
    { name: 'Баранина', sub: true,                      unit: '1 кг', price: 18000 },
    { name: 'Индейка',  sub: true, desc: 'грудинка',    unit: '1 кг', price: 18000 },
    { name: 'Говяжья вырезка', sub: true,               unit: '1 кг', price: 18000 }
  ]},
  { id: 'deserty', title: 'Десерты', tag: 'Сладкий финал года', img: 'img/ny/deserty.jpg', items: [
    { name: 'Эклеры',             unit: '40 шт.', price: 10500 },
    { name: 'Творожный пирог',    unit: '1 шт.',  price: 9500 },
    { name: 'Яблочный пирог',     unit: '1 шт.',  price: 9000 },
    { name: 'Лимонный пирог',     unit: '1 шт.',  price: 9000 },
    { name: 'Пирог с курагой',    unit: '1 шт.',  price: 9000 },
    { name: 'Муравейник',         unit: '1 шт.',  price: 13000 },
    { name: 'Медовик',            unit: '1 шт.',  price: 13000 },
    { name: 'Наполеон',           unit: '1 шт.',  price: 15000 }
  ]},
  { id: 'polufabrikaty', title: 'Полуфабрикаты', tag: 'Чтобы праздник продолжался', img: 'img/ny/polufabrikaty.jpg', items: [
    { group: 'Манты' },
    { name: 'Говядина с тыквой', sub: true, unit: '1 шт.', price: 400 },
    { name: 'Говядина с луком',  sub: true, unit: '1 шт.', price: 400 },
    { name: 'Конина с луком',    sub: true, unit: '1 шт.', price: 450 },
    { group: 'Самса' },
    { name: 'Мясная',            sub: true, unit: '1 шт.', price: 450 },
    { name: 'Куриная',           sub: true, unit: '1 шт.', price: 400 },
    { name: 'С брынзой',         sub: true, unit: '1 шт.', price: 350 }
  ]}
];

var PHONE    = '77019789499';
var NY_DATE  = Date.UTC(2027, 0, 1, 0, 0, 0) - 5 * 3600 * 1000;   // полночь по Казахстану (UTC+5)
var CART_KEY = 'samalchef_ny2027_cart_v1';
