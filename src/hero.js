const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches
const gl = document.createElement('canvas').getContext('webgl2')
if (gl && gl.getExtension('EXT_color_buffer_float')) document.querySelectorAll('[data-name]').forEach((canvas) => {
  const night = 'night' in canvas.dataset
  const sharp = Math.min(2, devicePixelRatio || 1)
  const rest = [0.55, -0.62]
  let scenes = {}
  let sun = [...rest]
  let goal = rest
  let request = 0
  const scene = (scale) => {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    const w = Math.round(width * scale)
    const h = Math.round(height * scale)
    const cut = { weight: 25, sp: 19, m: 0.88 }
    const stroke = CUT.draw(document.createElement('canvas').getContext('2d'), width, height, cut)
    return {
      scale,
      night,
      wall: light.page(w, h, null, night ? '#010101' : '#ffffff'),
      height: light.cast((x) => { x.scale(scale, scale); CUT.draw(x, width, height, cut) }, w, h, stroke * 0.62 * scale),
      back: 0,
      gap: (20 * width) / 1240,
      fan: 0.38,
      disp: 0.12,
      stain: night ? [0.002, 0.001, 0.0005] : [0.5 / stroke, 0.2 / stroke, 0.17 / stroke],
      strength: night ? 0.6 : 0.85,
      glow: 0.8,
      soft: 0.8,
    }
  }
  const paint = (scale, density) => light(canvas, { ...(scenes[scale] ??= scene(scale)), sun, density })
  const frame = () => {
    sun = sun.map((value, axis) => value + (goal[axis] - value) * 0.12)
    const moving = Math.abs(goal[0] - sun[0]) + Math.abs(goal[1] - sun[1]) > 0.003
    paint(moving ? 1 : sharp, moving ? 1.4 : 0.8)
    canvas.classList.add('lit')
    request = moving ? requestAnimationFrame(frame) : 0
  }
  const go = () => { if (!request) request = requestAnimationFrame(frame) }
  if (still || !mouse) return
  canvas.addEventListener('pointermove', ({ clientX, clientY }) => {
    const box = canvas.getBoundingClientRect()
    goal = [0.95 - ((clientX - box.left) / box.width) * 1.5, -1 + ((clientY - box.top) / box.height) * 0.9]
    go()
  })
  canvas.addEventListener('pointerleave', () => { goal = rest; go() })
  addEventListener('resize', () => { scenes = {}; canvas.classList.remove('lit') })
})
