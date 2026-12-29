const land = `#version 300 es
precision highp float;
precision highp int;
uniform vec4 wave[12], source, lamp[3];
uniform int waves, seed, glint, shaped, apart, even;
uniform vec2 frame, light, flank, span;
uniform float plenty, hush, warp, turn, power, split, stray, reach, sky, focus, grain, ratio, flux, bleed;
uniform sampler2D form;
flat out vec3 tint;
flat out float wide;

uvec3 stir(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec3 pick(int id, int salt) { return vec3(stir(uvec3(uint(id), uint(seed), uint(salt))) >> 8u) / 16777216.; }
vec2 bell(vec2 h) { return sqrt(-2. * log(max(h.x, 1e-7))) * vec2(cos(h.y * 6.2831853), sin(h.y * 6.2831853)); }
vec3 rainbow(float w) { float h = 5. - w * 5.; return clamp(vec3(abs(h - 3.) - 1., 2. - abs(h - 2.), 2. - abs(h - 4.)), 0., 1.).zyx * vec3(2., 1.6667, 2.5); }
vec3 hue(float w, float pure) {
  vec3 q = exp(-pow((w - vec3(0., .5, 1.)) / vec3(.3, .22, .3), vec3(2)));
  return mix(q.x * vec3(.05, .62, 2.75) + q.y * vec3(.8, 1.75, .85) + q.z * vec3(3., .3, .09), rainbow(w), pure);
}
float lamps(vec2 p, float w) {
  float l = 0.;
  for (int i = 0; i < 3; i++) { vec2 d = (p - lamp[i].xy) / lamp[i].z - flank * (w - .5); l += lamp[i].w * exp(-dot(d, d) * 1.4); }
  return l;
}

void main() {
  int id = glint > 0 ? gl_VertexID * 7919 + 13 : apart > 0 ? gl_VertexID : gl_VertexID / 3, band = gl_VertexID % 3;
  vec3 a = pick(id, 1), b = pick(id, 2), c = pick(id, 3), e = pick(id, 4), g = pick(id, 5);
  float w = glint > 0 ? .5 : (float(band) + pick(id, 6 + band).x) / 3., k = power * (1. + split * (1. - 2. * w));
  vec2 at, slope = vec2(0);
  mat2 fold = mat2(0);
  bool gone = false;
  if (shaped > 0) {
    at = (a.xy * 2. - 1.) * span;
    vec4 s = texture(form, a.xy);
    float limb = smoothstep(.1, .85, length(s.rg));
    gone = s.b < .5 || g.z > (e.z > .2 ? mix(.14, 1., limb * limb) : s.a);
    slope = s.rg;
  } else {
    vec2 q = bell(a.xy) * source.zw;
    at = source.xy + q;
    vec2 bent = at + light * .3 + warp * sin(at.yx * vec2(2.3, 1.9) + turn * vec2(1., 1.7));
    for (int i = 0; i < waves; i++) {
      float p = dot(wave[i].xy, bent) + wave[i].z;
      slope += cos(p) * wave[i].w * wave[i].xy;
      fold -= sin(p) * wave[i].w * outerProduct(wave[i].xy, wave[i].xy);
    }
  }
  vec2 p = at + slope * k;
  float lit = lamps(at - light, w), whole = lamps(at - light, .5);
  vec3 color = hue(w, b.x > .94 ? .9 : .04) * mix(vec3(.66, .92, 1.36), vec3(1.04, 1., 1.), smoothstep(.02, .6, whole));
  float bright = min(3.2, exp(bell(g.xy).x * .85) * .72) * mix(.2, 1.25, smoothstep(0., .7, whole));
  float size = max(1., grain * (b.y > .985 ? 2.1 : b.y > .9 ? 1.45 : 1.));
  if (a.z < stray) {
    p = at + slope * power + bell(c.yz) * reach * pow(c.x / max(1. - c.x, 1e-3), .62);
    color *= mix(vec3(.62, .86, 1.45), vec3(1.2, .86, .62), step(.93, b.z));
    if (b.y < .16) p += (w - .5) * reach * .18;
  }
  if (glint == 0 && a.z > 1. - sky * min(1., plenty / float(id + 1))) { p = bell(pick(id, 9).xy) * frame * .4; bright = .5 * min(3., exp(bell(g.xy).x)); color *= vec3(.8, .93, 1.22); gone = false; }
  else if (e.y > hush + lit) gone = true;
  tint = color * bright * flux / (size * size);
  wide = 0.;
  if (glint > 0) {
    float open = shaped > 0 ? 1. - texture(form, a.xy).a : abs(determinant(mat2(1) + fold * k));
    float hot = (1. - smoothstep(0., focus, open)) * smoothstep(.25, .9, whole);
    size = wide = hot * ratio * mix(9., 58., c.x * c.x * c.x * c.x);
    tint = vec3(hot);
    gone = gone || size < 7. * ratio;
  }
  vec2 rim = (frame - abs(p)) / min(frame.x, frame.y);
  if (glint == 0 && e.x > smoothstep(0., max(bleed, 1e-3), min(rim.x, rim.y))) gone = true;
  if (even > 0) {
    float way = c.x * 6.2831853;
    p = (a.xy * 2. - 1.) * frame + vec2(cos(way), sin(way)) * (w - .5) * reach * (.35 + c.y);
    p = mod(p + frame, 2. * frame) - frame;
    color = hue(w, .1) * mix(vec3(.6, .87, 1.45), vec3(1.25, .98, .84), step(.75, b.z));
    color = max(vec3(0), mix(vec3(dot(color, vec3(.3, .5, .2))), color, 1.35));
    size = max(1., grain);
    tint = color * exp(bell(g.xy).x * .8 - .32) * (b.y > .996 ? 3. : 1.) * flux / (size * size);
    gone = false;
  }
  gl_Position = gone ? vec4(9, 9, 0, 1) : vec4(p / frame * vec2(1, -1), 0, 1);
  gl_PointSize = size;
}`

