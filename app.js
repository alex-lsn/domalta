const models = [
  { name: "АЛЬТА 19", area: 19, people: "1–2", time: "7–10 дней", price: 1700000, image: "asset/img/image%201.png", note: "Студия для двоих" },
  { name: "АЛЬТА 23", area: 23, people: "2–3", time: "7–10 дней", price: 2000000, image: "asset/img/image%2014.png", note: "Дом или гостевой модуль" },
  { name: "АЛЬТА 28", area: 28, people: "2–4", time: "9–12 дней", price: 2200000, image: "asset/img/image%206.png", note: "Спальня и кухня-гостиная" },
  { name: "АЛЬТА 33", area: 33, people: "3–4", time: "10–14 дней", price: 2500000, image: "asset/img/image%2011.png", note: "Для семьи и круглого года" },
  { name: "АЛЬТА 42", area: 42, people: "4–6", time: "10–14 дней", price: 3100000, image: "asset/img/image%203.png", note: "Две спальни и панорамная гостиная" },
];

const formatPrice = value => new Intl.NumberFormat("ru-RU").format(value) + " ₽";

const logo = `
  <a class="logo" href="#top" aria-label="ДОМ АЛЬТА — наверх">
    <svg viewBox="0 0 44 44" aria-hidden="true"><path d="M5 20 22 5l17 15v18H5V20Z"/><path d="M15 38V23h14v15M22 5v18"/></svg>
    <span><b>ДОМ</b> АЛЬТА</span>
  </a>`;

const selector = active => `
  <div class="concept-bar" aria-label="Выбор концепции">
    <span class="concept-caption">4 версии главной</span>
    ${[
      [1, "Подбор под участок", "Участок"],
      [2, "Инженерная уверенность", "Технология"],
      [3, "Жизнь и доход", "Жизнь"],
      [4, "Коротко и по делу", "По делу"],
    ].map(([id, label, short]) => `<button class="concept-pill ${active === id ? "active" : ""}" data-variant="${id}" data-short="${short}"><i>0${id}</i><span>${label}</span></button>`).join("")}
  </div>`;

const header = (active, cta = "Подобрать дом") => `
  ${selector(active)}
  <header class="site-header">
    ${logo}
    <nav aria-label="Основная навигация">
      <a href="#models">Модели</a><a href="#technology">Технология</a><a href="#projects">Объекты</a><a href="#showrooms">Где посмотреть</a>
    </nav>
    <a class="header-phone" href="tel:+79858972075">+7 985 897-20-75</a>
    <a class="button button-small" href="#calculator">${cta}</a>
  </header>`;

