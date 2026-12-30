function frameConstructorBlock() {
  return `<div class="fc-shell" data-frame-constructor>
    <div class="fc-workspace"><div class="fc-main">
      <div class="fc-stage" data-fc-stage data-view="3d"><div class="fc-scene-window">
        <div class="fc-toolbar"><div class="fc-view-switch" role="group" aria-label="Вид каркаса"><button type="button" data-fc-view="3d" aria-pressed="true">3D вид</button><button type="button" data-fc-view="plan" aria-pressed="false">План</button></div></div>
        <button class="fc-dimension-toggle" type="button" data-fc-dimensions aria-pressed="true">Размеры, мм</button>
        <div class="fc-render" data-fc-render aria-label="Трёхмерная модель каркаса"></div><div class="fc-plan" data-fc-plan hidden></div>
        <p class="fc-loading" data-fc-loading>Загружаем 3D-каркас…</p>
        <div class="fc-stage-footer"><div class="fc-camera-controls" data-fc-camera-controls><button type="button" data-fc-zoom="in" aria-label="Приблизить модель">+</button><button type="button" data-fc-zoom="out" aria-label="Отдалить модель">−</button></div></div>
      </div>
      <div class="fc-editor-toolbar"><button class="fc-add" type="button" data-fc-add aria-label="Добавить секцию после выбранной"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>Добавить секцию</span></button></div>
      <div class="fc-editor-carousel" data-fc-editor-carousel role="region" aria-label="Карточки секций" aria-roledescription="карусель"><button class="fc-section-nav fc-section-prev" type="button" data-fc-section-nav="prev" aria-label="Предыдущая секция"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m14 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="fc-editor-window" data-fc-editor-window><div class="fc-editor-track" data-fc-editor-track></div></div><button class="fc-section-nav fc-section-next" type="button" data-fc-section-nav="next" aria-label="Следующая секция"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m10 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div><div class="fc-pagination" data-fc-pagination role="group" aria-label="Секции: количество и выбор"></div></div>
      <p class="fc-limit" data-fc-limit role="status" aria-live="polite"></p>
    </div>
      <div class="fc-summary" role="complementary" aria-label="Параметры и стоимость каркаса"><details class="fc-presets"><summary>Готовые решения<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><div class="fc-presets-content"><p>Выберите основу и настройте каркас под себя</p><div class="fc-preset-buttons" role="group" aria-label="Готовые решения">${AltaFrameModel.PRESETS.map(p => `<button type="button" data-fc-preset="${p.id}" aria-pressed="false">${p.name}</button>`).join('')}</div><p data-fc-preset-label aria-live="polite"></p></div></details><div class="fc-metrics"><div><span>Длина по осям</span><strong data-fc-length></strong></div><div><span>Максимальная ширина</span><strong data-fc-width></strong></div><div><span>Внутренняя площадь</span><strong data-fc-area></strong></div><div><span>Количество секций</span><strong data-fc-count></strong></div></div><div class="fc-total"><div><span>Стоимость каркаса</span><strong data-fc-total aria-live="polite"></strong></div><button class="button" type="button" data-fc-quote aria-haspopup="dialog" aria-controls="frame-quote-dialog">Получить расчёт ↗</button></div></div>
    </div>
    <span class="fc-announcement" data-fc-status role="status" aria-live="polite"></span>
  </div>`;
}