const speck = `#version 300 es
precision highp float;
flat in vec3 tint;
flat in float wide;
out vec4 o;
void main() {
  if (wide == 0.) { o = vec4(tint, 1); return; }
  vec2 q = (gl_PointCoord - .5) * 2., r = abs(q);
  float px = 2. / wide;
  vec2 thin = exp(-pow(r.yx / (px * .8), vec2(2))), taper = pow(max(vec2(0), 1. - r), vec2(5));
  float beam = dot(thin * taper, vec2(.55, 1.)), core = exp(-dot(q, q) / (px * px * 5.));
  o = vec4((beam * mix(vec3(.18, .5, 1.9), vec3(1.25, .95, .85), 1. - smoothstep(0., .75, max(r.x, r.y))) * 2. + core * 2.6) * tint, 1);
}`

const page = `#version 300 es
out vec2 q;
void main() { q = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 2.; gl_Position = vec4(q * 2. - 1., 0, 1); }`

const develop = `#version 300 es
precision highp float;
in vec2 q;
out vec4 o;
uniform sampler2D plate;
uniform float night, bloom, ratio;
vec3 soft(float lod) {
  vec2 px = exp2(lod) / vec2(textureSize(plate, 0));
  vec3 s = vec3(0);
  float t = 0.;
  for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { float k = exp(-float(x * x + y * y) * .42); s += k * textureLod(plate, q + vec2(x, y) * px * .8, lod).rgb; t += k; }
  return s / t;
}
float noise(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))) - .5; }
void main() {
  float z = log2(ratio);
  vec3 near = soft(2. + z), mid = soft(3.6 + z), far = soft(5.4 + z), v = texelFetch(plate, ivec2(gl_FragCoord.xy), 0).rgb;
  float full = dot(mid, vec3(.3333));
  vec3 g = full / (full + .1) * (near * near / (near + 1.2) * .7 + mid * mid / (mid + .5) * .5 + far * far / (far + .4) * .1) * bloom;
  float dither = noise(gl_FragCoord.xy) / 255.;
  if (night > .5) {
    float crowd = dot(mid, vec3(.3333));
    vec3 x = v / (1. + crowd * 1.1) + g * vec3(.74, .94, 1.16) / (1. + crowd * .8);
    x += max(0., max(max(x.r, x.g), x.b) - 1.4) * .2;
    vec3 c = clamp(pow(1. - exp(-x), vec3(1. / 1.9)) + dither, 0., 1.);
    o = vec4(c, max(max(c.r, c.g), c.b));
  } else {
    vec3 x = v + g * .6;
    float top = max(max(x.r, x.g), x.b), low = min(min(x.r, x.g), x.b), m = 1. - exp(-top * 1.05);
    vec3 pure = pow(top > 0. ? x / top : vec3(1), vec3(.62));
    vec3 c = clamp(1. - m * (1. - pure) * vec3(.62, .6, .62) - m * low / max(top, 1e-4) * vec3(.36, .3, .2) + dither, 0., 1.);
    float a = 1. - min(min(c.r, c.g), c.b);
    o = vec4(c - (1. - a), a);
  }
}`