const footer = () => `
  <footer class="footer" id="contacts">
    <div>${logo}<p>Готовая система дома для любого участка.</p></div>
    <div><span>Отдел продаж</span><a href="tel:+79858972075">+7 985 897-20-75</a><a href="mailto:office@domalta.ru">office@domalta.ru</a></div>
    <div><span>Производство</span><p>Московская область<br>Работаем по всей России</p></div>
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
      <div class="calculator-head"><h2>${title}</h2><p>Четыре ответа — и вы увидите модель, бюджет, срок и рекомендуемое основание.</p></div>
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
          <dl><div><dt>Домокомплект</dt><dd id="result-price">от 2 200 000 ₽</dd></div><div><dt>Производство и монтаж</dt><dd id="result-time">9–12 дней</dd></div><div><dt>Основание</dt><dd id="result-base">Винтовые сваи</dd></div><div><dt>Ближайший просмотр</dt><dd id="result-showroom">Московская область</dd></div></dl>
          <button class="button button-wide lead-action">Получить расчёт и комплектацию</button><p class="microcopy">Отправим в WhatsApp или Telegram. Звонок не обязателен.</p>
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
      <section class="section system-section" id="technology"><div class="section-kicker">Не набор материалов, а система</div><div class="system-grid"><div><h2>Всё уже рассчитано<br>до миллиметра</h2><p>Каждая деталь вырезана на производстве и подходит к соседней. На участке не приходится решать, как стыковать, подрезать и усиливать конструкцию.</p><div class="system-points"><div><i>01</i><b>Замковая прочность</b><span>Соединения работают вместе и держат расчётные снеговые и ветровые нагрузки.</span></div><div><i>02</i><b>Точная геометрия</b><span>Станок задаёт форму деталей — влияние человеческой ошибки сведено к минимуму.</span></div><div><i>03</i><b>Тёплый контур</b><span>Нет случайных щелей и мостиков холода; утепление подбирается под ваш климат.</span></div></div></div><div class="frame-visual"><div class="frame-house"><span class="roof-a"></span><span class="roof-b"></span><span class="beam b1"></span><span class="beam b2"></span><span class="beam b3"></span><span class="beam b4"></span><span class="beam b5"></span><span class="beam b6"></span></div><div class="drawing-note n1">точные пазы</div><div class="drawing-note n2">лёгкие детали</div><div class="drawing-note n3">заводская маркировка</div></div></div></section>
      <section class="section models-section" id="models"><div class="section-kicker">Модели с понятной ценой</div><div class="split-heading"><h2>От первого дома<br>до семейного</h2><p>В базовый ориентир входит готовый домокомплект. Основание, доставка и монтаж рассчитываются отдельно — прозрачно, одной сметой.</p></div>${modelCards(5)}</section>
      <section class="case-section"><div class="case-photo"><img src="asset/img/image%2021.png" alt="АЛЬТА на снежном труднодоступном участке"></div><div class="case-copy"><p class="section-kicker">Сценарий сложного участка</p><h2>«Другие отказались строить.<br>Мы нашли решение»</h2><p>Нет удобной дороги, участок на склоне или техника повреждает ландшафт? Детали можно перевозить небольшими партиями, а лёгкое основание монтировать без буровой установки.</p><div class="case-stats"><div><b>Без дороги</b><span>компактная доставка</span></div><div><b>10–14 дней</b><span>типовой срок монтажа</span></div><div><b>Без бетона</b><span>свайное основание</span></div></div><a class="text-link light" href="#calculator">Обсудить мой участок <span>↗</span></a></div></section>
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
      <section class="tech-core" id="technology"><div class="tech-core-visual"><div class="grid-bg"></div><div class="frame-house large"><span class="roof-a"></span><span class="roof-b"></span><span class="beam b1"></span><span class="beam b2"></span><span class="beam b3"></span><span class="beam b4"></span><span class="beam b5"></span><span class="beam b6"></span></div><div class="tech-callout c1"><b>0,5 мм</b><span>точность изготовления</span></div><div class="tech-callout c2"><b>400 кг/м²</b><span>ориентир снеговой нагрузки*</span></div><div class="tech-callout c3"><b>3 человека</b><span>для монтажа каркаса</span></div></div><div class="tech-core-copy"><p class="section-kicker">Конструкция под контролем</p><h2>Почему дом<br>не «поведёт»</h2><div class="tech-list"><article><span>01</span><div><h3>Жёсткость узлов</h3><p>Шип-паз соединяет элементы в единую пространственную систему. Нагрузка распределяется по всему каркасу.</p></div></article><article><span>02</span><div><h3>Нет случайных щелей</h3><p>Программная раскройка и повторяемость деталей защищают геометрию и тепловой контур.</p></div></article><article><span>03</span><div><h3>Лёгкое основание</h3><p>Небольшой вес позволяет использовать винтовые сваи и обходиться без бетонных работ.</p></div></article></div><small>* Точный расчёт выполняется для проекта, региона и выбранной комплектации.</small></div></section>
      ${calculator(2)}
      <section class="section assembly-section"><div class="section-kicker">От файла до готового дома</div><h2>Один процесс.<br>Одна ответственность.</h2><div class="assembly-flow"><article><b>01</b><h3>Проектируем</h3><p>Учитываем участок, регион, режим проживания и вид из окна.</p></article><article><b>02</b><h3>Изготавливаем</h3><p>Вырезаем, проверяем и маркируем каждую деталь на производстве.</p></article><article><b>03</b><h3>Доставляем</h3><p>Компактным транспортом — вплоть до лодки или квадроцикла.</p></article><article><b>04</b><h3>Собираем</h3><p>Шеф-монтаж или полный монтаж с актом приёмки и гарантией.</p></article></div></section>
      <section class="section models-section tech-models" id="models"><div class="section-kicker">Типовые решения</div><div class="split-heading"><h2>Проверенные размеры.<br>Гибкая комплектация.</h2><p>Выбирайте не набор досок, а понятный состав результата: каркас, тёплый контур или дом с готовой отделкой.</p></div>${modelCards(4)}</section>
      <section class="section quality-section"><div class="quality-copy"><p class="section-kicker">Контроль качества</p><h2>Проверяем не дом в конце,<br>а каждый этап до него</h2><div class="quality-grid"><div><b>Входной контроль</b><span>материалы и влажность</span></div><div><b>Геометрия</b><span>детали после раскроя</span></div><div><b>Комплектность</b><span>маркировка и упаковка</span></div><div><b>Монтаж</b><span>чек-лист и акт приёмки</span></div></div></div><div class="quality-photo"><img src="asset/img/image%2025.png" alt="Точная фанерная отделка интерьера"><div class="stamp">QC<br><b>04/04</b><span>проверено</span></div></div></section>
      <section class="section showrooms dark-showrooms" id="showrooms"><div><p class="section-kicker">Проверьте сами</p><h2>Увидеть узлы.<br>Потрогать материалы.</h2><p>Запишитесь на просмотр готового дома в Московской, Тверской или Тульской области.</p></div><div class="showroom-list"><button><span>МО</span><b>Московская область</b><i>выбрать время ↗</i></button><button><span>ТВ</span><b>Тверская область</b><i>выбрать время ↗</i></button><button><span>ТЛ</span><b>Тульская область</b><i>выбрать время ↗</i></button></div></section>
      ${faq()}
      <section class="final-cta tech-final"><div class="tech-final-grid"></div><div><p>Получите состав комплектации, логистику и монтаж одной сметой.</p><h2>Сначала расчёт.<br>Потом решение.</h2><a class="button" href="#calculator">Получить смету</a></div></section>
    </main>${footer()}
  </div>`;

