/* 把场景、特效接到页面上。
   右上角的春夏秋冬切换默认停在今天的季节；手动选过之后，在本次浏览的各页面间保持。
   <body data-term="today"> 决定默认季节：today 或 0 立春 … 3 春分 … 8 芒种 … 15 秋分 … 21 冬至 … 23 大寒 */
(() => {
  const TERMS = ['立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', '冬至', '小寒', '大寒'];
  const DATES = [204, 219, 305, 320, 405, 420, 505, 521, 605, 621, 707, 722, 807, 823, 907, 923, 1008, 1023, 1107, 1122, 1207, 1222, 105, 120];
  const body = document.body, calm = matchMedia('(prefers-reduced-motion: reduce)'), $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const today = () => { const d = new Date(), n = (d.getMonth() + 1) * 100 + d.getDate(); let best = 21, key = -1; DATES.forEach((v, i) => { if (v <= n && v > key) { key = v; best = i; } }); return best; };
  const value = body.dataset.term, first = value === undefined || value === 'today' ? today() : ((Number(value) % 24) + 24) % 24;
  const KEY = 'yunfeng-term', memory = { get() { try { const v = sessionStorage.getItem(KEY); return v === null ? null : Number(v); } catch { return null; } }, set(v) { try { v === null ? sessionStorage.removeItem(KEY) : sessionStorage.setItem(KEY, v); } catch { /* 浏览器不允许存储时，只在当前页面生效 */ } } };
  const kept = memory.get(); let picked = Number.isInteger(kept) && kept >= 0 && kept < 24, base = picked ? kept : first; // picked：访客自己选过季节
  const sections = all('[data-art]'), arts = [...new Set(sections.map(s => s.dataset.art))];
  $('#poster').style.backgroundImage = `url("images/scenes/${window.Stage.PLATE[base]}.webp")`;

  const season = t => { body.dataset.season = window.Stage.PLATE[t]; }; season(base);

  if (window.YF_PREVIEW) { body.classList.add('yf-preview'); return; } // 编辑器预览只看内容，不启动动画
  // 首页和发展历程的艺术字是图片；标题文字改过以后，自动换成思源宋体
  const h1 = $('.hero h1, .subpage-hero h1, .detail-hero h1'), says = t => h1 && h1.textContent.replace(/\s/g, '') === t;
  let stage = null, fx = null, term = base;
  try { stage = window.Stage.create($('#scene'), { term: base, sections, arts, hero: true, calm: () => calm.matches }); } catch (error) { console.warn('画面引擎未能启动，显示静态画面。', error); }
  try { fx = window.SeasonFX.create({ term: base, title: h1, art: $('.hero h1') && says('在云峰，耕一方土地，读一片山河') ? 'season' : $('h1[data-lettering]') && says('循着四季，一步一步向下扎根') ? 'jade' : false, sections, calm: () => calm.matches }); } catch (error) { console.warn('季节特效未能启动。', error); }
  if (stage) stage.ready.then(() => body.classList.add('stage-live')).catch(error => console.warn('场景素材未能载入，显示静态画面。', error));

  /* 节气控制 */
  const strip = $('#season-strip'); let line = null;
  const go = t => { t = ((Math.round(t) % 24) + 24) % 24; if (t === term) return; term = t; season(t); stage && stage.setTerm(t); fx && fx.setTerm(t); line && line.set(t); light(t); };
  const choose = t => { t = ((Math.round(t) % 24) + 24) % 24; base = t; picked = t !== first; memory.set(picked ? t : null); go(t); };

  /* 右上角：春夏秋冬 */
  const NAMES = ['春', '夏', '秋', '冬'], MIDDLE = [3, 9, 16, 21], shell = $('.nav-shell'), glass = document.createElement('div'); glass.className = 'season-switch'; glass.setAttribute('role', 'group'); glass.setAttribute('aria-label', '切换季节');
  glass.innerHTML = '<i aria-hidden="true"></i>' + NAMES.map(n => `<button type="button" aria-label="切换到${n}季">${n}</button>`).join(''); const tabs = [...glass.querySelectorAll('button')]; if (shell) shell.append(glass);
  function light(t) { const q = Math.floor(t / 6); glass.style.setProperty('--at', q); tabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === q))); } light(base);
  tabs.forEach((b, i) => b.addEventListener('click', () => { if (Math.floor(term / 6) !== i || !picked) choose(Math.floor(first / 6) === i ? first : MIDDLE[i]); }));
  if (strip) line = window.SeasonLine.create(strip, { terms: TERMS, term: base, pick: choose, calm: () => calm.matches });
  /* 全部活动：停在哪张卡，就到那场活动的季节（访客自己选过季节后不再自动换） */
  let back = 0; all('.activity-card[data-term]').forEach(c => { const on = () => { clearTimeout(back); back = setTimeout(() => picked || go(Number(c.dataset.term)), 220); }, off = () => { clearTimeout(back); back = setTimeout(() => go(base), 1200); }; c.addEventListener('pointerenter', on); c.addEventListener('pointerleave', off); c.addEventListener('focusin', on); c.addEventListener('focusout', off); });
  /* 发展历程：滚动时走过四季（同上） */
  const stages = all('.timeline-list [data-term]'); const walk = () => { if (!stages.length || picked) return; let t = base; for (const s of stages) if (s.getBoundingClientRect().top < innerHeight * .62) t = Number(s.dataset.term); go(t); }; addEventListener('scroll', walk, { passive: true });

  /* 鼠标：带起风、推动景深 */
  let last = null; addEventListener('pointermove', e => { const x = e.clientX / innerWidth * 2 - 1, y = e.clientY / innerHeight * 2 - 1; stage && !calm.matches && stage.pointer(x, y, last === null ? 0 : x - last); last = x; }, { passive: true });
  /* 画框随鼠标转动 */
  all('.program-card').forEach(c => { c.addEventListener('pointermove', e => { if (calm.matches) return; const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg'); c.style.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 10 + 'deg'); }); c.addEventListener('pointerleave', () => { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); }); });
  /* 数字滚动 */
  const count = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; count.unobserve(e.target); const n = e.target.firstChild, to = parseInt(n.data, 10); if (!to || calm.matches) return; const t0 = performance.now(); const run = t => { const k = Math.min(1, (t - t0) / 1500); n.data = String(Math.round(to * (1 - Math.pow(1 - k, 4)))); if (k < 1) requestAnimationFrame(run); }; requestAnimationFrame(run); }), { threshold: .6 }); all('.stat-card strong').forEach(s => count.observe(s));
  /* 看不见的板块暂停循环动画 */
  const seen = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('idle', !e.isIntersecting)), { rootMargin: '120px' }); all('main > section, main > div, main > article, .site-footer').forEach(e => seen.observe(e));
})();
