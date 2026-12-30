const models = [
  { name: "АЛЬТА 19", area: 19, people: "1–2", time: "7–10 дней", price: 1700000, image: "asset/img/image%201.png", note: "Студия для двоих" },
  { name: "АЛЬТА 23", area: 23, people: "2–3", time: "7–10 дней", price: 2000000, image: "asset/img/image%2014.png", note: "Дом или гостевой модуль" },
  { name: "АЛЬТА 28", area: 28, people: "2–4", time: "9–12 дней", price: 2200000, image: "asset/img/image%206.png", note: "Спальня и кухня-гостиная" },
  { name: "АЛЬТА 33", area: 33, people: "3–4", time: "10–14 дней", price: 2500000, image: "asset/img/image%2011.png", note: "Для семьи и круглого года" },
  { name: "АЛЬТА 42", area: 42, people: "4–6", time: "10–14 дней", price: 3100000, image: "asset/img/image%203.png", note: "Две спальни и панорамная гостиная" },
];

const formatPrice = value => new Intl.NumberFormat("ru-RU").format(value) + " ₽";
const MAX_URL = "https://max.ru/u/f9LHodD0cOKeNM1uBOBh42gctPehghdOhJoq3vfbUEImrF39HeRoTOh5Zoc";
const CONTACTS = {
  telegram: "https://t.me/ZAYKOVVLADIMIR",
  whatsapp: "https://wa.me/79858972075",
  max: MAX_URL,
};
const productionTime = "от 20 дней";

const logo = `
  <a class="logo" href="#top" aria-label="ДОМ АЛЬТА — наверх">
    <img src="asset/img/logo.svg" alt="ДОМ АЛЬТА">
  </a>`;

const messengerCtas = (className = "") => `
  <div class="messenger-ctas ${className}" aria-label="Написать нам в мессенджер">
    <a href="${CONTACTS.telegram}" target="_blank" rel="noopener noreferrer">Telegram</a>
    ${CONTACTS.max ? `<a href="${CONTACTS.max}" target="_blank" rel="noopener noreferrer">MAX</a>` : `<span aria-disabled="true" title="Ссылка MAX появится позже">MAX</span>`}
    <a href="${CONTACTS.whatsapp}" ${className === "calculator-messengers" ? 'data-calculator-whatsapp' : className === "frame-quote-messengers" ? 'data-frame-whatsapp' : ''} target="_blank" rel="noopener noreferrer">WhatsApp</a>
  </div>`;

const header = (active, cta = "Подобрать дом") => `
  <header class="site-header">
    ${active === 3 ? logo.replace('asset/img/logo.svg', 'asset/img/logo-green.svg') : logo}
    <nav aria-label="Основная навигация">
      <a href="#models">${active === 3 ? "Комплекты" : "Модели"}</a>${active === 3 ? '' : '<a href="#technology">Технология</a>'}<a href="#projects">${["", "Участки", "Как строим", "Сборка", "Этапы"][active]}</a>${active === 3 ? '' : '<a href="#showrooms">Где посмотреть</a>'}
    </nav>
    <a class="header-phone" href="tel:+79858972075">+7 985 897-20-75</a>
    <a class="button button-small" href="#calculator">${cta}</a>
  </header>`;

const footer = (description = "Готовая система дома для любого участка.") => `
  <footer class="footer" id="contacts">
    <div>${logo}${description ? `<p>${description}</p>` : ''}<p>ООО «АЛЬТА»<br>ИНН 5044121097 · КПП 504401001</p><p>Юридический адрес: 141503, Московская область, г.о. Солнечногорск, д. Толстяково, д. 131</p></div>
    <div><span>Отдел продаж</span><a href="tel:+79858972075">+7 985 897-20-75</a><a href="mailto:vz3@mail.ru">vz3@mail.ru</a></div>
    <div><span>Написать нам</span>${messengerCtas("footer-messengers")}<p>Московская область<br>Работаем по всей России</p></div>
    <div class="footer-bottom"><span>© 2026 АЛЬТА</span><span>Информация и цены на странице носят ознакомительный характер</span></div>
  </footer>`;

const modelCards = (limit = 5) => `
  <div class="model-grid">
    ${models.slice(0, limit).map((m, i) => `
      <article class="model-card reveal" style="--delay:${i * 70}ms">
        <div class="model-photo"><img src="${m.image}" alt="${m.name} в природном ландшафте"><span>${m.area} м²</span></div>
        <div class="model-copy"><div><p class="eyebrow">${m.note}</p><h3>${m.name}</h3></div><p>${m.people} человека · монтаж ${m.time}</p><strong>от ${formatPrice(m.price)}</strong><button class="text-link select-model" data-area="${m.area}">Комплектация и расчёт <span>↗</span></button></div>
      </article>`).join("")}
  </div>`;

const faq = () => `
  <section class="section faq-section">
    <div class="section-kicker">Без скрытых вопросов</div>
    <div class="faq-layout"><h2>Коротко о том,<br>что обычно волнует</h2><div class="faq-list">
      <details open><summary>Цена на сайте — за что именно?</summary><p>Это ориентир за готовый домокомплект с внешней и внутренней отделкой. В персональном расчёте отдельно покажем основание, доставку, монтаж и выбранные опции.</p></details>
      <details><summary>Мне придётся собирать дом самому?</summary><p>Нет. Можно заказать полный монтаж с гарантией. Самостоятельная сборка — дополнительный вариант для тех, кому он действительно удобен.</p></details>
      <details><summary>Подойдёт ли дом для зимы?</summary><p>Да. Толщина и состав стенового пирога подбираются под регион и режим использования — сезонный или круглогодичный.</p></details>
      <details><summary>Что нужно подготовить на участке?</summary><p>После осмотра или анализа данных участка мы рекомендуем основание, схему подъезда и точки подключения коммуникаций.</p></details>
    </div></div>
  </section>`;