const variantThree = () => `
  <div class="page theme-three" id="top">
    ${header(3, "Найти свой формат")}
    <main>
      <section class="life-hero"><img class="life-hero-bg" src="asset/img/image%206.png" alt="Дом АЛЬТА среди гор"><div class="life-overlay"></div><div class="life-copy"><p class="hero-label">Дом для жизни, отдыха и дохода</p><h1>Ближе к тому,<br>ради чего вы<br><em>выбрали участок.</em></h1><p>Тёплый дом с панорамным видом, готовый к жизни через 7–14 дней монтажа.</p><div class="hero-actions"><a class="button" href="#formats">Выбрать сценарий</a><a class="button button-frost" href="#showrooms">Приехать на просмотр</a></div></div><div class="hero-quote"><span>01 / 03</span><p>«Мы не меняли участок под дом. Дом точно встал между соснами»</p><b>Объект в Тверской области</b></div></section>
      <section class="section format-section" id="formats"><div class="section-kicker">Начните не с метров, а с цели</div><h2>Как дом будет<br>работать для вас?</h2><div class="format-tabs"><button class="format-card active" data-format="life"><span>01</span><h3>Жить самим</h3><p>Тёплый, тихий и понятный в обслуживании дом на одном уровне.</p><i>от 2,2 млн ₽</i></button><button class="format-card" data-format="guest"><span>02</span><h3>Принимать гостей</h3><p>Отдельное пространство, которое не превращает участок в стройку.</p><i>от 1,7 млн ₽</i></button><button class="format-card" data-format="rent"><span>03</span><h3>Сдавать в аренду</h3><p>Быстрый запуск, выразительная архитектура и возможность масштабирования.</p><i>от 2,0 млн ₽</i></button></div><div class="format-result"><div><p id="format-eyebrow">Для пары или небольшой семьи</p><h3 id="format-title">АЛЬТА 28 — всё нужное на 28 м²</h3><ul id="format-list"><li>Отдельная спальня</li><li>Кухня-гостиная с панорамным окном</li><li>Тёплая комплектация для круглого года</li></ul><a class="text-link" href="#calculator">Собрать свою комплектацию <span>↗</span></a></div><img id="format-image" src="asset/img/image%2026.png" alt="Интерьер выбранного формата"></div></section>
      <section class="view-section"><div class="view-copy"><p class="section-kicker">Площадь — внутри. Пространство — снаружи.</p><h2>Вид становится<br>частью интерьера</h2><p>Сориентируем панорамное окно на сильную сторону участка и предложим посадку дома, которая сохраняет приватность.</p></div><div class="view-gallery"><figure><img src="asset/img/image%2023.png" alt="Интерьер с деревянной кухней"><figcaption>готовая кухня</figcaption></figure><figure class="tall"><img src="asset/img/image%2026.png" alt="Светлый интерьер АЛЬТА"><figcaption>естественный свет</figcaption></figure><figure><img src="asset/img/image%2024.png" alt="Фанерная кухня"><figcaption>натуральные материалы</figcaption></figure></div></section>
      <section class="section story-section" id="projects"><div class="story-head"><p class="section-kicker">Дом там, где хочется просыпаться</p><h2>Не ограничивайте<br>идею подъездной дорогой</h2></div><div class="story-strip"><article><img src="asset/img/image%2014.png" alt="Дом в зимнем лесу"><div><span>Лес</span><p>Точечное основание между деревьями</p></div></article><article><img src="asset/img/image%2020.png" alt="Дом на воде"><div><span>Вода</span><p>Доставка деталей на катере</p></div></article><article><img src="asset/img/image%2016.png" alt="Дом у горного ручья"><div><span>Склон</span><p>Минимум земляных работ</p></div></article><article><img src="asset/img/image%202.png" alt="Дом в снегу"><div><span>Север</span><p>Комплектация под климат</p></div></article></div></section>
      <section class="investment-section"><div class="investment-photo"><img src="asset/img/image%2019.png" alt="Уединённый дом у воды"><span>Можно начать с одного дома</span></div><div class="investment-copy"><p class="section-kicker">Для туристических проектов</p><h2>Запускайте место,<br>а не стройку</h2><p>Один типовой дом помогает проверить спрос. Когда формат работает, жилое пространство увеличивается стыковкой новых секций или добавлением домов на участке.</p><div class="payback-card"><span>Пример сценария*</span><div><b>АЛЬТА 23</b><strong>от 2,0 млн ₽</strong></div><div><b>Средний тариф</b><strong>9 000 ₽ / ночь</strong></div><div><b>Загрузка</b><strong>15 ночей / мес.</strong></div><div class="payback-total"><b>Валовая выручка</b><strong>≈ 1,62 млн ₽ / год</strong></div><small>* Иллюстративный расчёт без учёта расходов, налогов, сезонности и стоимости участка.</small></div></div></section>
      <section class="section models-section life-models" id="models"><div class="section-kicker">Коллекция АЛЬТА</div><div class="split-heading"><h2>Дом растёт<br>вместе с планами</h2><p>Начните с компактного формата, добавьте террасу, вторую спальню или соседний гостевой модуль.</p></div>${modelCards(5)}</section>
      ${calculator(3)}
      <section class="section promise-section" id="technology"><p class="section-kicker">Красивый снаружи. Продуманный внутри.</p><h2>Спокойствие строится<br>из конкретных решений</h2><div class="promise-grid"><article><b>7–14 дней</b><span>монтаж без месяцев строительного быта</span></article><article><b>Одна смета</b><span>домокомплект, доставка и монтаж по разделам</span></article><article><b>Точный каркас</b><span>заводские детали собираются без подгонки</span></article><article><b>Выбор участия</b><span>полный монтаж, шеф-монтаж или сборка по инструкции</span></article></div></section>
      <section class="showroom-visual" id="showrooms"><img src="asset/img/image%2013.png" alt="Дом АЛЬТА в зимнем лесу"><div class="showroom-card"><p class="section-kicker">Лучше один раз войти</p><h2>Выберите дом<br>для просмотра</h2><p>Московская · Тверская · Тульская области</p><button class="button lead-action">Найти ближайший объект</button><small>Покажем площадь, отделку и конструктивные узлы.</small></div></section>
      ${faq()}
      <section class="final-cta life-final"><img src="asset/img/image%2010.png" alt="Яркий дом АЛЬТА в природе"><div><p>Участок уже есть. Сценарий жизни — тоже.</p><h2>Подберём дом,<br>который их соединит.</h2><a class="button" href="#calculator">Найти свой формат</a></div></section>
    </main>${footer()}
  </div>`;

