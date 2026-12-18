import * as T from 'three'
import { group, mesh, oval, cyl, V, batch, unlit } from './shapes.js'

const fur = 0xf78b2d,
  pale = 0xfff4da,
  dark = 0x321c25,
  red = 0xed4141
function ear(parent, s) {
  const pivot = group(parent, 0.235 * s, 0.21, -0.045)
  function shell(color, w, h, depth, z) {
    const shape = new T.Shape()
    shape.moveTo(-w, 0)
    shape.quadraticCurveTo(-w * 0.8, h * 0.45, -w * 0.12, h * 0.92)
    shape.quadraticCurveTo(w * 0.28, h * 1.28, w * 0.53, h * 0.88)
    shape.quadraticCurveTo(w, h * 0.42, w, 0)
    shape.closePath()
    const g = new T.ExtrudeGeometry(shape, {
      depth,
      bevelSize: w * 0.18,
      bevelThickness: w * 0.16,
      bevelSegments: 3,
      curveSegments: 7,
    })
    let m = mesh(pivot, g, color, 0, 0, z)
    m.scale.x = s
  }
  shell(fur, 0.12, 0.248, 0.097, -0.07)
  shell(0xb44730, 0.085, 0.192, 0.012, 0.04)
  shell(0xff9480, 0.065, 0.155, 0.012, 0.056)
  pivot.rotation.z = -s * 0.15
  batch(pivot)
  return pivot
}
export function shiba(scene) {
  const root = group(scene),
    torso = group(root),
    head = group(torso, 0, 0.742, 0.266)
  const body = group(torso)
  oval(body, fur, 0, 0.448, -0.07, 0.295, 0.288, 0.465, 24)
  oval(body, pale, 0, 0.362, 0.018, 0.273, 0.224, 0.406)
  oval(body, pale, 0, 0.445, 0.24, 0.25, 0.267, 0.246)
  // Knotted kerchief with an enamel tag.
  cyl(body, red, 0, 0.574, 0.185, 0.328, 0.131, 0.303, 30).rotation.x = -0.18
  oval(body, red, -0.296, 0.566, 0.183, 0.101, 0.068, 0.073)
  oval(body, red, -0.349, 0.55, 0.089, 0.066, 0.056, 0.155).rotation.x = -0.37
  oval(body, red, -0.363, 0.53, 0.226, 0.052, 0.106, 0.064).rotation.z = -0.55
  oval(body, 0xffb525, 0, 0.486, 0.499, 0.072, 0.074, 0.024)
  oval(body, 0xffed86, 0, 0.49, 0.511, 0.052, 0.053, 0.022)
  batch(body)
  const legs = []
  for (const side of [-1, 1])
    for (const front of [-1, 1]) {
      const leg = group(torso, side * 0.173, 0.393, front * 0.26 - 0.045)
      oval(leg, fur, 0, -0.1, 0, 0.117, 0.203, 0.127)
      oval(leg, pale, 0, -0.268, 0.004, 0.101, 0.115, 0.104)
      oval(leg, pale, 0, -0.327, 0.033, 0.111, 0.078, 0.132)
      batch(leg)
      legs.push({ leg, sign: side * front })
    }
  const tail = group(torso, 0, 0.46, -0.443)
  const curl = new T.CatmullRomCurve3(
    [
      [0, 0, 0],
      [0, 0.08, -0.18],
      [0, 0.24, -0.239],
      [0, 0.382, -0.147],
      [0, 0.381, 0.002],
      [0, 0.286, 0.048],
      [0, 0.221, -0.028],
    ].map((v) => V(...v))
  )
  const spiral = new T.TubeGeometry(curl, 36, 0.106, 16, false)
  const paint = []
  for (let i = 0; i < spiral.attributes.position.count; i++)
    paint.push(...new T.Color(spiral.attributes.uv.getX(i) > 0.613 ? pale : fur).toArray())
  spiral.setAttribute('color', new T.Float32BufferAttribute(paint, 3))
  mesh(tail, spiral, new T.MeshLambertMaterial({ vertexColors: true }), 0, 0, 0)
  oval(tail, pale, 0, 0.221, -0.028, 0.103)
  batch(tail)
  // Continuous cream cheek mask follows the surface of the head.
  const face = group(head),
    geo = new T.SphereGeometry(1, 64, 44),
    pos = geo.attributes.position
  const colors = [],
    power = (v) => Math.sign(v) * Math.pow(Math.abs(v), 0.86)
  for (let i = 0; i < pos.count; i++) {
    const x = power(pos.getX(i)),
      y = power(pos.getY(i)),
      z = power(pos.getZ(i))
    const k = 0.035 * Math.cos(x * 8) + 0.036 * Math.cos(x * 4)
    const line = -0.16 + k + 0.087 * Math.exp(-Math.pow((Math.abs(x) - 0.73) * 6, 2))
    const white = y < line && z > -0.22 + 0.52 * (y + 0.2)
    colors.push(...new T.Color(white ? pale : fur).toArray())
    pos.setXYZ(i, x * 0.419 * (1 - 0.09 * y), y * 0.351, z * 0.355)
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  geo.computeVertexNormals()
  mesh(face, geo, new T.MeshLambertMaterial({ vertexColors: true }), 0, 0, 0)
  const eyes = [],
    ears = []
  for (const s of [-1, 1]) {
    ears.push(ear(head, s))
    const eye = group(head, s * 0.202, 0.026, 0.321)
    eye.rotation.y = 0.42 * s
    oval(eye, dark, 0, 0, 0, 0.046, 0.06, 0.029, 20)
    oval(eye, unlit(0xffffff), -0.01, 0.022, 0.026, 0.0135)
    eyes.push(eye)
    oval(face, pale, s * 0.192, 0.139, 0.298, 0.052, 0.028, 0.019).rotation.set(-0.34, s * 0.39, s * -0.21)
    const blush = oval(face, 0xff9980, s * 0.284, -0.067, 0.278, 0.057, 0.026, 0.013)
    blush.rotation.y = s * 0.65
    oval(face, pale, s * 0.063, -0.105, 0.339, 0.126, 0.097, 0.089, 24)
  }
  oval(face, dark, 0, -0.058, 0.428, 0.066, 0.045, 0.038, 24)
  oval(face, 0x876462, -0.017, -0.04, 0.461, 0.018, 0.007, 0.004)
  for (let s of [-1, 1]) {
    const path = new T.QuadraticBezierCurve3(
      V(0, -0.111, 0.43),
      V(s * 0.047, -0.17, 0.425),
      V(s * 0.095, -0.12, 0.423)
    )
    mesh(face, new T.TubeGeometry(path, 10, 0.009, 6), dark, 0, 0, 0)
  }
  const mouth = group(head, 0, -0.128, 0.394)
  oval(mouth, dark, 0, -0.04, 0, 0.073, 0.063, 0.026)
  oval(mouth, 0xff7080, 0, -0.068, 0.021, 0.052, 0.056, 0.021)
  batch(mouth)
  batch(face)
  let step = 0
  function animate(time, dt, speed, air, barking, vy) {
    step += dt * (2 + speed * 15)
    const run = Math.sin(step),
      breath = Math.sin(time * 3.7)
    torso.position.y = air ? 0.025 : Math.abs(run) * 0.044 * speed + breath * 0.007
    torso.rotation.x = air ? -vy * 0.041 : speed * 0.034 * Math.sin(step * 2)
    for (const { leg, sign } of legs)
      leg.rotation.x = air ? leg.position.z * 1.93 : sign * run * speed * 0.72
    tail.rotation.z = 0.79 + Math.sin(time * (6 + speed * 5)) * 0.36
    tail.rotation.x = 0.09 * breath
    head.rotation.x = -0.247 - 0.055 * breath - 0.21 * barking + 0.09 * speed
    head.rotation.z = (1 - speed) * 0.067 * Math.sin(time * 2) + speed * 0.06 * run
    head.rotation.y = (1 - speed) * 0.085 * Math.sin(time * 1.6)
    mouth.scale.y = 0.88 + breath * 0.1 + barking * 0.62
    eyes.forEach((e, i) => {
      e.scale.y = 1 - 0.93 * Math.pow(Math.max(0, Math.cos(time * 1.62 + 1.9)), 145)
      ears[i].rotation.x = 0.06 * breath - 0.3 * barking + 0.11 * speed * run
    })
  }
  return { root, animate }
}