const calculator = (mode = 1) => {
  const title = mode === 2 ? "Рассчитайте систему дома" : mode === 3 ? "Найдите формат, который работает на вас" : "Какой дом подойдёт вашему участку?";
  return `
    <section class="calculator-section section" id="calculator">
      <div class="section-kicker">Расчёт без звонка</div>
      <div class="calculator-head"><h2>${title}</h2><p>Выберите параметры — результат сразу появится в этом блоке. Модель и цена зависят от площади; основание предварительно подбирается по участку.</p></div>
      <div class="calculator-shell">
        <div class="calc-form">
          <div class="calc-group"><span>01 / Участок</span><div class="choice-row" data-group="site"><button class="choice active" data-value="Обычный">Обычный</button><button class="choice" data-value="Лес">Лес</button><button class="choice" data-value="Берег">Берег</button><button class="choice" data-value="Склон">Склон</button><button class="choice" data-value="Сложный подъезд">Сложный подъезд</button></div></div>
          <div class="calc-group"><span>02 / Назначение</span><div class="choice-row" data-group="purpose"><button class="choice active" data-value="Для себя">Для себя</button><button class="choice" data-value="Гостевой">Гостевой</button><button class="choice" data-value="Аренда">Аренда</button><button class="choice" data-value="Баня">Баня</button></div></div>
          <div class="calc-group"><span>03 / Площадь</span><div class="choice-row" data-group="area">${models.map((m, i) => `<button class="choice ${i === 2 ? "active" : ""}" data-value="${m.area}">${m.area} м²</button>`).join("")}</div></div>
          <div class="calc-group"><span>04 / Регион</span><select id="region-select" aria-label="Регион"><option>Московская область</option><option>Тверская область</option><option>Тульская область</option><option>Другой регион</option></select></div>
        </div>
        <aside class="calc-result" aria-live="polite">
          <div class="result-top"><span>Ваш предварительный результат</span><b id="result-model">АЛЬТА 28</b></div>
          <div class="result-image"><img id="result-image" src="asset/img/image%206.png" alt="Рекомендованная модель"></div>
          <dl><div><dt>Домокомплект</dt><dd id="result-price">от 2 200 000 ₽</dd></div><div><dt>Производство комплекта</dt><dd id="result-production">${productionTime}</dd></div><div><dt>Монтаж после производства</dt><dd id="result-time">9–12 дней</dd></div><div><dt>Назначение</dt><dd id="result-purpose">Для себя</dd></div><div><dt>Основание предварительно</dt><dd id="result-base">Винтовые сваи</dd></div><div><dt>Регион для просмотра</dt><dd id="result-showroom">Московская область</dd></div></dl>
          <p class="calc-caveat" id="result-note">Основание подтвердим после изучения грунта и участка. Доставка и монтаж рассчитываются отдельно.</p>
          <button class="calc-copy" type="button" data-copy-calculation>Скопировать подбор для Telegram</button>
          ${messengerCtas("calculator-messengers")}
          <p class="microcopy" data-copy-status aria-live="polite">WhatsApp откроется с вашим подбором. В Telegram вставьте скопированный текст.</p>
        </aside>
      </div>
    </section>`;
};

const variantOne = () => `
  <div class="page theme-one" id="top">
    ${header(1)}
    <main>
      <section class="hero hero-one">
        <div class="hero-media"><img src="asset/img/image%2011.png" alt="Дом АЛЬТА на просторном участке"><div class="hero-shade"></div></div>
        <div class="hero-content"><p class="hero-label">Готовая система дома · от 19 до 42 м²</p><h1>Дом, который раскрывает<br><em>возможности участка</em></h1><p class="hero-lead">Панорамные окна, готовая отделка и монтаж за 7–14 дней. Доставим детали туда, куда не пройдёт тяжёлая техника.</p><div class="hero-actions"><a class="button" href="#calculator">Подобрать дом для участка</a><a class="button button-ghost" href="#showrooms">Посмотреть дом вживую</a></div></div>
        <div class="hero-facts"><div><b>7–14</b><span>дней на монтаж</span></div><div><b>3</b><span>человека для сборки</span></div><div><b>0</b><span>тяжёлой техники</span></div><div><b>100%</b><span>деталей изготовлены в цеху</span></div></div>
      </section>
      ${calculator(1)}
      <section class="section terrain-section" id="projects"><div class="section-kicker">География возможностей</div><div class="split-heading"><h2>Участок сложный.<br>Решение — готово.</h2><p>Компактные детали доставляются на прицепе, пикапе, квадроцикле или катере. Мы сохраняем ландшафт и ставим дом там, где обычная стройка становится слишком дорогой.</p></div><div class="terrain-grid">
        <article class="terrain-card terrain-wide"><img src="asset/img/image%205.png" alt="Дом в горах"><span>Сложный рельеф</span><p>Лёгкое основание и минимум земляных работ</p></article>
        <article class="terrain-card"><img src="asset/img/image%2020.png" alt="Дом у воды"><span>Берег и вода</span><p>Доставка без автокрана</p></article>
        <article class="terrain-card"><img src="asset/img/image%2014.png" alt="Дом в лесу"><span>Лес</span><p>Сохраняем взрослые деревья</p></article>
      </div></section>
      <section class="section system-section" id="technology"><div class="section-kicker">Не набор материалов, а система</div><div class="system-grid"><div><h2>Всё уже рассчитано<br>до миллиметра</h2><p>Каждая деталь вырезана на производстве и подходит к соседней. На участке не приходится решать, как стыковать, подрезать и усиливать конструкцию.</p><div class="system-points"><div><i>01</i><b>Замковая прочность</b><span>Соединения работают вместе и держат расчётные снеговые и ветровые нагрузки.</span></div><div><i>02</i><b>Точная геометрия</b><span>Станок задаёт форму деталей — влияние человеческой ошибки сведено к минимуму.</span></div><div><i>03</i><b>Тёплый контур</b><span>Нет случайных щелей и мостиков холода; утепление подбирается под ваш климат.</span></div></div></div>${frameBlock()}</div></section>
      <section class="section models-section" id="models"><div class="section-kicker">Модели с понятной ценой</div><div class="split-heading"><h2>От первого дома<br>до семейного</h2><p>В базовый ориентир входит готовый домокомплект. Основание, доставка и монтаж рассчитываются отдельно — прозрачно, одной сметой.</p></div>${modelCards(5)}</section>
      <section class="case-section"><div class="case-photo"><img src="asset/img/image%2021.png" alt="Дом АЛЬТА на снежном участке"></div><div class="case-copy"><p class="section-kicker">Сценарий сложного участка</p><h2>Участок сложный.<br>Решение подбирается.</h2><p>Нет удобной дороги, участок на склоне или техника повреждает ландшафт? Детали можно перевозить небольшими партиями, а лёгкое основание монтировать без буровой установки.</p><div class="case-stats"><div><b>Без дороги</b><span>компактная доставка</span></div><div><b>10–14 дней</b><span>типовой срок монтажа</span></div><div><b>Без бетона</b><span>свайное основание</span></div></div><a class="text-link light" href="#calculator">Обсудить мой участок <span>↗</span></a></div></section>
      <section class="section panorama-section"><div class="panorama-copy"><p class="section-kicker">Архитектура работает с видом</p><h2>Панорамное окно —<br>это ещё одна комната</h2><p>Расположим дом так, чтобы главная ось открывалась на воду, лес или дальний план. Вы получаете не просто площадь, а пространство, которое продолжает участок.</p></div><div class="panorama-photo"><img src="asset/img/image%2026.png" alt="Светлый интерьер с видом из окна"><span>01 / естественный свет</span></div><div class="panorama-photo second"><img src="asset/img/image%2023.png" alt="Интерьер АЛЬТА"><span>02 / готовая отделка</span></div></section>
      <section class="section showrooms" id="showrooms"><div><p class="section-kicker">До разговора с менеджером</p><h2>Сначала посмотрите<br>дом вживую</h2><p>Выберите ближайший объект. Покажем отделку, узлы и реальное ощущение площади — без презентации в офисе.</p></div><div class="showroom-list"><button><span>01</span><b>Московская область</b><i>записаться ↗</i></button><button><span>02</span><b>Тверская область</b><i>записаться ↗</i></button><button><span>03</span><b>Тульская область</b><i>записаться ↗</i></button></div></section>
      ${faq()}
      <section class="final-cta"><img src="asset/img/image%207.png" alt="Дом АЛЬТА вечером"><div><p>Ваш участок уже подсказывает, каким должен быть дом.</p><h2>Осталось подобрать<br>точное решение.</h2><a class="button" href="#calculator">Начать подбор</a></div></section>
    </main>${footer()}
  </div>`;

