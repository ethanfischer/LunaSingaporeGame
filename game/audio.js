let audio
export let enabled = true
export function wake() {
  if (!enabled) return
  if (!audio && window.AudioContext) audio = new AudioContext()
  if (audio?.state === 'suspended') audio.resume().catch(() => {})
}
export function toggle() {
  enabled = !enabled
  if (enabled) {
    wake()
    chime()
  } else audio?.suspend()
}
function note(type, start, end, length, volume, delay = 0, formant = 0) {
  if (!enabled || !audio) return
  const at = audio.currentTime + delay,
    osc = audio.createOscillator(),
    gain = audio.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(start, at)
  osc.frequency.exponentialRampToValueAtTime(end, at + length)
  gain.gain.setValueAtTime(0, at)
  gain.gain.linearRampToValueAtTime(volume, at + 0.017)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  if (formant) {
    const filter = audio.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.value = formant
    filter.Q.value = 1.4
    osc.connect(filter).connect(gain)
  } else osc.connect(gain)
  gain.connect(audio.destination)
  osc.start(at)
  osc.stop(at + length)
}
export function bark() {
  for (let [f, delay] of [
    [1, 0],
    [1.19, 0.179],
  ]) {
    for (let k of [1, 1.047]) note('sawtooth', 526 * f * k, 122 * f, 0.234, 0.197, delay, k * 990)
    note('triangle', 457 * f, 155 * f, 0.22, 0.225, delay)
  }
}
export const jump = () => note('sine', 334, 914, 0.27, 0.19)
export const land = () => note('sine', 174, 60, 0.125, 0.158)
export function chime(win = false) {
  ;(win ? [659, 831, 988, 1319, 1661] : [880, 1319]).forEach((f, i) =>
    note('sine', f, f, 0.37, 0.16, 0.086 * i)
  )
}
