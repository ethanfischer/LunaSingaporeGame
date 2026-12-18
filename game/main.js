import * as T from 'three'
import { V, pi, group, mesh, shade, unlit } from './shapes.js'
import { home } from './home.js'
import { area, level, locations, direction } from './layout.js'
import { shiba } from './shiba.js'
import { treats } from './treats.js'
import * as sound from './audio.js'

const $ = (id) => document.getElementById(id)
const canvas = $('world'),
  scene = new T.Scene(),
  camera = new T.PerspectiveCamera(50, 1, 0.07, 52)
const renderer = new T.WebGLRenderer({
  canvas,
  antialias: true,
  alpha: false,
  powerPreference: 'high-performance',
})
renderer.setClearColor(0xdda579)
renderer.shadowMap.enabled = true
renderer.shadowMap.type = T.PCFShadowMap
renderer.shadowMap.autoUpdate = false
const room = home(scene)
scene.add(new T.HemisphereLight(0xfffbfa, 0xf8c5bc, 1.827))
const sun = new T.DirectionalLight(0xfff1d8, 1.71)
sun.target.position.set(0.5, 0, -4.3)
sun.position.set(-10, 15.75, -11.195)
scene.add(sun.target)
sun.castShadow = true
Object.assign(sun.shadow.camera, { left: -13.2, right: 13.2, top: 12.5, bottom: -12.5, near: 0.1, far: 40 })
sun.shadow.mapSize.set(1536, 1536)
sun.shadow.normalBias = 0.022
sun.shadow.bias = -0.00021
sun.shadow.radius = 2.5
scene.add(sun)
const fill = new T.DirectionalLight(0xfffaf8, 1.024)
fill.position.set(3, 5, 5)
scene.add(fill)
const dog = shiba(scene),
  loot = treats(scene, room.roots),
  position = dog.root.position
dog.root.scale.setScalar(1.076)
const shadow = shade(scene, 0, 0.039, 0, 1.466, 1.29, 0.48)
const bounce = shade(scene, 0, 0.041, 0, 0.841, 0.785, 0.39)
// Tiny dust clouds follow Luna's paws and cushion a landing.
const puffs = Array.from({ length: 10 }, () => {
  const m = mesh(scene, new T.IcosahedronGeometry(1, 0), unlit(0xfff5db))
  m.visible = false
  return { m, life: 0 }
})
let puffIndex = 0,
  untilStep = 0
function pawPuff(dx, dz) {
  const puff = puffs[puffIndex++ % puffs.length]
  puff.life = 0.28
  puff.m.position.set(position.x + dx, position.y + 0.069, position.z + dz)
}
function dust(dt) {
  untilStep -= dt
  if (grounded && velocity.length() > 2.47 && untilStep <= 0) {
    untilStep = 0.147
    const a = dog.root.rotation.y + (puffIndex % 2 ? 0.427 : -0.427)
    pawPuff(-0.516 * Math.sin(a), -0.516 * Math.cos(a))
  }
  for (const puff of puffs) {
    if (puff.life > 0) puff.life -= dt
    puff.m.visible = puff.life > 0
    if (!puff.m.visible) continue
    puff.m.position.y += dt * 0.519
    puff.m.scale.setScalar(0.09 * Math.min(1, puff.life * 5))
  }
}
const arrow = group(scene)
const arrowShape = new T.Shape()
arrowShape.moveTo(0, 0.23)
arrowShape.lineTo(-0.177, -0.125)
arrowShape.lineTo(0, -0.066)
arrowShape.lineTo(0.177, -0.125)
arrowShape.closePath()
const arrowGeo = new T.ShapeGeometry(arrowShape)
mesh(arrow, arrowGeo, unlit(0x663123), 0, 0, 0).scale.setScalar(1.32)
mesh(arrow, arrowGeo, unlit(0xffdf4b), 0, 0, 0.01)
arrow.children.forEach((m, i) => {
  m.material.depthTest = false
  m.material.transparent = true
  m.renderOrder = i + 10
})
const wave = mesh(
  scene,
  new T.RingGeometry(0.956, 1, 48),
  new T.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0xfff4c8 }),
  0,
  0,
  0
)
wave.rotation.x = -pi / 2
const clamp = T.MathUtils.clamp,
  damp = T.MathUtils.damp