const variantTwo = () => `
  <div class="page theme-two" id="top">
    ${header(2, "Получить смету")}
    <main>
      <section class="tech-hero">
        <div class="tech-hero-copy"><p class="hero-label">Заводская конструктивная система / АЛЬТА</p><h1>Дом, в котором<br><span>всё сходится.</span></h1><p>Каркас изготовлен на ЧПУ, промаркирован и рассчитан как единая конструкция. Без подгонки «по месту», случайных решений и непредсказуемой сметы.</p><div class="hero-actions"><a class="button" href="#calculator">Рассчитать систему</a><a class="button button-line" href="#technology">Разобрать технологию</a></div></div>
        <div class="tech-hero-image"><img src="asset/img/image%208.png" alt="Дом АЛЬТА на сложном рельефе"><div class="measure-line line-x"><span>4 200 мм</span></div><div class="measure-line line-y"><span>до 3 300 мм</span></div><div class="image-index">A–01 / точная геометрия</div></div>
        <div class="spec-ticker"><span>Монтаж 7–14 дней</span><span>Доставка без крана</span><span>Основание без бетона</span><span>Готовая отделка</span></div>
      </section>
      <section class="section problem-section"><div class="section-kicker">Обычная стройка / система АЛЬТА</div><h2>Не платите за неопределённость</h2><div class="comparison"><div class="compare-col muted"><h3>Стройка из отдельных материалов</h3><ul><li><span>01</span>Геометрия зависит от бригады</li><li><span>02</span>Подрезки и отходы на участке</li><li><span>03</span>Смета меняется по ходу работ</li><li><span>04</span>Нужны прораб и тяжёлая техника</li></ul></div><div class="compare-col accent"><h3>Готовая система АЛЬТА</h3><ul><li><span>01</span>Каждый узел рассчитан заранее</li><li><span>02</span>Детали приходят в маркировке</li><li><span>03</span>Комплектация фиксируется в смете</li><li><span>04</span>Монтаж по инструкции и техкарте</li></ul></div></div></section>
      <section class="tech-core" id="technology">${frameBlock()}<div class="tech-core-copy"><p class="section-kicker">Конструкция под контролем</p><h2>Почему дом<br>не «поведёт»</h2><div class="tech-list"><article><span>01</span><div><h3>Жёсткость узлов</h3><p>Шип-паз соединяет элементы в единую пространственную систему. Нагрузка распределяется по всему каркасу.</p></div></article><article><span>02</span><div><h3>Нет случайных щелей</h3><p>Программная раскройка и повторяемость деталей защищают геометрию и тепловой контур.</p></div></article><article><span>03</span><div><h3>Лёгкое основание</h3><p>Небольшой вес позволяет использовать винтовые сваи и обходиться без бетонных работ.</p></div></article></div><small>* Точный расчёт выполняется для проекта, региона и выбранной комплектации.</small></div></section>
      ${calculator(2)}
      <section class="section assembly-section" id="projects"><div class="section-kicker">От файла до готового дома</div><h2>Один процесс.<br>Одна ответственность.</h2><div class="assembly-flow"><article><b>01</b><h3>Проектируем</h3><p>Учитываем участок, регион, режим проживания и вид из окна.</p></article><article><b>02</b><h3>Изготавливаем</h3><p>Вырезаем, проверяем и маркируем каждую деталь на производстве.</p></article><article><b>03</b><h3>Доставляем</h3><p>Компактным транспортом — вплоть до лодки или квадроцикла.</p></article><article><b>04</b><h3>Собираем</h3><p>Шеф-монтаж или полный монтаж с актом приёмки и гарантией.</p></article></div></section>
      <section class="section models-section tech-models" id="models"><div class="section-kicker">Типовые решения</div><div class="split-heading"><h2>Проверенные размеры.<br>Гибкая комплектация.</h2><p>Выбирайте не набор досок, а понятный состав результата: каркас, тёплый контур или дом с готовой отделкой.</p></div>${modelCards(4)}</section>
      <section class="section quality-section"><div class="quality-copy"><p class="section-kicker">Контроль качества</p><h2>Проверяем не дом в конце,<br>а каждый этап до него</h2><div class="quality-grid"><div><b>Входной контроль</b><span>материалы и влажность</span></div><div><b>Геометрия</b><span>детали после раскроя</span></div><div><b>Комплектность</b><span>маркировка и упаковка</span></div><div><b>Монтаж</b><span>чек-лист и акт приёмки</span></div></div></div><div class="quality-photo"><img src="asset/img/image%2025.png" alt="Точная фанерная отделка интерьера"><div class="stamp">QC<br><b>04/04</b><span>проверено</span></div></div></section>
      <section class="section showrooms dark-showrooms" id="showrooms"><div><p class="section-kicker">Проверьте сами</p><h2>Увидеть узлы.<br>Потрогать материалы.</h2><p>Запишитесь на просмотр готового дома в Московской, Тверской или Тульской области.</p></div><div class="showroom-list"><button><span>МО</span><b>Московская область</b><i>выбрать время ↗</i></button><button><span>ТВ</span><b>Тверская область</b><i>выбрать время ↗</i></button><button><span>ТЛ</span><b>Тульская область</b><i>выбрать время ↗</i></button></div></section>
      ${faq()}
      <section class="final-cta tech-final"><div class="tech-final-grid"></div><div><p>Получите состав комплектации, логистику и монтаж одной сметой.</p><h2>Сначала расчёт.<br>Потом решение.</h2><a class="button" href="#calculator">Получить смету</a></div></section>
    </main>${footer()}
  </div>`;

