/* 春季封面的小猫：按逐帧图播放（js/titles/kitten.js）。
   平时轻轻呼吸，隔几秒舔毛或拨花瓣；点一下就眯眼、慢慢趴下打盹，再点会多睡一会儿 */
(() => {
  // [帧, 停留毫秒]；同一组动作里头两帧之间有过渡帧时会自动补上
  const GROOM = [[1, 260], [2, 170], [3, 210], [4, 150], [5, 210], [4, 150], [3, 210], [4, 150], [5, 220], [6, 200], [7, 330], [8, 160], [0, 100]];
  const PETAL = [[9, 120], [10, 420], [11, 330], [12, 200], [13, 260], [14, 220], [15, 420], [16, 460], [17, 200], [0, 100]];
  const DOWN = [[18, 90], [19, 230], [20, 480], [21, 130], [22, 150], [23, 180], [24, 220], [25, 290], [26, 200]], UP = [[25, 260], [24, 200], [23, 170], [22, 165], [21, 165], [18, 120], [0, 100]];
  function create(im, D) {
    const F = D.frames, H = 393; let state = 'idle', list = [], cur = '0', left = 0, wait = 2600, turn = 0, T = 0, nap = 0, hearts = [], fly = null;
    const line = (from, L) => { const out = []; let a = from; for (const [b, t] of L) { const f = [`${a}-${b}-0`, `${a}-${b}-1`], r = [`${b}-${a}-1`, `${b}-${a}-0`], m = F[f[0]] ? f : F[r[0]] ? r : null; let hold = t; if (m) { const e = Math.min(62, t * .24); out.push([m[0], e], [m[1], e]); hold = t - e; } out.push([String(b), hold]); a = b; } return out; };
    const base = () => (cur.includes('-') ? cur.split('-')[1] : cur), play = (s, L) => { state = s; list = line(base(), L); cur = list[0][0]; left = list[0][1]; list.shift(); };
    const groom = () => play('groom', GROOM), petal = () => { play('petal', PETAL); let t = 0; const K = []; for (const [f, ms] of PETAL) { const i = f - 9; if (D.fly[i]) K.push([t, ...D.fly[i]]); if (f === 13) K.push([t + ms * .8, ...D.fly[4]]); t += ms; } const a = K[0], z = K[K.length - 1]; K.unshift([a[0] - 260, a[1] - 34, a[2] - 30]); K.push([z[0] + 700, z[1] - 52, z[2] + 34]); fly = { t: 0, K, end: z[0] + 620 }; };
    const done = () => { if (state === 'pet') { state = 'nap'; nap = 4800; } else { state = 'idle'; cur = '0'; wait = 2200 + Math.random() * 2500; } };
    function step(dt) { const ms = dt * 1000; T += dt; hearts = hearts.filter(h => (h.t += dt) < 1.9); if (fly && (fly.t += ms) > fly.end) fly = null;
      if (state === 'idle') { if ((wait -= ms) < 0) (turn = 1 - turn) ? groom() : petal(); return; } if (state === 'nap') { if ((nap -= ms) < 0) play('wake', UP); return; }
      left -= ms; while (left <= 0) { if (!list.length) { done(); return; } const [f, t] = list.shift(); cur = f; left += t; } }
    const at = (K, v) => { let i = 0; while (i < K.length - 2 && v > K[i + 1][0]) i++; const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], u = Math.min(1, Math.max(0, (v - b[0]) / (c[0] - b[0]))), f = j => .5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u); return [f(1), f(2)]; };
    const cell = (x, n) => { const [ax, ay, w, h, px, py] = F[n]; x.drawImage(im, ax, ay, w, h, px, py, w / D.z, h / D.z); };
    const heart = (x, s) => { x.beginPath(); x.moveTo(0, s * .34); x.bezierCurveTo(-s * .62, -s * .06, -s * .34, -s * .52, 0, -s * .20); x.bezierCurveTo(s * .34, -s * .52, s * .62, -s * .06, 0, s * .34); x.closePath(); };
    return { H, W: [D.box[0] - D.foot[0], D.box[2] - D.foot[0]], // 以脚底中点为原点的左右边界
      draw(x, dt, X, Y, k) { step(Math.min(dt, .1)); const lie = state === 'nap', b = Math.sin(T * (lie ? 1.7 : 2.1)) * (lie ? .011 : .006); x.save(); x.imageSmoothingQuality = 'high'; x.translate(X, Y); x.scale(k * (1 - b * .4), k * (1 + b)); x.translate(-D.foot[0], -D.foot[1]); cell(x, cur);
        if (fly && cur !== '13') { const [px, py] = at(fly.K, fly.t), p = F.petal, w = p[2] / D.z, h = p[3] / D.z; x.save(); x.globalAlpha = Math.min(1, fly.t / 220, (fly.end - fly.t) / 420); x.translate(px, py); x.rotate(Math.sin(fly.t * .0042) * .32); x.drawImage(im, p[0], p[1], p[2], p[3], -w / 2, -h / 2, w, h); x.restore(); }
        for (const h of hearts) { const v = h.t / 1.9; x.save(); x.globalAlpha = Math.sin(Math.min(1, v * 1.2) * Math.PI) * .9; x.translate(h.x + Math.sin(h.t * 2.6 + h.w) * 9, h.y - v * 92); x.rotate(Math.sin(h.t * 2 + h.w) * .2); heart(x, h.s * (.7 + v * .5)); x.fillStyle = '#ec8998'; x.fill(); x.restore(); } x.restore(); },
      over(a, b, X, Y, k) { const u = (a - X) / k, v = (Y - b) / k, low = /^2[2-6]/.test(base()); return u > -130 && u < 200 && v > -6 && v < (low ? 260 : H - 10); },
      pet() { if (hearts.length < 6) hearts.push({ x: D.foot[0] - 30 + Math.random() * 60, y: state === 'nap' ? 235 : 90, t: 0, s: 26 + Math.random() * 8, w: Math.random() * 6 }); fly = null; if (state === 'nap') { nap = 4800; return; } if (state === 'pet') return; const n = +base(), i = state === 'wake' ? Math.max(0, DOWN.findIndex(q => q[0] === n)) : 0; play('pet', DOWN.slice(i)); },
      _set(s) { ({ groom, petal, pet: this.pet })[s](); } };
  }
  window.Kitten = { create };
})();