export const levels = { trace: 1, dust: 2, haze: 3, glow: 4, blaze: 5 }
const grains = [0.016, 0.06, 0.2, 0.75, 2.4]
const strengths = [0.0003, 0.0012, 0.0045, 0.012, 0.028]
const base = { waves: 7, freq: 1.25, spread: 2.2, dir: 1.4, amp: 0.2, fall: 1.4, warp: 0.25, power: 1.9, split: 0.075, source: [0, 0, 0.95, 0.36], flank: [0.75, 1.25], hush: 0.05, stray: 0.3, reach: 0.05, sky: 0.02, focus: 0.05, bleed: 0.42, flux: 2.4, bloom: 0.22 }
export const pieces = {
  trail: { ...base, seed: 23, lamp: [-0.701,0.144,0.466,1.1,0.897,0.323,0.292,1.1,0,0,1,0] },
  swoop: { ...base, seed: 31, lamp: [-0.402,0.315,0.33,1.1,0.429,0.262,0.417,1.1,0,0,1,0] },
  kite: { ...base, seed: 43, lamp: [-0.852,-0.129,0.38,1.1,0.862,-0.028,0.421,1.1,0,0,1,0] },
  facet: { ...base, seed: 5, waves: 2, freq: 1.1, spread: 0.35, dir: 0.72, amp: 0.42, fall: 1.6, warp: 0.12, power: 1, split: 0.2, apart: true, source: [0.8, 0.45, 0.75, 0.75], lamp: [1, 0.05, 0.44, 0.9, 0.7, 0.4, 0.44, 1, 0.38, 0.78, 0.42, 0.7], flank: [0.15, 0.2], hush: 0, stray: 0.38, reach: 0.08, sky: 0.0025, bleed: 0.25, flux: 0.003 },
  even: { ...base, seed: 11, waves: 0, even: true, reach: 4, bloom: 0, lamp: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0] },
}
const filling = { ...base, seed: 7, waves: 0, power: 0.012, split: 1.6, hush: 0.15, bloom: 0.14, stray: 0.14, reach: 0.022, sky: 0.004, focus: 0.35, bleed: 0.12, lamp: [-0.62, -0.5, 0.42, 1.2, 0.6, 0.62, 0.34, 1, 0, 0, 1, 0] }

const roll = (seed) => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 }
const surface = (o) => {
  const r = roll(o.seed), all = new Float32Array(48)
  for (let i = 0; i < o.waves; i++) {
    const f = o.freq * Math.pow(1.5, i * (5 / o.waves)) * (0.8 + 0.4 * r()), a = o.dir + (r() - 0.5) * o.spread
    all.set([Math.cos(a) * f, Math.sin(a) * f, r() * 6.283, o.amp / Math.pow(f / o.freq, o.fall) * (0.7 + 0.6 * r())], i * 4)
  }
  return all
}
export const readLevel = (value) => Math.min(5, Math.max(1, levels[value] ?? (Number(value) || 3)))
const between = (steps, level) => { const i = Math.min(3, Math.floor(level) - 1), t = level - 1 - i; return steps[i] ** (1 - t) * steps[i + 1] ** t }

