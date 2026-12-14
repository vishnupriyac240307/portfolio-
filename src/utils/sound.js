// Subtle synthesized Web Audio chimes — muted by default and zero external assets.

let sharedCtx = null;

function getAudioContext() {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone({ freq, endFreq, duration = 0.08, type = "sine", gain = 0.035 }) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 20), now + duration);
    }

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.linearRampToValueAtTime(gain, now + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  } catch {
    // Ignore audio context autoplay errors
  }
}

export function playLampPullSound(enabled) {
  if (!enabled) return;
  playTone({ freq: 240, endFreq: 520, duration: 0.09, type: "triangle", gain: 0.045 });
  setTimeout(() => {
    playTone({ freq: 660, endFreq: 440, duration: 0.11, type: "sine", gain: 0.028 });
  }, 55);
}

export function playDoorOpenSound(enabled) {
  if (!enabled) return;
  playTone({ freq: 115, endFreq: 68, duration: 0.16, type: "triangle", gain: 0.05 });
  setTimeout(() => {
    playTone({ freq: 392, endFreq: 523.25, duration: 0.19, type: "sine", gain: 0.028 });
  }, 75);
}

export function playUiTickSound(enabled) {
  if (!enabled) return;
  playTone({ freq: 620, endFreq: 420, duration: 0.045, type: "sine", gain: 0.022 });
}
