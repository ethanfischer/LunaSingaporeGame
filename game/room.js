import { cove, armchair } from './layout.js'
import { box, group, oval, cyl, torus, shade, pi, random, pick, V, unlit, batch } from './shapes.js'
import {
  flooring,
  rug,
  plant,
  books,
  blooms,
  vase,
  lamp,
  picture,
  windowBlinds,
  walnut,
  espresso,
  wood,
  gold,
  cream,
  teal,
  covers,
} from './decor.js'

const linen = 0xffe4b9,
  base = 0xe4bb88
export function livingRoom(scene) {
  const bounds = [],
    cutaways = [],
    walls = [],
    floor = group(scene)
  const block = (x, z, w, d, h) => bounds.push({ x, z, w: w / 2, d: d / 2, h })
  const round = (x, z, r, h) => bounds.push({ x, z, r, h })
  const piece = (x, z, w, d, h) => {
    const g = group(scene, x, 0, z)
    shade(floor, x, 0.033, z, w * 1.52, d * 1.53, 0.42)
    shade(floor, x, 0.035, z, w * 1.22, d * 1.26, 0.4)
    if (h) cutaways.push({ g, x, z, w, d, h })
    return g
  }
  // A walnut plinth finishes the exposed edge when a wall is cut away.
  box(floor, espresso, 0, -0.28, 0, 7.27, 0.48, 12.69, 0.058)
  box(floor, wood, 0, -0.082, 0, 7.226, 0.145, 12.644, 0.033)
  flooring(floor)
  rug(floor, -0.08, -1.23, 5.23, 7.43, 0xf9dbb5, 0x72a49f, 0xc57457)
  rug(floor, -0.62, 4.769, 4.27, 2.464, 0xffeacf, 0xe7ad6b, 0x68a799)
  function wall(x, z, yaw, w) {
    const g = group(scene, x, 0, z)
    g.rotation.y = yaw
    const span = (a, b) => {
      box(g, 0xffe8cd, (a + b) / 2, 3.25, -0.07, b - a, 6.5, 0.14)
      box(g, walnut, (a + b) / 2, 0.1, 0.04, b - a, 0.2, 0.09, 0.02)
      box(g, 0xe5b587, (a + b) / 2, 4.13, 0.086, b - a, 0.16, 0.16)
    }
    if (z === -6.25) {
      span(-w / 2, -0.93)
      span(0.93, w / 2)
      box(g, 0xffe8cd, 0, 4.702, -0.07, 1.86, 3.596, 0.14)
      for (let side of [-1, 1]) box(g, espresso, side * 0.942, 1.45, 0, 0.125, 2.9, 0.31, 0.02)
      box(g, espresso, 0, 2.88, 0, 2.01, 0.139, 0.31, 0.026)
    } else if (z === 6.25) span(-cove.left, w / 2)
    else if (x === 3.55 && z === 0) span(1.1, w / 2)
    else span(-w / 2, w / 2)
    walls.push({ g, n: V(Math.sin(yaw), 0, Math.cos(yaw)) })
    return g
  }
  const back = wall(0, -6.25, 0, 7.15),
    left = wall(-3.55, 0, pi / 2, 12.5)
  wall(3.55, 0, -pi / 2, 12.5)
  const front = wall(0, 6.25, pi, 7.15)
  windowBlinds(left, 1.986, 4.85)
  windowBlinds(left, -3.93, 3.94)
  picture(left, -1.116, 2.32, 0.056, 0.92, 1.12)

  // Round brass mirror over the red cabinet, next to the study door.
  cyl(back, espresso, -1.98, 2.095, 0.095, 0.968, 0.095, 0.968, 56).rotation.x = pi / 2
  torus(back, gold, -1.98, 2.095, 0.163, 0.893, 0.041)
  cyl(back, 0x97cacb, -1.98, 2.095, 0.155, 0.873, 0.032, 0.873, 56).rotation.x = pi / 2
  for (let [x, w] of [
    [-2.19, 0.2],
    [-1.92, 0.071],
  ])
    box(back, 0xd3e6d7, x, 2.13, 0.176, w, 1.45, 0.01).rotation.z = -0.49
  const dresser = piece(-1.98, -5.847, 1.99, 0.7, 1.05)
  box(dresser, 0xab4b34, 0, 0.53, 0, 1.93, 1.015, 0.656, 0.038)
  box(dresser, walnut, 0, 1.06, 0, 2.04, 0.099, 0.75, 0.03)
  for (let i = 0; i < 4; i++) {
    let x = (i - 1.5) * 0.46
    box(dresser, 0xe4a75d, x, 0.551, 0.325, 0.404, 0.835, 0.048, 0.024)
    box(dresser, 0x944236, x, 0.55, 0.353, 0.336, 0.752, 0.026, 0.024)
    oval(dresser, gold, x, 0.658, 0.397, 0.048)
    box(dresser, 0xd97740, x, 0.409, 0.371, 0.18, 0.18, 0.012).rotation.z = 0.785
  }
  block(-1.98, -5.847, 2.04, 0.75, 1.6)
  lamp(dresser, -0.62, 1.109, 0, 1.05)
  books(dresser, 0.17, 1.109, 0.039, 2)
  vase(dresser, 0.638, 1.135, 0, 0.157, gold)
  box(back, 0xfff3da, 0, 3.313, 0.165, 1.82, 0.51, 0.33, 0.062)
  box(back, walnut, 0, 3.17, 0.336, 1.58, 0.064, 0.02)
  box(back, 0xffcf98, 2.264, 2.15, 0.025, 2.441, 4.3, 0.11)
  picture(back, 1.87, 2.11, 0.133, 1.193, 1.422)
  const corner = piece(3.037, -3.956, 1.14, 1.18, 2.55)
  plant(corner, 0, 0, 0, 1.989, teal)
  round(3.037, -3.956, 0.447, 2.6)
  const bowl = piece(1.42, -5.857, 0.516, 0.516)
  cyl(bowl, 0xda503a, 0, 0.103, 0, 0.211, 0.205, 0.304)
  cyl(bowl, cream, 0, 0.199, 0, 0.247, 0.069)
  cyl(bowl, 0x77c6d0, 0, 0.237, 0, 0.2, 0.008)
  // Sectional with a chaise.
  function cushion(g, x, y, z, s, color, angle, pattern = false) {
    const q = group(g, x, y, z)
    q.rotation.set(-0.258, 0.36 * random(), angle)
    shade(g, x, 0.784, z + 0.044, s * 1.54, 0.752, 0.326)
    box(q, color, 0, 0, 0, s, s, 0.319, 0.151, 3)
    if (pattern)
      for (let i of [-1, 1])
        for (let j of [-1, 1]) {
          box(q, cream, i * s * 0.135, j * s * 0.135, 0.16, s * 0.141, s * 0.141, 0.008).rotation.z = pi / 4
        }
  }
  function sectional(z, length) {
    const g = piece(-2.481, z, length * 0.32 + 0.72, length)
    cutaways.push({ g, x: -3.011, z, w: 0.57, d: length, h: 1.64 })
    g.rotation.y = pi / 2
    const w = length / 2
    for (let sign of [-1, 1]) {
      for (let t of [-1, 1]) cyl(g, walnut, (w - 0.246) * sign, 0.15, 0.485 * t, 0.052, 0.3, 0.067)
      box(g, linen, (w - 0.143) * sign, 0.632, 0.013, 0.316, 0.854, 1.52, 0.119, 2)
    }
    box(g, base, 0, 0.319, 0, length, 0.358, 1.512, 0.099, 2)
    const n = 3,
      size = (length - 0.554) / n
    for (let i = 0; i < n; i++) {
      const at = -w + 0.277 + size * (i + 0.5),
        extend = i === n - 1
      box(g, linen, at, 1.046, -0.545, size - 0.016, 1.193, 0.426, 0.157, 2).rotation.x = -0.134
      if (extend) {
        box(g, base, at, 0.332, 1.131, size, 0.309, 1.012, 0.087)
        for (let a of [-1, 1]) cyl(g, walnut, at + a * 0.498, 0.128, 1.436, 0.065, 0.256)
        shade(g, at, 0.037, 1.11, 2.4, 2.72)
      }
      box(
        g,
        0xffebc8,
        at,
        0.596,
        extend ? 0.644 : 0.22,
        size - 0.01,
        0.366,
        extend ? 2.017 : 1.179,
        0.122,
        2
      )
      if (extend)
        for (let j = 0; j < 3; j++)
          for (let a of [-1, 1])
            oval(g, base, at + a * 0.291, 0.778, 0.357 + j * 0.498, 0.046, 0.014, 0.046, 10)
    }
    block(-2.42, z, 1.414, length, 0.786)
    block(-3.034, z, 0.49, length, 1.641)
    for (let s of [-1, 1]) block(-2.481, z + s * (w - 0.151), 1.504, 0.31, 1.05)
    block(-1.402, z - w + 0.277 + size / 2, 1.133, size, 0.79)
    cushion(g, -w + 0.74, 1.123, -0.105, 0.75, 0xd95732, -0.19, true)
    cushion(g, -w + 1.395, 1.063, 0.084, 0.634, 0xee9c51, 0.205, true)
    cushion(g, w - 0.954, 1.112, -0.095, 0.697, teal, 0.168, true)
    const blanket = 0x529499
    box(g, blanket, 0.375, 0.788, 0.267, 0.649, 0.034, 1.092, 0.016)
    box(g, blanket, 0.375, 0.511, 0.813, 0.655, 0.569, 0.051, 0.024)
    for (let v of [0.32, 0.385]) box(g, cream, 0.375, v, 0.843, 0.653, 0.025, 0.009)
    for (let i = 0; i < 11; i++) box(g, blanket, 0.092 + i * 0.055, 0.199, 0.818, 0.026, 0.093, 0.023)
  }
  sectional(-1.801, 5.016)

  // Single upholstered reading chair with a tall back, rounded arms and one seat.
  function readingChair({ x, z, height }) {
    const g = piece(x, z, 1.53, 1.68)
    g.rotation.y = pi / 2
    for (const sign of [-1, 1]) {
      for (const front of [-1, 1]) {
        cyl(g, walnut, sign * 0.608, 0.144, front * 0.515, 0.078, 0.287, 0.051)
      }
      box(g, linen, sign * 0.684, 0.665, 0.041, 0.303, 0.8, 1.383, 0.148, 3)
      block(x + 0.041, z + sign * 0.684, 1.383, 0.303, 1.065)
    }
    box(g, base, 0, 0.354, 0, 1.545, 0.338, 1.419, 0.129, 2)
    box(g, 0xffebc8, 0, height - 0.17, 0.187, 1.106, 0.34, 1.135, 0.157, 3)
    box(g, linen, 0, 1.079, -0.542, 1.545, 1.48, 0.422, 0.195, 3).rotation.x = -0.142
    box(g, 0xffebc8, 0, 1.563, -0.402, 1.264, 0.436, 0.239, 0.117, 3).rotation.x = -0.142
    const pillow = group(g, 0, 1.002, -0.163)
    pillow.rotation.x = -0.255
    box(pillow, 0x42536b, 0, 0, 0, 0.823, 0.477, 0.239, 0.112, 3)
    for (let i = -2; i <= 2; i++) box(pillow, cream, i * 0.139, 0, 0.12, 0.057, 0.291, 0.009, 0.004)
    shade(g, 0, height + 0.003, -0.115, 1.04, 0.478, 0.33)
    block(x + 0.187, z, 1.135, 1.106, height)
    block(x - 0.542, z, 0.422, 1.545, 1.819)
    cutaways.push({ g, x: x - 0.542, z, w: 0.48, d: 1.545, h: 1.819 })
  }
  readingChair(armchair)
  const tree = piece(-2.812, 1.65, 1.14, 1.184, 2.67)
  plant(tree, 0, 0, 0, 2.377)
  round(-2.812, 1.65, 0.413, 2.82)
  const reading = piece(-1.971, 1.562, 0.828, 0.828, 1.725)
  cyl(reading, wood, 0, 0.392, 0, 0.345, 0.779, 0.319)
  cyl(reading, gold, 0, 0.801, 0, 0.449, 0.072)
  books(reading, 0.09, 0.84, 0.073, 3, 0.45)
  vase(reading, -0.177, 0.866, -0.143, 0.157, 0xe4522e)
  cyl(reading, walnut, -0.055, 1.569, -0.265, 0.032, 1.432)
  cyl(reading, unlit(0xffce76), -0.055, 2.173, -0.265, 0.424, 0.504, 0.478, 24)
  for (let i = 0; i <= 5; i++)
    cyl(reading, 0xc67736, -0.055, 1.923 + i * 0.1, -0.265, 0.489 - i * 0.011, 0.017)
  round(-1.971, 1.562, 0.444, 2.43)
  // Nesting coffee tables and the media wall.
  function table(x, z, r, h, small) {
    const g = piece(x, z, r * 2, r * 2, h)
    cyl(g, 0xc78037, 0, h * 0.5, 0, r * 0.902, h - 0.047, r * 0.902, 48)
    cyl(g, gold, 0, h - 0.073, 0, r, 0.092, r, 48)
    cyl(g, walnut, 0, h - 0.021, 0, r + 0.007, 0.055, r + 0.007, 48)
    round(x, z, r, h)
    if (small) {
      shade(g, -0.051, h + 0.009, 0.073, 0.704, 0.551, 0.61)
      books(g, -0.051, h, 0.073, 2, 0.396)
      blooms(g, -0.064, h + 0.149, 0.043, 0.93)
    } else {
      shade(g, -0.241, h + 0.009, -0.227, 0.944, 0.749, 0.59)
      shade(g, 0.274, h + 0.009, 0.033, 0.574, 0.564, 0.69)
      books(g, -0.241, h, -0.227, 2, 0.529)
      cyl(g, cream, 0.274, h + 0.018, 0.033, 0.208, 0.029)
      cyl(g, teal, 0.274, h + 0.14, 0.033, 0.144, 0.218, 0.114)
      torus(g, teal, 0.416, h + 0.145, 0.033, 0.075, 0.023)
      cyl(g, espresso, 0.274, h + 0.25, 0.033, 0.12, 0.008)
      box(g, espresso, -0.219, h + 0.034, 0.34, 0.379, 0.059, 0.128, 0.026).rotation.y = 0.19
    }
  }
  table(0.111, -1.722, 0.849, 0.629, false)
  table(-0.636, -0.747, 0.484, 0.482, true)
  // A level guard rail behind the TV meets the descending stair handrail.
  const guard = group(scene, 3.586, 0, -1.35)
  box(guard, walnut, 0.046, -0.079, 0, 0.275, 0.158, 4.92, 0.016)
  for (let z of [-2.41, 0, 2.41]) {
    box(guard, espresso, 0, 0.621, z, 0.149, 1.242, 0.151, 0.027)
    cyl(guard, gold, 0, 1.172, z, 0.108, 0.037)
    oval(guard, espresso, 0, 1.299, z, 0.116)
  }
  for (let j = 1; j < 20; j++) {
    if (j === 10) continue
    const z = (j - 10) * 0.241
    cyl(guard, espresso, 0, 0.596, z, 0.032, 1.098, 0.032, 10)
    oval(guard, walnut, 0, 0.722, z, 0.053, 0.127, 0.053, 10)
  }
  for (const h of [0.077, 1.108]) box(guard, espresso, 0, h, 0, 0.127, 0.112, 4.853, 0.026)
  box(guard, espresso, 0.126, 1.108, -2.41, 0.304, 0.112, 0.127, 0.026)
  cutaways.push({ g: guard, x: 3.586, z: -1.35, w: 0.13, d: 4.93, h: 1.18 })
  const tv = piece(3.011, -1.36, 0.914, 4.296, 2.825)
  tv.rotation.y = -pi / 2
  box(tv, espresso, 0, 0.445, 0, 4.24, 0.705, 0.823, 0.044)
  box(tv, cream, 0, 0.82, 0, 4.29, 0.099, 0.862, 0.041)
  for (let i = 0; i < 6; i++) {
    let x = (i - 2.5) * 0.691
    box(tv, walnut, x, 0.452, 0.416, 0.65, 0.601, 0.035, 0.015)
    box(tv, gold, x, 0.614, 0.451, 0.209, 0.029, 0.049)
  }
  for (let s of [-1, 1]) box(tv, espresso, s * 1.014, 0.963, 0, 0.441, 0.196, 0.148)
  box(tv, 0x2e2532, 0, 1.913, -0.033, 3.103, 1.804, 0.164, 0.058)
  box(tv, 0x384050, 0, 1.913, 0.051, 2.964, 1.659, 0.011)
  box(tv, 0x372736, 0, 0.934, 0.296, 2.271, 0.123, 0.172, 0.055)
  plant(tv, 1.787, 0.871, 0, 0.627)
  books(tv, -1.789, 0.871, 0, 3)
  block(3.011, -1.36, 0.909, 4.293, 0.869)
  block(3.072, -1.36, 0.225, 3.109, 2.803)
  // Floor-to-ceiling study shelves with warm strip lights.
  const study = piece(3.143, 3.656, 0.782, 5.092, 3.627)
  study.rotation.y = -pi / 2
  box(study, walnut, 0, 1.788, -0.2, 4.943, 3.574, 0.32)
  const strip = unlit(0xffdf89)
  for (let i = 0; i <= 4; i++) box(study, wood, -2.451 + 1.226 * i, 1.776, 0.063, 0.084, 3.553, 0.536)
  for (let j = 0; j < 7; j++) {
    const y = 0.124 + j * 0.551
    box(study, wood, 0, y, 0.046, 4.992, 0.076, 0.581)
    if (j > 0) box(study, strip, 0, y - 0.05, 0.31, 4.862, 0.022, 0.038)
    if (j === 6) break
    for (let i = 0; i < 4; i++) {
      if (i < 2 && j < 3) continue
      const x = -2.395 + i * 1.226
      if ((j + i * 3) % 5 === 0) {
        books(study, x + 0.331, y + 0.043, 0.157, 4, 0.48)
        vase(study, x + 0.833, y + 0.172, 0.112, 0.118, teal)
        continue
      }
      let left = x
      while (left < x + 1.008) {
        let w = 0.062 + random() * 0.083,
          h = 0.277 + random() * 0.155
        box(study, pick(covers), left + w / 2, y + 0.043 + h / 2, 0.132, w - 0.005, h, 0.284)
        if (random() > 0.36)
          box(study, cream, left + w / 2, y + 0.01 + h * 0.818, 0.277, w * 0.88, 0.025, 0.009)
        left += w
      }
    }
  }
  box(study, walnut, -1.224, 0.833, 0.468, 2.384, 0.142, 0.744, 0.042)
  box(study, espresso, -1.224, 1.277, 0.474, 1.155, 0.658, 0.11, 0.043)
  box(study, cream, -1.218, 0.923, 0.694, 0.726, 0.041, 0.264)
  block(3.143, 3.69, 0.787, 5, 3.633)
  block(2.534, 2.459, 0.468, 2.446, 1.559)
  const seat = piece(2.067, 2.688, 0.89, 0.899, 1.35)
  cyl(seat, espresso, 0, 0.313, 0, 0.072, 0.588)
  cyl(seat, espresso, 0, 0.061, 0, 0.362, 0.079)
  box(seat, teal, 0, 0.637, 0, 0.848, 0.269, 0.779, 0.132)
  box(seat, teal, -0.383, 0.976, 0, 0.221, 0.859, 0.793, 0.105)
  block(2.067, 2.688, 0.876, 0.821, 0.78)
  block(1.684, 2.688, 0.223, 0.8, 1.39)
  // The book wall continues past the end of the sitting area, to a
  // blind-covered window and the pair of inset panels in IMG_3591/3598.
  const { left: inner, right: outer, end } = cove
  const depth = end - 6.25,
    width = outer - inner
  const bay = group(floor, (inner + outer) / 2, 0, end - depth / 2)
  box(bay, espresso, 0, -0.27, 0, width, 0.51, depth, 0.029)
  flooring(bay, width, depth)
  const windowWall = wall((inner + outer) / 2, end, pi, width)
  windowBlinds(windowWall, 0, width - 0.235)
  const returnWall = wall(inner, end - depth / 2, pi / 2, depth)
  const panels = group(wall(outer, end - depth / 2, -pi / 2, depth), 0, 0, 0.328)
  box(panels, walnut, 0, 1.725, -0.16, depth - 0.02, 3.45, 0.328)
  block(outer - 0.25, end - depth / 2, 0.5, depth, Infinity)
  for (let sign of [-1, 1]) {
    const x = sign * depth * 0.234
    box(panels, walnut, x, 1.735, 0.088, depth * 0.456, 3.42, 0.14, 0.021)
    box(panels, cream, x, 1.729, 0.172, depth * 0.419, 3.31, 0.04)
    box(panels, wood, x + 0.079 * sign, 1.754, 0.209, depth * 0.343, 2.54, 0.036)
    box(panels, 0xfff5dc, x + 0.079 * sign, 1.754, 0.233, depth * 0.312, 2.46, 0.022)
  }
  box(panels, unlit(0xffdb83), 0, 1.735, 0.212, 0.076, 3.415, 0.068)
  // Pale sliding door, framed print and the cabinet with the blue pot.
  box(front, walnut, 1.409, 1.463, 0.038, 1.384, 2.926, 0.106)
  box(front, 0xfff1d4, 1.409, 1.424, 0.109, 1.31, 2.84, 0.068)
  box(front, espresso, 1.963, 1.295, 0.155, 0.051, 0.298, 0.047, 0.017)
  picture(front, -0.036, 2.455, 0.046, 0.973, 1.088)
  const cabinet = piece(0.026, 5.893, 1.36, 0.627, 1.625)
  box(cabinet, walnut, 0, 0.606, 0, 1.36, 1.209, 0.627, 0.037)
  for (let s of [-1, 1]) {
    box(cabinet, wood, s * 0.33, 0.609, -0.32, 0.603, 1.056, 0.055)
    oval(cabinet, gold, s * 0.119, 0.691, -0.371, 0.051)
  }
  vase(cabinet, -0.242, 1.227, 0, 0.206, teal)
  books(cabinet, 0.315, 1.213, 0.015, 3, 0.475)
  block(0.026, 5.893, 1.36, 0.677, 1.56)
  // Freestanding slatted book towers beside the armchair and the cove.
  for (const [tx, tz] of [
    [-2.548, 5.899],
    [1.032, 5.921],
  ]) {
    const tower = piece(tx, tz, 0.618, 0.607, 2.69)
    tower.rotation.y = tx < 0 ? pi * 0.79 : pi / 2
    for (let j = 0; j <= 5; j++) {
      const y = 0.093 + j * 0.473
      box(tower, wood, 0, y, 0, 0.646, 0.057, 0.616, 0.016)
      if (j === 5) books(tower, 0, y + 0.03, 0, 2, 0.473)
      else
        for (let i = 0; i < 5; i++) {
          const h = 0.329 + random() * 0.078
          box(tower, pick(covers), (i - 2) * 0.104, y + 0.032 + h * 0.5, 0, 0.096, h, 0.401)
          box(tower, gold, (i - 2) * 0.104, y + 0.137, 0.203, 0.076, 0.023, 0.009)
        }
    }
    for (let s of [-1, 1])
      for (let k = -2; k <= 2; k++) box(tower, 0xcf8448, 0.283 * s, 1.25, k * 0.131, 0.04, 2.456, 0.036)
    block(tx, tz, 0.685, 0.685, 2.685)
  }
  for (let g of scene.children) if (g.isGroup) batch(g)
  for (let { g } of walls) g.traverse((m) => (m.castShadow = false))
  function show(camera, target) {
    for (let { g, n } of walls) g.visible = n.dot(camera.position) > n.dot(g.position) + 0.245
    if (target.z > 6.25) front.visible = false
    if (target.x < inner) returnWall.visible = false
    for (let { g, x, z, w, d, h } of cutaways) {
      // Cut the tall shelves away when looking into their unfinished back.
      if (g === study && camera.position.x > 3.08) {
        g.visible = false
        continue
      }
      g.visible = true
      // Check the sight line to the dog's shoulders in the furniture's footprint.
      for (let i = 0.08; i <= 0.85; i += 0.035) {
        if (target.y + (camera.position.y - target.y) * i > h + 0.13) break
        if (
          Math.abs(target.x + (camera.position.x - target.x) * i - x) < w * 0.5 + 0.24 &&
          Math.abs(target.z + (camera.position.z - target.z) * i - z) < d * 0.5 + 0.24
        ) {
          g.visible = false
          break
        }
      }
    }
  }
  return { bounds, show, floor }
}
