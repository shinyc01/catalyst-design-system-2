/* Alloy liquid metal (owner, Dec 8): fluid, malleable folds with a sharp metal finish, after the matte-metal moodboard and the
   liquid-metal references. One small WebGL shader draws a height field (flowing folds, fine ridges, a crest), lights it like
   a studio shot (soft boxes reflected in the surface, a tight highlight, a rim at the grazing edges, sand grain) and maps the
   light through a six-step metal ramp. The ramp is read from CSS (--m-0 … --m-5 on the canvas, palette tokens only), so the
   colour behaves like light on metal: near-black tinted shadows, greyed mid-tones, near-white tinted highlights.
   Static or animated; reduced motion draws one still frame. Usage: AlloyMetal.mount(canvas, { variant, animate }). */
(function () {
  // Shapes. a: fold angle · s: scale · f: fold frequency · r: ridge frequency · ra: ridge depth · w: liquid warp
  // c: crest height · sp: flow speed · lx, ly: light direction · t0: the still frame's moment
  const VARIANTS = [
    { id: 'silk', name: 'Silk', a: 0.55, s: 0.9, f: 2.0, r: 0, ra: 0, w: 0.9, c: 0, sp: 1, lx: 0.5, ly: 0.6, t0: 3 },
    { id: 'satin', name: 'Satin', a: -0.35, s: 0.7, f: 1.5, r: 0, ra: 0, w: 1.5, c: 0, sp: 0.8, lx: 0.6, ly: 0.4, t0: 11 },
    { id: 'ridges', name: 'Ridges', a: 0.9, s: 0.8, f: 1.7, r: 30, ra: 0.06, w: 0.6, c: 0, sp: 0.9, lx: 0.4, ly: 0.7, t0: 5 },
    { id: 'fan', name: 'Fan', a: 1.35, s: 0.6, f: 1.1, r: 34, ra: 0.045, w: 0.35, c: 0.8, sp: 0.7, lx: 0.6, ly: 0.5, t0: 2 },
    { id: 'crest', name: 'Crest', a: 0.2, s: 0.8, f: 1.3, r: 0, ra: 0, w: 0.5, c: 1.3, sp: 0.8, lx: 0.3, ly: 0.8, t0: 7 },
    { id: 'swell', name: 'Swell', a: 0.05, s: 0.5, f: 2.6, r: 0, ra: 0, w: 0.45, c: 0, sp: 0.9, lx: 0.5, ly: 0.7, t0: 4 },
    { id: 'pleat', name: 'Pleat', a: 1.1, s: 1.0, f: 1.6, r: 9, ra: 0.16, w: 0.35, c: 0, sp: 0.7, lx: 0.6, ly: 0.6, t0: 9 },
    { id: 'tide', name: 'Tide', a: -0.8, s: 0.8, f: 1.9, r: 0, ra: 0, w: 1.9, c: 0, sp: 0.8, lx: 0.5, ly: 0.5, t0: 13 },
    { id: 'ribbon', name: 'Ribbon', a: 0.6, s: 0.8, f: 1.0, r: 58, ra: 0.028, w: 1.0, c: 0, sp: 0.8, lx: 0.4, ly: 0.6, t0: 6 },
    { id: 'drift', name: 'Drift', a: 2.4, s: 0.8, f: 1.4, r: 0, ra: 0, w: 1.1, c: -0.9, sp: 0.7, lx: 0.6, ly: 0.6, t0: 8 },
    { id: 'ripple', name: 'Ripple', a: 0.0, s: 0.8, f: 3.6, r: 18, ra: 0.03, w: 0.8, c: 0, sp: 0.9, lx: 0.5, ly: 0.6, t0: 10 },
    { id: 'fold', name: 'Fold', a: 0.4, s: 1.2, f: 1.9, r: 5, ra: 0.22, w: 0.7, c: 0, sp: 0.7, lx: 0.5, ly: 0.7, t0: 12 },
  ];

  const VERT = 'attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }';
  const FRAG = `precision highp float;
uniform vec2 uRes; uniform float uT; uniform vec3 uC[6];
uniform vec4 uA; uniform vec4 uB; uniform vec4 uD;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y); }
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
float fbm2(vec2 p){ return 0.65 * noise(p) + 0.35 * noise(p * 2.1 + vec2(3.1, 7.7)); }
float H(vec2 p){
  float c = cos(uB.x), s = sin(uB.x);
  vec2 q = mat2(c, -s, s, c) * p / uB.y;
  float t = uT * uB.z;
  vec2 w = vec2(fbm2(q * 0.32 + vec2(t * 0.03, t * 0.02)), fbm2(q * 0.32 + vec2(5.2 - t * 0.025, 1.3 + t * 0.015))) - 0.5;
  q += uA.z * w * 1.4;
  float u = q.x;
  float h = 0.6 * sin(u * uA.x + 0.9 * sin(q.y * 0.45 + t * 0.05) + t * 0.06)
          + 0.28 * sin(u * uA.x * 1.85 + q.y * 0.35 + 1.3 - t * 0.045);
  if (uA.y > 0.0) { float r = sin(u * uA.y * 0.5); h += uA.w * (1.0 - sqrt(r * r + 0.09)); }
  vec2 d = q - vec2(0.7, 0.1);
  h += uB.w * exp(-dot(d, d) * 0.5);
  return h;
}
vec3 ramp(float x){ x = clamp(x, 0.0, 1.0) * 5.0;
  vec3 c = mix(uC[0], uC[1], clamp(x, 0.0, 1.0)); c = mix(c, uC[2], clamp(x - 1.0, 0.0, 1.0)); c = mix(c, uC[3], clamp(x - 2.0, 0.0, 1.0));
  c = mix(c, uC[4], clamp(x - 3.0, 0.0, 1.0)); return mix(c, uC[5], clamp(x - 4.0, 0.0, 1.0)); }
void main(){
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y * 2.0;
  float e = 1.5 / uRes.y;
  float h = H(p), hx = H(p + vec2(e, 0.0)), hy = H(p + vec2(0.0, e));
  vec3 n = normalize(vec3(-(hx - h) / e * 0.26, -(hy - h) / e * 0.26, 1.0));
  vec3 r = reflect(vec3(0.0, 0.0, -1.0), n);
  vec3 L = normalize(vec3(uD.x, uD.y, 0.9));
  float dif = max(dot(n, L), 0.0);
  float spec = pow(max(dot(r, L), 0.0), 28.0);
  float box1 = 1.0 - smoothstep(0.0, 0.2, abs(r.x * 0.8 + r.y * 0.6 - 0.28));
  float box2 = (1.0 - smoothstep(0.0, 0.32, abs(r.y + 0.42))) * 0.3;
  float rim = pow(1.0 - n.z, 1.6);
  float lum = 0.1 + 0.3 * dif + 0.5 * box1 + box2 + 0.5 * spec + 0.3 * rim;
  lum *= 0.7 + 0.3 * smoothstep(-1.0, 1.0, h);
  lum += (hash(gl_FragCoord.xy) - 0.5) * 0.03;
  gl_FragColor = vec4(ramp(lum), 1.0);
}`;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const all = new Set();

  function readRamp(canvas) {
    // Resolve each step (a token or a color-mix of tokens) through a probe, then a 1×1 canvas, so any CSS colour format reads as RGB.
    const probe = document.createElement('i'); probe.style.display = 'none'; canvas.parentNode.appendChild(probe);
    const px = document.createElement('canvas'); px.width = px.height = 1; const x = px.getContext('2d', { willReadFrequently: true });
    const cs = getComputedStyle(canvas), out = [];
    for (let i = 0; i < 6; i++) {
      probe.style.color = cs.getPropertyValue('--m-' + i).trim();
      x.clearRect(0, 0, 1, 1); x.fillStyle = getComputedStyle(probe).color; x.fillRect(0, 0, 1, 1);
      const d = x.getImageData(0, 0, 1, 1).data;
      out.push(d[0] / 255, d[1] / 255, d[2] / 255);
    }
    probe.remove();
    return out;
  }

  function mount(canvas, opts) {
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
    if (!gl) { canvas.closest('.lp-metal, .mg-tile')?.classList.add('is-nogl'); return null; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    const u = { res: U('uRes'), t: U('uT'), c: U('uC'), a: U('uA'), b: U('uB'), d: U('uD') };
    const st = { variant: opts.variant || 'silk', animate: opts.animate !== false, t: 0, last: 0, visible: true, raf: 0 };
    const setVariant = id => { const v = VARIANTS.find(x => x.id === id) || VARIANTS[0]; st.v = v; st.t = v.t0;
      gl.uniform4f(u.a, v.f, v.r, v.w, v.ra); gl.uniform4f(u.b, v.a, v.s, v.sp, v.c); gl.uniform4f(u.d, v.lx, v.ly, 0, 0); };
    const setColours = () => gl.uniform3fv(u.c, new Float32Array(readRamp(canvas)));
    const size = () => { const k = Math.min(devicePixelRatio || 1, 1.5); const w = Math.max(1, Math.round(canvas.clientWidth * k)), h = Math.max(1, Math.round(canvas.clientHeight * k));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); gl.uniform2f(u.res, w, h); } };
    const draw = () => { size(); gl.uniform1f(u.t, st.t); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const moving = () => st.animate && !reduce.matches && st.visible && !document.hidden;
    const loop = now => { st.raf = 0; if (!moving()) return; if (st.last) st.t += Math.min(0.05, (now - st.last) / 1000); st.last = now; draw(); st.raf = requestAnimationFrame(loop); };
    const kick = () => { draw(); if (moving() && !st.raf) { st.last = 0; st.raf = requestAnimationFrame(loop); } };
    setVariant(st.variant); setColours(); kick();
    new ResizeObserver(() => draw()).observe(canvas);
    new IntersectionObserver(es => { st.visible = es[0].isIntersecting; kick(); }).observe(canvas);
    const ctl = {
      canvas,
      set(o) { if (o.variant) setVariant(o.variant); if ('animate' in o) st.animate = o.animate; kick(); },
      recolour() { setColours(); draw(); },
      get variant() { return st.v.id; }, get animate() { return st.animate; },
    };
    all.add(ctl);
    return ctl;
  }

  // Colours follow the theme and the colour test: redraw when either changes.
  const recolourAll = () => requestAnimationFrame(() => all.forEach(c => c.recolour()));
  new MutationObserver(recolourAll).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  new MutationObserver(recolourAll).observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'data-tone', 'data-material'] });
  document.addEventListener('visibilitychange', () => all.forEach(c => c.set({})));
  reduce.addEventListener?.('change', () => all.forEach(c => c.set({})));

  window.AlloyMetal = { VARIANTS, mount };
})();