const puff = (paths, box) => {
  const size = 640, k = size / Math.max(box.width, box.height), w = Math.round(box.width * k), h = Math.round(box.height * k), canvas = new OffscreenCanvas(w, h), c = canvas.getContext('2d', { willReadFrequently: true })
  c.scale(k, k); c.translate(-box.x, -box.y)
  for (const d of paths) c.fill(new Path2D(d))
  const image = c.getImageData(0, 0, w, h).data, mask = new Float32Array(w * h)
  for (let i = 0; i < mask.length; i++) mask[i] = image[i * 4 + 3] / 255
  const smooth = (from, r) => {
    let a = from, b = new Float32Array(w * h)
    for (let pass = 0; pass < 3; pass++) for (const [n, m, step, jump] of [[h, w, 1, w], [w, h, w, 1]]) {
      for (let line = 0; line < n; line++) {
        let sum = 0
        for (let i = -r; i < m + r; i++) { if (i + r < m) sum += a[line * jump + (i + r) * step]; if (i - r - 1 >= 0) sum -= a[line * jump + (i - r - 1) * step]; if (i >= 0 && i < m) b[line * jump + i * step] = sum / (2 * r + 1) }
      }
      [a, b] = [b, a === from ? new Float32Array(w * h) : a]
    }
    return a
  }
  const fine = smooth(mask, 2), wide = [smooth(mask, 6), smooth(mask, 14), smooth(mask, 30)], out = new Float32Array(w * h * 4), high = (i) => wide[0][i] * 0.25 + wide[1][i] * 0.45 + wide[2][i] * 0.75
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, l = y * w + Math.max(0, x - 1), r = y * w + Math.min(w - 1, x + 1), u = Math.max(0, y - 1) * w + x, d = Math.min(h - 1, y + 1) * w + x
    out.set([(high(r) - high(l)) * 30, (high(d) - high(u)) * 30, mask[i], mask[i] * Math.min(1, Math.max(0, (1 - fine[i]) * 2.4)) ** 2], i * 4)
  }
  let area = 0
  for (const each of mask) area += each
  return { data: out, width: w, height: h, area: area / mask.length }
}

export const createAstral = (canvas) => {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' })
  if (!gl?.getExtension('EXT_color_buffer_float')) return null
  const make = (...sources) => {
    const program = gl.createProgram(), at = {}
    const notes = sources.map((text, i) => { const s = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); return s }).map((s) => gl.getShaderInfoLog(s))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(notes.join('') || gl.getProgramInfoLog(program))
    return { program, at: (name) => at[name] ??= gl.getUniformLocation(program, name) }
  }
  const lander = make(land, speck), developer = make(page, develop), plate = gl.createTexture(), form = gl.createTexture(), target = gl.createFramebuffer()
  let o, w = 0, h = 0, ratio = 1, area = 0, landed = 0, glinted = 0
  const picture = (unit, texture, min, format, width, height, type, data) => {
    gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texImage2D(gl.TEXTURE_2D, 0, format, width, height, 0, gl.RGBA, type, data)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, min)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  }
  picture(1, form, gl.LINEAR, gl.RGBA16F, 1, 1, gl.FLOAT, null)
  const f = (name, ...v) => gl['uniform' + v.length + 'f'](lander.at(name), ...v), i = (name, v) => gl.uniform1i(lander.at(name), v)
  return {
    lay({ piece = pieces.trail, shape, width, height, level = 3, density = 2, margin = 0.16 }) {
      ratio = Math.min(density, Math.sqrt(8e6 / (width * height)))
      w = canvas.width = Math.max(1, Math.round(width * ratio)); h = canvas.height = Math.max(1, Math.round(height * ratio))
      o = shape ? { ...filling, ...shape.tune } : piece
      const lens = shape && puff(shape.paths, shape), across = w / h, inside = 1 - margin * 2 * Math.min(1, across)
      const fit = shape ? Math.min(across * inside / shape.width, inside / shape.height) : 0, span = shape ? [shape.width * fit, shape.height * fit] : [1, 1], unit = Math.max(...span)
      picture(0, plate, gl.LINEAR_MIPMAP_LINEAR, gl.RGBA16F, w, h, gl.HALF_FLOAT, null)
      if (lens) picture(1, form, gl.LINEAR, gl.RGBA16F, lens.width, lens.height, gl.FLOAT, lens.data)
      gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, plate, 0)
      const grain = Math.max(0.55, 0.9 / ratio)
      const zoom = shape || o.even ? 1 : Math.max(1, 1.9 / across)
      area = (height / zoom) ** 2 * (0.55 / grain) ** 2 * (shape ? 8 * span[0] * span[1] : o.even ? 0.62 * across : 3)
      gl.useProgram(lander.program)
      gl.uniform4fv(lander.at('wave'), surface(o)); gl.uniform4fv(lander.at('lamp'), o.lamp.map((v, n) => shape && n % 4 < 3 ? v * (n % 4 === 2 ? unit : span[n % 4]) : v))
      i('form', 1); i('waves', o.waves); i('seed', o.seed); i('shaped', shape ? 1 : 0); i('apart', o.apart ? 1 : 0); i('even', o.even ? 1 : 0)
      f('source', ...o.source); f('frame', across * zoom, zoom); f('flank', ...o.flank); f('span', ...span); f('turn', o.seed)
      for (const name of ['hush', 'warp', 'split', 'stray', 'sky', 'focus', 'bleed']) f(name, o[name])
      f('power', o.power * (shape ? unit : 1)); f('reach', o.even ? o.reach * 2 / height : o.reach * (shape ? unit : 1)); f('grain', grain * ratio); f('ratio', ratio); f('flux', (o.even ? between(strengths, level) : o.flux) * (grain * ratio) ** 2); f('plenty', this.wanted(3))
      this.aim(0, 0)
    },
    aim(x, y) {
      gl.useProgram(lander.program); f('light', x, y)
      gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      landed = glinted = 0
    },
    get landed() { return landed },
    wanted(level) { return Math.round(area * (o.even ? 1 : between(grains, level))) },
    expose(until, level) {
      gl.useProgram(lander.program); gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.viewport(0, 0, w, h); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE)
      i('glint', 0)
      while (landed < until) { const n = Math.min(until - landed, 1e6); gl.drawArrays(gl.POINTS, landed * 3, n * 3); landed += n }
      const sparks = o.even ? 0 : Math.round((o.glints ?? 5000) * [0.02, 0.1, 0.4, 0.8, 1][Math.round(level) - 1] * Math.min(1, landed / Math.max(1, this.wanted(level))))
      if (sparks > glinted) { i('glint', 1); gl.drawArrays(gl.POINTS, glinted, sparks - glinted); glinted = sparks }
      gl.disable(gl.BLEND)
    },
    show(night) {
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, plate); gl.generateMipmap(gl.TEXTURE_2D)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); gl.useProgram(developer.program)
      gl.uniform1i(developer.at('plate'), 0); gl.uniform1f(developer.at('night'), night ? 1 : 0); gl.uniform1f(developer.at('bloom'), o.bloom); gl.uniform1f(developer.at('ratio'), ratio)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    end() { gl.getExtension('WEBGL_lose_context')?.loseContext() },
  }
}

