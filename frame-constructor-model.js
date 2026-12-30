/* Millimetres; the central geometry and floor axes are shared by every shape. */
const AltaFrameModel = (() => {
  const STEP = 1200, THICKNESS = 22, MEMBER = 200, RADIUS = 200, MAX_SECTIONS = 12;
  const PRICES = Object.freeze({ center: 65000, side: 40000 });
  const PRESETS = Object.freeze([
    { id:'bjorn', name:'Бьёрн', types:['right', 'right'] },
    { id:'astrid', name:'Астрид', types:['none', 'none'] },
    { id:'freyja', name:'Фрейя', types:['both', 'both'] },
    { id:'magnus', name:'Магнус', types:['none', 'none', 'both', 'both'] },
  ]);
  const TYPES = Object.freeze({
    none: { label: 'Без крыльев', left: false, right: false },
    left: { label: 'Крыло слева', left: true, right: false },
    right: { label: 'Крыло справа', left: false, right: true },
    both: { label: 'Крылья с двух сторон', left: true, right: true },
  });
  const axes = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  const CENTRAL_AXES = axes(2840, 6500, 7);
  const LEFT_AXES = axes(200, 2640, 5), RIGHT_AXES = axes(6700, 9140, 5);
  const isType = type => Object.prototype.hasOwnProperty.call(TYPES, type);
  const sectionPrice = type => PRICES.center + PRICES.side * (Number(TYPES[type].left) + Number(TYPES[type].right));
  function summarize(sections) {
    const left = sections.filter(s => TYPES[s.type].left).length;
    const right = sections.filter(s => TYPES[s.type].right).length;
    return {
      sections: sections.map((s, i) => ({ number: i + 1, type: s.type, label: TYPES[s.type].label, price: sectionPrice(s.type) })),
      count: sections.length, frames: sections.length + 1, length: sections.length * STEP,
      width: 4060 + (left ? 2640 : 0) + (right ? 2640 : 0),
      area: (sections.length * 3660 + (left + right) * 2440) * STEP / 1e6,
      price: sections.length * PRICES.center + (left + right) * PRICES.side,
      thickness: THICKNESS, spacing: STEP, demoPrices: true,
    };
  }
  function frameAt(sections, index) {
    const neighbours = sections.slice(Math.max(0, index - 1), Math.min(sections.length, index + 1));
    return { left: neighbours.some(s => TYPES[s.type].left), right: neighbours.some(s => TYPES[s.type].right) };
  }
  function floorAxes(type) {
    return [...(TYPES[type].left ? LEFT_AXES : []), ...CENTRAL_AXES, ...(TYPES[type].right ? RIGHT_AXES : [])];
  }
  function profile({ left, right }) {
    const slope = 888 / 2440, rise = MEMBER * Math.sqrt(1 + slope * slope);
    const eave = 1900 - MEMBER * slope + rise, peak = 3527 + rise;
    const roof = x => eave + (peak - eave) * (x <= 4670 ? x : 9340 - x) / 4670;
    const a = left ? 0 : 2640, b = right ? 9340 : 6700;
    const vertices = [[a, -200], [b, -200], [b, roof(b)], [4670, peak], [a, roof(a)]];
    const outer = [];
    vertices.forEach((p, i) => {
      if (i === 3) { outer.push(p); return; }
      const prev = vertices[(i + 4) % 5], next = vertices[(i + 1) % 5];
      const u = [prev[0] - p[0], prev[1] - p[1]], v = [next[0] - p[0], next[1] - p[1]];
      const ul = Math.hypot(...u), vl = Math.hypot(...v);
      u.forEach((_, j) => u[j] /= ul); v.forEach((_, j) => v[j] /= vl);
      const angle = Math.acos(u[0] * v[0] + u[1] * v[1]), tangent = RADIUS / Math.tan(angle / 2);
      const bis = [u[0] + v[0], u[1] + v[1]], bl = Math.hypot(...bis);
      const center = [p[0] + bis[0] / bl * RADIUS / Math.sin(angle / 2), p[1] + bis[1] / bl * RADIUS / Math.sin(angle / 2)];
      const start = Math.atan2(p[1] + u[1] * tangent - center[1], p[0] + u[0] * tangent - center[0]);
      const end = Math.atan2(p[1] + v[1] * tangent - center[1], p[0] + v[0] * tangent - center[0]);
      const sweep = (end - start + Math.PI * 2) % (Math.PI * 2);
      const n = Math.ceil(sweep / (Math.PI / 24));
      for (let j = 0; j <= n; j++) {
        const t = start + sweep * j / n;
        outer.push([center[0] + RADIUS * Math.cos(t), center[1] + RADIUS * Math.sin(t)]);
      }
    });
    const holes = [[[2840, 0], [6500, 0], [6500, 2861], [4670, 3527], [2840, 2861]]];
    if (left) holes.push([[200, 0], [2640, 0], [2640, 2788], [200, 1900]]);
    if (right) holes.push([[6700, 0], [9140, 0], [9140, 1900], [6700, 2788]]);
    return { outer, holes };
  }
  function asciiPlan(sections) {
    if (!sections.length) return '';
    const grid = Array.from({ length:sections.length*2+1 }, () => Array(25).fill(' '));
    const edges = [0,7,17,24];
    sections.forEach((section,index) => {
      const shape = TYPES[section.type], y = index*2;
      [shape.left,true,shape.right].forEach((present,column) => {
        if (!present) return;
        const a = edges[column], b = edges[column+1];
        for (const row of [y,y+2]) {
          for (let x=a+1;x<b;x++) grid[row][x]='-';
          grid[row][a]=grid[row][b]='+';
        }
        grid[y+1][a]=grid[y+1][b]='|';
      });
      const number = String(index+1).padStart(2,'0');
      grid[y+1][11]=number[0]; grid[y+1][12]=number[1];
    });
    return ['            |','            v',...grid.map(row => row.join('').trimEnd())].join('\n');
  }
  function message(sections) {
    const s = summarize(sections);
    return `Конструктор АЛЬТА: ${s.count} секций по 1200 мм, длина ${(s.length / 1000).toLocaleString('ru-RU')} м, толщина 22 мм. ` +
      s.sections.map(row => `Секция ${row.number}: ${row.label.toLowerCase()}`).join('; ') +
      `. Условная стоимость каркаса: ${s.price.toLocaleString('ru-RU')} ₽. Цены демонстрационные, требуется точная смета.`;
  }
  return { STEP, THICKNESS, MEMBER, RADIUS, MAX_SECTIONS, PRICES, PRESETS, TYPES, CENTRAL_AXES, LEFT_AXES, RIGHT_AXES, isType, sectionPrice, summarize, frameAt, floorAxes, profile, asciiPlan, message };
})();
if (typeof module !== 'undefined') module.exports = AltaFrameModel;
