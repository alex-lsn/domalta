const frameCache = new Map();
let framePreloadStarted = false;
function loadFrame(src, priority = 'high') {
  if (!frameCache.has(src)) {
    const image = new Image();
    image.decoding = 'async';
    image.fetchPriority = priority;
    const promise = new Promise((resolve, reject) => {
      image.onload = async () => { try { await image.decode(); resolve(image); } catch(error) { reject(error); } };
      image.onerror = () => reject(new Error('Image unavailable'));
      image.src = src;
    });
    frameCache.set(src, { image, promise });
    promise.catch(() => frameCache.delete(src));
  }
  const cached = frameCache.get(src);
  if (priority === 'high') cached.image.fetchPriority = 'high';
  return cached.promise;
}
function preloadFrameModels() {
  if (framePreloadStarted) return;
  framePreloadStarted = true;
  const start = () => {
    // Preview each model first, then warm the other angles. Two low-priority
    // requests at a time leave bandwidth for the page and the selected model.
    const queue = [...frameModels.map(model => model.images[0]),
      ...frameModels.flatMap(model => model.images.slice(1))];
    const worker = async () => {
      while (queue.length) {
        const src = queue.shift();
        try { await loadFrame(src, 'low'); } catch (_) { /* Retry on selection. */ }
      }
    };
    void worker();
    void worker();
  };
  if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout:1500 });
  else window.setTimeout(start, 150);
}
function frameBlock({ showSelector = true } = {}) {
  return `<div class="frame-viewer" aria-label="Просмотр каркаса по ракурсам">
    ${showSelector ? `<div class="frame-selector" role="group" aria-label="Модель каркаса">${frameModels.map((m,i)=>`<button type="button" data-frame-model="${m.id}" aria-pressed="${i===0}">${m.name}</button>`).join('')}</div>` : ''}
    <div class="frame-heading"><h3 data-frame-title>Бьёрн</h3><span>360° · ракурсы каркаса</span></div>
    <div class="frame-stage" aria-busy="true"><img data-frame-image src="${frameModels[0].images[0]}" alt="Каркас Бьёрн, ракурс 1" decoding="async"></div>
    <div class="frame-navigation" aria-label="Смена ракурса">
      <button type="button" data-frame-prev disabled aria-label="Предыдущий ракурс"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m14 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div><strong data-frame-count aria-live="polite">Ракурс 1 из ${frameModels[0].images.length}</strong><span>Нажимайте на стрелки</span></div>
      <button type="button" data-frame-next disabled aria-label="Следующий ракурс"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m10 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
    <label class="frame-slider-label">Или перетяните ползунок<input data-frame-range type="range" min="0" max="${frameModels[0].images.length-1}" step="1" value="0" disabled aria-label="Ракурс каркаса"></label>
    <div class="frame-status" hidden><span data-frame-status role="status"></span></div>
  </div>`;
}
function mountFrameViewer(root) {
  const range=root.querySelector('[data-frame-range]'), stage=root.querySelector('.frame-stage');
  const status=root.querySelector('[data-frame-status]'), count=root.querySelector('[data-frame-count]');
  const previous=root.querySelector('[data-frame-prev]'), nextButton=root.querySelector('[data-frame-next]');
  let version=0, active, frames=[], index=-1;
  function show(next) {
    if(next===index || !frames[next]) return;
    const image=frames[next];
    image.alt=`Каркас ${active.name}, ракурс ${next+1}`;
    image.draggable=false;
    stage.replaceChildren(image);
    index=next;
    range.value=String(next);
    count.textContent=`Ракурс ${next+1} из ${active.images.length}`;
    range.setAttribute('aria-valuetext',`Ракурс ${next+1} из ${active.images.length}`);
  }
  async function select(model) {
    const token=++version;
    active=model; frames=[]; index=-1;
    range.disabled=true; range.value=0; range.max=model.images.length-1;
    previous.disabled=true; nextButton.disabled=true;
    stage.setAttribute('aria-busy','true');
    status.textContent=''; status.parentElement.hidden=true;
    root.querySelector('[data-frame-title]').textContent=model.name;
    count.textContent=`Ракурс 1 из ${model.images.length}`;
    root.querySelectorAll('[data-frame-model]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.frameModel===model.id)));
    try {
      // Start all requested angles together; don't wait for the first download
      // before requesting the rest. Attach rejection handling immediately.
      const loads=model.images.map(src=>loadFrame(src));
      const allFrames=Promise.all(loads);
      allFrames.catch(()=>{});
      const first=await loads[0];
      if(token!==version || !root.isConnected) return;
      frames=[first]; show(0);
      const loaded=await allFrames;
      if(token!==version || !root.isConnected) return;
      frames=loaded; index=-1; show(0);
      stage.setAttribute('aria-busy','false'); range.disabled=frames.length<2;
      previous.disabled=range.disabled; nextButton.disabled=range.disabled;
      preloadFrameModels();
    } catch(error) {
      if(token===version && root.isConnected) { stage.setAttribute('aria-busy','false'); status.textContent='Выберите модель повторно, чтобы открыть изображения.'; status.parentElement.hidden=false; }
    }
  }
  root.querySelectorAll('[data-frame-model]').forEach(button=>{
    const model=frameModels.find(m=>m.id===button.dataset.frameModel);
    const warm=()=>model.images.forEach(src=>{ void loadFrame(src).catch(()=>{}); });
    button.addEventListener('pointerenter',warm);
    button.addEventListener('focus',warm);
    button.addEventListener('click',()=>select(model));
  });
  range.addEventListener('input',()=>show(Number(range.value)));
  previous.addEventListener('click',()=>{ if(!range.disabled) show((index-1+frames.length)%frames.length); });
  nextButton.addEventListener('click',()=>{ if(!range.disabled) show((index+1)%frames.length); });
  select(frameModels[0]);
}
