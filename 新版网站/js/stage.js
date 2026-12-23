/* 场景引擎：Blender 离线渲染的五季山河 + 四种画风，由浏览器实时合成
   - 天空、山河、近树三层分开，鼠标移动有景深，庄稼和树随风摆动
   - 页面滚到哪个板块，同一片山河就换成那个板块的画法，交界处按画种晕开
   数据在 js/scenes/*.js，按需加载；直接双击 index.html 也能运行 */
(() => {
  const VS = 'attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }';
  const FS = `precision highp float; varying vec2 v;
  uniform sampler2D tSky, tBg, tTree, tMask, tA, tB, tN; uniform vec2 uRes, uMouse, uCover, uFocus; uniform float uT, uHero, uZoom, uGlint, uSnow; uniform vec4 uGust, uGrade; uniform float uEdge, uShift; uniform vec3 uStyle; // x 上方画风, y 下方画风, z 是否有交界
  #define sat(x) clamp(x, 0., 1.)
  float sq(float x){ return x * x; }
  float n(vec2 p){ return texture2D(tN, p / 64.).r; }
  vec2 n2(vec2 p){ return texture2D(tN, p / 64.).rb; }
  float fb(vec2 p){ return texture2D(tN, p / 64.).g; }
  vec2 cover(vec2 s, float z){ return uFocus + (s - vec2(.5, uFocus.y)) * uCover / z + vec2(0., uShift); }
  vec3 lum(vec3 c){ return vec3(dot(c, vec3(.3, .59, .11))); }
  vec3 real(vec2 s){
    vec2 q = cover(s, 1.045 * uZoom); vec4 m = texture2D(tMask, q); float d = m.r;
    vec2 par = uMouse * vec2(-.010, .005); vec2 qb = q + par * (1. - d) * .75; m = texture2D(tMask, qb);
    // 风从左往右一阵阵扫过田野
    float g = fb(vec2(qb.x * 9. - uT * .55, qb.y * 26.)), gust = smoothstep(.42, .72, g); vec2 toM = (qb - uGust.xy) * vec2(1.78, 1.); float near = exp(-dot(toM, toM) * 90.) * uGust.z;
    float k = m.g * (1. - d); vec2 sway = vec2(sin(uT * 2.1 + qb.x * 90. + qb.y * 40.) * .35 + gust * 1.2, 0.) * .0011 * k + vec2(near * .010, abs(near) * .0018) * k;
    bool wet = m.b > .004; vec2 wat = wet ? m.b * vec2(n(vec2(qb.x * 120., qb.y * 700. + uT * 1.6)) - .5, n(vec2(qb.x * 90., qb.y * 520. - uT * 1.3)) - .5) * vec2(.0022, .0034) : vec2(0.);
    vec4 bg = texture2D(tBg, qb + sway + wat); bg.rgb *= 1. + (gust - .35) * .16 * k + near * .10 * k;
    if (wet) bg.rgb += vec3(1., .93, .78) * m.b * smoothstep(.80, .92, n(vec2(qb.x * 420., qb.y * 1500. + uT * 2.))) * .35;
    float cs = smoothstep(.40, .62, fb(vec2(qb.x * 2.6 - uT * .012, qb.y * 6. + d * 3.))); bg.rgb *= mix(1., .84 + .22 * cs, smoothstep(.10, .45, d));
    vec3 c = bg.rgb; if (bg.a < .996) { vec2 qs = q + par * .12; float ph = fract(uT * .010), p2 = fract(ph + .5); vec2 fl = (n2(qs * vec2(7., 10.)) - .5) * .05 + vec2(.022, 0.); vec3 sky = mix(texture2D(tSky, (qs - fl * (ph - .5)) * vec2(1., .8621)).rgb, texture2D(tSky, (qs - fl * (p2 - .5)) * vec2(1., .8621)).rgb, abs(ph * 2. - 1.));
    c = mix(sky, bg.rgb, bg.a); }
    // 近树：离树根越远摆得越大，鼠标带起的风也会推它
    vec2 qt = q + par * 1.5; float hgt = sat((.80 - (1. - qt.y)) * 1.7), side = qt.x < .5 ? 0. : 1.7; float sw = sin(uT * .9 + side) * .6 + sin(uT * 1.7 + side * 2. + qt.y * 8.) * .3 + uGust.w * 1.6; vec2 off = vec2(sw * .0042 * hgt * hgt, 0.) + (n2(qt * 60. + uT * vec2(.8, -.7)) - .5) * .0016 * hgt; vec4 t = texture2D(tTree, qt + off); c = mix(c, t.rgb, t.a);
    // 标题的金光扫过时，山河跟着亮一下
    float band = exp(-sq((q.x - uGlint) * 5.5)); c *= 1. + band * .20 * uHero; c += vec3(1., .80, .45) * band * .055 * uHero;
    c = mix(lum(c), c, uGrade.z) * uGrade.x; c *= mix(vec3(1.), vec3(1.06, 1., .90), uGrade.y); c = mix(c, vec3(.80, .85, .89), uGrade.w * smoothstep(.25, .8, d) * bg.a);
    // 天空压深，托住标题
    float top = smoothstep(.40, 1.04, v.y); c = mix(c, c * vec3(.36, .47, .66), top * .66 * uHero); return c;
  }
  vec3 art(sampler2D t, vec2 s, float k){
    vec2 q = cover(s, 1.03 * uZoom) + uMouse * vec2(-.006, .003); vec3 c;
    if (k < 1.5) { vec2 f = (n2(q * 9. + uT * vec2(.05, -.04)) - .5) * .0022; c = texture2D(t, q + f).rgb; float mist = smoothstep(.47, .74, fb(vec2(q.x * 3.2 - uT * .035, q.y * 6.5 + uT * .008))) * smoothstep(.22, .42, q.y) * smoothstep(.86, .62, q.y); c = mix(c, vec3(.955, .930, .872), mist * .72); }
    else if (k < 2.5) { vec2 e = vec2(1.2) / uRes; c = texture2D(t, q).rgb; float dx = dot(texture2D(t, q + vec2(e.x, 0.)).rgb - c, vec3(.4)), dy = dot(texture2D(t, q + vec2(0., e.y)).rgb - c, vec3(.4)); vec2 l = vec2(cos(uT * .35), sin(uT * .35)) * .7 + uMouse; c *= 1. + clamp(dot(vec2(dx, dy), l) * 2.6, -.16, .22); c *= .74; }
    else if (k < 3.5) { float f = floor(uT * 5.); c = texture2D(t, q + (vec2(n(vec2(f * 3.7, 1.)), n(vec2(f * 5.1, 9.))) - .5) * .0011 + (n2(q * 70. + f * vec2(7., 11.)) - .5) * .0010).rgb; }
    else { c = texture2D(t, q).rgb; float gold = smoothstep(.10, .34, c.r - c.b) * smoothstep(.74, .92, c.g); float sweep = exp(-sq(fract(q.x * .7 + q.y * .35 - uT * .07) * 3.2 - 1.6) * 5.); c += vec3(1., .84, .48) * gold * sweep * .55; vec2 r = vec2(n(q * vec2(40., 160.) + uT * .4) - .5, 0.) * .0016; c = mix(c, texture2D(t, q + r).rgb, .5); }
    return c;
  }
  vec3 pick(float k, vec2 s, bool lower){ return k < .5 ? real(s) : lower ? art(tB, s, k) : art(tA, s, k); }
  void main(){
    vec2 s = v; vec3 c;
    if (uStyle.z < .5) c = pick(uStyle.x, s, false);
    else {
      float asp = uRes.x / uRes.y, y = (1. - s.y) - uEdge; vec2 p = vec2(s.x * asp, (1. - s.y)); vec2 w = vec2(p.x, y); float e, rim; vec3 rc; float to = uStyle.y;
      if (to < 1.5) { float a = fb(w * vec2(2.2, 2.6) + 3.) - .5, b = fb(w * 11. + fb(w * 5.) * 3.) - .5; e = y + a * .34 + b * .09; e += (n(w * 34.) - .5) * .035; rim = exp(-sq(e / .013)) * .85 + exp(-max(e, 0.) * 16.) * step(0., e) * .32; rc = vec3(.13, .14, .16); }
      else if (to < 2.5) { float a = fb(vec2(w.x * 1.1, w.y * 3.)) - .5, br = n(vec2(w.x * 2.4 + 5., w.y * 120.)) - .5; e = y + a * .20 + br * .17 + sin(w.x * 5.) * .02; rim = exp(-sq(e / .010)) * .30; rc = vec3(.98, .90, .72); }
      else if (to < 3.5) { float a = fb(w * vec2(3.2, 3.2)) - .5, b = n(w * 46.) - .5; e = y + a * .10 + b * .016; rim = step(-.011 - .010 * n(w * 30.), e) * step(e, .0035) * 1.; rc = vec3(.965, .935, .86); }
      else { float a = fb(w * vec2(1.5, 3.4) + uT * .02) - .5; e = y + a * .36; rim = exp(-sq(e / .035)) * .5 + exp(-sq((e - .055) / .006)) * .55 + exp(-sq((e - .085) / .004)) * .35; rc = vec3(1., .87, .55); }
      float soft = to < 1.5 ? .010 : to > 3.5 ? .060 : .0025; float k = smoothstep(-soft, soft, e); vec3 up = k < .999 ? pick(uStyle.x, s, false) : vec3(0.), dn = k > .001 ? pick(uStyle.y, s, true) : vec3(0.); c = mix(up, dn, k); c = mix(c, rc, sat(rim)); if (to > 2.5 && to < 3.5) c *= 1. - .42 * exp(-max(-e - .012, 0.) * 60.) * step(e, -.012) * (1. - rim);
    }
    gl_FragColor = vec4(c, 1.);
  }`;
  const MIX = `precision highp float; varying vec2 v; uniform sampler2D tX, tY, tN; uniform float k, asp; void main(){ vec2 p = v * vec2(asp, 1.); float f = texture2D(tN, p / 26.).r * .55 + texture2D(tN, p / 9.).r * .3 + texture2D(tN, p / 3.1).r * .15; float e = f * .62 + (1. - v.y) * .38; float w = smoothstep(e - .05, e + .05, k * 1.12 - .06); vec3 c = mix(texture2D(tX, v).rgb, texture2D(tY, v).rgb, w); gl_FragColor = vec4(c + vec3(1., .92, .72) * w * (1. - w) * .35, 1.); }`;
  const STYLE = { real: 0, ink: 1, oil: 2, wood: 3, qing: 4 };
  // 每个节气落在哪一季的画面上，以及微调：曝光、暖度、饱和、雾
  const PLATE = ['spring', 'spring', 'spring', 'spring', 'spring', 'spring', 'summer', 'summer', 'harvest', 'summer', 'summer', 'summer', 'autumn', 'autumn', 'autumn', 'autumn', 'autumn', 'autumn', 'winter', 'winter', 'winter', 'winter', 'winter', 'winter'];
  const GRADE = [[.94, 0, .74, .32], [.94, 0, .84, .26], [.96, 0, .92, .18], [1.02, 0, 1.04, 0], [.95, 0, .90, .26], [.90, 0, .86, .32], [1.02, 0, 1, 0], [1, .25, 1, 0], [1.02, .15, 1.02, 0], [1.05, 0, 1.03, 0], [1.02, 0, 1.05, 0], [.96, .3, 1.05, .05], [1.05, .15, .82, .06], [1.04, .15, .88, .05], [1.03, 0, .94, .08], [1.02, .1, 1.03, 0], [1, .15, 1.05, .05], [.95, 0, .95, .18], [.95, .15, .9, .1], [.92, 0, .85, .18], [.9, 0, .78, .34], [1, .2, 1, 0], [.96, 0, .92, .1], [.92, 0, .86, .22]];
  const store = window.YF_SCENES = window.YF_SCENES || {};

  function create(canvas, opt) {
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' }); if (!gl) return null;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
    const prog = f => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); } return { p, u }; };
    const main = prog(FS), mixer = prog(MIX); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const ani = gl.getExtension('EXT_texture_filter_anisotropic');
    const texture = (src, repeat) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); const w = repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, repeat ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); if (repeat) gl.generateMipmap(gl.TEXTURE_2D); return t; };
    // 一张噪声贴图里放三样东西：R、B 两组独立噪声，G 是叠好四层的云纹，着色器取一次就够
    const noise = (() => { const N = 512, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), d = x.createImageData(N, N); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, f = t => t * t * (3 - 2 * t);
      const layer = cell => { const M = N / cell, g = Float32Array.from({ length: M * M }, r), o = new Float32Array(N * N), F = Array.from({ length: cell }, (_, i) => f(i / cell)); for (let j = 0; j < N; j++) { const J = j / cell | 0, J1 = (J + 1) % M, w = F[j % cell]; for (let i = 0; i < N; i++) { const I = i / cell | 0, I1 = (I + 1) % M, u = F[i % cell], a = g[J * M + I], b = g[J * M + I1], p = g[J1 * M + I], q = g[J1 * M + I1]; o[j * N + i] = (a + (b - a) * u) * (1 - w) + (p + (q - p) * u) * w; } } return o; };
      const A = layer(8), B = layer(8), o1 = layer(8), o2 = layer(4), o3 = layer(2), o4 = layer(1); for (let i = 0; i < N * N; i++) { const k = i * 4; d.data[k] = A[i] * 255; d.data[k + 1] = (o1[i] * .5 + o2[i] * .26 + o3[i] * .15 + o4[i] * .09) * 255; d.data[k + 2] = B[i] * 255; d.data[k + 3] = 255; } x.putImageData(d, 0, 0); return texture(c, true); })();
    const rt = () => { const t = gl.createTexture(), f = gl.createFramebuffer(); return { t, f, size(w, h) { gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, w, h, 0, gl.RGB, gl.UNSIGNED_BYTE, null); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE)); [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(p => gl.texParameteri(gl.TEXTURE_2D, p, gl.LINEAR)); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); } }; };
    const X = rt(), Y = rt();

    /* 素材：先载入写实层，滚动前再载入画风层 */
    const loading = {}, GPU = {}; let queue = Promise.resolve(), past = null;
    const script = src => loading[src] || (loading[src] = new Promise((ok, no) => { const e = document.createElement('script'); e.src = src; e.onload = ok; e.onerror = no; document.body.append(e); }));
    const picture = async (season, name) => { const g = GPU[season] = GPU[season] || {}; if (g[name]) return g[name]; const im = new Image(); im.src = store[season][name]; await im.decode(); await (queue = queue.then(() => new Promise(ok => setTimeout(ok, 24)))); return g[name] || (g[name] = texture(im)); };
    // 只留当前与上一季的贴图，其余从显存里清掉
    const tidy = () => { for (const k in GPU) if (k !== cur && k !== past && k !== st.want && k !== st.next) { for (const n in GPU[k]) gl.deleteTexture(GPU[k][n]); delete GPU[k]; } };
    const base = s => script(`js/scenes/${s}.js`).then(() => Promise.all(['sky', 'bg', 'tree', 'mask'].map(n => picture(s, n))));
    const arts = s => script(`js/scenes/${s}-art.js`).then(async () => { for (const n of opt.arts) await picture(s, n); });

    const st = { term: opt.term, plate: PLATE[opt.term], next: null, k: 0, grade: GRADE[opt.term].slice(), mx: 0, my: 0, tx: 0, ty: 0, gx: .5, gy: .3, g: 0, tree: 0, glint: -1, time: 0, last: 0, dpr: 1, slow: -2, avg: .016, try: 0, stop: false, moved: 0, drawn: 0, w: 0, h: 0, ok: false, want: null };
    let cur = st.plate;
    const size = () => { const r = Math.max(.6, Math.min(window.devicePixelRatio || 1, 2, Math.max(1, 2200 / Math.max(1, canvas.clientWidth))) * st.dpr), w = Math.round(canvas.clientWidth * r), h = Math.round(canvas.clientHeight * r); if (w !== st.w || h !== st.h) { st.w = canvas.width = w; st.h = canvas.height = h; X.size(w, h); Y.size(w, h); } };
    const bind = (P, n, unit, t) => { if (P.u[n] === undefined) return; gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(P.u[n], unit); };
    function view() { // 视口里有哪一两种画风，交界在哪里
      const H = canvas.clientHeight, a = opt.sections, out = { up: 'real', dn: 'real', edge: 0, two: false }; let now = 'real';
      for (const e of a) { const y = e.getBoundingClientRect().top; if (y <= -H * .24) now = e.dataset.art; else if (y < H * 1.24) { out.dn = e.dataset.art; out.edge = y / H * 1.27 - .05; out.two = out.dn !== now; break; } }
      out.up = now; return out; }
    function draw(season, fbo) {
      const G = GPU[season], u = main.u, vw = view(); if (!G || !G.bg) return; gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(0, 0, st.w, st.h); gl.useProgram(main.p);
      const has = n => n === 'real' || G[n]; const up = has(vw.up) ? vw.up : 'real', dn = has(vw.dn) ? vw.dn : 'real'; const asp = st.w / st.h, img = 16 / 9, cx = asp > img ? 1 : asp / img, cy = asp > img ? img / asp : 1, tall = Math.max(0, Math.min(1, (1.3 - asp) / .7));
      bind(main, 'tSky', 0, G.sky); bind(main, 'tBg', 1, G.bg); bind(main, 'tTree', 2, G.tree); bind(main, 'tMask', 3, G.mask); bind(main, 'tN', 4, noise); bind(main, 'tA', 5, G[up] || G.sky); bind(main, 'tB', 6, G[dn] || G.sky);
      gl.uniform2f(u.uRes, st.w, st.h); gl.uniform2f(u.uMouse, st.mx, st.my); gl.uniform2f(u.uCover, cx, cy); gl.uniform2f(u.uFocus, .5 + tall * .13, .42); gl.uniform1f(u.uT, st.time); gl.uniform1f(u.uHero, Math.max(0, 1 - window.scrollY / canvas.clientHeight * .6)); { const q = Math.max(0, Math.min(1, 1 - window.scrollY / canvas.clientHeight * 1.05)); st.shift = opt.hero ? .092 * q * q * (3 - 2 * q) : 0; gl.uniform1f(u.uShift, st.shift); } gl.uniform1f(u.uZoom, 1 + Math.min(.12, window.scrollY / 9000)); gl.uniform1f(u.uGlint, st.glint);
      gl.uniform4f(u.uGust, st.gx, st.gy, st.g, st.tree); gl.uniform4fv(u.uGrade, st.grade); gl.uniform1f(u.uEdge, vw.edge); gl.uniform3f(u.uStyle, STYLE[up], STYLE[dn], vw.two && up !== dn ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    function render() {
      size(); if (st.next) { draw(cur, X.f); draw(st.next, Y.f); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, st.w, st.h); gl.useProgram(mixer.p); bind(mixer, 'tX', 0, X.t); bind(mixer, 'tY', 1, Y.t); bind(mixer, 'tN', 2, noise); gl.uniform1f(mixer.u.k, st.k); gl.uniform1f(mixer.u.asp, st.w / st.h); gl.drawArrays(gl.TRIANGLES, 0, 3); } else draw(cur, null); }
    function step(now) {
      requestAnimationFrame(step); if (document.hidden) return; const dt = Math.min(.1, (now - (st.last || now)) / 1000), calm = opt.calm(); st.last = now;
      if (calm) { if (!st.dirty) return; st.dirty = false; if (st.next) { cur = st.next; st.next = null; } st.grade = GRADE[st.term].slice(); render(); return; }
      st.time += dt; const e = 1 - Math.exp(-dt * 3.2); st.mx += (st.tx - st.mx) * e; st.my += (st.ty - st.my) * e; st.g *= Math.exp(-dt * 1.7); st.tree *= Math.exp(-dt * 1.3); const G = GRADE[st.term]; for (let i = 0; i < 4; i++) st.grade[i] += (G[i] - st.grade[i]) * (1 - Math.exp(-dt * 2));
      if (st.next) { st.k += dt / 1.5; if (st.k >= 1) { past = cur; cur = st.next; st.next = null; st.k = 0; tidy(); if (st.want && st.want !== cur) turn(st.want); } }
      // 吃力时先降一点场景精度；降了没有变快就退回去，不白白牺牲画质
      if (dt > 0 && dt < .1 && !st.next) { st.avg += (dt - st.avg) * .04; st.slow += dt; if (st.slow > 2.2) { st.slow = 0; if (st.try && st.avg > st.try * .93) { st.dpr = Math.min(1, st.dpr / .84); st.stop = true; } st.try = 0; if (!st.stop && st.avg > .0225 && st.dpr > .55) { st.try = st.avg; st.dpr *= .84; } } }
      // 静止时远山只需每秒约 30 次；滚动、移动鼠标、换季时跟满屏幕刷新
      const busy = st.next || now - st.moved < 220 || Math.abs(st.tx - st.mx) + Math.abs(st.ty - st.my) > .004 || Math.abs(st.g) + Math.abs(st.tree) > .03; if (now - st.drawn < (busy ? 12 : 30)) return; st.drawn = now; render(); }
    function turn(plate) { st.want = plate; if (st.next || plate === cur) return; base(plate).then(() => { if (st.want !== plate || st.next || plate === cur) return; const need = view(); const go = () => { st.next = plate; st.k = 0; st.dirty = true; }; if (need.up !== 'real' || need.dn !== 'real') arts(plate).then(go, go); else { go(); arts(plate).catch(() => {}); } }, () => {}); }
    const api = {
      setTerm(t) { st.term = t; st.dirty = true; turn(PLATE[t]); }, plate: () => PLATE[st.term],
      pointer(x, y, vx) { if (!Number.isFinite(x + y + vx)) return; st.tx = x; st.ty = y; const asp = Math.max(1, canvas.clientWidth) / Math.max(1, canvas.clientHeight), img = 16 / 9, cx = asp > img ? 1 : asp / img, cy = asp > img ? img / asp : 1; st.gx = .5 + x * .5 * cx; st.gy = .42 + ((.5 - y * .5) - .42) * cy + (st.shift || 0); st.g = Math.max(-1.4, Math.min(1.4, st.g + vx * 9)); st.tree = Math.max(-1.2, Math.min(1.2, st.tree + vx * 2.2)); },
      glint(x) { st.glint = x; }, refresh() { st.dirty = true; }, frame(t) { st.time = t; render(); } };
    api.ready = base(cur).then(() => { render(); requestAnimationFrame(step); arts(cur).then(() => { st.dirty = true; }, () => {}); return api; });
    window.addEventListener('scroll', () => { st.dirty = true; st.moved = performance.now(); }, { passive: true }); window.addEventListener('resize', () => { st.dirty = true; }); return api;
  }
  window.Stage = { create, PLATE };
})();
