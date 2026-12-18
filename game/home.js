import { livingRoom } from './room.js'
import { bedroom, bathroom, stairway } from './rooms.js'
import { group, box, batch, V } from './shapes.js'
import { walnut } from './decor.js'
import { stair, area, cove, suite } from './layout.js'

export function home(scene) {
  const roots = { living: group(scene) }
  const living = livingRoom(roots.living)
  const floors = { living: living.floor }
  const bounds = living.bounds,
    walls = [],
    pieces = []
  function block(x, z, w, d, h = Infinity) {
    bounds.push({ x, z, w: w / 2, d: d / 2, h })
  }
  function barrier(x1, z1, x2, z2) {
    block((x1 + x2) / 2, (z1 + z2) / 2, Math.abs(x1 - x2) + 0.128, Math.abs(z1 - z2) + 0.128)
  }
  const { west, north, divider, tip, bathLeft, bathDoor, bathFront, curveX, curveZ, radius, closet } = suite
  // Perimeter, shared walls and the two open thresholds.
  for (const line of [
    [-3.55, 6.25, cove.left, 6.25],
    [cove.left, 6.25, cove.left, cove.end],
    [cove.left, cove.end, cove.right, cove.end],
    [cove.right, 6.25, cove.right, cove.end],
    [-3.55, -6.25, -3.55, 6.25],
    [west, -6.25, -0.93, -6.25],
    [0.93, -6.25, 6.35, -6.25],
    [3.55, -3.8, 3.55, 6.25],
    [west, north, west, -6.25],
    [west, north, 6.35, north],
    [west, divider, tip, divider],
    [bathLeft, north, bathLeft, bathFront],
    [bathLeft, bathFront, bathDoor - 0.88, bathFront],
    [bathDoor + 0.88, bathFront, 6.35, bathFront],
    [6.35, north, 6.35, bathFront],
    [curveX - radius, -6.25, curveX - radius, curveZ],
    [curveX, curveZ - radius, closet, curveZ - radius],
    [closet, curveZ - radius, closet, bathFront],
    [6.35, -6.25, 6.35, 2.6],
    [stair.left, -3.8, stair.left, 2.6],
    [stair.left, 2.6, 6.35, 2.6],
  ])
    barrier(...line)
  bounds.push({ x: curveX, z: curveZ, r: radius, h: Infinity })
  function build(name, fn, offsetZ = 0) {
    const root = (roots[name] = group(scene))
    const floor = group(root, 0, 0, offsetZ)
    function localBlock(x, z, ...dims) {
      block(x, z + offsetZ, ...dims)
    }
    floors[name] = floor
    function wall(x, z, angle, w, color = 0xffead4, bottom = 0, h = 6.5) {
      const g = group(root, x, 0, z + offsetZ)
      g.rotation.y = angle
      box(g, color, 0, bottom + h / 2, -0.061, w, h, 0.122)
      box(g, walnut, 0, bottom + 0.081, 0.025, w, 0.162, 0.058)
      walls.push({ g, n: V(Math.sin(angle), 0, Math.cos(angle)) })
      return g
    }
    function furniture(x, z, w, d, h, solid = h) {
      const g = group(root, x, 0, z + offsetZ)
      if (solid) localBlock(x, z, w, d, solid)
      if (h) pieces.push({ g, x, z: z + offsetZ, w, d, h })
      return g
    }
    fn({ root, floor, wall, furniture, block: localBlock })
    for (const g of root.children) if (g.isGroup) batch(g)
  }
  build('bedroom', bedroom)
  build('bathroom', bathroom, bathFront + 7.6)
  build('stairs', stairway)
  // Keep adjacent floorboards under the camera as Luna walks through a doorway.
  for (const g of Object.values(floors)) scene.add(g)
  for (const { g } of walls) g.traverse((m) => (m.castShadow = false))
  // Cut away the near side of each room, including any neighboring room
  // between the camera and Luna. Keep the adjoining space visible through doors.
  function show(camera, target) {
    const eye = camera.position,
      zone = area(target.x, target.z)
    const visible = {
      living: zone === 'living' || (zone === 'stairs' ? eye.x > 3.55 : eye.z < -6.25 && zone === 'bedroom'),
      bedroom:
        zone === 'bedroom' ||
        (zone === 'living' && eye.z > -6.25) ||
        (zone === 'bathroom' && eye.z < bathFront && eye.x >= bathLeft),
      // The solid wall behind the loveseat hides the bathroom from this side.
      bathroom:
        zone === 'bathroom' ||
        (zone === 'bedroom' && (eye.z > bathFront || (target.z > bathFront && eye.x < bathLeft))),
      stairs: zone === 'stairs' || (zone === 'living' && (eye.x < 3.55 || target.z < -3.57)),
    }
    for (const [id, g] of Object.entries(roots)) g.visible = visible[id]
    floors.living.visible =
      visible.living || (zone === 'bedroom' && target.z > -10.25) || (zone === 'stairs' && target.z < -3.8)
    floors.bedroom.visible = zone !== 'stairs'
    floors.bathroom.visible = zone === 'bedroom' || zone === 'bathroom'
    floors.stairs.visible = visible.stairs
    living.show(camera, target)
    // The shared wall must not block the sight line across the upper landing.
    if (zone === 'stairs' && eye.x < stair.left && target.z >= stair.start) floors.living.visible = false
    for (const { g, n } of walls) {
      g.visible = n.dot(eye) > n.dot(g.position) + 0.19
      // Interior partitions have finished faces on both sides. Show the
      // side in Luna's space only, cutting the wall away behind the camera.
      if (g.userData.interior && n.dot(target) < n.dot(g.position) - 0.02) g.visible = false
      if (g.userData.drape && eye.x < west + 0.59) g.visible = false
      if (g.userData.rounded && eye.x > curveX - radius && eye.z > curveZ - radius) g.visible = false
    }
    for (const { g, x, z, w, d, h } of pieces) {
      g.visible = true
      if (!g.parent.visible) continue
      for (let t = 0.06; t < 0.88; t += 0.035) {
        if (target.y + (eye.y - target.y) * t > h + 0.2) break
        if (
          Math.abs(target.x + (eye.x - target.x) * t - x) < w / 2 + 0.22 &&
          Math.abs(target.z + (eye.z - target.z) * t - z) < d / 2 + 0.22
        ) {
          g.visible = false
          break
        }
      }
    }
  }
  return { bounds, show, roots }
}