let lastZone,
  redraw = true
let yaw,
  dist,
  pitch,
  time = 0,
  heading,
  vertical,
  grounded,
  score,
  paused = false,
  winTimer = 0,
  woofTime = 5
const stick = new T.Vector2(),
  keys = new Set(),
  velocity = V(),
  focus = V(),
  camTarget = V(),
  projected = V()
function resize() {
  redraw = true
  camera.aspect = innerWidth / innerHeight
  dist = clamp(4.275 + 0.973 / camera.aspect, 4.8, 7.594)
  pitch = camera.aspect > 1 ? 0.57 : 0.52
  camera.fov = 54
  camera.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(2450000 / (innerWidth * innerHeight))))
  renderer.setSize(innerWidth, innerHeight, false)
}
function reset() {
  visit('living')
  score = winTimer = 0
  loot.reset()
  $('count').textContent = '0 / ' + loot.count
}
function visit(id) {
  const { x, z, yaw: angle } = locations[id]
  position.set(x, 0.032 + level(x, z), z)
  yaw = angle
  heading = yaw + 0.419
  dog.root.rotation.y = heading
  velocity.set(0, 0, 0)
  vertical = 0
  grounded = true
  woofTime = 5
  focus.copy(position)
  for (const puff of puffs) puff.life = 0
  redraw = true
}
function updateCamera(dt) {
  focus.x = damp(focus.x, position.x, 8, dt)
  focus.z = damp(focus.z, position.z, 8, dt)
  focus.y = damp(focus.y, position.y, grounded ? 7 : 2.1, dt)
  const zone = area(position.x, position.z)
  const stairView = zone === 'stairs'
  if (zone !== lastZone) {
    lastZone = zone
    renderer.shadowMap.needsUpdate = true
  }
  pitch = damp(pitch, stairView ? 0.782 : camera.aspect > 1 ? 0.57 : 0.52, 5, dt)
  camTarget.set(focus.x, 0.89 + (focus.y < 0 ? 1 : 0.68) * focus.y, focus.z)
  camera.position
    .set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
    .multiplyScalar(dist)
    .add(camTarget)
  camera.lookAt(camTarget)
  camera.updateMatrixWorld()
  room.show(camera, V(position.x, position.y + 0.623, position.z))
}
function collect() {
  score++
  $('count').textContent = score + ' / ' + loot.count
  $('score').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.2)' }, { transform: 'scale(1)' }], {
    duration: 380,
  })
  sound.chime(score === loot.count)
  if (score === loot.count) winTimer = 0.93
}
function jump() {
  if (paused || !grounded) return
  vertical = 5.34
  grounded = false
  sound.jump()
}
function bark() {
  if (paused || woofTime < 0.42) return
  woofTime = 0
  sound.bark()
  wave.position.copy(position)
  wave.position.y += 0.145
}
function barkFX() {
  const t = woofTime,
    hint = t > 0.678 && t < 2.86 && loot.nearest(position)
  arrow.visible = !!hint
  if (hint) {
    const goal = direction(position, hint.g.position)
    projected.set(goal.x - position.x, 0, goal.z - position.z)
    const a = Math.atan2(projected.x, projected.z) - yaw
    arrow.position.copy(position).addScaledVector(camera.up, 1.456)
    arrow.position.y += 0.42 + Math.sin(t * 7.4) * 0.063
    arrow.quaternion.copy(camera.quaternion)
    arrow.rotateZ(a + pi)
  }
  wave.visible = t < 0.7
  wave.scale.setScalar(0.28 + t * 2.9)
  wave.material.opacity = 0.94 - t * 1.36
  $('woof').hidden = t > 0.76
  if (t < 0.76) {
    projected.copy(position)
    projected.y += 1.53 + t * 0.33
    projected.project(camera)
    const s = $('woof').style
    s.left = 54 + projected.x * 50 + '%'
    s.top = 50 - projected.y * 50 + '%'
    s.opacity = clamp((0.76 - t) * 6, 0, 1)
  }
}
function surface(p, b) {
  if (b.r) return Math.hypot(p.x - b.x, p.z - b.z) < b.r
  return Math.abs(p.x - b.x) < b.w && Math.abs(p.z - b.z) < b.d
}
function physics(dt) {
  let dx =
    stick.x +
    Number(keys.has('KeyD') || keys.has('ArrowRight')) -
    Number(keys.has('KeyA') || keys.has('ArrowLeft'))
  let dz =
    stick.y +
    Number(keys.has('KeyS') || keys.has('ArrowDown')) -
    Number(keys.has('KeyW') || keys.has('ArrowUp'))
  const length = Math.hypot(dx, dz),
    speed = 3.14 / Math.max(1, length)
  if (length > 0.03) heading = Math.atan2(dx, dz) + yaw
  const angle = heading - dog.root.rotation.y
  dog.root.rotation.y += Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - Math.exp(-dt * 15))
  velocity.x = damp(velocity.x, (dx * Math.cos(yaw) + dz * Math.sin(yaw)) * speed, 16, dt)
  velocity.z = damp(velocity.z, (dz * Math.cos(yaw) - dx * Math.sin(yaw)) * speed, 16, dt)
  const pastLevel = level(position.x, position.z)
  position.addScaledVector(velocity, dt)
  const radius = 0.274
  for (const b of room.bounds) {
    if (position.y + 0.095 >= b.h) continue
    const x = position.x - b.x,
      z = position.z - b.z
    const ex = b.r ? x : x - clamp(x, -b.w, b.w),
      ez = b.r ? z : z - clamp(z, -b.d, b.d)
    const distance = Math.hypot(ex, ez),
      limit = (b.r || 0) + radius
    if (distance >= limit || !distance) continue
    position.x += ex * (limit / distance - 1)
    position.z += ez * (limit / distance - 1)
  }
  const floorY = level(position.x, position.z)
  let top = 0.032 + floorY
  // Walk over the risers in either direction, but keep a jump ballistic.
  if (grounded && Math.abs(position.y - pastLevel - 0.032) < 0.035) position.y = top
  for (const b of room.bounds)
    if (surface(position, b) && b.h < position.y + 0.099) top = Math.max(top, b.h)
  vertical -= 12.45 * dt
  position.y += vertical * dt
  if (position.y <= top && vertical <= 0) {
    if (vertical < -2.8 && !grounded) {
      sound.land()
      for (let i = 0; i < 6; i++) pawPuff(0.415 * Math.sin((i * pi) / 3), 0.415 * Math.cos((i * pi) / 3))
    }
    grounded = true
    vertical = 0
    position.y = top
  } else grounded = false
  shadow.position.set(position.x, top + 0.019, position.z)
  bounce.position.set(position.x, top + 0.022, position.z)
  shadow.material.opacity = 0.52 / (1 + 1.4 * (position.y - top))
  bounce.material.opacity = 0.39 / (1 + 5 * (position.y - top))
}
let pointer = null,
  drag = null,
  previousX
