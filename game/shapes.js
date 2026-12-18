import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const pi = Math.PI,
  V = (...v) => new T.Vector3(...v)
let seed = 45
export function random() {
  seed = (seed * 16807) % 2147483647
  return seed / 2147483647
}
export const pick = (a) => a[Math.floor(random() * a.length)]
const mats = new Map(),
  shapes = new Map()
function geometry(key, make) {
  if (!shapes.has(key)) shapes.set(key, make())
  return shapes.get(key)
}
export function mat(color) {
  if (color.isMaterial) return color
  if (!mats.has(color)) mats.set(color, new T.MeshLambertMaterial({ color }))
  return mats.get(color)
}
export const unlit = (color) => new T.MeshBasicMaterial({ color })
export function place(p, m, x = 0, y = 0, z = 0) {
  p.add(m)
  m.position.set(x, y, z)
  return m
}
export const group = (p, ...v) => place(p, new T.Group(), ...v)
export function mesh(p, g, c, x, y, z) {
  let m = place(p, new T.Mesh(g, mat(c)), x, y, z)
  m.castShadow = !m.material.transparent && !m.material.isMeshBasicMaterial
  m.receiveShadow = !m.material.isMeshBasicMaterial
  return m
}
const cube = new T.BoxGeometry()
export function box(p, c, x, y, z, w, h, d, r = 0, n = 1) {
  const m = mesh(
    p,
    r ? geometry([w, h, d, r, n].join(), () => new RoundedBoxGeometry(w, h, d, n, r)) : cube,
    c,
    x,
    y,
    z
  )
  if (!r) m.scale.set(w, h, d)
  return m
}
export function oval(p, c, x, y, z, a, b = a, d = a, n = 16) {
  let m = mesh(
    p,
    geometry('s' + n, () => new T.SphereGeometry(1, n, Math.ceil(n * 0.7))),
    c,
    x,
    y,
    z
  )
  m.scale.set(a, b, d)
  return m
}
export function cyl(p, c, x, y, z, r, h, b = r, n = 24) {
  let m = mesh(
    p,
    geometry('c' + n + ',' + b / r, () => new T.CylinderGeometry(1, b / r, 1, n)),
    c,
    x,
    y,
    z
  )
  m.scale.set(r, h, r)
  return m
}
export function torus(p, c, x, y, z, r, t, arc = pi * 2) {
  return mesh(p, new T.TorusGeometry(r, t, 8, 40, arc), c, x, y, z)
}
export function rod(p, c, a, b, r, n = 8) {
  const d = b.clone().sub(a),
    v = a.clone().lerp(b, 0.5)
  const m = cyl(p, c, v.x, v.y, v.z, r, d.length(), r, n)
  m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize())
  return m
}
export function texture(w, h, draw) {
  let canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  let t = new T.CanvasTexture(canvas)
  t.colorSpace = T.SRGBColorSpace
  t.anisotropy = 1
  return t
}
const soft = texture(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
  for (let [i, a] of [
    [0, 1],
    [0.42, 0.72],
    [0.78, 0.22],
    [1, 0],
  ])
    g.addColorStop(i, 'rgba(255,255,255,' + a + ')')
  c.fillStyle = g
  c.fillRect(0, 0, 128, 128)
})
const quad = new T.PlaneGeometry()
export function shade(p, x, y, z, w, d, opacity = 0.35, color = 0x472230) {
  let m = mesh(
    p,
    quad,
    new T.MeshBasicMaterial({ color, transparent: true, opacity, map: soft, depthWrite: false }),
    x,
    y,
    z
  )
  m.scale.set(w, d, 1)
  m.rotation.x = -pi / 2
  return m
}
// Bake each piece of static furniture into one set of colored triangles.
const mergedMaterial = new T.MeshLambertMaterial({ vertexColors: true })
export function batch(root) {
  root.updateWorldMatrix(true, true)
  const inverse = root.matrixWorld.clone().invert(),
    parts = [],
    originals = []
  root.traverse((m) => {
    if (
      !m.isMesh ||
      !m.material.isMeshLambertMaterial ||
      m.material.map ||
      m.material.transparent ||
      m.material.vertexColors
    )
      return
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()
    g.deleteAttribute('uv')
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld))
    const colors = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < colors.length; i += 3) m.material.color.toArray(colors, i)
    g.setAttribute('color', new T.BufferAttribute(colors, 3))
    parts.push(g)
    originals.push(m)
  })
  if (!parts.length) return
  originals.forEach((m) => m.removeFromParent())
  mesh(root, mergeGeometries(parts), mergedMaterial, 0, 0, 0)
}