const frameOffers = [
  { id: "section", title: "Одна секция", size: "1,2 × 4 м", price: 65000,
    types: ["none"], image: "asset/img/facades/alta-birch-section.jpg",
    alt: "Бордовый дом из одной секции в берёзовой роще", note: "Старт с одного элемента системы. Состав секции зафиксируем в спецификации." },
  { id: "four", title: "Четыре секции", size: "Набор секций каркаса", price: 260000,
    types: ["both", "both", "both", "both"], image: "asset/img/facades/alta-blue-four.jpg",
    alt: "Серо-синий дом из четырёх секций с двумя крыльями в дачном посёлке", note: "Для своего проекта из нескольких секций. Обрешётку и дополнительные элементы уточним в расчёте." },
  { id: "shell", title: "Каркас + обрешётка", size: "Основа для дальнейших работ", price: 350000,
    types: ["left", "left", "left"], image: "asset/img/facades/alta-pine-wing.jpg",
    alt: "Зелёный дом с левым крылом в зимнем сосновом лесу", note: "Конструктивный этап, после которого можно переходить к утеплению и отделке по проекту." },
  { id: "twenty", title: "Комплект на 20 м²", size: "Первый этап строительства", price: 550000,
    types: ["none", "none", "none", "right"], image: "asset/img/facades/alta-lake-twenty.jpg",
    alt: "Охристый дом с коротким правым крылом на берегу озера", note: "Ориентир для комплекта выбранной конфигурации. Полный перечень деталей — в персональной смете." },
];

