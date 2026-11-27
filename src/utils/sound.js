// A three-note chime made with the Web Audio API, so no audio file is needed.
let context;

// Browsers only allow audio after a user gesture, so call this from Start/Resume.
export function unlockAudio() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  context ??= new AudioContext();
  if (context.state === 'suspended') context.resume();
}

export function playChime() {
  unlockAudio();
  if (!context) return;
  [659.25, 830.61, 987.77].forEach((frequency, i) => {
    const start = context.currentTime + i * 0.22;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.25, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + 1);
  });
}
