import { area, level, armchair } from './layout.js'
import * as T from 'three'
import { group, mesh, oval, pi, shade, unlit, V } from './shapes.js'

function biscuit() {
  const shape = new T.Shape()
  shape.moveTo(-0.154, 0.07)
  shape.bezierCurveTo(-0.192, 0.262, -0.414, 0.118, -0.296, 0)
  shape.bezierCurveTo(-0.414, -0.118, -0.192, -0.262, -0.154, -0.07)
  shape.lineTo(0.154, -0.07)
  shape.bezierCurveTo(0.192, -0.262, 0.414, -0.118, 0.296, 0)
  shape.bezierCurveTo(0.414, 0.118, 0.192, 0.262, 0.154, 0.07)
  shape.closePath()
  return new T.ExtrudeGeometry(shape, {
    depth: 0.055,
    bevelThickness: 0.024,
    bevelSize: 0.022,
    bevelSegments: 3,
    curveSegments: 9,
  })
}
function star() {
  const path = new T.Shape()
  path.moveTo(0, 1)
  for (let i = 0; i < 4; i++) {
    const a = ((i + 1) * pi) / 2
    path.quadraticCurveTo(
      0.175 * (Math.sin(a) - Math.cos(a)),
      0.175 * (Math.cos(a) + Math.sin(a)),
      Math.sin(a),
      Math.cos(a)
    )
  }
  return new T.ShapeGeometry(path)
}
export function treats(scene, roots) {
  const shape = biscuit(),
    spark = star(),
    white = unlit(0xfffecc),
    orange = unlit(0xff9e09),
    yellow = unlit(0xffd33a)
  const spots = [
    [0.263, 0.53, 0.734],
    [-1.623, 1.311, -3.37],
    [1.22, 0.53, -4.777],
    [armchair.x + 0.39, armchair.height + 0.54, armchair.z],
    [2.088, 0.53, 7.515],
    [-3.721, 1.466, -12.394],
    [-3.651, 0.53, -8.401],
    [4.333, 0.53, -14.277],
    [5.035, level(5.035, 1.779) + 0.53, 1.779],
  ]
  const items = spots.map(([x, y, z], i) => {
    const zone = area(x, z)
    const g = group(roots[zone], x, y, z),
      bone = group(g)
    bone.scale.setScalar(0.854)
    const outline = mesh(bone, shape, 0xc56716, 0, -0.013, -0.06)
    outline.scale.set(1.07, 1.14, 1)
    mesh(bone, shape, orange, 0, 0, -0.025)
    mesh(bone, shape, yellow, 0, 0.008, 0.005).scale.set(0.937, 0.848, 1)
    for (let k of [-1, 0, 1]) oval(bone, 0xd4770e, k * 0.089, 0.007, 0.084, 0.018, 0.018, 0.007)
    for (let k of [-1, 1]) oval(bone, white, k * 0.24, 0.098, 0.089, 0.04, 0.019, 0.004)
    bone.traverse((m) => (m.castShadow = false))
    const shadow = shade(roots[zone], x, y - 0.486, z, 0.819, 0.425, 0.38)
    const stars = [
      [-0.422, 0.113],
      [0.359, 0.269],
      [0.257, -0.216],
    ].map(([u, v]) => mesh(g, spark, white, u, v, 0.03))
    return { g, bone, stars, shadow, x, y, z, i, zone }
  })
  const particles = []
  for (let i = 0; i < 22; i++) {
    const m = mesh(scene, spark, i % 2 ? white : yellow)
    m.visible = false
    particles.push(m)
  }
  const head = V(), projected = V()
  let burst = -1
  function animate(time, dt, camera, player, collect) {
    head.set(player.x, player.y + 0.91, player.z).project(camera)
    for (const item of items) {
      let { g, stars, shadow, bone, i, x, y, z } = item
      if (!g.visible) continue
      g.quaternion.copy(camera.quaternion)
      g.position.y = y + 0.069 * Math.sin(time * 2.67 + i)
      // Keep foreground biscuits from covering Luna's face as the camera turns.
      projected.copy(g.position).project(camera)
      const gap = Math.hypot((projected.x - head.x) * camera.aspect, projected.y - head.y)
      g.scale.setScalar(projected.z < head.z ? T.MathUtils.smoothstep(gap, 0.08, 0.22) : 1)
      bone.rotation.z = 0.43 + 0.094 * Math.cos(time * 2.47 + i)
      bone.rotation.y = 0.41 * Math.sin(time * 2.3 + i)
      stars.forEach((s, j) => {
        const k = 0.044 + 0.035 * Math.sin(time * 5.41 + 3 * j + i)
        s.scale.set(k, k * 1.284, k)
      })
      if (Math.hypot(player.x - x, player.z - z) < 0.581 && Math.abs(player.y + 0.529 - y) < 0.683) {
        shadow.visible = g.visible = false
        burst = 0
        particles.forEach((m, k) => {
          m.visible = true
          m.position.set(x, y, z)
          const a = k * 2.4
          m.vel = V(Math.cos(a) * 1.446, (k % 4) + 1.5, Math.sin(a) * 1.45)
        })
        collect()
      }
    }
    if (burst >= 0) {
      burst += dt
      for (let m of particles) {
        m.position.addScaledVector(m.vel, dt)
        m.vel.y -= dt * 9
        m.quaternion.copy(camera.quaternion)
        m.scale.setScalar(Math.max(0, 0.095 - burst * 0.15))
        m.visible = burst < 0.64
      }
      if (burst > 0.64) burst = -1
    }
  }
  function nearest(p) {
    return items
      .filter((a) => a.g.visible)
      .sort((a, b) => p.distanceTo(a.g.position) - p.distanceTo(b.g.position))[0]
  }
  function reset() {
    items.forEach(({ g, shadow }) => (g.visible = shadow.visible = true))
    particles.forEach((m) => (m.visible = false))
    burst = -1
  }
  function progress(id) {
    const roomItems = items.filter((item) => item.zone === id)
    return roomItems.filter((item) => !item.g.visible).length + ' / ' + roomItems.length
  }
  return { animate, nearest, reset, progress, count: items.length }
}