const variantThree = () => `
  <div class="page theme-three frame-sales" id="top">
    ${header(3, "Рассчитать мой каркас")}
    <main>
      <section class="life-hero frame-hero">
        <img class="life-hero-bg" src="asset/img/hero-autumn-lake.png" alt="Осенний дом у тихого озера — пример дома после отделки">
        <div class="life-overlay"></div>
        <div class="life-copy">
          <p class="hero-label">Каркас для самостоятельной сборки</p>
          <h1>Свой дом в своём темпе</h1>
          <p>Начните с готового каркаса: детали уже вырезаны и промаркированы. Собирайте по инструкции с нашей поддержкой, а утепление и отделку планируйте под свой бюджет.</p>
          <div class="hero-actions"><a class="button" href="#calculator">Собрать свой каркас</a><a class="button button-frost" href="#projects">Как устроена сборка</a></div>
        </div>
      </section>

      <section class="frame-start section">
        <div class="split-heading"><h2>Самое сложное в конструкции уже продумано</h2><p>Не нужно рассчитывать узлы и вырезать детали</p></div>
        <div class="frame-benefits"><article><span class="frame-benefit-icon" aria-hidden="true"><svg viewBox="0 0 26 26" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><rect x="4" y="6" width="14" height="14" rx="2"/><path d="M8 6v5h5V6M13 17l3 3 6-7"/></svg></span><h3>Ничего не надо резать</h3><p>Детали типового каркаса раскроены и промаркированы на производстве. Стыкуйте и фиксируйте их по инструкции.</p></article><article><span class="frame-benefit-icon" aria-hidden="true"><svg viewBox="0 0 26 26" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="m9 4 3-2 4 7M16 5v4h-4M21 12l2 3-4 7h-7M16 18l-4 4 4 3M7 21H3l-4-7 4-7M3 12l0-5h5" transform="translate(2 1) scale(.8)"/></svg></span><h3>Меньше обрезков</h3><p>По статистике 30% стройматериалов идут в отходы, каркас Альта возводится без отходов и в дальнейшем, его просчитанная геометрия и размеры обеспечивают практически безотходное использование стройматериалов</p></article><article><span class="frame-benefit-icon" aria-hidden="true"><svg viewBox="0 0 26 26" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M3 21h6v-6h6V9h6V3M3 21V9M9 15V6M15 9V3"/><path d="m17 3 4 0 0 4"/></svg></span><h3>Можно делать постепенно</h3><p>Сначала конструктив. Затем утепление и отделка по проекту — под ваши задачи и бюджет.</p></article></div>
      </section>

      <section class="section frame-offers-section" id="models">
        <div class="split-heading"><div><h2>С чего начнёте вы?</h2></div><p>Секции и комплекты различаются по составу. Выберите ориентир — подготовим спецификацию и расчёт под ваш проект. Свайное поле оплачивается отдельно.</p></div>
        <div class="frame-offers">
          ${frameOffers.map(offer => `<article class="frame-offer">
            <div class="frame-offer-image"><img src="${offer.image}?v=2" alt="${offer.alt}" width="1200" height="800" loading="lazy" decoding="async"></div>
            <div class="frame-offer-copy"><p class="eyebrow">${offer.size}</p><h3>${offer.title}</h3><strong>от ${formatPrice(offer.price)}</strong><p>${offer.note}</p><button class="button" type="button" data-frame-package="${offer.id}">Рассчитать этот комплект</button></div>
          </article>`).join("")}
        </div>
        <p class="frame-small">На изображениях — варианты будущего дома. Отделка и оснащение на картинке не входят в указанную цену каркаса.</p>
      </section>



      <section class="section frame-assembly" id="projects">
        <div class="split-heading"><div><h2>Шуруповёрт, инструкция. И понятный порядок.</h2></div><p>При покупке вы получаете инструкцию, консультации и онлайн-поддержку. Самостоятельная сборка сокращает расходы на работу бригады. Если нужна помощь на месте, добавьте шеф-монтаж.</p></div>
        <div class="frame-benefits"><article><span>В комплекте</span><h3>Инструкция по сборке</h3><p>Последовательность работ, маркировка деталей и соединения — перед началом монтажа.</p></article><article><span>В комплекте</span><h3>Онлайн-поддержка</h3><p>Можно задать вопросы по инструкции и порядку сборки каркаса.</p></article><article><span>Дополнительная опция</span><h3>Шеф-монтаж</h3><p>Специалист помогает организовать сборку и разобраться с узлами. Объём участия и стоимость согласуем заранее.</p></article></div>
      </section>

      <section class="section frame-calculator" id="calculator">
        <div class="split-heading"><div><h2>Соберите свой каркас</h2></div></div>
        <div data-frame-constructor-slot></div>
        <dialog class="frame-quote-modal" id="frame-quote-dialog" data-frame-quote-modal aria-labelledby="frame-quote-dialog-title">
          <div class="frame-quote-dialog-shell">
            <header class="frame-quote-dialog-header" data-frame-quote-drag><span class="frame-quote-handle" aria-hidden="true"></span><h2 class="frame-quote-dialog-title" id="frame-quote-dialog-title">Получить расчёт каркаса</h2><button class="frame-quote-close" type="button" data-frame-quote-close aria-label="Закрыть форму расчёта" autofocus>×</button></header>
            <div class="frame-quote-modal-scroll">
        <div class="frame-quote-grid">
          <div class="frame-quote-options">
            <figure class="frame-quote-plan"><div class="frame-quote-plan-view" data-frame-quote-plan></div></figure>
            <input type="hidden" id="frame-package" value="shell">
            <label for="frame-assembly">Способ сборки<select id="frame-assembly"><option>Соберу самостоятельно</option><option>Нужен шеф-монтаж</option><option>Хочу обсудить сборку</option></select></label>
            <label for="frame-foundation">Основание<select id="frame-foundation"><option value="none">Уже есть / рассчитаю отдельно</option><option value="piles">Нужно свайное поле — ориентир 70 000 ₽</option></select></label>
            <label for="frame-region">Регион<select id="frame-region"><option>Московская область</option><option>Тверская область</option><option>Тульская область</option><option>Другой регион</option></select></label>
            <label class="frame-quote-check" for="frame-subfloor"><input type="checkbox" id="frame-subfloor">Добавить черновой пол в расчёт</label>
            <p class="frame-small">Черновой пол, доставку и монтажные работы обсудим отдельно. Основание выбирается с учётом грунта и проекта.</p>
          </div>
          <aside class="frame-quote-contact" id="frame-request">
            <p class="frame-quote-total-label">Условная стоимость каркаса</p><strong class="frame-quote-total" id="frame-quote-price" aria-live="polite">Соберите конфигурацию выше</strong>
          <form class="frame-request-form" data-frame-request-form>
            <label for="frame-organization">Наименование организации <span>(если есть)</span><input id="frame-organization" name="organization" type="text" autocomplete="organization" maxlength="150" placeholder="Название организации"></label>
            <label for="frame-phone">Номер телефона<input id="frame-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="24" placeholder="+7 999 123-45-67" required aria-describedby="frame-phone-error"><span class="frame-field-error" id="frame-phone-error" aria-live="polite"></span></label>
            <input type="hidden" name="calculation" data-frame-request-calculation>
            <button class="button" type="submit">Получить расчёт каркаса</button>
            <p class="frame-small frame-form-status" data-frame-form-status role="status" aria-live="polite"></p>
            <p class="frame-small">Удобнее написать? Выберите мессенджер:</p>
            ${messengerCtas("frame-request-messengers")}
          </form>
          </aside>
        </div>
            </div>
          </div>
        </dialog>
      </section>


      <section class="section frame-documents" aria-labelledby="frame-documents-title">
        <h2 id="frame-documents-title">Патент и сертификат</h2>
        <div class="frame-document-list">
          <a href="asset/documents/patent-246102.pdf" target="_blank" rel="noopener"><img src="asset/documents/patent-246102.jpg" alt="" loading="lazy" width="707" height="1000"><span>Патент на полезную модель № 246102<small>Открыть PDF ↗</small></span></a>
          <a href="asset/documents/certificate.pdf" target="_blank" rel="noopener"><img src="asset/documents/certificate.jpg" alt="" loading="lazy" width="707" height="1000"><span>Сертификат форума «Сильные идеи для нового времени»<small>Открыть PDF ↗</small></span></a>
        </div>
      </section>
      <section class="section faq-section"><div class="faq-layout"><h2>Что входит. Что дальше.</h2><div class="faq-list">
        <details open><summary>За эту цену я получаю готовый дом?</summary><p>Нет, это стоимость секции или комплекта каркаса. Для проживания потребуются остальные этапы: утепление, кровля, инженерные системы и отделка. Состав выбранного комплекта фиксируется в спецификации.</p></details>
        <details><summary>Действительно ничего не нужно резать?</summary><p>Типовые детали каркаса приходят в готовом размере — их не нужно подрезать и подгонять на участке. Для утепления без подрезки используйте размер плит, предусмотренный выбранной комплектацией. Дальнейшая отделка может потребовать раскроя материалов.</p></details>
        <details><summary>Что я получаю вместе с каркасом?</summary><p>Детали выбранного комплекта, инструкцию по сборке, консультации и онлайн-поддержку. Обрешётку, черновой пол и остальные элементы перечислим в спецификации. Сваи оплачиваются отдельно; шеф-монтаж — дополнительная опция.</p></details>
        <details><summary>Можно ли собрать самому?</summary><p>Да, предусмотрена сборка по инструкции с онлайн-поддержкой. До заказа обсудим подготовку, инструменты и нужное число помощников. При необходимости можно заказать шеф-монтаж.</p></details>
        <details><summary>Сколько я сэкономлю на самостоятельной сборке?</summary><p>Вы сокращаете расходы на монтажную бригаду. Конкретную экономию можно определить, сравнив смету со сборкой и без неё для одного и того же проекта.</p></details>
      </div></div></section>
      <section class="final-cta life-final" id="frame-order">
        <img src="asset/img/facades/alta-magnus-forest.jpg" width="1680" height="800" alt="Дом с фасадом из лиственницы у соснового леса" loading="lazy" decoding="async">
        <div><p>Начните с понятного конструктивного этапа.</p><h2>Свой каркас.<br>Свой темп.<br>Свой будущий дом.</h2><a class="button" href="#calculator">Заказать расчёт каркаса</a></div>
      </section>
    </main>${footer("")}
  </div>`;

