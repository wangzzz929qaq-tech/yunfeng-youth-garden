/* 首页底部的节气控制：上面一条日行弧线，下面一条细长的玻璃转轮，两者联动。
   弧线的高低对应正午太阳的高度，夏至最高，冬至最低；每个节气旁有一枚小物候。
   可以拖太阳、拖转轮、点名字、点两端箭头，也可以用键盘左右键 */
(() => {
  const TAU = Math.PI * 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mod = x => ((x % 24) + 24) % 24, near = (a, b) => { let d = mod(a - b); return d > 12 ? d - 24 : d; };
  const HUE = [[0, [255, 176, 198]], [5, [255, 196, 190]], [8, [176, 230, 130]], [12, [236, 214, 110]], [15, [255, 160, 84]], [18, [236, 190, 168]], [21, [176, 218, 255]], [23.01, [206, 226, 255]]];
  const hue = i => { let k = 0; while (k < HUE.length - 2 && i > HUE[k + 1][0]) k++; const [a, A] = HUE[k], [b, B] = HUE[k + 1], t = clamp((i - a) / (b - a), 0, 1); return A.map((v, j) => Math.round(v + (B[j] - v) * t)); };

  function create(el, { terms, term, pick, calm }) {
    const P = window.SeasonFX.sprites, KIT = [P.bud, P.drop, P.sprout, P.bloom, P.leaf, P.drop, P.leaf, P.ear, P.ear, P.morning, P.leaf2, P.morning, P.gold, P.gold, P.drop, P.maple, P.maple, P.red, P.dot, P.flake, P.flake, P.flake, P.plum, P.plum], SIZE = [.8, .72, .95, 1.05, .92, .72, 1, 2.3, 2.5, 1, 1, 1, 1, 1.05, .72, 1.1, 1.1, 1.1, .7, .95, 1.05, 1.05, .9, .95];
    el.innerHTML = `<canvas aria-hidden="true"></canvas><div class="season-bar"><button type="button" class="step" data-step="-1" aria-label="上一个节气"></button><div class="season-names">${terms.map((n, i) => `<button type="button" class="name" data-i="${i}">${n}</button>`).join('')}</div><button type="button" class="step" data-step="1" aria-label="下一个节气"></button></div>`;
    const cv = el.querySelector('canvas'), x = cv.getContext('2d'), bar = el.querySelector('.season-bar'), box = el.querySelector('.season-names'), names = [...el.querySelectorAll('.name')];
    let W = 0, H = 0, D = 1, B = 0, L = 0, R = 0, top = 0, amp = 0, small = false, span = 7, cur = term, pos = term, speed = 0, time = 0, last = 0, hover = null, heat = 0, drag = null, dirty = true, held = 0; const kits = [];
    const nx = i => L + (R - L) * i / 23, high = i => (1 + Math.cos((i - 9) / 24 * TAU)) / 2, ny = i => top + (1 - high(i)) * amp;
    function size() { W = el.clientWidth; H = cv.clientHeight; D = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(W * D); cv.height = Math.round(H * D); small = W < 760; L = small ? 14 : 34; R = W - L; top = small ? 30 : 42; amp = H - top - (small ? 20 : 24); B = box.clientWidth; span = clamp(B / 150, 2.2, 7); dirty = true; track = null; for (const k in labels) delete labels[k]; kits.length = 0; }
    const press = () => names.forEach((b, i) => { b.setAttribute('aria-pressed', String(i === cur)); b.tabIndex = i === cur ? 0 : -1; });

    /* 玻璃转轮：中间大，两边渐小渐隐 */
    function wheel() { names.forEach((b, i) => { const d = near(i, pos), a = Math.abs(d); if (a > span + .2) { b.style.visibility = 'hidden'; return; } const t = clamp(d / span, -1, 1), px = Math.sin(t * 1.12) / Math.sin(1.12) * B * .475, s = .50 + .50 * Math.exp(-a * a * 1.5) + .12 * (1 - clamp(a / span, 0, 1)), o = a < .5 ? 1 : clamp((1.02 - a / span) * 1.25, 0, .92); b.style.visibility = o < .04 ? 'hidden' : 'visible'; b.style.opacity = o.toFixed(3); b.style.transform = `translate(-50%, -50%) translateX(${px.toFixed(1)}px) scale(${s.toFixed(3)})`; }); }

    const labels = {}, label = (s, fs) => labels[s + fs] || (labels[s + fs] = (() => { const c = document.createElement('canvas'), y = c.getContext('2d'), w = Math.ceil(fs * s.length + 24), h = Math.ceil(fs * 1.5 + 20); c.width = w * D; c.height = h * D; y.scale(D, D); y.font = `${fs}px "Yunfeng Song"`; y.textAlign = 'center'; y.shadowColor = 'rgba(6,16,30,.9)'; y.shadowBlur = 8 * D; y.fillStyle = '#fff'; y.fillText(s, w / 2, fs + 10); y.shadowBlur = 2 * D; y.fillText(s, w / 2, fs + 10); c.w = w; c.h = h; c.base = fs + 10; return c; })());
    const kit = i => { const im = KIT[i]; if (!im || !im.width) return null; if (!kits[i]) { const s = (small ? 11 : 16) * SIZE[i] * 1.75 * D, w = s * Math.min(1, im.width / im.height); kits[i] = window.SeasonFX.bake(im, w, 7 * D, 2 * D, 'rgba(6,14,24,.55)'); } return kits[i]; };
    const text = (s, px, py, fs, a) => { const c = label(s, fs); x.globalAlpha = a; x.drawImage(c, px - c.w / 2, py - c.base, c.w, c.h); x.globalAlpha = 1; };
    // 底线不变，亮线只在太阳移动时重画
    let track = null, trackAt = -9; function rail(sun, sunA) { if (!track) { track = document.createElement('canvas'); track.width = cv.width; track.height = cv.height; trackAt = -9; } const key = sun + sunA * 100; if (key === trackAt) return; trackAt = key; const y = track.getContext('2d'); y.setTransform(D, 0, 0, D, 0, 0); y.clearRect(0, 0, W, H); y.lineCap = 'round'; const go_ = () => { y.beginPath(); for (let i = 0; i <= 23.01; i += .25) y.lineTo(nx(i), ny(i)); y.stroke(); }; y.save(); y.shadowColor = 'rgba(6,14,26,.55)'; y.shadowBlur = 6 * D; y.strokeStyle = 'rgba(20,34,46,.35)'; y.lineWidth = 2.4; go_(); y.restore(); const ink = y.createLinearGradient(L, 0, R, 0); for (let i = 0; i <= 23; i++) ink.addColorStop(i / 23, `rgba(${hue(i)},${(.50 + .50 * Math.exp(-(((i - sun) / 3.6) ** 2)) * sunA).toFixed(3)})`); y.strokeStyle = ink; y.lineWidth = small ? 1.7 : 2.2; go_(); y.fillStyle = '#fff'; for (let i = 0; i < 24; i++) { const lead = i % 6 === 0; y.globalAlpha = lead ? 1 : .72; y.beginPath(); y.arc(nx(i), ny(i), (lead ? 3.1 : 1.9) * (small ? .8 : 1), 0, TAU); y.fill(); } y.globalAlpha = 1; }
    function arc() {
      x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); const p = mod(pos), wrap = p > 23, sun = wrap ? (p < 23.5 ? 23 : 0) : p, sunA = wrap ? Math.abs(p - 23.5) * 2 : 1;
      rail(sun, sunA); x.drawImage(track, 0, 0, W, H);
      const u = small ? 11 : 16;
      for (let i = 0; i < 24; i++) { const px = nx(i), py = ny(i), on = Math.exp(-(((i - sun) / .7) ** 2)) * sunA, h = hover === null ? 0 : Math.exp(-(((i - hover) / 1.1) ** 2)) * heat, lead = i % 6 === 0;
        const im = kit(i); if (im) { const w = u * SIZE[i] * (1 + on * .75 + h * .35) * Math.min(1, KIT[i].width / KIT[i].height), k = w / im.inner, sway = calm() ? 0 : Math.sin(time * 1.3 + i * 1.7) * .10; x.save(); x.globalAlpha = .84 + .16 * Math.max(on, h); x.translate(px, py - u * .78 - on * (small ? 9 : 14) - h * 2); x.rotate(sway + (i % 2 ? .16 : -.16)); x.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k); x.restore(); }
        const show = Math.max(lead ? .82 * (1 - on) : 0, h); if (show > .03) text(terms[i], clamp(px, 18, W - 18), py + (small ? 17 : 22), small ? 12.5 : 16, show); }
      // 太阳：夏天暖金，冬天淡成冷日；移动时带一小段光尾
      const c = high(sun), warm = [255, 206, 96].map((v, j) => Math.round([214, 232, 255][j] + (v - [214, 232, 255][j]) * clamp(c * 1.5, 0, 1))), px = nx(sun), py = ny(sun), r = small ? 7 : 10; x.globalAlpha = sunA;
      if (Math.abs(speed) > .3) { const n = Math.min(16, Math.abs(speed) * 1.6); for (let k = 1; k < n; k++) { const q = sun - Math.sign(speed) * k * .10; if (q < 0 || q > 23) break; x.fillStyle = `rgba(${warm},${(.34 * (1 - k / n)).toFixed(3)})`; x.beginPath(); x.arc(nx(q), ny(q), r * (1 - k / n * .7), 0, TAU); x.fill(); } }
      for (const [k, a] of [[4.6, .26], [2.5, .42], [1.55, .7]]) { const g = x.createRadialGradient(px, py, 0, px, py, r * k); g.addColorStop(0, `rgba(${warm},${a})`); g.addColorStop(1, `rgba(${warm},0)`); x.fillStyle = g; x.beginPath(); x.arc(px, py, r * k, 0, TAU); x.fill(); }
      const g = x.createRadialGradient(px - r * .3, py - r * .3, r * .1, px, py, r); g.addColorStop(0, '#fffdf2'); g.addColorStop(1, `rgb(${warm})`); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); x.globalAlpha = 1; }

    function frame(now) { requestAnimationFrame(frame); if (document.hidden) return; const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; const b = el.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) return; const still = calm(); time += still ? 0 : dt;
      if (!drag || drag.kind !== 'bar') { const d = near(cur, pos), step = still ? d : d * (1 - Math.exp(-dt * 6.5)); speed = dt > 0 && !still ? step / dt : 0; pos = Math.abs(d) < .002 ? cur : mod(pos + step); if (Math.abs(d) < .002) speed = 0; }
      const want = hover === null ? 0 : 1; heat += (want - heat) * (still ? 1 : 1 - Math.exp(-dt * 9)); if (still && !dirty && pos === frame.p) return; if (pos !== frame.p || dirty) { wheel(); frame.p = pos; } held += dt; if (!dirty && !drag && Math.abs(speed) < .02 && hover === null && heat < .02 && held < .048 && !still) return; held = 0; arc(); dirty = false; }

    const go = i => { i = mod(Math.round(i)); if (i !== cur) { cur = i; press(); dirty = true; pick(i); } };
    /* 弧线：点或拖 */
    const at = e => clamp((e.clientX - cv.getBoundingClientRect().left - L) / (R - L) * 23, 0, 23);
    cv.addEventListener('pointerdown', e => { drag = { kind: 'arc' }; cv.setPointerCapture(e.pointerId); go(at(e)); }); cv.addEventListener('pointermove', e => { hover = at(e); dirty = true; if (drag) go(hover); }); cv.addEventListener('pointerleave', () => { if (!drag) { hover = null; dirty = true; } });
    /* 转轮：左右拖，松手停在最近的节气 */
    box.addEventListener('pointerdown', e => { drag = { kind: 'bar', x: e.clientX, p: pos, moved: false, id: e.pointerId }; }); addEventListener('pointermove', e => { if (!drag || drag.kind !== 'bar') return; const dx = e.clientX - drag.x; if (!drag.moved && Math.abs(dx) < 6) return; if (!drag.moved) { drag.moved = true; box.setPointerCapture(drag.id); bar.classList.add('dragging'); } pos = mod(drag.p - dx / (Math.sin(1.12 / span) / Math.sin(1.12) * B * .475)); go(pos); });
    let moved = false; const end = () => { if (!drag) return; moved = !!drag.moved; if (drag.kind === 'arc') hover = null; drag = null; bar.classList.remove('dragging'); dirty = true; setTimeout(() => { moved = false; }, 0); }; addEventListener('pointerup', end); addEventListener('pointercancel', end);
    el.addEventListener('click', e => { if (moved) return; const b = e.target.closest('button'); if (!b) return; go(b.dataset.step ? cur + Number(b.dataset.step) : Number(b.dataset.i)); });
    el.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); go(cur + d); names[cur].focus({ preventScroll: true }); } });
    size(); press(); wheel(); addEventListener('resize', size); document.fonts.load('20px "Yunfeng Song"', terms.join('')).then(() => { size(); }); requestAnimationFrame(frame);
    return { set(i) { if (i === cur) return; cur = i; press(); dirty = true; } };
  }
  window.SeasonLine = { create };
})();
