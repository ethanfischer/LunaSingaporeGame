import * as T from 'three'
import { group, box, oval, cyl, torus, rod, shade, pi, V, unlit } from './shapes.js'
import {
  flooring,
  plant,
  books,
  blooms,
  lamp,
  walnut,
  espresso,
  wood,
  gold,
  cream,
  teal,
  covers,
} from './decor.js'
import { stair, suite } from './layout.js'

const linen = 0xfff5da,
  shell = 0xffe3c2,
  sky = 0x8ac4cf,
  ink = 0x393449
const daylight = unlit(0xfff7d0)
function boards(floor, x, z, w, d) {
  const base = group(floor, x, 0, z)
  box(base, espresso, 0, -0.261, 0, w, 0.51, d, 0.025)
  flooring(base, w, d)
}
function threshold(g, x = 0) {
  for (const side of [-1, 1]) box(g, espresso, x + side * 0.88, 1.45, 0, 0.117, 2.9, 0.23, 0.014)
  box(g, espresso, x, 2.89, 0, 1.88, 0.129, 0.23, 0.018)
  box(g, cream, x, 4.72, -0.054, 1.76, 3.58, 0.11)
  box(g, gold, x, 0.012, 0, 1.73, 0.031, 0.19)
}
function runner(g, x, z, w, d, color, trim) {
  box(g, color, x, 0.016, z, w, 0.033, d, 0.017)
  for (let s of [-1, 1]) {
    for (let j of [0.08, 0.133]) box(g, trim, x, 0.034, z + s * (d / 2 - j), w - 0.036, 0.003, 0.026)
    for (let i = 0; i < w - 0.05; i += 0.063)
      box(g, color, x - w / 2 + 0.042 + i, 0.012, z + (s * d) / 2, 0.039, 0.02, 0.12)
  }
}
function mirror(g, x, y, w, h) {
  box(g, espresso, x, y, 0.066, w, h, 0.11, 0.053)
  box(g, 0xb3ddde, x, y, 0.127, w - 0.097, h - 0.097, 0.029, 0.013)
  for (const k of [-0.21, -0.076])
    box(g, 0xe2f4e9, x + k * w, y, 0.145, k < -0.1 ? 0.125 : 0.046, h * 0.67, 0.007).rotation.z = -Math.min(
      0.39,
      (0.55 * w) / h
    )
}
function pillow(g, x, y, z, color, roll = 0) {
  const q = group(g, x, y, z)
  q.rotation.set(-0.24, 0.02, roll)
  box(q, color, 0, 0, 0, 0.682, 0.646, 0.313, 0.146, 2)
  return q
}
function plush(p) {
  const g = group(p, 0.88, 0.999, 0.133)
  g.rotation.y = 0.322
  const tan = 0xd58c47
  oval(g, tan, 0, 0.075, -0.105, 0.192, 0.144, 0.31)
  oval(g, 0xf6c077, 0, 0.234, 0.142, 0.207, 0.192, 0.188)
  for (let s of [-1, 1]) {
    oval(g, walnut, s * 0.183, 0.219, 0.099, 0.08, 0.166, 0.097).rotation.z = s * 0.31
    oval(g, tan, s * 0.147, 0.02, 0.193, 0.08, 0.077, 0.122)
    oval(g, espresso, s * 0.081, 0.265, 0.316, 0.019, 0.026, 0.019)
  }
  oval(g, cream, 0, 0.192, 0.309, 0.095, 0.069, 0.076)
  oval(g, espresso, 0, 0.212, 0.382, 0.037, 0.024, 0.022)
}
export function bedroom({ floor, wall, furniture, block }) {
  const { west, north, divider, tip, bathLeft, bathDoor, bathFront, curveX, curveZ, radius, closet } = suite
  const southEdge = -6.25
  const sideLength = southEdge - north,
    width = bathLeft - west
  boards(floor, (west + bathLeft) / 2, (north + southEdge) / 2, width, sideLength)
  boards(
    floor,
    (bathLeft + closet) / 2,
    (bathFront + curveZ - radius) / 2,
    closet - bathLeft,
    curveZ - radius - bathFront
  )
  const back = wall((west + bathLeft) / 2, north, 0, width)
  wall(west, (divider + southEdge) / 2, pi / 2, southEdge - divider, 0xe8c7a6)
  const windowSide = wall(west, (north + divider) / 2, pi / 2, divider - north)
  windowSide.userData.drape = true
  wall(bathLeft, (north + bathFront) / 2, -pi / 2, bathFront - north).userData.interior = true
  const south = wall(-3.415, southEdge, pi, 4.97)
  wall(1.075, southEdge, pi, 0.29)
  // A curved return leads from the bedroom door to the bathroom lobby.
  const turnX = curveX - radius,
    turnZ = curveZ - radius
  const entry = wall(turnX, (southEdge + curveZ) / 2, -pi / 2, southEdge - curveZ)
  entry.userData.interior = true
  const curveSteps = 10
  for (let i = 0; i < curveSteps; i++) {
    const a = ((i + 0.5) * pi) / (2 * curveSteps)
    const panel = wall(
      curveX - radius * Math.cos(a),
      curveZ - radius * Math.sin(a),
      -pi / 2 - a,
      (radius * pi) / (2 * curveSteps) + 0.012
    )
    panel.userData.interior = true
    panel.userData.rounded = true
  }
  const lobby = wall((curveX + closet) / 2, turnZ, pi, closet - curveX)
  lobby.userData.interior = true
  const wardrobeWall = wall(closet, (turnZ + bathFront) / 2, -pi / 2, turnZ - bathFront)
  wardrobeWall.userData.interior = true
  // The dark cupboard, ladder and laundry basket alongside the bathroom.
  const wardrobe = furniture(closet - 0.353, -9.46, 0.708, 1.81, 2.823, Infinity)
  wardrobe.rotation.y = -pi / 2
  box(wardrobe, espresso, 0, 1.416, 0, 1.804, 2.78, 0.663, 0.054)
  for (let s of [-1, 1]) {
    box(wardrobe, walnut, s * 0.438, 1.547, 0.339, 0.846, 2.424, 0.06, 0.019)
    oval(wardrobe, gold, s * 0.085, 1.532, 0.403, 0.041)
  }
  torus(wardrobe, wood, 0, 1.82, 0.376, 0.532, 0.022)
  for (let i = 0; i < 4; i++) oval(wardrobe, covers[i], i * 0.37 - 0.55, 0.157, 0.373, 0.115, 0.091, 0.202)
  for (let x of [-0.51, 0.12]) box(lobby, teal, x, 1.389, 0.152, 0.057, 2.778, 0.062)
  for (let i = 0; i < 7; i++) box(lobby, teal, -0.193, 0.277 + i * 0.384, 0.152, 0.61, 0.056, 0.056)
  cyl(floor, 0xc78d51, 4.384, 0.238, -8.702, 0.311, 0.454, 0.267)
  torus(floor, cream, 4.384, 0.472, -8.702, 0.303, 0.027).rotation.x = pi / 2
  block(4.384, -8.702, 0.546, 0.532, 0.476)
  for (const [l, r] of [
    [bathLeft, bathDoor - 0.88],
    [bathDoor + 0.88, closet],
  ]) {
    const jamb = wall((l + r) / 2, bathFront, 0, r - l)
    jamb.userData.interior = true
    if (l === bathLeft) threshold(jamb, bathDoor - (l + r) / 2)
  }
  // The desk and bed share one transverse partition. The clear passage
  // at its right end connects the sleeping area, desk and both doors.
  const face = wall((west + tip) / 2, divider + 0.073, 0, tip - west, 0xc7956e)
  const reverse = wall((west + tip) / 2, divider - 0.073, pi, tip - west, 0xe5bd91)
  face.userData.interior = reverse.userData.interior = true
  for (let i = 0; i < 29; i++) box(face, 0xb77d59, i * 0.182 - 2.55, 2.044, 0.003, 0.013, 4.082, 0.008)
  const print = group(reverse, -1.38, 0, 0)
  const glazing = group(windowSide, 0.25, 0, 0)
  glazing.scale.x = 0.85
  // A bright window behind long ivory curtains.
  box(glazing, espresso, -1.69, 2.43, 0.073, 3.127, 2.72, 0.13)
  box(glazing, daylight, -1.69, 2.43, 0.149, 2.98, 2.58, 0.031)
  for (let i = 0; i < 3; i++) {
    const x = -2.65 + i * 0.956
    box(glazing, 0x95cfd0, x, 1.645, 0.176, 0.88, 0.969, 0.01)
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 2; k++)
        box(glazing, cream, x + (j - 1) * 0.259, 1.501 + k * 0.31, 0.19, 0.16, 0.221, 0.02)
  }
  for (let x of [-2.19, -1.19]) box(glazing, espresso, x, 2.43, 0.21, 0.072, 2.65, 0.047)
  box(glazing, cream, -1.69, 1.096, 0.15, 3.227, 0.118, 0.365, 0.04)
  for (let i = 0; i < 38; i++) {
    const x = -3.712 + i * 0.201
    if (x > -2.971 && x < -0.442) continue
    box(glazing, i % 2 ? linen : 0xeed7c4, x, 2.181, 0.254 + 0.068 * (i % 2), 0.272, 4.235, 0.194, 0.095)
  }
  box(glazing, walnut, 0, 4.271, 0.31, 7.55, 0.078, 0.083, 0.034)
  for (let j = 0; j < 15; j++)
    box(
      back,
      j % 2 ? linen : 0xeed7c4,
      -4.01 + j * 0.198,
      2.181,
      0.173 + 0.056 * (j % 2),
      0.26,
      4.235,
      0.184,
      0.081
    )
  // Gilded landscape and dark, curved headboard.
  box(print, gold, 1.58, 2.891, 0.06, 2.814, 1.554, 0.109, 0.036)
  box(print, 0x8fc4cb, 1.58, 2.891, 0.124, 2.68, 1.416, 0.032)
  cyl(print, daylight, 1.031, 3.047, 0.158, 0.216, 0.009).rotation.x = pi / 2
  for (let i = 0; i < 3; i++)
    oval(
      print,
      [0x609492, 0x618592, 0x387c80][i],
      0.974 + i * 0.612,
      2.514,
      0.168 + i * 0.024,
      0.664,
      0.28 + (i % 2) * 0.09,
      0.017
    )
  box(print, 0x489898, 1.58, 2.328, 0.25, 2.68, 0.291, 0.024)
  for (let i = 0; i < 5; i++)
    box(print, sky, 0.71 + i * 0.435, 2.281 + (i % 2) * 0.097, 0.268, 0.274, 0.018, 0.008)
  const bed = furniture(-3.162, -12.259, 2.953, 3.407, 0, 0.955)
  bed.rotation.y = pi / 2
  shade(floor, -3.162, 0.016, -12.259, 4.57, 5.043, 0.71)
  box(bed, walnut, 0, 0.382, 0, 3.302, 0.445, 2.872, 0.092)
  box(bed, linen, 0, 0.696, 0, 3.32, 0.377, 2.918, 0.15, 2)
  const head = furniture(-3.162, -10.59, 3.064, 0.224, 2.011, 0)
  head.rotation.y = pi / 2
  const board = group(head, 1.669, 0, 0)
  box(board, walnut, -1.685, 0.953, 0, 0.151, 1.567, 3.085, 0.072)
  oval(board, walnut, -1.665, 1.675, 0, 0.086, 0.317, 1.539, 36)
  for (let i = -5; i <= 5; i++) oval(board, gold, -1.584, 1.911 - i * i * 0.0064, i * 0.268, 0.028)
  block(-3.162, -10.59, 3.059, 0.218, 1.96)
  for (let s of [-1, 1]) {
    box(bed, shell, -1.137, 0.954, s * 0.766, 0.871, 0.239, 1.232, 0.113, 2)
    box(bed, linen, -1.184, 1.123, s * 0.766, 0.776, 0.245, 1.146, 0.122, 2).rotation.z = -0.235
    const night = furniture(-3.162 + s * 1.963, -11.141, 0.876, 1.038, 2.08, 1.71)
    night.rotation.y = pi / 2
    box(night, walnut, 0, 0.433, 0, 0.958, 0.838, 0.841, 0.062)
    box(night, wood, 0, 0.889, 0, 1.06, 0.093, 0.905, 0.03)
    for (let y of [0.279, 0.647]) {
      box(night, wood, 0.488, y, 0, 0.035, 0.303, 0.746)
      oval(night, gold, 0.529, y, 0, 0.041)
    }
    lamp(night, -0.105, 0.942, 0, 1.376)
    books(night, 0.293, 0.941, 0.084, 2, 0.291)
  }
  box(bed, 0xfff4e6, 0.509, 0.82, 0, 2.495, 0.281, 3.026, 0.135, 3)
  box(bed, 0xf0c8ae, -0.588, 0.946, 0, 0.329, 0.136, 3.055, 0.059)
  for (let z of [-1.46, 1.46]) box(bed, 0xf4d1b6, 0.56, 0.642, z, 2.348, 0.353, 0.124, 0.06)
  plush(bed)
  runner(floor, -1.107, -12.818, 0.921, 2.165, cream, 0xd6906d)
  // The loveseat faces the bed from the shared bathroom wall.
  const seatX = bathLeft - 0.61,
    seatZ = -14.57
  const seat = furniture(seatX, seatZ, 1.14, 2.64, 1.435, 0.683)
  seat.rotation.y = -pi / 2
  shade(floor, seatX, 0.016, seatZ, 1.862, 3.99, 0.55)
  box(seat, shell, 0, 0.388, 0, 2.64, 0.498, 1.14, 0.116)
  box(seat, linen, 0, 0.584, 0.04, 2.55, 0.195, 1.105, 0.092)
  box(seat, shell, 0, 0.987, -0.425, 2.63, 0.895, 0.309, 0.132)
  block(seatX + 0.425, seatZ, 0.309, 2.63, 1.435)
  for (let s of [-1, 1]) {
    for (const end of [-1, 1]) cyl(seat, walnut, s * 1.1, 0.084, end * 0.393, 0.057, 0.168, 0.043)
    box(seat, linen, s * 1.22, 0.821, 0, 0.256, 0.256, 1.078, 0.104)
    block(seatX, seatZ + s * 1.22, 1.078, 0.256, 0.949)
  }
  pillow(seat, 0.722, 1.017, -0.125, 0x80a0ba, 0.14)
  pillow(seat, 0.21, 0.974, 0.061, 0x5f809c, -0.19)
  books(seat, -0.727, 0.699, 0.226, 1)
  const side = furniture(seatX, seatZ + 1.821, 0.82, 0.82, 1.28, 0.82)
  shade(floor, seatX, 0.016, seatZ + 1.821, 1.1, 1.1, 0.43)
  cyl(side, espresso, 0, 0.376, 0, 0.16, 0.76, 0.255)
  cyl(side, gold, 0, 0.772, 0, 0.41, 0.093)
  blooms(side, 0, 0.83, 0, 0.667)
  const cushion = furniture(-4.813, -16.051, 1.22, 0.944, 0, 0.264)
  oval(cushion, ink, 0, 0.129, 0, 0.626, 0.132, 0.515)
  torus(cushion, ink, 0, 0.242, 0, 0.462, 0.126).rotation.x = pi / 2
  // Study alcove with the black gaming chair, monitor and weights.
  const desk = furniture(-2.26, -9.699, 2.392, 1.094, 2.91, 1.9)
  box(desk, cream, 0, 0.886, 0, 2.39, 0.121, 1, 0.035)
  for (let s of [-1, 1]) box(desk, shell, s * 0.939, 0.422, 0, 0.374, 0.831, 0.922)
  for (let y of [2.238, 2.762]) {
    box(face, wood, 1.003, y, 0.323, 2.432, 0.086, 0.489)
    for (let i = 0; i < 15; i++)
      box(face, covers[i % 8], -0.042 + i * 0.141, y + 0.23, 0.338, 0.125, 0.374, 0.324)
  }
  box(desk, ink, 0, 1.201, -0.125, 0.131, 0.522, 0.113)
  box(desk, ink, 0, 1.533, -0.125, 1.312, 0.812, 0.115, 0.041)
  box(desk, teal, 0, 1.533, -0.059, 1.215, 0.719, 0.013)
  for (let j = 0; j < 5; j++)
    box(desk, j % 2 ? cream : sky, -0.289, 1.76 - j * 0.103, -0.039, 0.45 - (j % 2) * 0.191, 0.049, 0.012)
  box(desk, linen, 0, 0.962, 0.245, 0.868, 0.054, 0.289, 0.024)
  books(desk, 0.865, 0.95, 0.09, 3, 0.344)
  const chair = furniture(-2.37, -8.379, 0.841, 0.823, 1.712, 1.71)
  chair.rotation.y = -pi / 2
  cyl(chair, ink, 0, 0.36, 0, 0.073, 0.7)
  cyl(chair, espresso, 0, 0.082, 0, 0.391, 0.106)
  box(chair, ink, 0, 0.649, 0, 0.823, 0.202, 0.824, 0.093)
  box(chair, ink, 0.367, 1.177, 0, 0.21, 1.315, 0.768, 0.092).rotation.z = -0.166
  box(chair, 0x534556, 0.421, 1.6, 0, 0.263, 0.323, 0.644, 0.098)
  torus(chair, gold, 0.565, 1.612, 0, 0.077, 0.016).rotation.y = pi / 2
  for (let x of [-1.196, -0.891]) {
    box(floor, ink, x, 0.128, -8.892, 0.051, 0.061, 0.511)
    for (let z of [-9.086, -8.698]) cyl(floor, ink, x, 0.129, z, 0.134, 0.116).rotation.x = pi / 2
  }
  const shelves = furniture(-4.419, -9.948, 1.756, 0.582, 3.256, Infinity)
  for (let i of [-1, 0, 1]) box(shelves, linen, i * 0.846, 1.621, 0, 0.067, 3.252, 0.558)
  for (let i = 0; i < 7; i++) {
    const y = 0.092 + i * 0.517
    box(shelves, linen, 0, y, 0, 1.747, 0.061, 0.56)
    if (i === 6) break
    for (let s of [-1, 1]) {
      if ((i + s * 2) % 3 === 0) books(shelves, s * 0.42, y + 0.031, 0.06, 4, 0.535)
      else
        for (let j = 0; j < 6; j++) {
          const h = 0.265 + ((i + j) % 4) * 0.038
          box(
            shelves,
            covers[(j + i) % 8],
            s * 0.42 + (j - 2.5) * 0.12,
            y + 0.036 + h / 2,
            0.063,
            0.115,
            h,
            0.325
          )
        }
    }
  }
  mirror(south, -1.832, 1.661, 1.052, 3.229)
  for (let i = 0; i < 3; i++) {
    box(south, linen, -0.836 + i * 0.855, 1.677, 0.238, 0.838, 3.358, 0.454, 0.024)
    box(south, gold, -1.145 + i * 0.855, 1.412, 0.48, 0.046, 0.626, 0.044)
  }
  block(-3.435, -6.472, 2.61, 0.51)
}