const variantFour = () => `
  <div class="page theme-four" id="top">
    ${header(4, "Рассчитать дом")}
    <main>
      <section class="pragmatic-hero">
        <div class="pragmatic-copy">
          <p class="hero-label">Дом под участок — с ценой и сроком</p>
          <h1>Подберите дом<br>за 2 минуты</h1>
          <p>Ответьте на четыре вопроса. Сразу покажем модель, ориентир цены, предварительное основание и регион для просмотра.</p>
          <div class="hero-actions"><a class="button" href="#calculator">Начать подбор</a><a class="button button-plain" href="tel:+79858972075">Позвонить: +7 985 897-20-75</a></div>
          <small>Расчёт можно получить в WhatsApp или Telegram — обязательного звонка нет.</small>
        </div>
        <aside class="hero-answer-card">
          <span>Что вы узнаете</span>
          <ul><li><b>01</b>Какая модель подходит по площади</li><li><b>02</b>Сколько стоит домокомплект</li><li><b>03</b>Какое основание рассмотреть</li><li><b>04</b>Сколько займут производство и монтаж</li></ul>
          <div><strong>от 1,7 млн ₽</strong><em>монтаж 7–14 дней</em></div>
        </aside>
      </section>

      ${calculator(4)}

      <section class="compact-value section" id="technology">
        <div class="section-kicker">Что именно вы покупаете</div>
        ${frameBlock()}
        <div class="compact-value-head"><h2>Готовая система,<br>а не набор материалов</h2><p>Все элементы рассчитаны, изготовлены и промаркированы на производстве. На участке дом собирается без подрезок, решений «по месту» и тяжёлой техники.</p></div>
        <div class="value-table">
          <article><span>01</span><div><b>Каркас точной геометрии</b><p>Замковые соединения и заводской раскрой деталей.</p></div></article>
          <article><span>02</span><div><b>Понятная комплектация</b><p>Покажем состав и стоимость каждого раздела сметы.</p></div></article>
          <article><span>03</span><div><b>Основание под участок</b><p>Рекомендуем фундамент по рельефу, грунтам и доступу.</p></div></article>
          <article><span>04</span><div><b>Монтаж с гарантией</b><p>Полный монтаж, шеф-монтаж или инструкция для сборки.</p></div></article>
        </div>
      </section>

      <section class="compact-models section" id="models">
        <div class="section-kicker">Популярные модели</div>
        <div class="compact-value-head"><h2>Три понятных<br>сценария</h2><p>Цены — ориентир за домокомплект. Доставка, основание, монтаж и дополнительные опции показываются отдельными строками.</p></div>
        <div class="model-table">
          ${[models[0], models[2], models[4]].map(model => `<article>
            <img src="${model.image}" alt="${model.name}">
            <div class="model-table-name"><span>${model.area} м²</span><h3>${model.name}</h3><p>${model.note}</p></div>
            <dl><div><dt>Для кого</dt><dd>${model.people} чел.</dd></div><div><dt>Монтаж</dt><dd>${model.time}</dd></div></dl>
            <strong>от ${formatPrice(model.price)}</strong>
            <button class="button button-small select-model" data-area="${model.area}">Рассчитать</button>
          </article>`).join("")}
        </div>
        <p class="models-note">Также доступны АЛЬТА 23, АЛЬТА 33 и баня. Полный каталог пришлём вместе с расчётом.</p>
      </section>

      <section class="compact-process section" id="projects">
        <div class="process-copy"><p class="section-kicker">Как проходит заказ</p><h2>От участка<br>до готового дома</h2><p>Один ответственный процесс без поиска отдельных проектировщиков, поставщиков и бригад.</p><a class="text-link" href="#showrooms">Сначала посмотреть дом <span>↗</span></a></div>
        <ol><li><span>1–2 дня</span><b>Изучаем участок</b><p>Фото, план, подъезд, рельеф и ваши задачи.</p></li><li><span>от 20 дней</span><b>Производим комплект</b><p>Изготавливаем, проверяем и маркируем детали.</p></li><li><span>по графику</span><b>Доставляем</b><p>Подбираем транспорт под доступность участка.</p></li><li><span>7–14 дней</span><b>Монтируем</b><p>Сдаём результат по чек-листу и акту приёмки.</p></li></ol>
      </section>

      <section class="compact-proof section">
        <div class="proof-photo"><img src="asset/img/image%2014.png" alt="Дом АЛЬТА в лесу"><span>Подходит для леса, берега, склона и сложного подъезда</span></div>
        <div class="proof-copy"><p class="section-kicker">Главные ограничения уже учтены</p><h2>Можно ли поставить<br>дом у вас?</h2><div class="proof-list"><div><b>Нет хорошей дороги</b><p>Компактные детали доставляются без автокрана и длинномера.</p></div><div><b>Нельзя заливать бетон</b><p>Небольшой вес позволяет использовать свайное основание.</p></div><div><b>Важно сохранить участок</b><p>Меньше земляных работ, строительного мусора и повреждений ландшафта.</p></div></div><a class="button" href="#calculator">Указать особенности участка</a></div>
      </section>

      <section class="compact-contact section" id="showrooms">
        <div><p class="section-kicker">До оформления заказа</p><h2>Посмотрите дом<br>и получите смету</h2><p>Готовые объекты доступны для просмотра в Московской, Тверской и Тульской областях.</p></div>
        <div class="contact-actions"><a class="button" href="#contacts">Написать нам</a><a class="button button-plain" href="#calculator">Вернуться к расчёту</a><small>Ответим в рабочее время. Можно общаться только в мессенджере.</small></div>
      </section>
    </main>
    ${footer()}
  </div>`;

const templates = { 1: variantOne, 2: variantTwo, 3: variantThree, 4: variantFour };

function currentVariant() {
  const value = Number(document.body.dataset.variant);
  return [1, 2, 3, 4].includes(value) ? value : 1;
}

function render(variant = currentVariant()) {
  document.getElementById("app").innerHTML = templates[variant]();
  document.title = variant === 3 ? "АЛЬТА — каркас для вашего дома" : `ДОМ АЛЬТА — концепция 0${variant}`;
  bindInteractions(variant);
  window.scrollTo({ top: 0, behavior: "instant" });
}

function bindInteractions() {
  document.querySelectorAll('.frame-viewer').forEach(mountFrameViewer);
  bindFrameSales();

  document.querySelectorAll(".choice-row").forEach(row => row.addEventListener("click", event => {
    const button = event.target.closest(".choice");
    if (!button) return;
    row.querySelectorAll(".choice").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    updateCalculation();
  }));
  document.getElementById("region-select")?.addEventListener("change", updateCalculation);
  document.querySelector("[data-copy-calculation]")?.addEventListener("click", async () => {
    const status = document.querySelector("[data-copy-status]");
    try {
      await navigator.clipboard.writeText(calculationMessage());
      status.textContent = "Подбор скопирован. Откройте Telegram и вставьте его в сообщение.";
    } catch {
      status.textContent = "Не удалось скопировать. Напишите нам в Telegram и укажите параметры подбора.";
    }
  });

  document.querySelectorAll(".select-model").forEach(button => button.addEventListener("click", () => {
    const target = document.querySelector(`[data-group="area"] [data-value="${button.dataset.area}"]`);
    target?.click();
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  }));

  document.querySelectorAll("[data-contact-scroll], .showroom-list button").forEach(button => button.addEventListener("click", () => {
    document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth" });
  }));


  setupReveal();
  updateCalculation();
}