function mountFrameConstructor(root) {
  if (!root || root.frameConstructor) return root?.frameConstructor;
  const M = AltaFrameModel, money = value => `${value.toLocaleString('ru-RU')} ₽`;
  const storageKey = 'domalta-frame-constructor-v1';
  let nextId = 1, selected = 0, sections = ['both', 'both', 'none', 'none'].map(type => ({ id: nextId++, type }));
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved) && saved.length > 0 && saved.length <= M.MAX_SECTIONS && saved.every(s => s && M.isType(s.type))) {
      sections = saved.map(s => ({ id: nextId++, type: s.type }));
    }
  } catch (_) { /* Browser-local persistence is optional. */ }
  const q = selector => root.querySelector(selector);
  const icon = type => {
    const { left, right } = M.TYPES[type];
    return `<svg viewBox="${left && !right ? -12 : right && !left ? 12 : 0} 0 100 45" aria-hidden="true"><path d="M30 40V17L50 8L70 17V40Z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>${left ? '<path d="M30 17L6 28V40H30" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' : ''}${right ? '<path d="M70 17L94 28V40H70" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>' : ''}</svg>`;
  };
  const labels = { none:'Без крыльев', left:'Крыло слева', right:'Крыло справа', both:'Два крыла' };
  let viewer = null, disposed = false, view = '3d', failed3d = false;
  const editorWindow = q('[data-fc-editor-window]'), editorTrack = q('[data-fc-editor-track]');
  const mobileEditor = window.matchMedia('(max-width:760px)'), reducedMotion = window.matchMedia('(prefers-reduced-motion:reduce)');
  let editorTimer = 0, editorMoving = false, queuedDirection = 0, suppressEditorClickUntil = 0;
  const wrapSection = index => (index + sections.length) % sections.length;
  function editorPosition() {
    const card = editorTrack.firstElementChild;
    if (!card) return { base:0, step:0 };
    const width = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(editorTrack).columnGap) || 0;
    return { base:(editorWindow.clientWidth-width)/2-width-gap, step:width+gap };
  }
  function placeEditor(offset = 0, animate = false, duration = 200) {
    editorTrack.style.transition = animate && !reducedMotion.matches ? `transform ${duration}ms cubic-bezier(.22,.7,.25,1)` : 'none';
    editorTrack.style.transform = `translate3d(${editorPosition().base+offset}px,0,0)`;
  }
  function renderEditor(indices = null, activePosition = 1) {
    clearTimeout(editorTimer); editorMoving = false; queuedDirection = 0;
    q('[data-fc-editor-carousel]').classList.remove('fc-editor-moving');
    const neighbours = indices || [wrapSection(selected-1), selected, wrapSection(selected+1)];
    editorTrack.innerHTML = neighbours.map((index, position) => {
      const row = sections[index], active = position === activePosition, number = String(index+1).padStart(2,'0');
      return `<article class="fc-editor${active ? ' fc-editor-active' : ''}" data-fc-editor-section="${index}" ${active ? 'data-fc-active-card' : 'aria-hidden="true" inert'} role="group" aria-label="Секция ${index+1}"><div class="fc-selection"><div class="fc-selected-line"><h3 ${active ? 'data-fc-selected-title' : ''}>Секция ${number}</h3></div><div class="fc-actions" ${sections.length === 1 ? 'hidden' : ''}><button type="button" data-fc-remove aria-label="Удалить выбранную секцию" ${sections.length === 1 ? 'disabled' : ''}><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M3 6h18M9 6V4h6v2M5 6l1 14h12l1-14M10 10v6M14 10v6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Удалить секцию</span></button></div></div><div class="fc-options" data-fc-options role="group" aria-label="Тип выбранной секции">${Object.keys(M.TYPES).map(type => `<button type="button" data-fc-type="${type}" aria-pressed="${type === row.type}">${icon(type)}<span>${labels[type]}</span></button>`).join('')}</div></article>`;
    }).join('');
    q('[data-fc-editor-carousel]').classList.toggle('fc-editor-single',sections.length === 1);
    root.querySelectorAll('[data-fc-section-nav]').forEach(button => { button.disabled = sections.length === 1; });
    placeEditor();
  }
  function navigateEditor(direction) {
    if (sections.length < 2) { placeEditor(0,true); return; }
    if (editorMoving) { queuedDirection += direction; return; }
    const { step } = editorPosition();
    selected = wrapSection(selected+direction);
    update(`Выбрана секция ${selected+1}.`,false);
    if (reducedMotion.matches) { renderEditor(); return; }
    editorMoving = true;
    q('[data-fc-editor-carousel]').classList.add('fc-editor-moving');
    placeEditor(-direction*step,true);
    editorTimer = window.setTimeout(() => {
      const queued = queuedDirection;
      renderEditor();
      if (queued) { queuedDirection = queued-Math.sign(queued); navigateEditor(Math.sign(queued)); }
    },210);
  }
  function selectEditor(index) {
    if (!Number.isInteger(index) || index < 0 || index >= sections.length || index === selected) return;
    if (reducedMotion.matches) { selected = index; update(); return; }
    const from = selected, distance = Math.abs(index-from), forward = index > from;
    const first = Math.min(from,index)-1;
    const indices = Array.from({ length:distance+3 }, (_,i) => wrapSection(first+i));
    const originPosition = forward ? 1 : distance+1, targetPosition = forward ? distance+1 : 1;
    renderEditor(indices,originPosition);
    const { step } = editorPosition(), duration = Math.min(400,200+distance*35);
    placeEditor(-(originPosition-1)*step);
    editorTrack.getBoundingClientRect();
    selected = index;
    update(`Выбрана секция ${selected+1}.`,false);
    editorMoving = true;
    q('[data-fc-editor-carousel]').classList.add('fc-editor-moving');
    placeEditor(-(targetPosition-1)*step,true,duration);
    editorTimer = window.setTimeout(() => {
      const queued = queuedDirection;
      renderEditor();
      if (queued) { queuedDirection = queued-Math.sign(queued); navigateEditor(Math.sign(queued)); }
    },duration+10);
  }
  let swipe = null, swipeFrame = 0;
  const cancelSwipeFrame = () => { if (swipeFrame) cancelAnimationFrame(swipeFrame); swipeFrame = 0; };
  editorWindow.addEventListener('pointerdown', event => {
    if (!mobileEditor.matches || event.button !== 0 || event.isPrimary === false || sections.length < 2 || swipe) return;
    if (editorMoving) renderEditor();
    const { base, step } = editorPosition();
    swipe = { id:event.pointerId, x:event.clientX, y:event.clientY, delta:0, base, step, started:performance.now(), dragging:false };
    editorTrack.style.transition = 'none';
  });
  editorWindow.addEventListener('pointermove', event => {
    if (!swipe || event.pointerId !== swipe.id) return;
    const dx = event.clientX-swipe.x, dy = event.clientY-swipe.y;
    if (!swipe.dragging) {
      if (Math.abs(dy)>8 && Math.abs(dy)>Math.abs(dx)) { swipe = null; return; }
      if (Math.abs(dx)<8 || Math.abs(dx)<Math.abs(dy)*1.15) return;
      swipe.dragging = true; editorWindow.setPointerCapture(event.pointerId);
    }
    if (event.cancelable) event.preventDefault();
    event.stopPropagation();
    swipe.delta = Math.max(-swipe.step,Math.min(swipe.step,dx));
    if (!swipeFrame) swipeFrame = requestAnimationFrame(() => {
      swipeFrame = 0;
      if (swipe) editorTrack.style.transform = `translate3d(${swipe.base+swipe.delta}px,0,0)`;
    });
  });
  // Keep native scrolling and history navigation out of gestures that start on the cards.
  editorWindow.addEventListener('touchstart', event => {
    if (!mobileEditor.matches || event.touches.length !== 1) return;
    const x = event.touches[0].clientX;
    if ((x < 24 || x > window.innerWidth-24) && event.cancelable) event.preventDefault();
  }, { passive:false });
  editorWindow.addEventListener('touchmove', event => {
    if (!mobileEditor.matches) return;
    if (event.cancelable) event.preventDefault();
    event.stopPropagation();
  }, { passive:false });
  function finishSwipe(event) {
    if (!swipe || event.pointerId !== swipe.id) return;
    const current = swipe; swipe = null; cancelSwipeFrame();
    if (!current.dragging) return;
    suppressEditorClickUntil = Date.now()+350;
    const fast = Math.abs(current.delta)/Math.max(1,performance.now()-current.started)>.4;
    if (event.type === 'pointerup' && (Math.abs(current.delta)>35 || fast && Math.abs(current.delta)>12)) navigateEditor(current.delta<0 ? 1 : -1);
    else placeEditor(0,true);
  }
  editorWindow.addEventListener('pointerup',finishSwipe);
  editorWindow.addEventListener('pointercancel',finishSwipe);
  editorWindow.addEventListener('lostpointercapture',finishSwipe);
  const editorResize = new ResizeObserver(() => { if (!editorMoving && !swipe?.dragging) placeEditor(); });
  editorResize.observe(editorWindow);

  function setView(next) {
    view = next;
    q('[data-fc-stage]').dataset.view = view;
    q('[data-fc-render]').hidden = view !== '3d'; q('[data-fc-plan]').hidden = view !== 'plan';
    q('[data-fc-camera-controls]').hidden = view !== '3d';
    q('[data-fc-dimensions]').hidden = view !== '3d';
    q('[data-fc-loading]').hidden = view !== '3d' || !!viewer || failed3d;
    root.querySelectorAll('[data-fc-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fcView === view)));
    viewer?.resize();
  }
  const dimensionButton = q('[data-fc-dimensions]');
  dimensionButton.addEventListener('click', () => {
    const visible = dimensionButton.getAttribute('aria-pressed') !== 'true';
    dimensionButton.setAttribute('aria-pressed', String(visible));
    q('[data-fc-render]').classList.toggle('fc-hide-dimensions', !visible);
  });
  function planMarkup(interactive = true) {
    const widths = sections.map(s => M.TYPES[s.type]);
    const maxLeft = widths.some(s => s.left), maxRight = widths.some(s => s.right);
    const x0 = maxLeft ? 0 : 2640, x1 = maxRight ? 9340 : 6700, depth = sections.length * M.STEP;
    const pad = 460;
    return `<svg viewBox="-1950 ${x0 - pad} ${depth + pad + 1950} ${x1 - x0 + pad * 2}" role="img" aria-label="План каркаса сверху; ${sections.length} секций">${sections.map((s, i) => {
      const cfg = M.TYPES[s.type], a = cfg.left ? 0 : 2640, b = cfg.right ? 9340 : 6700, x = i * M.STEP;
      return `<g ${interactive ? `data-fc-plan-section="${i}" tabindex="0" role="button" aria-pressed="${i === selected}" aria-label="Выбрать секцию ${i + 1}"` : ''}><rect x="${x}" y="${a}" width="1200" height="${b - a}" fill="${interactive && i === selected ? '#eed7b0' : '#f4f0e7'}" stroke="#55695c" stroke-width="28"/><path d="M${x} 2640h1200M${x} 6700h1200" stroke="#b2b6a8" stroke-width="22"/>${M.floorAxes(s.type).map(y => `<path d="M${x + 11} ${y}h1178" stroke="#c4a77b" stroke-width="22"/>`).join('')}<text x="${x + 600}" y="4670" font-size="700" text-anchor="middle" dominant-baseline="middle" fill="#29473d" stroke="#f4f0e7" stroke-width="70" paint-order="stroke">${String(i + 1).padStart(2, '0')}</text></g>`;
    }).join('')}<path d="M-1550 4625H-570V4510L-250 4670L-570 4830V4715H-1550Z" fill="#858b85" pointer-events="none" aria-hidden="true"/></svg>`;
  }

  function update(announce = '', refreshEditor = true) {
    const summary = M.summarize(sections), row = sections[selected];
    const preset = M.PRESETS.find(p => p.types.length === sections.length && p.types.every((type, i) => type === sections[i].type));
    root.querySelectorAll('[data-fc-preset]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fcPreset === preset?.id)));
    q('[data-fc-preset-label]').textContent = preset ? `${preset.name} · можно менять форму и количество секций` : 'Своя конфигурация · продолжайте настраивать секции';
    q('[data-fc-length]').textContent = `${(summary.length / 1000).toLocaleString('ru-RU')} м`;
    q('[data-fc-width]').textContent = `${(summary.width / 1000).toLocaleString('ru-RU')} м`;
    q('[data-fc-area]').textContent = `${summary.area.toLocaleString('ru-RU', { maximumFractionDigits: 1 })} м²`;
    q('[data-fc-count]').textContent = String(summary.count);
    q('[data-fc-pagination]').innerHTML = sections.map((section,index) => `<button type="button" data-fc-section="${index}" aria-label="Выбрать секцию ${index+1} из ${sections.length}" aria-pressed="${index === selected}"></button>`).join('');
    if (refreshEditor) renderEditor();
    q('[data-fc-total]').textContent = money(summary.price);
    root.querySelectorAll('[data-fc-add]').forEach(button => { button.disabled = sections.length >= M.MAX_SECTIONS; });
    q('[data-fc-limit]').textContent = sections.length >= M.MAX_SECTIONS ? 'До 12 секций в конструкторе. Более длинный каркас рассчитаем индивидуально.' : '';
    q('[data-fc-plan]').innerHTML = planMarkup();
    q('[data-fc-status]').textContent = announce;
    try { localStorage.setItem(storageKey, JSON.stringify(sections.map(s => ({ type: s.type })))); } catch (_) {}
    viewer?.rebuild(sections, selected);
    root.dispatchEvent(new CustomEvent('alta:configuration-change', { bubbles: true, detail: summary }));
  }
  function setTypes(types, announcement = 'Выбран новый набор секций.') {
    if (!Array.isArray(types) || !types.length || types.length > M.MAX_SECTIONS || !types.every(M.isType)) return;
    sections = types.map(type => ({ id: nextId++, type }));
    selected = 0;
    update(announcement);
    viewer?.reset();
  }
  const api = {
    snapshot: () => M.summarize(sections), message: () => M.message(sections), plan: () => M.asciiPlan(sections), planSvg: () => planMarkup(false),
    preset(count, type = 'none') {
      setTypes(Array.from({ length: Math.max(1, Math.min(M.MAX_SECTIONS, count)) }, () => type));
    },
    setTypes,
    applyPreset(id) {
      const preset = M.PRESETS.find(p => p.id === id);
      if (preset) setTypes(preset.types, `Выбрано готовое решение ${preset.name}. Теперь его можно настроить под себя.`);
    },
    dispose() { disposed = true; clearTimeout(editorTimer); cancelSwipeFrame(); swipe = null; editorResize.disconnect(); viewer?.dispose(); }
  };
  root.frameConstructor = api;
  root.addEventListener('click', event => {
    if (Date.now()<suppressEditorClickUntil && event.target.closest('[data-fc-editor-carousel]')) { event.preventDefault(); return; }
    const button = event.target.closest('button, [data-fc-plan-section]');
    if (!button || !root.contains(button) || button.disabled) return;
    if (button.dataset.fcSectionNav) { navigateEditor(button.dataset.fcSectionNav === 'prev' ? -1 : 1); }
    else if (button.dataset.fcPreset) { api.applyPreset(button.dataset.fcPreset); }
    else if (button.hasAttribute('data-fc-section') || button.hasAttribute('data-fc-plan-section')) {
      selectEditor(Number(button.dataset.fcSection ?? button.dataset.fcPlanSection));
    } else if (button.dataset.fcType) { sections[selected].type = button.dataset.fcType; update(`Секция ${selected + 1}: ${M.TYPES[sections[selected].type].label}.`); }
    else if (button.hasAttribute('data-fc-add')) {
      if (sections.length >= M.MAX_SECTIONS) return;
      sections.splice(selected + 1, 0, { id:nextId++, type:sections[selected].type }); selected += 1;
      update('Секция добавлена.');
    } else if (button.hasAttribute('data-fc-remove')) {
      if (sections.length === 1) return;
      sections.splice(selected, 1); selected = Math.min(selected, sections.length - 1); update('Секция удалена.');
    } else if (button.dataset.fcView) setView(button.dataset.fcView);
    else if (button.dataset.fcZoom) viewer?.zoom(button.dataset.fcZoom === 'in' ? 0.85 : 1.18);
  });
  q('[data-fc-plan]').addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.hasAttribute('data-fc-plan-section')) { event.preventDefault(); event.target.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });
  update();
  const start3d = async () => {
    try {
      const THREE = await import('./asset/vendor/three.module.min.js');
      if (disposed || !root.isConnected) return;
      viewer = createAltaFrameScene(THREE, q('[data-fc-render]'), index => selectEditor(index));
      viewer.rebuild(sections, selected); q('[data-fc-loading]').hidden = true;
    } catch (_) {
      failed3d = true;
      q('[data-fc-view="3d"]').disabled = true;
      setView('plan');
      q('[data-fc-status]').textContent = '3D недоступно на этом устройстве. Конфигурацию можно собрать на виде сверху.';
    }
  };
  const observer = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) { observer.disconnect(); void start3d(); }
  }, { rootMargin: '400px' });
  observer.observe(root);
  return api;
}