export function bathroom({ floor, wall, furniture, block }) {
  const tile = 0xe5f1e8,
    white = 0xfffdf4,
    blue = 0x9ccbd1
  const north = wall(4.425, -14.1, 0, 3.85, tile)
  const east = wall(6.35, -10.85, -pi / 2, 6.5, tile)
  const west = wall(2.5, -10.85, pi / 2, 6.5, 0xbad6d5)
  west.userData.interior = true
  for (const [l, r] of [
    [suite.bathLeft, suite.bathDoor - 0.88],
    [suite.bathDoor + 0.88, 6.35],
  ]) {
    const jamb = wall((l + r) / 2, -7.6, pi, r - l, tile)
    jamb.userData.interior = true
    if (l === suite.bathLeft) threshold(jamb, (l + r) / 2 - suite.bathDoor)
  }
  box(floor, 0x90aeac, 4.425, -0.26, -10.85, 3.85, 0.49, 6.5)
  for (let j = 0; j < 10; j++)
    for (let i = 0; i < 6; i++)
      box(
        floor,
        (i + j) % 2 ? 0xf5efe2 : 0xfaf5e9,
        2.821 + (i * 3.85) / 6,
        -0.012,
        -13.775 + j * 0.65,
        0.632,
        0.032,
        0.642
      )
  for (const g of [north, east, west]) {
    const w = g === north ? 3.85 : 6.5
    for (let i = 1; i < 7; i++) box(g, 0xa8c7c2, 0, 0.62 * i, 0.003, w, 0.012, 0.009)
    for (let i = 0; i < Math.round(w / 0.65); i++)
      box(g, 0xa8c7c2, -w / 2 + i * 0.649, 2, 0.003, 0.01, 4, 0.01)
  }
  box(north, ink, 0, 3.108, 0.058, 2.304, 0.86, 0.13)
  box(north, daylight, 0, 3.108, 0.132, 2.154, 0.712, 0.046)
  box(north, ink, 0.17, 3.107, 0.165, 0.048, 0.717, 0.021)
  // Walk-in shower, open in the middle.
  const glass = new T.MeshBasicMaterial({
    color: 0x78d5e5,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
  })
  for (const s of [-1, 1]) {
    const pane = furniture(4.425 + s * 1.307, -12.062, 1.179, 0.078, 2.714, Infinity)
    box(pane, glass, 0, 1.346, 0, 1.129, 2.681, 0.032)
    for (let sign of [-1, 1]) {
      box(pane, ink, sign * 0.58, 1.346, 0, 0.042, 2.71, 0.046)
      box(pane, ink, 0, 1.346 + sign * 1.33, 0, 1.162, 0.045, 0.051)
    }
    box(pane, ink, -s * 0.436, 1.305, 0.072, 0.035, 0.495, 0.084, 0.015)
    box(pane, glass, 0.148, 1.686, 0.035, 0.119, 1.455, 0.006).rotation.z = -0.32
  }
  const shower = group(east, -2.222, 0, 0)
  cyl(shower, ink, 0, 1.718, 0.137, 0.037, 2.261)
  rod(shower, ink, V(0, 2.823, 0.133), V(0, 2.823, 0.828), 0.041)
  cyl(shower, ink, 0, 2.764, 0.832, 0.294, 0.097)
  cyl(shower, white, 0, 2.706, 0.832, 0.257, 0.024)
  box(shower, ink, 0, 0.937, 0.163, 0.512, 0.076, 0.195, 0.038)
  for (let s of [-1, 1]) oval(shower, gold, s * 0.199, 0.951, 0.273, 0.059)
  const ledge = group(north, -1.134, 0, 0.029)
  box(ledge, white, 0, 1.091, 0.162, 0.94, 0.079, 0.33)
  for (let i = 0; i < 3; i++) {
    const h = 0.253 + i * 0.05
    cyl(ledge, [teal, 0xef9166, gold][i], (i - 1) * 0.228, 1.133 + h / 2, 0.165, 0.083, h)
    cyl(ledge, cream, (i - 1) * 0.228, 1.151 + h, 0.165, 0.058, 0.052)
  }
  runner(floor, 4.062, -11.376, 2.059, 0.897, 0x83c3c4, linen)
  runner(floor, 4.98, -8.882, 1.105, 1.828, 0xc3e2d7, teal)
  box(west, ink, -0.891, 1.866, 0.178, 1.166, 0.048, 0.067, 0.02)
  for (let i = 0; i < 2; i++) {
    box(west, i ? 0xf5cb93 : linen, -1.132 + i * 0.486, 1.433, 0.199, 0.422, 0.923, 0.128, 0.055)
    for (let y of [1.066, 1.122]) box(west, teal, -1.132 + i * 0.486, y, 0.27, 0.416, 0.021, 0.008)
  }
  const vanity = furniture(5.827, -8.998, 1.016, 2.199, 1.14, 1.1)
  vanity.rotation.y = -pi / 2
  box(vanity, white, 0, 0.556, 0, 2.091, 0.792, 0.868, 0.049)
  for (let i = 0; i < 3; i++) {
    box(vanity, shell, (i - 1) * 0.682, 0.553, 0.434, 0.652, 0.737, 0.047, 0.022)
    oval(vanity, gold, (i - 1) * 0.682, 0.794, 0.478, 0.046)
  }
  box(vanity, white, 0, 0.967, 0, 2.189, 0.147, 1.018, 0.071)
  box(vanity, white, 0, 1.091, 0.025, 1.241, 0.178, 0.766, 0.086)
  box(vanity, blue, 0, 1.185, 0.028, 1.064, 0.017, 0.574, 0.008)
  cyl(vanity, ink, 0, 1.195, 0.043, 0.071, 0.018)
  cyl(vanity, gold, 0, 1.317, -0.359, 0.038, 0.513)
  box(vanity, gold, 0, 1.55, -0.211, 0.081, 0.072, 0.38, 0.034)
  blooms(vanity, -0.845, 1.045, 0.01, 0.793)
  mirror(east, 1.85, 2.126, 2.143, 1.936)
  const toilet = furniture(5.786, -10.842, 1.05, 0.744, 1.051, 0.758)
  box(toilet, white, 0.314, 0.591, 0, 0.367, 1.141, 0.743, 0.131)
  box(toilet, white, 0, 0.392, 0, 0.869, 0.587, 0.688, 0.211, 2)
  box(toilet, white, -0.089, 0.724, 0, 0.91, 0.113, 0.739, 0.054)
  cyl(toilet, gold, 0.311, 1.165, 0, 0.072, 0.025)
  plant(furniture(2.967, -8.684, 0.401, 0.413, 1.095), 0, 0.011, 0, 0.975, teal)
}
export function stairway({ floor, wall, furniture }) {
  const { start, run, rise, count, left, right } = stair
  const mid = (left + right) / 2,
    depth = count * rise,
    end = start + count * run
  boards(floor, 4.95, -5.025, 2.8, 2.45)
  const north = wall(4.95, -6.25, 0, 2.8)
  const east = wall(right, -1.825, -pi / 2, 8.85, 0xffe9c8, -depth, 8.97)
  const bottom = wall(mid, 2.6, pi, right - left, 0xfad8a9, -depth, 8.97)
  const side = wall(left, (start + 2.6) / 2, pi / 2, 2.6 - start, 0xf5c896, -depth, depth)
  box(floor, espresso, mid, -depth - 0.25, (end + 2.6) / 2, right - left, 0.5, 2.6 - end)
  runner(group(floor, mid, -depth, end + 0.756), 0, 0, 1.951, 1.168, 0xe7a64f, 0xffedac)
  const railing = furniture(left + 0.064, (start + end) / 2, 0.18, end - start, 1.24, 0)
  const rail = group(railing, -left - 0.064, 0, -(start + end) / 2)
  // Dark treads with a contrasting wooden nosing and turned balusters.
  for (let i = 0; i < count; i++) {
    const z = start + (i + 0.5) * run,
      y = -(i + 1) * rise
    box(floor, espresso, mid, y - 0.179, z, right - left, 0.357, run)
    box(floor, i % 2 ? 0x623c36 : 0x70433b, mid, y - 0.034, z, right - left, 0.068, run, 0.013)
    box(floor, 0xa36640, mid, y - 0.021, z + run / 2 - 0.014, right - left, 0.045, 0.041, 0.008)
    box(side, espresso, start - z + (2.6 - start) / 2, y - 0.141, 0.03, run, 0.509, 0.068)
    cyl(rail, espresso, left + 0.064, y + 0.498, z, 0.041, 1.139)
    oval(rail, wood, left + 0.064, y + 0.731, z, 0.071, 0.119, 0.071)
  }
  for (let [z, y] of [
    [start, 0],
    [end, -depth],
  ]) {
    box(rail, espresso, left + 0.062, y + 0.553, z, 0.181, 1.116, 0.183, 0.04)
    oval(rail, espresso, left + 0.062, y + 1.192, z, 0.136)
    cyl(rail, gold, left + 0.062, y + 1.045, z, 0.117, 0.041)
  }
  rod(rail, espresso, V(left + 0.064, 1.036, start), V(left + 0.064, 1.036 - depth, end), 0.086)
  // The landing's red painting, three ring sconces, framed medallions and checkerboard.
  box(north, gold, 0, 2.178, 0.054, 1.791, 1.955, 0.09)
  box(north, 0x9f3937, 0, 2.178, 0.111, 1.672, 1.813, 0.041)
  for (let i = 0; i < 9; i++)
    torus(
      north,
      i === 4 ? gold : 0x732a2e,
      ((i % 3) - 1) * 0.481,
      1.617 + Math.floor(i / 3) * 0.536,
      0.143,
      0.157,
      0.02
    )
  for (const [z, y] of [
    [-3.14, 2.103],
    [-2.393, 2.146],
    [-2.774, 1.563],
  ]) {
    const x = z + 1.825
    const glow = shade(east, x, y, 0.015, 1.594, 1.594, 0.56, 0xffca52)
    glow.rotation.x = 0
    torus(east, daylight, x, y, 0.126, 0.162, 0.052)
    cyl(east, gold, x, y, 0.124, 0.089, 0.079).rotation.x = pi / 2
  }
  const art = group(east, 1.447, -0.081, 0.046)
  box(art, espresso, 0, 0, 0, 2.149, 1.695, 0.083)
  box(art, 0x993c2b, 0, 0, 0.064, 2.012, 1.568, 0.056)
  for (let x of [-0.626, 0, 0.626])
    for (let y of [-0.373, 0.373]) {
      torus(art, gold, x, y, 0.108, 0.211, 0.029)
      box(art, 0xffc569, x, y, 0.118, 0.195, 0.195, 0.032).rotation.z = 0.785
    }
  box(bottom, espresso, 0, 1.72 - depth, 0.022, 1.951, 1.413, 0.097)
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 5; j++) {
      const x = (i - 3.5) * 0.222,
        y = 1.72 - depth + (j - 2) * 0.247
      box(bottom, (i + j) % 2 ? gold : walnut, x, y, 0.09, 0.223, 0.25, 0.018)
      if ((i + j) % 2) cyl(bottom, cream, x, y, 0.107, 0.047, 0.014).rotation.x = pi / 2
    }
}