function frameQuoteDetails() {
  const value = document.getElementById("frame-package").value;
  const configuration = document.querySelector('[data-frame-constructor]')?.frameConstructor?.snapshot();
  return {
    offer: configuration ? { id:'constructor', title:`Каркас из ${configuration.count} секций`, size:`${(configuration.length / 1000).toLocaleString('ru-RU')} м по осям`, price:configuration.price } : frameOffers.find(offer => offer.id === value) || frameOffers[2],
    configuration,
    assembly: document.getElementById("frame-assembly").value,
    foundation: document.getElementById("frame-foundation").value,
    region: document.getElementById("frame-region").value,
    subfloor: document.getElementById("frame-subfloor").checked,
  };
}

function frameQuotePlan() {
  return document.querySelector('[data-frame-constructor]')?.frameConstructor?.plan() || '';
}

function frameQuoteMessage() {
  const { offer, assembly, foundation, region, subfloor } = frameQuoteDetails();
  const constructorMessage = document.querySelector('[data-frame-constructor]')?.frameConstructor?.message();
  return `Здравствуйте! Прошу рассчитать каркас АЛЬТА. ${constructorMessage || `Комплект: ${offer.title} (${offer.size}), ориентир от ${formatPrice(offer.price)}.`} Сборка: ${assembly}. Основание: ${foundation === "piles" ? "нужно свайное поле, отдельно, ориентир 70 000 ₽" : "уже есть / рассчитаю отдельно"}. Черновой пол: ${subfloor ? "включить в расчёт" : "не выбран"}. Регион: ${region}. Пришлите спецификацию, стоимость доставки и дополнительных работ.\n\nПлан сверху; вход со стороны секции 01:\n${frameQuotePlan()}`;
}

function bindFrameSales() {
  if (!document.getElementById("frame-package")) return;
  const update = () => {
    const plan = document.querySelector("[data-frame-quote-plan]");
    if (plan) plan.innerHTML = document.querySelector('[data-frame-constructor]')?.frameConstructor?.planSvg() || '';
    const message = encodeURIComponent(frameQuoteMessage());
    const { offer, configuration } = frameQuoteDetails();
    document.getElementById("frame-quote-price").textContent = configuration ? formatPrice(offer.price) : 'Соберите конфигурацию выше';
    const calculationField = document.querySelector("[data-frame-request-calculation]");
    if (calculationField) calculationField.value = frameQuoteMessage();
    document.querySelector(".frame-request-messengers a:last-child").href = `${CONTACTS.whatsapp}?text=${message}`;
    document.querySelector(".frame-request-messengers a:first-child").href = `${CONTACTS.telegram}?text=${message}`;
  };
  document.querySelectorAll(".frame-quote-options select, .frame-quote-options input").forEach(field => field.addEventListener("change", update));
  document.querySelectorAll("[data-frame-package]").forEach(button => button.addEventListener("click", () => {
    const offer = frameOffers.find(item => item.id === button.dataset.framePackage);
    if (!offer) return;
    document.getElementById("frame-package").value = offer.id;
    const constructor = document.querySelector('[data-frame-constructor]')?.frameConstructor;
    constructor?.setTypes(offer.types);
    update();
    document.getElementById("calculator").scrollIntoView({ behavior: "smooth" });
  }));
  const page = document.querySelector('.frame-sales');
  page.addEventListener('alta:configuration-change', update);
  const quoteDialog = page.querySelector('[data-frame-quote-modal]');
  const quoteDocument = page.ownerDocument;
  let quoteOpener = null, previousOverflow = '', previousGutter = '';
  const openQuote = opener => {
    if (quoteDialog.open) return;
    update(); quoteOpener = opener;
    previousOverflow = quoteDocument.documentElement.style.overflow;
    previousGutter = quoteDocument.documentElement.style.scrollbarGutter;
    quoteDocument.documentElement.style.overflow = 'hidden';
    quoteDocument.documentElement.style.scrollbarGutter = 'stable';
    quoteDialog.showModal();
    quoteDialog.querySelector('.frame-quote-modal-scroll').scrollTop = 0;
  };
  const closeQuote = () => { if (quoteDialog.open) quoteDialog.close(); };
  quoteDialog.querySelector('[data-frame-quote-close]').addEventListener('click',closeQuote);
  quoteDialog.addEventListener('close', () => {
    quoteDocument.documentElement.style.overflow = previousOverflow;
    quoteDocument.documentElement.style.scrollbarGutter = previousGutter;
    quoteDialog.style.transform = ''; quoteDialog.style.transition = '';
    if (quoteOpener?.isConnected) quoteOpener.focus({ preventScroll:true });
  });
  let backdropDown = false;
  const outsideQuote = event => {
    const rect = quoteDialog.getBoundingClientRect();
    return event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom;
  };
  quoteDialog.addEventListener('pointerdown',event => { backdropDown = event.target === quoteDialog && outsideQuote(event); });
  quoteDialog.addEventListener('click',event => { if (backdropDown && event.target === quoteDialog && outsideQuote(event)) closeQuote(); });
  page.addEventListener('click',event => {
    const trigger = event.target.closest('[data-fc-quote],a[href="#frame-request"],[data-frame-quote-open]');
    if (trigger && page.contains(trigger)) { event.preventDefault(); openQuote(trigger); }
  });
  const quoteDrag = quoteDialog.querySelector('[data-frame-quote-drag]');
  let sheetDrag = null;
  quoteDrag.addEventListener('pointerdown',event => {
    if (!window.matchMedia('(max-width:760px)').matches || event.button !== 0 || event.target.closest('button')) return;
    sheetDrag = { id:event.pointerId, y:event.clientY, delta:0 };
    quoteDrag.setPointerCapture(event.pointerId); quoteDialog.style.transition = 'none';
  });
  quoteDrag.addEventListener('pointermove',event => {
    if (!sheetDrag || sheetDrag.id !== event.pointerId) return;
    sheetDrag.delta = Math.max(0,event.clientY-sheetDrag.y);
    quoteDialog.style.transform = `translateY(${sheetDrag.delta}px)`;
  });
  const endSheetDrag = event => {
    if (!sheetDrag || sheetDrag.id !== event.pointerId) return;
    const delta = sheetDrag.delta; sheetDrag = null;
    if (event.type !== 'pointercancel' && delta>80) closeQuote();
    else { quoteDialog.style.transition = 'transform 150ms ease-out'; quoteDialog.style.transform = ''; }
  };
  quoteDrag.addEventListener('pointerup',endSheetDrag);
  quoteDrag.addEventListener('pointercancel',endSheetDrag);

  const mountConstructor = () => {
    const slot = page.querySelector('[data-frame-constructor-slot]');
    if (!page.isConnected || !slot || !window.AltaFrameConstructor || slot.querySelector('[data-frame-constructor]')) return;
    slot.innerHTML = window.AltaFrameConstructor.block();
    window.AltaFrameConstructor.mount(slot.querySelector('[data-frame-constructor]'));
    update();
  };
  document.addEventListener('alta:constructor-ready', mountConstructor, { once:true });
  mountConstructor();
  // Resolve local anchors before the page's base URL; Tilda's form may be outside this block.
  document.querySelectorAll(".frame-sales a[href^='#']").forEach(link => link.addEventListener("click", event => {
    const hash = link.getAttribute("href");
    if (hash === "#frame-request") return;
    const name = hash.slice(1);
    const target = document.querySelector(".frame-sales").querySelector(hash)
      || link.ownerDocument.getElementById(name)
      || link.ownerDocument.getElementsByName(name)[0];
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  }));
  update();
  bindFrameRequestForm();
}