const variantFour = () => `
  <div class="page theme-four" id="top">
    ${header(4, "Рассчитать дом")}
    <main>
      <section class="pragmatic-hero">
        <div class="pragmatic-copy">
          <p class="hero-label">Дом под участок — с ценой и сроком</p>
          <h1>Подберите дом<br>за 2 минуты</h1>
          <p>Ответьте на четыре вопроса. Сразу покажем подходящую модель, ориентировочную стоимость, основание и ближайший дом для просмотра.</p>
          <div class="hero-actions"><a class="button" href="#calculator">Начать подбор</a><a class="button button-plain" href="tel:+79858972075">Позвонить: +7 985 897-20-75</a></div>
          <small>Расчёт можно получить в WhatsApp или Telegram — обязательного звонка нет.</small>
        </div>
        <aside class="hero-answer-card">
          <span>Что вы узнаете</span>
          <ul><li><b>01</b>Какая модель подходит участку</li><li><b>02</b>Сколько стоит комплектация</li><li><b>03</b>Какое потребуется основание</li><li><b>04</b>Когда дом будет готов</li></ul>
          <div><strong>от 1,7 млн ₽</strong><em>монтаж 7–14 дней</em></div>
        </aside>
      </section>

      ${calculator(4)}

      <section class="compact-value section" id="technology">
        <div class="section-kicker">Что именно вы покупаете</div>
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
        <div class="proof-copy"><p class="section-kicker">Главные ограничения уже учтены</p><h2>Можно ли поставить<br>дом у вас?</h2><div class="proof-list"><div><b>Нет хорошей дороги</b><p>Компактные детали доставляются без автокрана и длинномера.</p></div><div><b>Нельзя заливать бетон</b><p>Небольшой вес позволяет использовать свайное основание.</p></div><div><b>Важно сохранить участок</b><p>Меньше земляных работ, строительного мусора и повреждений ландшафта.</p></div></div><a class="button" href="#calculator">Проверить мой участок</a></div>
      </section>

      <section class="compact-contact section" id="showrooms">
        <div><p class="section-kicker">До оформления заказа</p><h2>Посмотрите дом<br>и получите смету</h2><p>Готовые объекты доступны для просмотра в Московской, Тверской и Тульской областях.</p></div>
        <div class="contact-actions"><button class="button lead-action">Выбрать дом для просмотра</button><a class="button button-plain" href="#calculator">Вернуться к расчёту</a><small>Ответим в рабочее время. Можно общаться только в мессенджере.</small></div>
      </section>
    </main>
    ${footer()}
  </div>`;