function release() {
  keys.clear()
  stick.set(0, 0)
  pointer = drag = null
  $('knob').style.transform = ''
  for (let id of ['jump', 'bark']) $(id).classList.remove('down')
}
function panel(open, won = false, map = false) {
  $('travel').hidden = !map
  $('options').hidden = map
  if (map) {
    const here = area(position.x, position.z)
    for (const button of document.querySelectorAll('[data-room]')) {
      button.setAttribute('aria-current', button.dataset.room === here ? 'location' : 'false')
      button.querySelector('small').textContent = loot.progress(button.dataset.room)
    }
  }
  release()
  paused = open
  $('panel').hidden = !open
  if (open && !map) {
    $('title').textContent = won ? 'All ' + loot.count + ' biscuits!' : 'Pawsed'
    $('instructions').textContent = won
      ? 'Luna found every treat. Keep exploring or start a new hunt.'
      : 'Find all ' +
        loot.count +
        ' biscuits around the house. Bark for a hint, swipe to look around or tap the map to visit a room.'
    if (!won && matchMedia('(pointer:fine)').matches)
      $('instructions').textContent +=
        ' Move with WASD or arrows, Space to jump, B to bark. Drag to look around.'
    $('resume').focus()
  }
}
window.addEventListener('pointerdown', sound.wake, { passive: true })
$('map').onclick = () => panel(true, false, true)
$('back').onclick = () => panel(false)
for (const button of document.querySelectorAll('[data-room]'))
  button.onclick = () => {
    visit(button.dataset.room)
    panel(false)
  }