function bindFrameRequestForm() {
  const form = document.querySelector('[data-frame-request-form]');
  if (!form) return;
  const phone = form.elements.phone;
  const phoneError = form.querySelector('.frame-field-error');
  const status = form.querySelector('[data-frame-form-status]');
  const submit = form.querySelector('[type="submit"]');
  let sending = false;
  const normalizedPhone = () => {
    let digits = phone.value.replace(/\D/g, '');
    if (digits.length === 10) digits = '7' + digits;
    if (digits.length === 11 && digits[0] === '8') digits = '7' + digits.slice(1);
    return '+' + digits;
  };
  phone.addEventListener('input', () => {
    phone.setCustomValidity(''); phone.removeAttribute('aria-invalid');
    phoneError.textContent = ''; status.textContent = '';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    const digits = normalizedPhone().slice(1);
    if (!/^[1-9]\d{9,14}$/.test(digits)) {
      phoneError.textContent = 'Введите телефон с кодом страны, например +7 999 123-45-67.';
      phone.setAttribute('aria-invalid', 'true');
      phone.focus(); return;
    }
    // Configure at any time via window.DOMALTA_FORM; never put secret keys here.
    const config = window.DOMALTA_FORM || {};
    if (typeof config.submit !== 'function' && !config.endpoint) {
      status.textContent = 'Отправка формы пока недоступна. Напишите нам в мессенджере ниже.';
      return;
    }
    const { offer, assembly, foundation, region, subfloor, configuration } = frameQuoteDetails();
    const payload = {
      form: 'alta-frame-request', variant: 3,
      organization: form.elements.organization.value.trim(), phone: normalizedPhone(),
      packageId: offer.id, packageName: offer.title, size: offer.size,
      priceFrom: offer.price, assembly, foundation, region, subfloor,
      configuration, framePlan:frameQuotePlan(), pricesDemo: Boolean(configuration?.demoPrices),
      calculation: frameQuoteMessage(), pageUrl: window.location.href,
    };
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);
    sending = true; submit.disabled = true; form.setAttribute('aria-busy', 'true');
    status.textContent = 'Отправляем запрос…';
    try {
      const operation = async () => {
        if (typeof config.submit === 'function') return config.submit(payload, { signal:controller.signal, form });
        const response = await fetch(config.endpoint, {
          method:'POST', headers:{ 'Content-Type':'application/json' },
          body:JSON.stringify(payload), signal:controller.signal,
        });
        if (!response.ok) throw new Error('Submission rejected');
        return response.json();
      };
      const aborted = new Promise((_, reject) => controller.signal.addEventListener('abort', () => reject(new Error('Submission timed out')), { once:true }));
      const result = await Promise.race([operation(), aborted]);
      if (result?.success !== true) throw new Error('Submission not confirmed');
      status.textContent = 'Запрос отправлен. Свяжемся с вами для уточнения комплектации.';
      form.elements.organization.value = ''; phone.value = '';
    } catch {
      status.textContent = 'Не удалось подтвердить отправку. Попробуйте ещё раз или напишите в мессенджере. Введённые данные сохранены.';
    } finally {
      window.clearTimeout(timer); sending = false; submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
}

function calculationDetails() {
  const area = Number(document.querySelector('[data-group="area"] .active')?.dataset.value || 28);
  const site = document.querySelector('[data-group="site"] .active')?.dataset.value || "Обычный";
  const purpose = document.querySelector('[data-group="purpose"] .active')?.dataset.value || "Для себя";
  const region = document.getElementById("region-select")?.value || "Московская область";
  const model = models.find(item => item.area === area) || models[2];
  const bases = { "Обычный": "Винтовые сваи", "Лес": "Точечные винтовые сваи", "Берег": "Сваи по геологии", "Склон": "Разновысотное свайное поле", "Сложный подъезд": "Сваи ручного монтажа" };
  return { area, site, purpose, region, model, base: bases[site] };
}

function calculationMessage() {
  const { area, site, purpose, region, model, base } = calculationDetails();
  const estimate = purpose === "Баня" ? "Баню прошу рассчитать отдельно." : `Ориентир: ${model.name}, домокомплект от ${formatPrice(model.price)}.`;
  return `Здравствуйте! Хочу обсудить подбор АЛЬТА. Участок: ${site}; назначение: ${purpose}; площадь: ${area} м²; регион: ${region}. ${estimate} Предварительное основание: ${base}. Подскажите комплектацию, доставку и монтаж.`;
}

function updateCalculation() {
  const { purpose, region, model, base } = calculationDetails();
  const isBath = purpose === "Баня";
  const el = id => document.getElementById(id);
  if (!el("result-model")) return;
  el("result-model").textContent = isBath ? "Баня — уточним проект" : model.name;
  el("result-price").textContent = isBath ? "Отдельный расчёт" : `от ${formatPrice(model.price)}`;
  el("result-production").textContent = isBath ? "Уточним" : productionTime;
  el("result-time").textContent = isBath ? "Уточним" : model.time;
  el("result-purpose").textContent = purpose;
  el("result-base").textContent = base;
  el("result-showroom").textContent = region === "Другой регион" ? "Уточним по вашему городу" : region;
  el("result-note").textContent = isBath ? "Для бани нужна отдельная комплектация и смета. Основание подтвердим после изучения участка." : "Основание подтвердим после изучения грунта и участка. Доставка и монтаж рассчитываются отдельно.";
  el("result-image").src = model.image;
  el("result-image").parentElement.hidden = isBath;
  document.querySelector("[data-calculator-whatsapp]").href = `${CONTACTS.whatsapp}?text=${encodeURIComponent(calculationMessage())}`;
  document.querySelector("[data-copy-status]").textContent = "WhatsApp откроется с вашим подбором. В Telegram вставьте скопированный текст.";
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(item => observer.observe(item));
}

render();