// Project the selected cross section onto the viewport so the labels stay legible at any zoom.
function createFrameDimensions(T, host) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.classList.add('fc-dimensions');
  svg.setAttribute('role', 'img');
  host.append(svg);
  let rows = [];
  function rebuild(shape, index, length) {
    svg.replaceChildren();
    rows = [];
    const z = index * AltaFrameModel.STEP / 1000;
    const left = shape.left ? -4.67 : -2.03;
    const right = shape.right ? 4.67 : 2.03;
    function dimension(a, b, offsetX, offsetY, value) {
      const line = document.createElementNS(ns, 'path');
      const label = document.createElementNS(ns, 'text');
      label.textContent = String(value);
      svg.append(line, label);
      rows.push({ a:new T.Vector3(...a), b:new T.Vector3(...b), offsetX, offsetY, line, label });
    }
    function width(a, b, level, height = 0) {
      dimension([a,height,z], [b,height,z], 0, level, Math.round((b-a)*1000));
    }
    function height(x, bottom, top, offset, value) {
      dimension([x,bottom,z], [x,top,z], offset, 0, value);
    }
    width(-1.83, 1.83, 13);
    if (shape.left) width(-4.47, -2.03, 13);
    if (shape.right) width(2.03, 4.47, 13);
    if (shape.left || shape.right) width(left+.2, right-.2, 33);
    width(left, right, 48, -.2);
    height(0, 0, 3.527, 15, 3527);
    height(0, -.2, 3.727, -18, 3927);
    height(1.83, 0, 2.44, 8, 2440);
    if (shape.left || shape.right) {
      const sign = shape.right ? 1 : -1;
      height(sign*4.47, 0, 1.9, -12*sign, 1900);
      height(sign*4.67, -.2, 2.04, -28*sign, 2240);
    }
    dimension([left,-.2,0], [left,-.2,length/1000], 24, 0, length);
    svg.setAttribute('aria-label', 'Размеры секции ' + (index+1) + ' в миллиметрах, длина каркаса ' + length);
  }
  const point = new T.Vector3();
  function draw(camera) {

    const w = host.clientWidth, h = host.clientHeight;
    function project(v) {
      point.copy(v).project(camera);
      return [(1+point.x)*w/2,(1-point.y)*h/2,point.z];
    }
    for (const row of rows) {
      const [x,y,az] = project(row.a), [u,v,bz] = project(row.b);
      const dx = row.offsetX, dy = row.offsetY;
      const hidden = Math.max(az,bz)>1 || Math.min(az,bz)<-1 || Math.hypot(u-x,v-y)<8;
      row.line.style.display = row.label.style.display = hidden ? 'none' : '';
      if (hidden) continue;
      const sx=x+dx, sy=y+dy, ex=u+dx, ey=v+dy;
      row.line.setAttribute('d', 'M'+x+' '+y+'L'+sx+' '+sy+'L'+ex+' '+ey+'L'+u+' '+v+
        'M'+(sx-3)+' '+(sy+3)+'l6 -6M'+(ex-3)+' '+(ey+3)+'l6 -6');
      let angle = Math.atan2(v-y,u-x)*180/Math.PI;
      if (angle>90) angle-=180;
      if (angle < -90) angle+=180;
      row.label.setAttribute('transform','translate('+((sx+ex)/2)+' '+((sy+ey)/2)+') rotate('+angle+')');
    }
  }
  return { rebuild, draw, dispose:() => svg.remove() };
}