$('pause').onclick = () => panel(true)
$('resume').onclick = () => panel(false)
$('again').onclick = () => {
  reset()
  panel(false)
}
$('sound').onclick = () => {
  sound.toggle()
  $('sound').ariaLabel = sound.enabled ? 'Mute sound' : 'Enable sound'
  $('waves').setAttribute(
    'd',
    sound.enabled ? 'M23 11Q28 16 23 21M27 6Q36 16 27 26' : 'M23 12L30 20M30 12L23 20'
  )
}
for (const [id, fn] of [
  ['jump', jump],
  ['bark', bark],
]) {
  const button = $(id)
  button.onpointerdown = (e) => {
    e.preventDefault()
    button.setPointerCapture(e.pointerId)
    button.classList.add('down')
    sound.wake()
    fn()
  }
  button.onlostpointercapture = () => button.classList.remove('down')
  button.onclick = (e) => {
    if (!e.detail) fn()
  }
}
const pad = $('joystick')
function steer(e) {
  if (e.pointerId !== pointer) return
  const rect = pad.getBoundingClientRect(),
    r = rect.width * 0.269
  stick.set(e.clientX - rect.x - rect.width / 2, e.clientY - rect.y - rect.height / 2).clampLength(0, r)
  $('knob').style.transform = 'translate(' + stick.x + 'px,' + stick.y + 'px)'
  stick.divideScalar(r)
  if (stick.length() < 0.095) stick.set(0, 0)
}
pad.onpointerdown = (e) => {
  if (pointer === null) {
    pointer = e.pointerId
    pad.setPointerCapture(pointer)
    steer(e)
  }
}
pad.onpointermove = steer
pad.onlostpointercapture = (e) => {
  if (e.pointerId === pointer) {
    pointer = null
    stick.set(0, 0)
    $('knob').style.transform = ''
  }
}
canvas.onpointerdown = (e) => {
  if (drag === null) {
    drag = e.pointerId
    previousX = e.clientX
    canvas.setPointerCapture(drag)
  }
}
canvas.onpointermove = (e) => {
  if (e.pointerId === drag) {
    yaw -= ((e.clientX - previousX) * 4.55) / innerWidth
    previousX = e.clientX
  }
}
canvas.onlostpointercapture = () => (drag = null)
window.onkeydown = (e) => {
  if (e.metaKey || e.altKey || e.ctrlKey || e.repeat) return
  sound.wake()
  if (['Escape', 'KeyP'].includes(e.code)) {
    panel(!paused)
    return
  }
  if (e.code === 'KeyM') {
    panel(!paused, false, !paused)
    return
  }
  if (paused) return
  keys.add(e.code)
  if (e.code === 'Space') {
    e.preventDefault()
    jump()
  }
  if (e.code === 'KeyB') bark()
}
window.onkeyup = (e) => keys.delete(e.code)
window.onblur = release
document.addEventListener('visibilitychange', () => {
  if (document.hidden && !paused) panel(true)
})
window.oncontextmenu = (e) => e.preventDefault()
window.onresize = resize
resize()
reset()
let last = performance.now()
function frame(now) {
  requestAnimationFrame(frame)
  if (paused && !redraw) {
    last = now
    return
  }
  redraw = false
  const dt = clamp((now - last) / 1000, 0, 0.066)
  last = now
  if (!paused) {
    time += dt
    woofTime += dt
    for (let remain = dt; remain > 0; remain -= 0.01) physics(Math.min(remain, 0.01))
    dust(dt)
    dog.animate(time, dt, velocity.length() / 3.14, !grounded, Math.max(0, 1 - woofTime * 2.67), vertical)
    if (winTimer > 0 && (winTimer -= dt) <= 0) panel(true, true)
  }
  updateCamera(dt)
  if (!paused) loot.animate(time, dt, camera, position, collect)
  barkFX()
  renderer.render(scene, camera)
}
// Only the apartment casts static shadows. Luna has a dynamic contact shadow.
dog.root.traverse((m) => (m.castShadow = false))

canvas.addEventListener('webglcontextrestored', () => {
  redraw = true
  renderer.shadowMap.needsUpdate = true
})
renderer.shadowMap.needsUpdate = true
requestAnimationFrame(frame)
