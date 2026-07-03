// Effets sonores synthétisés via Web Audio API — aucun fichier à charger
let ctx = null;
let soundEnabled = false;

function getCtx() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
  }
  return ctx;
}

export function enableSounds() {
  soundEnabled = true;
  getCtx();
}
export function disableSounds() { soundEnabled = false; }
export function isSoundEnabled() { return soundEnabled; }

function tone(freq, dur, type = "sine", vol = 0.15, delay = 0) {
  const c = getCtx();
  if (!c || !soundEnabled) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.connect(gain); gain.connect(c.destination);
  osc.type = type;
  osc.frequency.value = freq;
  const t = c.currentTime + delay;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
  osc.start(t);
  osc.stop(t + dur);
}

function noise(dur, vol = 0.1, delay = 0) {
  const c = getCtx();
  if (!c || !soundEnabled) return;
  const bufferSize = c.sampleRate * dur;
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
  const src = c.createBufferSource();
  const gain = c.createGain();
  src.buffer = buffer;
  src.connect(gain); gain.connect(c.destination);
  gain.gain.value = vol;
  src.start(c.currentTime + delay);
}

export const SFX = {
  sword: () => { noise(0.15, 0.12); tone(800, 0.08, "sawtooth", 0.08); tone(400, 0.12, "square", 0.06, 0.02); },
  hit: () => { noise(0.2, 0.15); tone(120, 0.15, "square", 0.1); },
  crit: () => { tone(600, 0.1, "square", 0.12); tone(900, 0.1, "square", 0.12, 0.08); tone(1200, 0.15, "square", 0.12, 0.16); },
  fail: () => { tone(300, 0.2, "sawtooth", 0.1); tone(150, 0.3, "sawtooth", 0.1, 0.1); },
  dice: () => { for (let i = 0; i < 5; i++) noise(0.04, 0.06, i * 0.06); },
  click: () => { tone(600, 0.05, "sine", 0.08); },
  page: () => { noise(0.12, 0.05); },
  coin: () => { tone(988, 0.08, "sine", 0.1); tone(1319, 0.12, "sine", 0.1, 0.06); },
  heal: () => { tone(523, 0.1, "sine", 0.1); tone(659, 0.1, "sine", 0.1, 0.08); tone(784, 0.15, "sine", 0.1, 0.16); },
  victory: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.2, "triangle", 0.12, i * 0.12)); },
  defeat: () => { [400, 350, 300, 200].forEach((f, i) => tone(f, 0.25, "sawtooth", 0.1, i * 0.15)); },
  unlock: () => { tone(440, 0.1, "triangle", 0.1); tone(587, 0.1, "triangle", 0.1, 0.1); tone(880, 0.2, "triangle", 0.12, 0.2); },
  // --- Nouveaux effets ---
  romance: () => { tone(523, 0.15, "sine", 0.09); tone(659, 0.15, "sine", 0.09, 0.12); tone(784, 0.25, "sine", 0.1, 0.24); tone(1047, 0.3, "sine", 0.08, 0.36); },
  levelup: () => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.18, "triangle", 0.11, i * 0.09)); tone(1568, 0.4, "triangle", 0.12, 0.5); },
  item: () => { tone(784, 0.08, "triangle", 0.09); tone(1047, 0.12, "triangle", 0.1, 0.06); },
  good: () => { tone(659, 0.12, "sine", 0.09); tone(880, 0.18, "sine", 0.1, 0.1); },
  evil: () => { tone(220, 0.15, "triangle", 0.08); tone(165, 0.25, "triangle", 0.08, 0.1); },
  parry: () => { tone(1200, 0.06, "square", 0.07); tone(900, 0.1, "triangle", 0.07, 0.04); },
  dodge: () => { tone(500, 0.08, "sine", 0.06); tone(700, 0.1, "sine", 0.05, 0.05); },
  bosswarn: () => { tone(110, 0.3, "triangle", 0.09); tone(110, 0.3, "triangle", 0.09, 0.35); tone(147, 0.5, "triangle", 0.1, 0.7); },
  // --- Ambiances des moments forts (cinématiques, familiers) ---
  epic: () => { [131, 165, 196, 262].forEach((f, i) => tone(f, 0.6, "triangle", 0.09, i * 0.18)); tone(330, 1.0, "sine", 0.07, 0.7); },
  horde: () => { for (let i = 0; i < 6; i++) noise(0.12, 0.09, i * 0.14); tone(87, 0.8, "sawtooth", 0.08); tone(110, 0.6, "sawtooth", 0.07, 0.3); },
  hell: () => { tone(73, 0.5, "sawtooth", 0.09); tone(98, 0.6, "triangle", 0.08, 0.2); noise(0.5, 0.05, 0.1); },
  cat: () => { tone(880, 0.08, "sine", 0.07); tone(1047, 0.14, "sine", 0.06, 0.06); tone(784, 0.1, "sine", 0.05, 0.16); },
  fanfare: () => { [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, "triangle", 0.11, i * 0.11)); tone(1319, 0.5, "triangle", 0.12, 0.6); },
};
