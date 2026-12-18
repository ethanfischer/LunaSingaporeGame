import * as T from 'three'
import { box, group, oval, cyl, rod, shade, texture, mesh, pi, random, pick, V, unlit } from './shapes.js'

export const walnut = 0x754338,
  espresso = 0x482e32,
  wood = 0xa45837,
  gold = 0xe6a446,
  cream = 0xffedca,
  teal = 0x488f8e
export const covers = [0xd45636, 0x499397, 0x3d5776, 0xe0a249, 0xf3cc95, 0x76484a, 0x556555, 0xe3876a]
export function flooring(p, width = 7.14, depth = 12.54) {
  const map = texture(1024, 2048, (c, w, h) => {
    c.fillStyle = '#693f39'
    c.fillRect(0, 0, w, h)
    for (let i = 0; i < 16; i++) {
      for (let j = -1; j < 5; j++) {
        let x = i * 64,
          y = (j + (i % 3) * 0.333) * 512
        c.fillStyle = pick(['#92573e', '#9b6044', '#9d6449', '#925341', '#8a5140', '#95593f'])
        c.fillRect(x + 1, y + 1, 63, 511)
        c.fillStyle = '#ffdf9c28'
        c.fillRect(x + 1, y + 1, 2, 511)
        for (let k = 0; k < 28; k++) {
          c.fillStyle = pick(['#ffc88615', '#47121913'])
          c.beginPath()
          c.ellipse(
            x + 5 + random() * 54,
            y + random() * 512,
            random() * 2,
            random() * 140,
            0.01,
            0,
            pi * 2
          )
          c.fill()
        }
      }
    }
  })
  const floor = mesh(p, new T.PlaneGeometry(width, depth), new T.MeshLambertMaterial({ map }), 0, 0, 0)
  floor.rotation.x = -pi / 2
  floor.castShadow = false
}
export function rug(p, x, z, w, d, base, pattern, accent) {
  const css = (color) => '#' + new T.Color(color).getHexString()
  const edge = base
  base = css(base)
  pattern = css(pattern)
  accent = css(accent)
  let width = 900,
    height = Math.round((width * d) / w)
  const map = texture(width, height, (c, W, H) => {
    function frame(offset, size, color) {
      c.strokeStyle = color
      c.lineWidth = size
      c.strokeRect(offset, offset, W - 2 * offset, H - 2 * offset)
    }
    function diamond(x, y, r, color) {
      c.fillStyle = color
      c.beginPath()
      c.moveTo(x - r, y)
      c.lineTo(x, y - r)
      c.lineTo(x + r, y)
      c.lineTo(x, y + r)
      c.fill()
    }
    c.fillStyle = base
    c.fillRect(0, 0, W, H)
    frame(5, 6, pattern)
    frame(19, 4, pattern)
    frame(48, 45, pattern)
    frame(79, 4, pattern)
    frame(89, 2, pattern)
    for (let i = 0; i <= 16; i++)
      for (let y of [48, H - 48]) {
        diamond(48 + (i * (W - 96)) / 16, y, 18, base)
        diamond(48 + (i * (W - 96)) / 16, y, 9, accent)
      }
    let count = Math.round((H - 96) / 50)
    for (let i = 1; i < count; i++)
      for (let x of [48, W - 48]) {
        let y = 48 + (i * (H - 96)) / count
        diamond(x, y, 18, base)
        diamond(x, y, 8, accent)
      }
    let rows = Math.round((H - 250) / 130)
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= 5; i++) {
        let a = 125 + 130 * i,
          b = 125 + (j * (H - 250)) / rows
        c.globalAlpha = 0.39
        if ((i + j) % 2) {
          diamond(a, b, 23, accent)
          diamond(a, b, 14, base)
          diamond(a, b, 7, accent)
          for (let k of [-1, 1]) {
            diamond(a + k * 33, b, 5, pattern)
            diamond(a, b + k * 33, 5, pattern)
          }
        } else {
          for (let k of [-1, 1]) {
            diamond(a + k * 13, b, 11, pattern)
            diamond(a, b + k * 13, 11, pattern)
          }
        }
      }
    c.globalAlpha = 0.055
    c.fillStyle = '#714735'
    for (let j = 0; j < H; j += 4) c.fillRect(0, j, W, 1)
  })
  box(p, edge, x, 0.013, z, w, 0.026, d, 0.012)
  let top = mesh(
    p,
    new T.PlaneGeometry(w - 0.015, d - 0.015),
    new T.MeshLambertMaterial({ map }),
    x,
    0.027,
    z
  )
  top.rotation.x = -pi / 2
  top.castShadow = false
  for (let i = 0; i < Math.floor(w * 15); i++)
    for (let s of [-1, 1])
      box(p, edge, x - w / 2 + 0.05 + i * 0.066, 0.012, z + (s * d) / 2, 0.043, 0.016, 0.15)
}
export function books(p, x, y, z, n = 3, size = 0.42) {
  for (let i = 0; i < n; i++) {
    const book = group(p, x, y + 0.036 + i * 0.075, z)
    book.rotation.y = (random() - 0.5) * 0.54
    box(book, pick(covers), 0, 0, 0, size, 0.075, size * 0.7, 0.01)
    box(book, cream, 0.002, 0, 0.006, size - 0.025, 0.05, size * 0.7 - 0.008)
  }
}
export function plant(p, x, y, z, h, pot = cream) {
  const g = group(p, x, y, z)
  g.scale.setScalar(h)
  cyl(g, pot, 0, 0.111, 0, 0.147, 0.222, 0.109, 16)
  cyl(g, pot, 0, 0.211, 0, 0.155, 0.043, 0.155, 16)
  cyl(g, espresso, 0, 0.234, 0, 0.14, 0.011)
  for (let i = 0; i < 4; i++) {
    let a = i * 2.4,
      b = V(Math.cos(a) * 0.136, 0.97 - i * 0.12, Math.sin(a) * 0.136)
    rod(g, walnut, V(0, 0.18, 0), b, 0.011)
    for (let k = 0; k < 8; k++) {
      const t = k * 2.4 + i * 4,
        dy = random() * 0.16 - 0.031
      let v = b.clone().multiplyScalar(1 - k * 0.048),
        end = v.clone().add(V(0.181 * Math.cos(t), dy, 0.181 * Math.sin(t)))
      const mid = v.clone().lerp(end, 0.56)
      const leaf = oval(
        g,
        pick([0x397958, 0x61a255, 0x438755, 0x90b951, 0x297653]),
        mid.x,
        mid.y,
        mid.z,
        0.072,
        0.029,
        0.133,
        8
      )
      leaf.rotation.order = 'YXZ'
      leaf.rotation.y = pi / 2 - t
      leaf.rotation.x = -Math.atan2(dy, 0.181)
      leaf.rotation.z = random() - 0.5
    }
  }
  shade(p, x, y + 0.004, z, h * 0.56, h * 0.49, 0.5)
}
export function vase(p, x, y, z, r, color) {
  oval(p, color, x, y + r, z, r, r * 1.22, r)
  cyl(p, color, x, y + r * 2, z, r * 0.54, r * 0.7, r * 0.571)
  cyl(p, espresso, x, y + r * 2.36, z, r * 0.46, 0.01)
}
export function blooms(p, x, y, z, s = 1) {
  const g = group(p, x, y, z)
  g.scale.setScalar(s)
  vase(g, 0, 0, 0, 0.144, teal)
  for (let i = 0; i < 11; i++) {
    let a = i * 2.4,
      r = 0.2 * Math.sqrt(i / 11),
      u = Math.cos(a) * r,
      v = Math.sin(a) * r,
      h = 0.63 - r * 0.74 + random() * 0.066
    rod(g, 0x468451, V(0, 0.28, 0), V(u, h, v), 0.011)
    oval(g, pick([0xfffcdf, 0xfffbe9, 0xffe8b0]), u, h, v, 0.101, 0.098, 0.101, 8)
  }
  for (let i = 0; i < 7; i++) {
    const a = i * 0.91
    oval(g, 0x5b904a, Math.sin(a) * 0.14, 0.4, Math.cos(a) * 0.14, 0.085, 0.038, 0.149, 8).rotation.y = a
  }
}
export function lamp(p, x, y, z, h) {
  const g = group(p, x, y, z)
  g.scale.setScalar(h)
  cyl(g, gold, 0, 0.025, 0, 0.16, 0.05)
  cyl(g, walnut, 0, 0.4, 0, 0.021, 0.76)
  oval(g, teal, 0, 0.18, 0, 0.138, 0.157, 0.138)
  cyl(g, unlit(0xffe4a2), 0, 0.83, 0, 0.217, 0.34, 0.293, 20)
  cyl(g, gold, 0, 0.995, 0, 0.222, 0.016)
  cyl(g, gold, 0, 0.664, 0, 0.298, 0.016)
}
export function picture(p, x, y, z, w, h) {
  const g = group(p, x, y, z)
  box(g, walnut, 0, 0, 0, w, h, 0.078, 0.022)
  box(g, cream, 0, 0, 0.04, w - 0.085, h - 0.085, 0.02)
  const map = texture(256, 320, (c) => {
    c.fillStyle = '#ffc992'
    c.fillRect(0, 0, 256, 320)
    function circle(x, y, r, color) {
      c.fillStyle = color
      c.beginPath()
      c.arc(x, y, r, 0, pi * 2)
      c.fill()
    }
    circle(165, 97, 46, '#fff2bc')
    circle(190, 384, 250, '#e9774c')
    circle(4, 334, 180, '#5e9c89')
    circle(225, 441, 223, '#275962')
  })
  mesh(g, new T.PlaneGeometry(w * 0.72, h * 0.74), new T.MeshLambertMaterial({ map }), 0, 0, 0.052)
}
export function windowBlinds(g, x, w) {
  box(g, cream, x, 2.28, 0.041, w + 0.12, 3.43, 0.11, 0.047)
  box(g, unlit(0xfffadc), x, 2.28, 0.104, w, 3.3, 0.024)
  for (let j = 0; j < 23; j++) {
    const b = box(g, unlit(j % 2 ? 0xffe4b5 : 0xffe8bf), x, 0.701 + j * 0.144, 0.153, w, 0.074, 0.061)
    b.rotation.x = -0.34
  }
  for (let i = 0; i <= 6; i++) box(g, 0x92604a, x + (i / 6 - 0.5) * w, 2.28, 0.2, 0.035, 3.33, 0.035)
  box(g, wood, x, 0.6, 0.14, w + 0.17, 0.1, 0.26, 0.026)
  box(g, wood, x, 3.96, 0.14, w + 0.17, 0.15, 0.26, 0.026)
}