function createAltaFrameScene(T, host, selectSection) {
  const M = AltaFrameModel;
  const scene = new T.Scene(); scene.background = new T.Color('#f1eee6');
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
  renderer.localClippingEnabled = true;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = T.SRGBColorSpace;
  host.append(renderer.domElement);
  const canvas = renderer.domElement; canvas.setAttribute('aria-label', 'Каркас: нажмите на секцию для настройки, перетаскивайте для вращения');
  canvas.tabIndex = 0;
  const camera = new T.PerspectiveCamera(35, 1, 0.1, 150);
  const dimensions = createFrameDimensions(T, host);
  const target = new T.Vector3(); let yaw = -0.64, pitch = 0.60, distance = 18, fitted = 18;
  scene.add(new T.HemisphereLight(0xfff9e9, 0x647363, 2.8));
  const sun = new T.DirectionalLight(0xffffff, 3); sun.position.set(-6, 12, -8); scene.add(sun);
  const wood = new T.MeshStandardMaterial({ color: 0xd9b581, roughness: 0.88 });
  const selectedWood = new T.MeshStandardMaterial({ color: 0xdf9156, roughness: 0.88 });
  const outline = new T.LineBasicMaterial({ color: 0x615847, transparent: true, opacity: 0.75 });
  const selectedOutline = new T.LineBasicMaterial({ color: 0xa5492c });
  const highlightClip = [new T.Plane(new T.Vector3(1,0,0),0), new T.Plane(new T.Vector3(-1,0,0),0)];
  selectedWood.clippingPlanes = selectedOutline.clippingPlanes = highlightClip;
  selectedWood.polygonOffset = true; selectedWood.polygonOffsetFactor = -1; selectedWood.polygonOffsetUnits = -1;
  const structure = new T.Group(); scene.add(structure);
  const entrance = new T.Group(); scene.add(entrance);
  const arrowShape = new T.Shape();
  arrowShape.moveTo(-.045,0); arrowShape.lineTo(.045,0); arrowShape.lineTo(.045,.98);
  arrowShape.lineTo(.16,.98); arrowShape.lineTo(0,1.3); arrowShape.lineTo(-.16,.98); arrowShape.lineTo(-.045,.98); arrowShape.closePath();
  const arrowGeometry = new T.ShapeGeometry(arrowShape);
  arrowGeometry.rotateX(Math.PI/2);
  const arrowMaterial = new T.MeshBasicMaterial({ color:0x858b85, side:T.DoubleSide });
  const entranceArrow = new T.Mesh(arrowGeometry,arrowMaterial);
  entranceArrow.position.set(0,-.15,-1.55); entrance.add(entranceArrow);
  const grid = new T.GridHelper(32, 32, 0xd4d3c9, 0xe5e2d8); grid.position.y = -0.205; scene.add(grid);
  const frameCache = new Map(), ownedGeometry = new Set();
  const sectionTargets = [], pickMaterial = new T.MeshBasicMaterial({ side:T.DoubleSide, visible:false });
  const raycaster = new T.Raycaster(), pointerPosition = new T.Vector2();
  let sectionCount = 0, currentSelection = 0, frameId = 0, lastSize = null, lastBounds = null;
  function fitDistance() {
    if (!lastSize) return;
    const oldFit = fitted, aspect = Math.max(0.4, host.clientWidth / Math.max(1, host.clientHeight));
    const tangent = Math.tan(T.MathUtils.degToRad(17.5));
    const right = new T.Vector3(Math.cos(yaw), 0, Math.sin(yaw));
    const up = new T.Vector3(-Math.sin(yaw)*Math.sin(pitch), Math.cos(pitch), Math.cos(yaw)*Math.sin(pitch));
    const towardCamera = new T.Vector3(Math.sin(yaw)*Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw)*Math.cos(pitch));
    let required = 0;
    for (const x of [lastBounds.min.x,lastBounds.max.x]) for (const y of [lastBounds.min.y,lastBounds.max.y]) for (const z of [lastBounds.min.z,lastBounds.max.z]) {
      const corner = new T.Vector3(x,y,z).sub(target);
      required = Math.max(required, corner.dot(towardCamera) + Math.max(Math.abs(corner.dot(right))/(tangent*aspect), Math.abs(corner.dot(up))/tangent));
    }
    fitted = required * (host.clientWidth < 600 ? 1.32 : 1.2);
    distance *= fitted / oldFit;
  }
  function schedule() { if (!frameId) frameId = requestAnimationFrame(() => { frameId = 0; renderer.render(scene, camera); dimensions.draw(camera); }); }
  function orbit() {
    camera.position.set(target.x + distance * Math.sin(yaw) * Math.cos(pitch), target.y + distance * Math.sin(pitch), target.z - distance * Math.cos(yaw) * Math.cos(pitch));
    camera.lookAt(target); schedule();
  }
  function resize() {
    const width = host.clientWidth, height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); fitDistance(); orbit();
  }
  function geometryForFrame(cfg) {
    const key = `${cfg.left}-${cfg.right}`;
    if (!frameCache.has(key)) {
      const p = M.profile(cfg), shape = new T.Shape(p.outer.map(([x,y]) => new T.Vector2((x - 4670) / 1000, y / 1000)));
      const pickGeometry = new T.ExtrudeGeometry(shape, { depth:1.2, bevelEnabled:false, curveSegments:12 });
      shape.holes = p.holes.map(h => new T.Path(h.map(([x,y]) => new T.Vector2((x - 4670) / 1000, y / 1000))));
      const geometry = new T.ExtrudeGeometry(shape, { depth: 0.022, bevelEnabled: false, curveSegments: 12 });
      geometry.translate(0, 0, -0.011);
      frameCache.set(key, { geometry, edges: new T.EdgesGeometry(geometry, 15), pickGeometry });
    }
    return frameCache.get(key);
  }
  function add(geometry, edges, position, section, highlighted, rotation = 0) {
    const mesh = new T.Mesh(geometry, highlighted ? selectedWood : wood); mesh.position.set(...position); mesh.rotation.z = rotation;
    mesh.userData.section = section; structure.add(mesh);
    const edge = new T.LineSegments(edges, highlighted ? selectedOutline : outline); edge.position.copy(mesh.position); edge.rotation.copy(mesh.rotation); structure.add(edge);
  }
  function box(w, h, d, position, section, rotation = 0) {
    const geometry = new T.BoxGeometry(w, h, d), edges = new T.EdgesGeometry(geometry);
    ownedGeometry.add(geometry); ownedGeometry.add(edges);
    add(geometry, edges, position, section, section === currentSelection, rotation);
  }
  function rebuild(sections, selected) {
    structure.clear(); sectionTargets.length = 0; ownedGeometry.forEach(g => g.dispose()); ownedGeometry.clear(); currentSelection = selected;
    const selectedShape = M.TYPES[sections[selected].type];
    dimensions.rebuild(selectedShape, selected, sections.length*M.STEP);
    highlightClip[0].constant = -((selectedShape.left ? 0 : 2640)-4670)/1000;
    highlightClip[1].constant = ((selectedShape.right ? 9340 : 6700)-4670)/1000;
    const countChanged = sectionCount !== sections.length; sectionCount = sections.length;
    for (let i = 0; i <= sections.length; i++) {
      const cfg = M.frameAt(sections, i), cached = geometryForFrame(cfg);
      add(cached.geometry, cached.edges, [0, 0, i * 1.2], Math.min(i, sections.length - 1), false);
      // Keep the complete shared frame, highlighting only the selected section's width.
      if (i === selected || i === selected + 1) add(cached.geometry, cached.edges, [0, 0, i * 1.2], selected, true);
    }
    const slope = 888 / 2440, angle = Math.atan(slope), normal = Math.sqrt(1 + slope * slope);
    sections.forEach((row, index) => {
      const cfg = M.TYPES[row.type], z = index * 1.2 + 0.6;
      // A closed invisible envelope makes the entire section clickable, including openings.
      const pickVolume = new T.Mesh(geometryForFrame(cfg).pickGeometry, pickMaterial);
      pickVolume.position.z = index * 1.2;
      pickVolume.userData.section = index;
      pickVolume.updateMatrixWorld(true); sectionTargets.push(pickVolume);
      M.floorAxes(row.type).forEach(x => box(0.022, 0.2, 1.178, [(x - 4670) / 1000, -0.1, z], index));
      const posts = [[2640, 2840, 2788], [6500, 6700, 2788]];
      if (cfg.left) posts.push([0, 200, 1900]); if (cfg.right) posts.push([9140, 9340, 1900]);
      posts.forEach(([a,b,height]) => { for (let y = 600; y <= height; y += 600) box(0.2, 0.022, 1.178, [((a+b)/2 - 4670)/1000, y/1000, z], index); });
      const roofXs = M.floorAxes(row.type).filter(x => x !== 2640 && x !== 6700);
      roofXs.forEach(x => {
        const left = x <= 4670, mirroredX = left ? x : 9340 - x;
        const inner = 1900 + (mirroredX - 200) * slope;
        const cx = x + (left ? -1 : 1) * 100 * slope / normal, cy = inner + 100 / normal;
        box(0.022, 0.2, 1.178, [(cx - 4670) / 1000, cy / 1000, z], index, left ? angle : -angle);
      });
      box(0.022, 0.2, 1.178, [0, 3.627, z], index);
    });
    const bounds = new T.Box3().setFromObject(structure).expandByObject(entrance), size = bounds.getSize(new T.Vector3());
    const widthChanged = !lastSize || Math.abs(lastSize.x - size.x) > 0.001;
    lastSize = size; lastBounds = bounds;
    bounds.getCenter(target); target.y = 1.55;
    fitDistance();
    if (countChanged || widthChanged) distance = fitted;
    orbit();
  }
  function sectionAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    pointerPosition.set((clientX-rect.left)/rect.width*2-1, -(clientY-rect.top)/rect.height*2+1);
    raycaster.setFromCamera(pointerPosition,camera);
    const hit = raycaster.intersectObjects([...structure.children.filter(o => o.isMesh), ...sectionTargets], false)[0];
    return hit?.object.userData.section;
  }
  const pointers = new Map(); let previousPinch = 0, dragStart = null, moved = false;
  canvas.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    if (!pointers.size) { dragStart = [e.clientX,e.clientY]; moved = false; }
    else moved = true;
    canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, [e.clientX,e.clientY]);
  });
  canvas.addEventListener('pointermove', e => {
    const last = pointers.get(e.pointerId);
    if (!last) { if (e.pointerType !== 'touch') canvas.style.cursor = sectionAt(e.clientX,e.clientY) === undefined ? 'grab' : 'pointer'; return; }
    pointers.set(e.pointerId, [e.clientX,e.clientY]);
    if (Math.hypot(e.clientX-dragStart[0], e.clientY-dragStart[1]) > 5) moved = true;
    if (!moved) return;
    canvas.style.cursor = 'grabbing';
    if (pointers.size === 2) {
      const [a,b] = [...pointers.values()], pinch = Math.hypot(a[0]-b[0],a[1]-b[1]);
      if (previousPinch > 0 && pinch > 0) distance = Math.max(fitted * 0.35, Math.min(fitted * 2.5, distance * previousPinch / pinch));
      previousPinch = pinch;
    } else { yaw -= (e.clientX-last[0])*0.007; pitch = Math.max(0.08,Math.min(1.45,pitch+(e.clientY-last[1])*0.006)); }
    orbit();
  });
  canvas.addEventListener('pointerup', e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.delete(e.pointerId); previousPinch = 0;
    if (!moved && !pointers.size) {
      const index = sectionAt(e.clientX,e.clientY);
      if (index !== undefined) selectSection(index);
    }
    canvas.style.cursor = 'grab';
  });
  canvas.addEventListener('pointercancel', e => { pointers.delete(e.pointerId); previousPinch = 0; moved = true; canvas.style.cursor = 'grab'; });
  canvas.addEventListener('pointerleave', () => { if (!pointers.size) canvas.style.cursor = 'grab'; });
  const zoom = factor => { distance = Math.max(fitted*0.35,Math.min(fitted*2.5,distance*factor)); orbit(); };
  canvas.addEventListener('wheel', e => { if (!e.ctrlKey && !canvas.matches(':focus')) return; e.preventDefault(); zoom(Math.exp(e.deltaY*0.001)); }, { passive:false });
  canvas.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','=','-','Home'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'ArrowLeft') yaw -= 0.12; if (e.key === 'ArrowRight') yaw += 0.12;
    if (e.key === 'ArrowUp') pitch = Math.min(1.45,pitch+0.1); if (e.key === 'ArrowDown') pitch = Math.max(0.08,pitch-0.1);
    if (e.key === '+' || e.key === '=') zoom(0.85); if (e.key === '-') zoom(1.18);
    if (e.key === 'Home') { yaw=-0.64; pitch=0.60; distance=fitted; } orbit();
  });
  const observer = new ResizeObserver(resize); observer.observe(host); resize();
  return { rebuild, resize, zoom, reset() { yaw=-0.64; pitch=0.60; distance=fitted; orbit(); }, dispose() {
    observer.disconnect(); if (frameId) cancelAnimationFrame(frameId); ownedGeometry.forEach(g=>g.dispose());
    frameCache.forEach(g => { g.geometry.dispose(); g.edges.dispose(); g.pickGeometry.dispose(); });
    sectionTargets.length = 0; [wood,selectedWood,outline,selectedOutline,pickMaterial].forEach(m=>m.dispose()); arrowGeometry.dispose(); arrowMaterial.dispose(); grid.geometry.dispose(); grid.material.dispose(); dimensions.dispose(); renderer.dispose(); canvas.remove();
  } };
}
window.AltaFrameConstructor = { block: frameConstructorBlock, mount: mountFrameConstructor };
