// World coordinates in the floor plane. Both doors open toward negative Z.
export const locations = {
  living: { name: 'Living room', x: -0.61, z: 1.417, yaw: 0.427 },
  bedroom: { name: 'Bedroom', x: -0.41, z: -14.01, yaw: 2.203 },
  bathroom: { name: 'Bathroom', x: 4.048, z: -12.0, yaw: -0.392 },
  stairs: { name: 'Stairway', x: 4.91, z: -4.88, yaw: 3.011 },
}
export const suite = {
  west: -5.9,
  north: -17.08,
  divider: -10.35,
  tip: -0.58,
  bathLeft: 2.5,
  bathDoor: 3.77,
  bathFront: -10.58,
  curveX: 2.15,
  curveZ: -7.34,
  radius: 0.93,
  closet: 5.72,
}
export const armchair = { x: -2.481, z: 3.915, height: 0.76 }
export const cove = { left: 1.055, right: 3.55, end: 8.88 }
export const stair = { start: -3.8, run: 0.37, rise: 0.186, count: 13, left: 3.78, right: 6.35 }
export function level(x, z) {
  if (x < 3.55 || z < stair.start) return 0
  return -Math.min(stair.count, 1 + Math.floor((z - stair.start) / stair.run)) * stair.rise
}
export function area(x, z) {
  if (z < -6.25) return x >= suite.bathLeft && z < suite.bathFront ? 'bathroom' : 'bedroom'
  return x > 3.55 ? 'stairs' : 'living'
}
// Intermediate turns keep the bark hint on the walkable side of the
// headboard wall, the curved entrance and the opening at the top of the stairs.
export function direction(p, goal) {
  const from = area(p.x, p.z),
    to = area(goal.x, goal.z)
  if (from === 'stairs' && to !== 'stairs') return p.z > -4.47 ? { x: 5, z: -5.06 } : { x: 3.12, z: -5.06 }
  if (from === 'living') {
    if (to === 'stairs') return { x: 3.95, z: -5.06 }
    if (to !== 'living') return { x: 0, z: -6.64 }
    if (p.z > 6.2 && goal.x < cove.left) return { x: 2.05, z: 5.04 }
    return goal
  }
  if (from === 'bathroom')
    return to === 'bathroom' ? goal : { x: suite.bathDoor, z: suite.bathFront + 0.45 }
  const bedSide = p.z < suite.divider,
    goalBed = to === 'bedroom' && goal.z < suite.divider
  if (p.x < -0.27 && bedSide !== goalBed) return { x: 0.37, z: bedSide ? -11.32 : -9.26 }
  if (to === 'bathroom') {
    if (p.z < -10.05 || p.z > -8.86) return { x: 0.61, z: -9.41 }
    return { x: suite.bathDoor, z: suite.bathFront - 0.44 }
  }
  if (p.x > 1.5) return { x: 0.56, z: -9.41 }
  if (to !== 'bedroom') return { x: 0, z: -5.84 }
  if (bedSide !== goalBed) return { x: 0.25, z: goalBed ? -11.27 : -9.25 }
  return goal
}