const sheet = new CSSStyleSheet()
sheet.replaceSync(':host{position:relative;display:block;aspect-ratio:var(--astral-ratio,3)}:host([hidden]){display:none}canvas,::slotted(*){position:absolute;inset:0;width:100%;height:100%;transition:opacity 460ms cubic-bezier(.23,1,.32,1)}canvas{color:var(--wlkr-surface-page,Canvas);opacity:0;pointer-events:none}::slotted(svg){box-sizing:border-box;padding:16%;fill:currentColor}::slotted(img){object-fit:cover}:host([data-astral=lit]) canvas{opacity:1}:host([data-astral=lit]) ::slotted(*){opacity:0}@media (prefers-reduced-motion:reduce){canvas,::slotted(*){transition:none}}')
const drawn = (svg) => {
  const { x, y, width, height } = svg.viewBox.baseVal, paths = [...svg.querySelectorAll('path')].map((path) => path.getAttribute('d')).filter(Boolean)
  return width && height && paths.length ? { x, y, width, height, paths } : null
}
const isNight = (canvas) => {
  const c = new OffscreenCanvas(1, 1).getContext('2d')
  c.fillStyle = getComputedStyle(canvas).color; c.fillRect(0, 0, 1, 1)
  const [r, g, b] = c.getImageData(0, 0, 1, 1).data
  return r * 0.3 + g * 0.6 + b * 0.1 < 128
}

