// Synthesized Web Audio UI Sound Engine — zero external audio files.
// Includes reliable async AudioContext resume and signature sound deduplication.

let sharedCtx = null;
let masterBus = null;
let lastSignatureAt = 0;
let lastHoverAt = 0;

function getAudioEngine() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
    const compressor = sharedCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, sharedCtx.currentTime);
    compressor.ratio.setValueAtTime(4, sharedCtx.currentTime);
    compressor.connect(sharedCtx.destination);
    masterBus = compressor;
  }

  return { ctx: sharedCtx, destination: masterBus };
}

export async function unlockAudioContext() {
  const engine = getAudioEngine();
  if (!engine) return false;
  if (engine.ctx.state === "suspended") {
    try {
      await engine.ctx.resume();
    } catch {
      return false;
    }
  }
  return engine.ctx.state === "running";
}

async function scheduleTone({
  freq,
  endFreq,
  duration = 0.09,
  delay = 0,
  type = "sine",
  gain = 0.14,
  filterFreq = 4200
}) {
  try {
    const engine = getAudioEngine();
    if (!engine) return;
    const { ctx, destination } = engine;

    if (ctx.state === "suspended") {
      await ctx.resume();
    }
    if (ctx.state !== "running") return;

    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 24), start + duration);
    }

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(filterFreq, start);

    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.linearRampToValueAtTime(gain, start + Math.min(0.012, duration * 0.25));
    amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(filter);
    filter.connect(amp);
    amp.connect(destination);

    osc.start(start);
    osc.stop(start + duration + 0.02);
  } catch {
    // Ignore browser autoplay restrictions until user interacts
  }
}

export function markSignatureSound() {
  lastSignatureAt = performance.now();
}

export function playSoundOnChime() {
  markSignatureSound();
  scheduleTone({ freq: 523.25, duration: 0.11, type: "sine", gain: 0.14 });
  scheduleTone({ freq: 783.99, duration: 0.16, delay: 0.06, type: "sine", gain: 0.13 });
}

export function playLampPullSound(enabled) {
  if (!enabled) return;
  markSignatureSound();
  // Tactile pull-chain click + warm filament shimmer
  scheduleTone({ freq: 290, endFreq: 140, duration: 0.06, type: "triangle", gain: 0.16 });
  scheduleTone({ freq: 520, endFreq: 780, duration: 0.14, delay: 0.045, type: "sine", gain: 0.12 });
}

export function playDoorHoverSound(enabled) {
  if (!enabled) return;
  const now = performance.now();
  if (now - lastHoverAt < 260) return;
  lastHoverAt = now;
  scheduleTone({ freq: 185, endFreq: 215, duration: 0.07, type: "sine", gain: 0.06, filterFreq: 1200 });
}

export function playDoorOpenSound(enabled) {
  if (!enabled) return;
  markSignatureSound();
  // Latch thud + warm architectural chord
  scheduleTone({ freq: 120, endFreq: 56, duration: 0.18, type: "triangle", gain: 0.18, filterFreq: 900 });
  scheduleTone({ freq: 329.63, endFreq: 392.0, duration: 0.22, delay: 0.07, type: "sine", gain: 0.12 });
  scheduleTone({ freq: 493.88, duration: 0.24, delay: 0.12, type: "sine", gain: 0.09 });
}

export function playModalOpenSound(enabled) {
  if (!enabled) return;
  markSignatureSound();
  scheduleTone({ freq: 420, endFreq: 630, duration: 0.11, type: "sine", gain: 0.11 });
}

export function playModalCloseSound(enabled) {
  if (!enabled) return;
  markSignatureSound();
  scheduleTone({ freq: 500, endFreq: 310, duration: 0.1, type: "sine", gain: 0.1 });
}

export function playUiTickSound(enabled, { force = false } = {}) {
  if (!enabled) return;
  if (!force && performance.now() - lastSignatureAt < 90) return;
  scheduleTone({ freq: 760, endFreq: 340, duration: 0.045, type: "triangle", gain: 0.11, filterFreq: 2800 });
}
