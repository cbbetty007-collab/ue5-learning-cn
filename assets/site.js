'use strict';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const icons = {
  cube:'<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5m8 4.5v9"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  moon:'<path d="M20.9 14.4A9 9 0 0 1 9.6 3.1 9 9 0 1 0 20.9 14.4Z"/>', share:'<path d="M12 15V3m-4 4 4-4 4 4M6 11H4v10h16V11h-2"/>',
  play:'<path d="M8 4l12 8-12 8z"/>', box:'<path d="M4 8h16v12H4zM3 4h18v4H3zm6 8h6"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1.3"/><path d="m4 17 5-4 3 2 4-5 4 4"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2 5.6-5.6 2 2-5.6 5.6-2Z"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  download:'<path d="M12 3v11m-4-4 4 4 4-4M4 15v5h16v-5"/>', layout:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18m-6 0v11"/>',
  swatch:'<path d="m7 3 5 4-8 11a3 3 0 0 1-2-2zm5 4 4-2 5 8-11 7H5m5 0h11v-5M5 17h.01"/>',
  nodes:'<path d="M7 12h4m0 0 4-6m-4 6 4 6"/><rect x="2" y="9" width="5" height="6" rx="1"/><rect x="15" y="3" width="7" height="6" rx="1"/><rect x="15" y="15" width="7" height="6" rx="1"/>',
  person:'<circle cx="12" cy="5" r="2.5"/><path d="M5 10l7 2 7-2m-7 2v4m0 0-4 5m4-5 4 5"/>',
  layers:'<path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5m-18 4 9 5 9-5"/>', code:'<path d="m8 6-5 6 5 6m8-12 5 6-5 6m-2-15-4 18"/>',
  gauge:'<path d="M4 19a9 9 0 1 1 16 0H4Zm8-4 4-5"/>', tool:'<path d="M15 3a5 5 0 0 0-5 6l-6 7a2.5 2.5 0 0 0 4 3l6-6a5 5 0 0 0 6-6l-3 3-3-3 3-3Z"/>',
  spark:'<path d="M12 3l2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6L12 3Zm6 0v4m-2-2h4"/>', landmark:'<path d="m3 9 9-5 9 5M4 10h16M6 12v6m6-6v6m6-6v6M4 20h16"/>',
  check:'<path d="m5 12 4 4L19 6"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>', book:'<path d="M4 5h7l1 2 1-2h7v14h-7l-1 2-1-2H4zm8 2v14"/>',
  flask:'<path d="M9 3h6m-5 0v7l-5 8a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-8V3M8 15h8"/>'
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.book}</svg>`;
const safeStorage = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(`ue-kb-v2-${key}`)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(`ue-kb-v2-${key}`, JSON.stringify(value)); } catch {} }
};
const done = new Set(safeStorage.get('complete', []));
const title = '虚幻引擎知识解读 · UE5 互动学习站';
const topicLabels = {
  editor:'点击识别编辑器区域', material:'调节材质参数', lighting:'调节展厅照明', blueprint:'模拟蓝图分支',
  game:'体验收集与通关', performance:'比较帧时间和帧率', hall:'模拟参观路线', quiz:'五题自测', checklist:'实践任务清单'
};
let stageFilter = 'all';
let activeLesson = null;
let toastTimer;
const sidebar = $('#sidebar');
const menu = $('#menu');
const dialog = $('#search-dialog');
const searchInput = $('#search-input');
const outlet = $('#lesson');

function syncIcons(root = document) { $$('[data-icon]', root).forEach(node => { node.innerHTML = icon(node.dataset.icon); }); }
function applyTheme(mode) {
  document.documentElement.dataset.theme = mode;
  const toggle = $('#theme');
  toggle.innerHTML = icon(mode === 'light' ? 'moon' : 'sun');
  toggle.setAttribute('aria-label', mode === 'light' ? '切换为深色模式' : '切换为浅色模式');
}
function setMenu(open, restoreFocus = false) {
  sidebar.classList.toggle('open', open);
  $('#scrim').hidden = !open;
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? '关闭目录' : '打开目录');
  menu.innerHTML = icon(open ? 'close' : 'menu');
  if (open) $('.overview-link').focus();
  if (restoreFocus) menu.focus();
}
function drawNav() {
  $('#outline').innerHTML = stages.map((stage, number) => `<div class="nav-group"><div class="nav-heading">${stage}</div>${lessons.filter(lesson => lesson.stage === number).map(lesson => `<a class="nav-link" href="#ch-${lesson.id}"${activeLesson?.id === lesson.id ? ' aria-current="page"' : ''}>${icon(lesson.icon)}<span>${lesson.title}</span>${done.has(lesson.id) ? `<span class="nav-done" aria-label="已学完">${icon('check')}</span>` : ''}</a>`).join('')}</div>`).join('');
  const link = $('.overview-link');
  if (activeLesson) link.removeAttribute('aria-current');
  else link.setAttribute('aria-current', 'page');
}
function drawCards() {
  $('#chapter-grid').innerHTML = lessons.map((lesson, index) => {
    if (stageFilter !== 'all' && Number(stageFilter) !== lesson.stage) return '';
    return `<a class="chapter-card" href="#ch-${lesson.id}"><div class="card-header"><span class="badge-icon tone-${lesson.stage}">${icon(lesson.icon)}</span><span class="chapter-number"${done.has(lesson.id) ? ' aria-label="已学完"' : ''}>${done.has(lesson.id) ? icon('check') : String(index).padStart(2, '0')}</span></div><h3>${lesson.title}</h3><p>${lesson.desc}</p></a>`;
  }).join('');
}
function refreshProgress() {
  $('#progress').value = done.size;
  $('#progress-count').textContent = `${done.size} / ${lessons.length}`;
  const next = lessons.find(lesson => !done.has(lesson.id));
  const start = $('#start');
  start.href = next ? `#ch-${next.id}` : '#ch-quiz';
  $('span:last-child', start).textContent = !next ? '复习自测' : done.size ? '继续学习' : '开始学习';
}
function renderHome() {
  $('#filters').innerHTML = ['全部章节', ...stages].map((stage, index) => `<button class="filter" type="button" data-stage="${index === 0 ? 'all' : index - 1}" aria-pressed="${index === 0}">${stage}</button>`).join('');
  $('#lab-links').innerHTML = ['material','blueprint','hall'].map(id => {
    const lesson = lessons.find(item => item.id === id);
    return `<a class="lab-card" href="#ch-${id}"><span class="badge-icon tone-${lesson.stage}">${icon(lesson.icon)}</span><div><h3>${topicLabels[id]}</h3><p>${lesson.desc}</p></div></a>`;
  }).join('');
  drawCards();
}
function renderLesson(lesson) {
  const index = lessons.indexOf(lesson);
  const prev = lessons[index - 1];
  const next = lessons[index + 1];
  const known = done.has(lesson.id);
  let figure = '';
  if (lesson.id === 'hall' || lesson.id === 'ai') figure = '<figure class="lesson-figure"><img src="assets/gallery.webp" width="1440" height="960" alt="三星堆主题青铜面具数字展厅"><figcaption>展厅氛围概念图，用于观察主展品、背景与照明的关系。</figcaption></figure>';
  if (lesson.id === 'level') figure = '<figure class="lesson-figure"><img src="assets/blockout.webp" width="1440" height="960" alt="由简单几何体搭建的展厅灰盒，中央布置展台并留出通道"><figcaption>灰盒示意，用基础几何体验证入口、展台与出口的相对位置。</figcaption></figure>';
  outlet.innerHTML = `<div class="lesson-shell">
    <div class="breadcrumb"><a href="#top">课程总览</a><span aria-hidden="true">/</span><span>${stages[lesson.stage]}</span></div>
    <header class="lesson-head"><div class="eyebrow">${icon(lesson.icon)} 第 ${String(index).padStart(2, '0')} 章</div><h1>${lesson.title}</h1><p>${lesson.desc}</p></header>
    ${figure}<div class="lesson-content">${lesson.blocks.map(([heading, copy]) => `<section class="knowledge"><h2>${heading}</h2><p>${copy}</p></section>`).join('')}</div>
    ${lesson.lab ? `<section class="lab" id="demo"><h2>${icon('flask')} ${topicLabels[lesson.lab]}</h2><div class="lab-content"></div></section>` : ''}
    <section class="practice"><h2>${icon('check')} 课堂练习</h2><p>${lesson.practice}</p></section>
    <div class="lesson-end"><a href="${lesson.link.startsWith('https://') ? lesson.link : docs + lesson.link}" class="doc-link" target="_blank" rel="noopener">${icon('book')} 本章官方参考</a><button class="button secondary" id="done-lesson" aria-pressed="${known}">${icon('check')}<span>${known ? '已标记学完' : '标记为学完'}</span></button></div>
    <nav class="lesson-pagination" aria-label="上一章或下一章">${prev ? `<a class="button secondary" href="#ch-${prev.id}">上一章 · ${prev.title}</a>` : ''}${next ? `<a class="button primary" href="#ch-${next.id}">下一章 · ${next.title}</a>` : ''}</nav>
  </div>`;
  if (lesson.lab) demos[lesson.lab]($('.lab-content', outlet));
  $('#done-lesson').addEventListener('click', event => {
    if (done.has(lesson.id)) done.delete(lesson.id);
    else done.add(lesson.id);
    safeStorage.set('complete', [...done]);
    const complete = done.has(lesson.id);
    event.currentTarget.setAttribute('aria-pressed', complete);
    $('span', event.currentTarget).textContent = complete ? '已标记学完' : '标记为学完';
    refreshProgress();
    drawNav();
    drawCards();
  });
}
function route(moveFocus = false) {
  const id = location.hash.slice(1);
  if (id === 'main') return;
  const lesson = lessons.find(item => id === `ch-${item.id}`);
  activeLesson = lesson;
  $('#home').hidden = Boolean(lesson);
  outlet.hidden = !lesson;
  document.title = lesson ? `${lesson.title} · ${title}` : title;
  drawNav();
  if (lesson) renderLesson(lesson);
  if (moveFocus) $('#main').focus({preventScroll:true});
  if (id === 'course') $('#course').scrollIntoView();
  else window.scrollTo(0, 0);
}
function search() {
  const terms = searchInput.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = lessons.filter(item => {
    const haystack = [item.title, item.desc, stages[item.stage], ...item.blocks.flat(), item.practice].join(' ').toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
  const shown = terms.length ? matches : matches.slice(0, 6);
  $('#search-status').textContent = terms.length ? `找到 ${matches.length} 个章节` : '显示六个快捷章节';
  $('#search-results').innerHTML = shown.length ? shown.map(item => `<a class="search-result" href="#ch-${item.id}"><b>${item.title}</b><span>${item.desc}</span></a>`).join('') : '<p class="lab-intro">没有匹配的章节，试试更短的关键词。</p>';
}
function openSearch() {
  searchInput.value = '';
  search();
  dialog.showModal();
  searchInput.focus();
}
function notify(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3800);
}
async function sharePage() {
  try {
    await navigator.clipboard.writeText(location.href);
    notify('已复制链接，可以转发给同学。');
  } catch {
    window.prompt('复制此链接', location.href);
  }
}

function panel(title, copy) { return `<b>${title}</b><span>${copy}</span>`; }
function status(root, message, style = '') {
  const note = $('.lab-status', root);
  note.className = `lab-status ${style}`.trim();
  note.textContent = message;
}
function selectButton(root, current) {
  $$('button[aria-pressed]', root).forEach(button => button.setAttribute('aria-pressed', button === current));
}
function alertLine(initial) { return `<p class="lab-status" role="status">${initial}</p>`; }
function button(text, options = '') { return `<button class="button secondary" type="button" ${options}>${text}</button>`; }
function slider(id, name, min, max, value, unit = '%') {
  return `<label class="slider-label" for="${id}"><span>${name}</span><output for="${id}" aria-hidden="true">${value}${unit}</output><input type="range" id="${id}" min="${min}" max="${max}" value="${value}"></label>`;
}
function bindSliders(root, update, units) {
  const inputs = $$('input[type=range]', root);
  const refresh = () => {
    const values = inputs.map((input, index) => {
      $('output', input.closest('label')).textContent = `${input.value}${units[index]}`;
      return input.valueAsNumber;
    });
    update(...values);
  };
  inputs.forEach(input => input.addEventListener('input', refresh));
  refresh();
}
function spherePreview(canvas, options) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {roughness, metal, angle, fill, power} = options;
  const background = ctx.createLinearGradient(0, 0, 0, 265);
  background.addColorStop(0, '#242035');
  background.addColorStop(.66, '#181522');
  background.addColorStop(1, '#2b2637');
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 420, 265);
  ctx.fillStyle = '#110d19';
  ctx.beginPath(); ctx.ellipse(210, 218, 105, 14, 0, 0, Math.PI * 2); ctx.fill();
  const size = 168;
  const surface = document.createElement('canvas');
  surface.width = surface.height = size;
  const paint = surface.getContext('2d');
  const image = paint.createImageData(size, size);
  const radians = angle * Math.PI / 180;
  const lx = .8 * Math.sin(radians), ly = -.52, lz = Math.sqrt(Math.max(0.04, 1 - lx * lx - ly * ly));
  const length = Math.hypot(lx, ly, lz + 1);
  const exponent = 4 + 85 * (1 - roughness) ** 3;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (x + .5) / (size / 2) - 1, ny = (y + .5) / (size / 2) - 1;
      const radius = nx * nx + ny * ny;
      if (radius >= 1) continue;
      const nz = Math.sqrt(1 - radius);
      const diffuse = Math.max(0, lx * nx + ly * ny + lz * nz) * power;
      const highlight = Math.max(0, (lx * nx + ly * ny + (lz + 1) * nz) / length) ** exponent * power * (1 - .56 * roughness);
      const texture = .88 + .12 * Math.sin(x * .34 + 4 * Math.sin(y / 21)) * Math.cos(y * .19 + 2 * Math.sin(x / 29));
      const f = (y * size + x) * 4;
      const shade = (.13 + fill * .32 + diffuse * (.82 - metal * .31)) * texture;
      image.data[f] = (87 + 35 * metal) * shade + highlight * 200;
      image.data[f + 1] = (164 - 14 * metal) * shade + highlight * (221 - 26 * metal);
      image.data[f + 2] = (148 - 26 * metal) * shade + highlight * (249 - 102 * metal);
      image.data[f + 3] = Math.min(255, (1 - radius) * 18000);
    }
  }
  paint.putImageData(image, 0, 0);
  ctx.drawImage(surface, 126, 49);
  ctx.strokeStyle = '#a79ec660';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.ellipse(210, 133, 84, 84, 0, 0, Math.PI * 2); ctx.stroke();
}
const demos = {
  checklist(root) {
    const tasks = ['新建 Third Person 项目并按 Play 验证','用基础几何体搭出展厅和展台','为展品完成材料和照明对照','连通触发、提示和展品介绍','打包并在目标机器中试玩'];
    const checked = new Set(safeStorage.get('checklist', []));
    root.innerHTML = `<p class="lab-intro">做完一项就勾选。记录保存在当前浏览器。</p><div class="checklist">${tasks.map((task, index) => `<label><input type="checkbox" value="${index}"${checked.has(index) ? ' checked' : ''}>${task}</label>`).join('')}</div>`;
    root.addEventListener('change', () => safeStorage.set('checklist', $$('input:checked', root).map(input => Number(input.value))));
  },
  editor(root) {
    const notes = {
      viewport:['视口','查看和操作场景。选中对象后，可移动、旋转或缩放。'],
      outline:['大纲','查看当前关卡中的 Actor。大场景中可以按名称搜索和整理层级。'],
      details:['细节面板','属性随选中对象改变。可在这里输入精确的坐标、角度与缩放。'],
      browser:['内容浏览器','管理项目资产。把模型拖进视口时会在关卡里创建实例。']
    };
    root.innerHTML = `<p class="lab-intro">点击下方编辑器布局示意的任一区域，查看它的用途。</p><div class="editor-model">${Object.entries(notes).map(([key, [name]]) => `<button class="${key}" value="${key}" type="button" aria-pressed="${key === 'viewport'}">${name}${key === 'viewport' ? icon('cube') : ''}</button>`).join('')}</div>${alertLine(notes.viewport[1])}`;
    $$('button', root).forEach(item => item.addEventListener('click', () => {
      selectButton(root, item); status(root, `${notes[item.value][0]}。${notes[item.value][1]}`);
    }));
  },
  material(root) {
    root.innerHTML = `<p class="lab-intro">固定灯光，比较粗糙度和金属度。该球体演示参数趋势，UE5 中的实际效果还取决于环境、材质和渲染设置。</p><div class="lab-split"><canvas class="preview-canvas" width="420" height="265" aria-label="材质球预览" role="img"></canvas><div class="sliders">${slider('roughness','粗糙度',0,100,35)}${slider('metal','金属度',0,100,75)}</div></div>${alertLine('')}`;
    const canvas = $('canvas', root);
    bindSliders(root, (roughness, metal) => {
      spherePreview(canvas, {roughness:roughness / 100, metal:metal / 100, angle:-27, fill:.64, power:1});
      canvas.setAttribute('aria-label', `材质球预览。粗糙度 ${roughness}%，金属度 ${metal}%。`);
      status(root, roughness < 50 ? '当前粗糙度较低，高光较集中。继续往右拖，观察亮斑范围。' : '当前粗糙度较高，反射变柔和，高光范围扩大。');
    }, ['%','%']);
  },
  lighting(root) {
    root.innerHTML = `<p class="lab-intro">固定材质，观察主光方向与补光强度怎样改变表面的明暗。这是照明原理示意。</p><div class="lab-split"><canvas class="preview-canvas" width="420" height="265" aria-label="照明预览" role="img"></canvas><div class="sliders">${slider('angle','主光角度',-75,75,-34,'°')}${slider('fill','补光强度',0,100,40)}</div></div>${alertLine('')}`;
    const canvas = $('canvas', root);
    bindSliders(root, (angle, fill) => {
      spherePreview(canvas, {roughness:.47, metal:.4, angle, fill:fill / 100, power:1});
      canvas.setAttribute('aria-label', `照明预览。主光角度 ${angle}°，补光强度 ${fill}%。`);
      status(root, `主光${angle === 0 ? '位于正前方' : angle < 0 ? '从左侧照入' : '从右侧照入'}。${fill < 50 ? '暗面较深。' : '暗部细节较多。'}`);
    }, ['°','%']);
  },
  blueprint(root) {
    root.innerHTML = `<p class="lab-intro">改变玩家是否在展台范围内，再触发交互，观察蓝图走哪一条分支。</p><div class="control-row"><label><input type="checkbox"> 玩家已靠近展台</label>${button('触发交互','id="trigger-node"')}</div><div class="node-flow"><div class="node">${panel('事件','按下交互键')}</div><div class="node">${panel('Branch','判断是否在范围内')}</div><div class="node" id="result-node">${panel('反馈','等待执行')}</div></div>${alertLine('等待触发。')}`;
    $('#trigger-node', root).addEventListener('click', () => {
      const nearby = $('input', root).checked;
      $$('.node', root).forEach(node => node.classList.add('active'));
      $('#result-node', root).innerHTML = nearby ? panel('True','显示展品说明') : panel('False','提示先靠近展品');
      status(root, nearby ? '展品说明已打开。' : '请先靠近展品，再按交互键。', nearby ? 'success' : 'warning');
    });
    $('input', root).addEventListener('change', () => {
      $$('.node', root).forEach(node => node.classList.remove('active'));
      $('#result-node', root).innerHTML = panel('反馈','等待执行');
      status(root, '条件已更新，可以再次触发。');
    });
  },
  game(root) {
    root.innerHTML = `<p class="lab-intro">可按任意顺序收集三件物品，再试着打开出口。</p><div class="control-row">${[1,2,3].map(number => button(`收集物 ${number}`, 'data-item')).join('')}${button('检查出口','id="exit-game"')}${button('重置','id="reset-game"')}</div>${alertLine('已收集 0 / 3。')}`;
    const items = $$('[data-item]', root);
    let collected = 0;
    items.forEach(item => item.addEventListener('click', () => {
      item.disabled = true;
      collected++;
      status(root, `已收集 ${collected} / 3。`, collected === 3 ? 'success' : '');
    }));
    $('#exit-game', root).addEventListener('click', () => status(root, collected === 3 ? '出口已开放，通关成功。' : `出口关闭。还差 ${3 - collected} 件收集物。`, collected === 3 ? 'success' : 'warning'));
    $('#reset-game', root).addEventListener('click', () => {
      items.forEach(item => { item.disabled = false; });
      collected = 0;
      status(root, '已收集 0 / 3。');
    });
  },
  performance(root) {
    root.innerHTML = `<p class="lab-intro">每秒帧数 ≈ 1000 ÷ 每帧耗时（毫秒）。滑块模拟平均帧时间。</p><div class="sliders">${slider('frame','每帧耗时',8,60,17,' ms')}</div>${alertLine('')}`;
    bindSliders(root, frame => status(root, `${frame} ms 每帧约等于 ${Math.round(1000 / frame)} FPS。${frame <= 16 ? '帧时间低于 60 FPS 的约 16.7 ms 预算。' : '帧时间高于 60 FPS 的约 16.7 ms 预算。'}`), [' ms']);
  },
  hall(root) {
    const places = [
      ['入口','compass','从入口观察主展台的位置。入口导视应说明参观方向。'],
      ['展台','landmark','已接近展品。可以打开说明，观察交互反馈。'],
      ['出口','door','参观结束。清晰的出口标识可以帮助观众离开或返回。']
    ];
    root.innerHTML = `<p class="lab-intro">点选位置模拟参观，走到展台后打开展品说明。</p><div class="hall-layout">${places.map(([name, glyph], index) => `<button class="hall-zone" aria-pressed="${index === 0}" type="button" value="${index}">${icon(glyph === 'door' ? 'box' : glyph)}${name}</button>`).join('')}</div>${alertLine(places[0][2])}<div class="control-row" id="hall-actions" hidden>${button('打开展品说明','id="open-exhibit" aria-expanded="false" aria-controls="exhibit"')}</div><section id="exhibit" class="hall-info knowledge" hidden><h3>青铜面具 · 概念展品</h3><p>从正面观察凸出的眼部和展开的耳部，再对比侧光下的轮廓。这里用于练习展品观察与导览设计。</p><img src="assets/gallery.webp" width="1440" height="960" alt="展台上的青铜面具概念造型" loading="lazy"></section>`;
    const exhibit = $('#exhibit', root);
    const details = $('#open-exhibit', root);
    function setExhibit(open) {
      exhibit.hidden = !open;
      details.setAttribute('aria-expanded', open);
      details.textContent = open ? '关闭展品说明' : '打开展品说明';
    }
    $$('.hall-zone', root).forEach(zone => zone.addEventListener('click', () => {
      selectButton(root, zone);
      status(root, places[Number(zone.value)][2]);
      $('#hall-actions', root).hidden = zone.value !== '1';
      setExhibit(false);
    }));
    details.addEventListener('click', () => setExhibit(exhibit.hidden));
  },
  quiz(root) {
    const questions = [
      ['哪个区域用于管理项目里的模型、材质和蓝图？',['内容浏览器','细节面板','视口'],0,'内容浏览器用于管理项目资产。'],
      ['粗糙度提高后，反射高光通常如何变化？',['更集中','更分散、更柔和','位置一定翻转'],1,'粗糙度越高，镜面反射的分布通常越宽。'],
      ['Lumen 主要处理什么？',['骨骼绑定','文件打包','全局光照与反射'],2,'Lumen 负责动态全局光照与反射。'],
      ['玩家靠近展品时，常用什么方式检测？',['碰撞组件的重叠事件','修改材质颜色','延长动画序列'],0,'碰撞配置满足条件时，可以利用重叠事件检测进入和离开。'],
      ['打包后启动进错关卡，应优先检查哪项？',['贴图色彩空间','Game Default Map','模型枢轴'],1,'Game Default Map 用于指定游戏启动默认地图。']
    ];
    root.innerHTML = `<form><div class="quiz-list">${questions.map(([label, options], index) => `<fieldset class="quiz-question"><legend>${index + 1}. ${label}</legend>${options.map((option, choice) => `<label><input type="radio" name="q${index}" value="${choice}" required>${option}</label>`).join('')}<p class="answer-note" hidden></p></fieldset>`).join('')}</div><div class="control-row"><button class="button primary" type="submit">提交答案</button><button class="button secondary" type="reset">清空重做</button></div>${alertLine('请选择每题答案，再提交。')}</form>`;
    const form = $('form', root);
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const notes = $$('.answer-note', root);
      let score = 0;
      questions.forEach(([, , answer, explanation], index) => {
        const correct = Number(data.get(`q${index}`)) === answer;
        if (correct) score++;
        notes[index].hidden = false;
        notes[index].textContent = `${correct ? '答对了。' : '可以再复习。'}${explanation}`;
      });
      status(root, `本次答对 ${score} / ${questions.length} 题。`, score === questions.length ? 'success' : 'warning');
    });
    form.addEventListener('reset', () => {
      $$('.answer-note', root).forEach(note => { note.hidden = true; });
      status(root, '请选择每题答案，再提交。');
    });
  }
};