class WlkrAstral extends HTMLElement {
  static observedAttributes = ['level', 'piece']
  connectedCallback() {
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), quit = this.quit = new AbortController(), { signal } = quit
    root.adoptedStyleSheets = [sheet]
    root.innerHTML = '<slot></slot><canvas aria-hidden="true"></canvas>'
    this.canvas = root.querySelector('canvas')
    const own = this.querySelector('svg'), label = this.getAttribute('label')
    this.shape = own && drawn(own)
    if (this.shape) this.style.setProperty('--astral-ratio', `${this.shape.width} / ${this.shape.height}`)
    if (label) { this.role = 'img'; this.ariaLabel = label } else this.ariaHidden = 'true'
    this.still = matchMedia('(prefers-reduced-motion: reduce)')
    Object.assign(this, { now: [0, 0], goal: [0, 0], speed: [0, 0], budget: 1.2e6, from: 0, began: 0, before: 0, frame: 0, seen: false })
    const paint = () => { const night = this.astral && isNight(this.canvas); if (this.astral && night !== this.night) { this.night = night; this.dirty = true; this.wake() } }
    const sight = new IntersectionObserver(([entry]) => { this.seen = entry.isIntersecting; if (this.seen && !this.astral) this.start(); this.wake() }, { rootMargin: '120px' })
    const resize = new ResizeObserver(() => { clearTimeout(this.wait); this.wait = setTimeout(() => this.astral && this.lay(), 140) })
    const theme = new MutationObserver(paint)
    sight.observe(this); resize.observe(this); theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] })
    signal.addEventListener('abort', () => { for (const each of [sight, resize, theme]) each.disconnect() })
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint, { signal })
    if (this.getAttribute('follow') !== 'false') {
      addEventListener('pointermove', (event) => { if (event.pointerType === 'mouse' && this.seen && !this.still.matches && !pieces[this.getAttribute('piece')]?.even) this.lead((event.clientX / innerWidth - 0.5) * 0.7, (event.clientY / innerHeight - 0.5) * 0.4) }, { passive: true, signal })
      document.documentElement.addEventListener('pointerleave', () => this.lead(0, 0), { signal })
    }
    this.canvas.addEventListener('webglcontextlost', (event) => { event.preventDefault(); this.astral = null; this.dataset.astral = 'flat' }, { signal })
    this.canvas.addEventListener('webglcontextrestored', () => this.start(), { signal })
    this.dataset.astral = 'waiting'
  }
  disconnectedCallback() { this.quit.abort(); cancelAnimationFrame(this.frame); clearTimeout(this.wait); this.astral?.end(); this.astral = null }
  attributeChangedCallback(name) {
    if (!this.astral) return
    if (name === 'piece' || pieces[this.getAttribute('piece')]?.even) return this.lay()
    this.from = this.astral.landed; this.began = 0; this.span = 620
    this.wake()
  }
  get level() { return readLevel(this.getAttribute('level')) }
  start() { this.astral = createAstral(this.canvas); if (!this.astral) { this.dataset.astral = 'flat'; return } this.night = isNight(this.canvas); this.lay() }
  lay() {
    const { clientWidth: width, clientHeight: height } = this
    if (!width || !height) return
    this.astral.lay({ piece: pieces[this.getAttribute('piece')], shape: this.shape, width, height, level: this.level, density: devicePixelRatio || 1 })
    this.astral.aim(...this.now)
    this.from = 0; this.began = 0; this.span = 1700; this.dirty = true
    this.wake()
  }
  lead(x, y) { this.goal = [x, y]; this.moving = true; this.wake() }
  wake() { if (!this.frame && this.seen && this.astral) this.frame = requestAnimationFrame((time) => this.tick(time)) }
  tick(time) {
    this.frame = 0
    if (!this.astral || !this.seen) { this.before = 0; return }
    const passed = this.before ? time - this.before : 16, dt = Math.min(0.032, passed / 1000), all = this.astral.wanted(this.level)
    this.began ||= time
    const t = this.still.matches ? 1 : Math.min(1, (time - this.began) / this.span), due = Math.round(this.from + (all - this.from) * t ** 2.4)
    this.before = time
    if (this.moving) {
      for (const n of [0, 1]) { this.speed[n] += ((this.goal[n] - this.now[n]) * 40 - this.speed[n] * 12.6) * dt; this.now[n] += this.speed[n] * dt }
      this.moving = Math.hypot(this.goal[0] - this.now[0], this.goal[1] - this.now[1]) > 0.0008 || Math.hypot(...this.speed) > 0.004
      if (passed > 24) this.budget = Math.max(6e4, this.budget * 0.8); else if (passed < 18) this.budget = Math.min(2.6e6, this.budget * 1.03)
    }
    if (this.moving || due < this.astral.landed) this.astral.aim(...this.now)
    const until = Math.min(due, this.astral.landed + this.budget)
    if (until > this.astral.landed || this.dirty) { this.astral.expose(until, this.level); this.astral.show(this.night); this.dirty = false; this.dataset.astral = 'lit' }
    if (this.moving || t < 1 || this.astral.landed < all) this.wake(); else this.before = 0
  }
}
if (!customElements.get('wlkr-astral')) customElements.define('wlkr-astral', WlkrAstral)