const templates = { 1: variantOne, 2: variantTwo, 3: variantThree, 4: variantFour };

function currentVariant() {
  const params = new URLSearchParams(window.location.search);
  const value = Number(params.get("variant"));
  return [1, 2, 3, 4].includes(value) ? value : 1;
}

function render(variant = currentVariant()) {
  document.getElementById("app").innerHTML = templates[variant]();
  document.title = `ДОМ АЛЬТА — концепция 0${variant}`;
  bindInteractions(variant);
  window.scrollTo({ top: 0, behavior: "instant" });
}

function bindInteractions(activeVariant) {
  document.querySelectorAll("[data-variant]").forEach(button => button.addEventListener("click", () => {
    const variant = Number(button.dataset.variant);
    history.pushState({}, "", `${location.pathname}?variant=${variant}`);
    render(variant);
  }));

  document.querySelectorAll(".choice-row").forEach(row => row.addEventListener("click", event => {
    const button = event.target.closest(".choice");
    if (!button) return;
    row.querySelectorAll(".choice").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    updateCalculation();
  }));
  document.getElementById("region-select")?.addEventListener("change", updateCalculation);

  document.querySelectorAll(".select-model").forEach(button => button.addEventListener("click", () => {
    const target = document.querySelector(`[data-group="area"] [data-value="${button.dataset.area}"]`);
    target?.click();
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth" });
  }));

  document.querySelectorAll(".lead-action, .showroom-list button").forEach(button => button.addEventListener("click", () => showToast("Готово — в рабочей версии здесь откроется короткая форма связи в WhatsApp или Telegram.")));

  document.querySelectorAll(".format-card").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".format-card").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const formats = {
      life: ["Для пары или небольшой семьи", "АЛЬТА 28 — всё нужное на 28 м²", ["Отдельная спальня", "Кухня-гостиная с панорамным окном", "Тёплая комплектация для круглого года"], "asset/img/image%2026.png"],
      guest: ["Для гостей и близких", "АЛЬТА 19 — отдельный мир на 19 м²", ["Комфорт для двух человек", "Готовая ванная и мини-кухня", "Монтаж от 7 дней"], "asset/img/image%2023.png"],
      rent: ["Для посуточной аренды", "АЛЬТА 23 — быстрый запуск объекта", ["Выразительная архитектура", "Понятная комплектация и срок", "Легко повторить на участке"], "asset/img/image%2024.png"],
    };
    const [eyebrow, title, list, image] = formats[button.dataset.format];
    document.getElementById("format-eyebrow").textContent = eyebrow;
    document.getElementById("format-title").textContent = title;
    document.getElementById("format-list").innerHTML = list.map(item => `<li>${item}</li>`).join("");
    document.getElementById("format-image").src = image;
  }));

  setupReveal();
  updateCalculation();
}

function updateCalculation() {
  const area = Number(document.querySelector('[data-group="area"] .active')?.dataset.value || 28);
  const site = document.querySelector('[data-group="site"] .active')?.dataset.value || "Обычный";
  const region = document.getElementById("region-select")?.value || "Московская область";
  const model = models.find(item => item.area === area) || models[2];
  const bases = { "Обычный": "Винтовые сваи", "Лес": "Точечные винтовые сваи", "Берег": "Сваи по геологии", "Склон": "Разновысотное свайное поле", "Сложный подъезд": "Сваи ручного монтажа" };
  const el = id => document.getElementById(id);
  if (!el("result-model")) return;
  el("result-model").textContent = model.name;
  el("result-price").textContent = `от ${formatPrice(model.price)}`;
  el("result-time").textContent = model.time;
  el("result-base").textContent = bases[site];
  el("result-showroom").textContent = region === "Другой регион" ? "Подберём после города" : region;
  el("result-image").src = model.image;
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach(item => observer.observe(item));
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 4200);
}

window.addEventListener("popstate", () => render());
render();