syncIcons();
applyTheme(safeStorage.get('theme','dark') === 'light' ? 'light' : 'dark');
renderHome();
refreshProgress();
route();
window.addEventListener('hashchange', () => {
  const wasOpen = sidebar.classList.contains('open');
  setMenu(false);
  route(wasOpen || !dialog.open);
});
menu.addEventListener('click', () => setMenu(!sidebar.classList.contains('open'), sidebar.classList.contains('open')));
$('#scrim').addEventListener('click', () => setMenu(false, true));
sidebar.addEventListener('click', event => {
  if (event.target.closest('a')?.hash === location.hash && sidebar.classList.contains('open')) setMenu(false, true);
});
$('#theme').addEventListener('click', () => {
  const mode = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  safeStorage.set('theme', mode);
  applyTheme(mode);
});
$('#share').addEventListener('click', sharePage);
$('#filters').addEventListener('click', event => {
  const filter = event.target.closest('[data-stage]');
  if (!filter) return;
  stageFilter = filter.dataset.stage;
  selectButton($('#filters'), filter);
  drawCards();
});
$('[data-action=search]').addEventListener('click', openSearch);
$('#search-close').addEventListener('click', () => dialog.close());
searchInput.addEventListener('input', search);
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter') $('.search-result', dialog)?.click();
});
$('#search-results').addEventListener('click', event => {
  if (event.target.closest('a')) dialog.close();
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !dialog.open && !event.ctrlKey && !event.metaKey && !event.target.matches('input, textarea, [contenteditable]')) {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Escape' && !dialog.open && sidebar.classList.contains('open')) setMenu(false, true);
});
