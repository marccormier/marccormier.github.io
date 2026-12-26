const NOTES = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
  G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25
};

// [note, beats] — "We wish you a Merry Christmas" opening phrase
const MELODY = [
  ["C4", 1], ["F4", 1], ["F4", 0.5], ["G4", 0.5], ["F4", 0.5], ["E4", 0.5],
  ["D4", 1], ["D4", 1], ["D4", 1], ["G4", 1], ["G4", 0.5], ["A4", 0.5],
  ["G4", 0.5], ["F4", 0.5], ["E4", 1], ["C4", 1], ["C4", 1], ["A4", 1],
  ["A4", 0.5], ["B4", 0.5], ["A4", 0.5], ["G4", 0.5], ["F4", 1], ["D4", 1],
  ["C4", 0.5], ["C4", 0.5], ["D4", 1], ["G4", 1], ["E4", 1], ["F4", 2]
];

const BPM = 132;
const BEAT = 60 / BPM;

let ctx = null;
let isPlaying = false;
let timerId = null;
let step = 0;

// Check if current date falls within the allowed range (e.g., Dec 1 to Dec 26)
function isAllowedDate() {
  const now = new Date();
  const year = now.getFullYear();
  
  const startDate = new Date(year, 11, 24);  // Dec 1 (Month is 0-indexed: 11 = December)
  const endDate = new Date(year, 11, 26);   // Up to end of Dec 26 (midnight of Dec 27)
  
  return now >= startDate && now < endDate;
}

function playNote(freq, durationSec) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const now = ctx.currentTime;

  osc.type = "square";
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.08, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec * 0.92);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec);
}

function scheduleNext() {
  if (!isPlaying) return;

  const [note, beats] = MELODY[step % MELODY.length];
  const dur = beats * BEAT;

  playNote(NOTES[note], dur);
  step += 1;

  timerId = setTimeout(scheduleNext, dur * 1000);
}

window.document.addEventListener("click", async () => {
  // Stop immediately if outside the allowed dates
  if (!isAllowedDate()) return;

  if (!isPlaying) {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") await ctx.resume();

    isPlaying = true;
    step = 0;
    scheduleNext();
  }
});